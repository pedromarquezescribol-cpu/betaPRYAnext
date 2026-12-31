import { notFound } from "next/navigation";
import {
  AlertCircle,
  MessageCircle,
  Phone,
  ShieldAlert,
  TrendingDown,
  Users,
  Wallet,
} from "lucide-react";
import { InspectorShell } from "@/components/inspector-shell";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency, formatDateBO, formatPercent } from "@/lib/format";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/contact-links";
import { getAdminById, getInspectorData } from "@/lib/mock-data";

export default async function InspectorHomePage({
  params,
}: PageProps<"/inspector/[adminId]">) {
  const { adminId } = await params;
  const admin = getAdminById(adminId);
  if (!admin) notFound();

  const { topOverdue, clients } = getInspectorData(admin);
  const currentClients = clients.filter((c) => c.status === "CURRENT").length;
  const delinquentClients = clients.filter(
    (c) => c.status === "DELINQUENT"
  ).length;
  const noLoanClients = clients.filter((c) => c.status === "NO_LOAN").length;

  return (
    <InspectorShell admin={admin}>
      <div className="space-y-8">
        <PageHeader
          title={`Resumen de ${admin.businessName}`}
          description="Estado actual del dinero prestado, clientes y cuotas vencidas."
        />

        {/* Capital en Calle Bimonetario */}
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="border-brand-sky/40">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription className="text-sm font-medium">
                Capital en Calle (Bolivianos)
              </CardDescription>
              <Wallet className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-brand-blue dark:text-brand-sky md:text-4xl">
                {formatCurrency(admin.capitalBOB, "BOB")}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Monto en riesgo:{" "}
                <strong className="text-destructive">
                  {formatCurrency(admin.atRiskBOB, "BOB")}
                </strong>
              </p>
            </CardContent>
          </Card>

          {admin.capitalUSD > 0 && (
            <Card className="border-brand-lime/60">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription className="text-sm font-medium">
                  Capital en Calle (Dólares)
                </CardDescription>
                <Wallet className="h-5 w-5 text-emerald-600 dark:text-brand-lime" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-emerald-700 dark:text-brand-lime md:text-4xl">
                  {formatCurrency(admin.capitalUSD, "USD")}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Monto en riesgo:{" "}
                  <strong className="text-destructive">
                    {formatCurrency(admin.atRiskUSD, "USD")}
                  </strong>
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Indicadores Clave */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-sm">
                Préstamos Activos
              </CardDescription>
              <CardTitle className="text-3xl font-bold">
                {admin.activeLoans}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Al día:{" "}
              {Math.max(
                1,
                admin.activeLoans -
                  Math.round(admin.activeLoans * (admin.delinquencyRate / 100))
              )}{" "}
              · En mora:{" "}
              {Math.round(admin.activeLoans * (admin.delinquencyRate / 100))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription className="text-sm">
                Porcentaje en Mora
              </CardDescription>
              <TrendingDown className="h-5 w-5 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive">
                {formatPercent(admin.delinquencyRate)}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Cobranza: {formatPercent(admin.collectionRate)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription className="text-sm">
                Total de Clientes
              </CardDescription>
              <Users className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{admin.clientsCount}</div>
              <p className="mt-1 text-sm text-muted-foreground">
                {currentClients} al día · {delinquentClients} en mora ·{" "}
                {noLoanClients} sin crédito
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription className="text-sm">
                Intereses del Mes
              </CardDescription>
              <ShieldAlert className="h-5 w-5 text-emerald-600 dark:text-brand-lime" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-700 dark:text-brand-lime">
                {formatCurrency(admin.interestCollectedBOB, "BOB")}
              </div>
              {admin.interestCollectedUSD > 0 && (
                <p className="mt-1 text-sm text-muted-foreground">
                  + {formatCurrency(admin.interestCollectedUSD, "USD")}
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Top Cuotas en Mora (Solo lectura) */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <AlertCircle className="h-6 w-6 text-destructive" />
              <CardTitle className="text-xl">
                Clientes con Cuotas Más Vencidas
              </CardTitle>
            </div>
            <CardDescription className="text-sm">
              Listado informativo para seguimiento. No tiene botones de cobro.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {topOverdue.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-base font-bold">
                      {item.clientName}
                    </span>
                    <Badge variant="outline" className="font-mono text-xs">
                      {item.loanCode} · Cuota #{item.installmentNumber}
                    </Badge>
                    <Badge variant="destructive" className="text-xs font-semibold">
                      ⚠ {item.daysOverdue} días de atraso
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5 font-medium text-foreground">
                      <Phone className="h-4 w-4 text-brand-blue dark:text-brand-sky" />
                      {item.clientPhone}
                    </span>
                    <span>Venció el {formatDateBO(item.dueDate)}</span>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-2.5 sm:items-end">
                  <div className="text-left sm:text-right">
                    <div className="text-sm text-muted-foreground">
                      Falta pagar
                    </div>
                    <div className="text-xl font-bold text-destructive tabular-nums">
                      {formatCurrency(item.pendingAmount, item.currency)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a href={buildTelUrl(item.clientPhone)}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1.5 px-2.5 text-xs font-medium"
                        aria-label={`Llamar a ${item.clientName}`}
                      >
                        <Phone className="h-3.5 w-3.5 text-brand-blue dark:text-brand-sky" aria-hidden="true" />
                        <span>Llamar</span>
                      </Button>
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        item.clientPhone,
                        `Hola ${item.clientName}, te recordamos tu cuota #${item.installmentNumber} del préstamo ${item.loanCode} con ${item.daysOverdue} días de mora.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        size="sm"
                        className="h-8 gap-1.5 bg-emerald-600 px-2.5 text-xs font-medium text-white hover:bg-emerald-700"
                        aria-label={`Enviar WhatsApp a ${item.clientName}`}
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </InspectorShell>
  );
}
