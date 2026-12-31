import { notFound } from "next/navigation";
import { Lock, Settings2 } from "lucide-react";
import { InspectorShell } from "@/components/inspector-shell";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAdminById } from "@/lib/mock-data";

const PERIOD_LABEL = {
  daily: "Diario",
  weekly: "Semanal",
  fortnightly: "Quincenal",
  monthly: "Mensual",
};

export default async function InspectorConfigPage({
  params,
}: PageProps<"/inspector/[adminId]/config">) {
  const { adminId } = await params;
  const admin = getAdminById(adminId);
  if (!admin) notFound();

  const { config } = admin;

  return (
    <InspectorShell admin={admin}>
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Configuración del Negocio
            </h1>
            <p className="text-sm text-muted-foreground">
              Reglas operativas del negocio en modo solo lectura.
            </p>
          </div>
          <Badge variant="outline" className="gap-1.5">
            <Lock className="h-3 w-3" />
            Solo informativo
          </Badge>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Settings2 className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
              <CardTitle>{config.businessName}</CardTitle>
            </div>
            <CardDescription>
              Parámetros configurados por @{admin.username} en la app móvil.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border p-4">
              <div className="text-xs text-muted-foreground">
                Moneda Principal
              </div>
              <div className="mt-1 text-lg font-bold">
                {config.primaryCurrency === "BOB" ? "Bolivianos (Bs.-)" : "Dólares ($us)"}
              </div>
            </div>

            <div className="rounded-xl border border-border p-4">
              <div className="text-xs text-muted-foreground">
                Tipo de Cambio Referencial
              </div>
              <div className="mt-1 text-lg font-bold">
                Bs.- {config.exchangeRate.toFixed(2)} / $us 1
              </div>
            </div>

            <div className="rounded-xl border border-border p-4">
              <div className="text-xs text-muted-foreground">
                Tasa de Interés por Defecto
              </div>
              <div className="mt-1 text-lg font-bold">
                {config.defaultInterestRate}%
              </div>
            </div>

            <div className="rounded-xl border border-border p-4">
              <div className="text-xs text-muted-foreground">
                Frecuencia por Defecto
              </div>
              <div className="mt-1 text-lg font-bold">
                {PERIOD_LABEL[config.defaultPeriodType]}
              </div>
            </div>

            <div className="rounded-xl border border-brand-sky/60 bg-secondary/60 p-4 sm:col-span-2">
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand-blue dark:text-brand-sky">
                    Días de Gracia antes de Mora
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Determina cuántos días después del vencimiento una cuota
                    pasa a estado vencido.
                  </p>
                </div>
                <div className="shrink-0 text-2xl font-bold text-brand-blue dark:text-brand-sky sm:text-3xl">
                  {config.graceDays} días
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </InspectorShell>
  );
}
