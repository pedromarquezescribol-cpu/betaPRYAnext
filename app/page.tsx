import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  Eye,
  TrendingUp,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";
import { GlobalShell } from "@/components/global-shell";
import { GlobalClientSearch } from "@/components/global-client-search";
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
import { formatCurrency, formatDateTimeBO, formatPercent } from "@/lib/format";
import { ADMIN_TENANTS, PLATFORM_KPIS } from "@/lib/mock-data";

export default function GlobalDashboardPage() {
  const riskAdmins = ADMIN_TENANTS.filter(
    (a) => a.delinquencyRate >= 20 || !a.isActive
  );

  return (
    <GlobalShell>
      <div className="mx-auto max-w-6xl space-y-8">
        <PageHeader
          title="Inicio de Plataforma"
          description="Consulta clientes en toda la red y revisa el estado general de los prestamistas."
          actions={
            <>
              <Link href="/admins" className="w-full sm:w-auto">
                <Button className="h-11 w-full bg-brand-blue px-5 text-sm font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950 sm:h-12 sm:w-auto sm:text-base">
                  Ver Administradores
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/reports" className="w-full sm:w-auto">
                <Button variant="outline" className="h-11 w-full px-5 text-sm sm:h-12 sm:w-auto sm:text-base">
                  Comparativas
                </Button>
              </Link>
            </>
          }
        />

        {/* Paso 1: Buscador Global de Riesgo */}
        <section aria-label="Consulta de cliente">
          <GlobalClientSearch />
        </section>

        {/* Paso 2: Dinero en la Plataforma */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold">Dinero Total en la Red</h2>
            <p className="text-sm text-muted-foreground">
              Montos separados en Bolivianos y Dólares entre todos los negocios.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <Card className="border-brand-sky/40">
              <CardHeader className="pb-2">
                <CardDescription className="text-sm font-medium">
                  Capital Total en Calle
                </CardDescription>
                <CardTitle className="text-3xl font-bold text-brand-blue dark:text-brand-sky">
                  {formatCurrency(PLATFORM_KPIS.totalCapitalBOB, "BOB")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between rounded-xl bg-secondary/70 px-4 py-3 text-base">
                  <span className="text-muted-foreground">En Dólares</span>
                  <span className="font-bold">
                    {formatCurrency(PLATFORM_KPIS.totalCapitalUSD, "USD")}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-destructive/30">
              <CardHeader className="pb-2">
                <CardDescription className="text-sm font-medium">
                  Capital en Riesgo · Mora promedio{" "}
                  <strong className="text-destructive">
                    {formatPercent(PLATFORM_KPIS.avgDelinquencyRate)}
                  </strong>
                </CardDescription>
                <CardTitle className="text-3xl font-bold text-destructive">
                  {formatCurrency(PLATFORM_KPIS.totalAtRiskBOB, "BOB")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between rounded-xl bg-destructive/10 px-4 py-3 text-base">
                  <span className="text-muted-foreground">En Dólares</span>
                  <span className="font-bold text-destructive">
                    {formatCurrency(PLATFORM_KPIS.totalAtRiskUSD, "USD")}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-brand-lime/60">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardDescription className="text-sm font-medium">
                    Intereses Cobrados este Mes
                  </CardDescription>
                  <TrendingUp className="h-5 w-5 text-emerald-600 dark:text-brand-lime" />
                </div>
                <CardTitle className="text-3xl font-bold text-emerald-700 dark:text-brand-lime">
                  {formatCurrency(PLATFORM_KPIS.totalInterestMonthBOB, "BOB")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between rounded-xl bg-accent px-4 py-3 text-base text-accent-foreground">
                  <span>En Dólares</span>
                  <span className="font-bold">
                    {formatCurrency(PLATFORM_KPIS.totalInterestMonthUSD, "USD")}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Paso 3: Cuentas de Administradores */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold">Estado de Cuentas</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Registrados
                </CardTitle>
                <Users className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {PLATFORM_KPIS.totalAdmins}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Negocios en la plataforma
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Cuentas Activas
                </CardTitle>
                <UserCheck className="h-5 w-5 text-emerald-600 dark:text-brand-lime" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-emerald-600 dark:text-brand-lime">
                  {PLATFORM_KPIS.activeAdmins}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Usando la aplicación móvil
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Cuentas Desactivadas
                </CardTitle>
                <UserX className="h-5 w-5 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-destructive">
                  {PLATFORM_KPIS.inactiveAdmins}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Sin acceso al sistema
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Celulares Conectados
                </CardTitle>
                <BellRing className="h-5 w-5 text-brand-sky" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {PLATFORM_KPIS.pushDevicesActive}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Con notificaciones activas
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Paso 4: Alertas que requieren atención */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-6 w-6 text-amber-500" />
              <CardTitle className="text-xl">
                Negocios que Requieren Atención
              </CardTitle>
            </div>
            <CardDescription className="text-sm">
              Administradores con morosidad alta (20% o más) o cuenta
              desactivada.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {riskAdmins.map((admin) => (
              <div
                key={admin.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-base font-bold">{admin.name}</span>
                    <span className="text-sm text-muted-foreground">
                      ({admin.businessName})
                    </span>
                    <Badge variant={admin.isActive ? "secondary" : "destructive"}>
                      {admin.isActive ? "✓ Activo" : "✕ Desactivado"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Última actividad: {formatDateTimeBO(admin.lastActivity)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="text-left sm:text-right">
                    <div className="text-base font-bold text-destructive">
                      ⚠ {formatPercent(admin.delinquencyRate)} de mora
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {formatCurrency(admin.atRiskBOB, "BOB")} en riesgo
                    </div>
                  </div>
                  <Link href={`/inspector/${admin.id}`}>
                    <Button className="h-11 gap-2 bg-brand-blue px-4 text-sm font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950">
                      <Eye className="h-4 w-4" />
                      Ver Reportes
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </GlobalShell>
  );
}
