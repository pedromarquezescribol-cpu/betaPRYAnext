"use client";

import * as React from "react";
import { FileDown, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency, formatPercent } from "@/lib/format";
import type { HistoricalMonthPoint } from "@/lib/mock-data";

interface SummaryViewProps {
  summary: {
    incomeBreakdown: {
      interestCollectedBOB: number;
      capitalRecoveredBOB: number;
      totalFlowBOB: number;
      discountsBOB: number;
    };
    performanceSummary: {
      collectionRate: number;
      revenueEfficiency: number;
      installmentsOnTime: number;
      installmentsLate: number;
      installmentsPartial: number;
      installmentsOverdue: number;
    };
    monthlyBalance: {
      netProfitBOB: number;
      returnOnCapital: number;
      newLoansCount: number;
      capitalPlacedBOB: number;
      finishedLoansCount: number;
      newClientsCount: number;
    };
    todaySnapshot: {
      capitalDeployedBOB: number;
      portfolioAtRiskBOB: number;
      loansInMora: number;
      delinquencyRate: number;
    };
  };
  historicalMonths: HistoricalMonthPoint[];
}

const MONTH_LABELS: Record<string, string> = {
  "2026-12": "Diciembre 2026",
  "2026-11": "Noviembre 2026",
  "2026-10": "Octubre 2026",
};

export function SummaryInspectorView({
  summary,
  historicalMonths,
}: SummaryViewProps) {
  const [month, setMonth] = React.useState("2026-12");
  const maxInterest = Math.max(
    ...historicalMonths.map((m) => m.interestCollectedBOB),
    1
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Resumen Mensual
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            Ganancias del mes, cumplimiento de cobros y estado actual de cartera.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
          <Select value={month} onValueChange={(v) => v && setMonth(v)}>
            <SelectTrigger className="w-full text-sm data-[size=default]:h-11 sm:w-48">
              <SelectValue placeholder="Mes / Año">
                {MONTH_LABELS[month]}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2026-12">Diciembre 2026</SelectItem>
              <SelectItem value="2026-11">Noviembre 2026</SelectItem>
              <SelectItem value="2026-10">Octubre 2026</SelectItem>
            </SelectContent>
          </Select>
          <Button className="h-11 w-full gap-2 bg-brand-blue px-4 text-sm font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950 sm:w-auto sm:text-base">
            <FileDown className="h-5 w-5" aria-hidden="true" />
            Descargar PDF del Mes
          </Button>
        </div>
      </div>

      {/* Frase resumen en lenguaje sencillo */}
      <div className="flex items-start gap-3 rounded-xl border border-brand-sky/50 bg-secondary/70 p-4 text-base">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue dark:text-brand-sky" />
        <p className="leading-relaxed">
          En este periodo se cobró{" "}
          <strong className="text-emerald-700 dark:text-brand-lime">
            {formatCurrency(summary.incomeBreakdown.interestCollectedBOB, "BOB")}
          </strong>{" "}
          en intereses (ganancia) y se logró cobrar el{" "}
          <strong className="text-brand-blue dark:text-brand-sky">
            {formatPercent(summary.performanceSummary.collectionRate)}
          </strong>{" "}
          de las cuotas esperadas.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Dinero Cobrado en el Mes</CardTitle>
            <CardDescription className="text-sm">
              Separado entre ganancia y capital
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3.5 text-base">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Intereses (ganancia)</span>
              <span className="font-bold text-emerald-700 dark:text-brand-lime">
                {formatCurrency(
                  summary.incomeBreakdown.interestCollectedBOB,
                  "BOB"
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Capital recuperado</span>
              <span className="font-semibold">
                {formatCurrency(
                  summary.incomeBreakdown.capitalRecoveredBOB,
                  "BOB"
                )}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-3">
              <span className="font-semibold">Total recibido</span>
              <span className="font-bold text-brand-blue dark:text-brand-sky">
                {formatCurrency(summary.incomeBreakdown.totalFlowBOB, "BOB")}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Descuentos realizados
              </span>
              <span>
                {formatCurrency(summary.incomeBreakdown.discountsBOB, "BOB")}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Cumplimiento de Cobros</CardTitle>
            <CardDescription className="text-sm">
              Cómo pagaron los clientes sus cuotas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span>Porcentaje cobrado</span>
                <span className="font-bold">
                  {formatPercent(summary.performanceSummary.collectionRate)}
                </span>
              </div>
              <Progress
                value={summary.performanceSummary.collectionRate}
                className="h-2.5"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span>Eficiencia de ingresos</span>
                <span className="font-bold">
                  {formatPercent(summary.performanceSummary.revenueEfficiency)}
                </span>
              </div>
              <Progress
                value={summary.performanceSummary.revenueEfficiency}
                className="h-2.5"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-1 text-sm">
              <div className="rounded-lg bg-muted p-2.5">
                A tiempo:{" "}
                <strong>{summary.performanceSummary.installmentsOnTime}</strong>
              </div>
              <div className="rounded-lg bg-muted p-2.5">
                Con retraso:{" "}
                <strong>{summary.performanceSummary.installmentsLate}</strong>
              </div>
              <div className="rounded-lg bg-muted p-2.5">
                Parciales:{" "}
                <strong>
                  {summary.performanceSummary.installmentsPartial}
                </strong>
              </div>
              <div className="rounded-lg bg-destructive/10 p-2.5 text-destructive">
                Vencidas:{" "}
                <strong>
                  {summary.performanceSummary.installmentsOverdue}
                </strong>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Resultado y Movimiento</CardTitle>
            <CardDescription className="text-sm">
              Préstamos nuevos y finalizados
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3.5 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-accent p-3.5 text-accent-foreground">
              <div>
                <div className="text-xs font-medium">Beneficio Neto</div>
                <div className="text-2xl font-bold">
                  {formatCurrency(summary.monthlyBalance.netProfitBOB, "BOB")}
                </div>
              </div>
              <Badge className="bg-brand-lime px-2.5 py-1 text-xs font-semibold text-slate-900">
                Retorno {formatPercent(summary.monthlyBalance.returnOnCapital)}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">
                  Préstamos nuevos
                </div>
                <div className="text-lg font-bold">
                  {summary.monthlyBalance.newLoansCount}
                </div>
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">
                  Dinero prestado
                </div>
                <div className="text-lg font-bold">
                  {formatCurrency(
                    summary.monthlyBalance.capitalPlacedBOB,
                    "BOB"
                  )}
                </div>
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">Finalizados</div>
                <div className="text-lg font-bold">
                  {summary.monthlyBalance.finishedLoansCount}
                </div>
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">
                  Clientes nuevos
                </div>
                <div className="text-lg font-bold">
                  {summary.monthlyBalance.newClientsCount}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Foto de Cartera al Día de Hoy
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="text-sm text-muted-foreground">
              Capital en la calle
            </div>
            <div className="text-2xl font-bold text-brand-blue dark:text-brand-sky">
              {formatCurrency(summary.todaySnapshot.capitalDeployedBOB, "BOB")}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">
              Capital en riesgo
            </div>
            <div className="text-2xl font-bold text-destructive">
              {formatCurrency(summary.todaySnapshot.portfolioAtRiskBOB, "BOB")}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">
              Préstamos en mora
            </div>
            <div className="text-2xl font-bold">
              {summary.todaySnapshot.loansInMora}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">
              Porcentaje de mora
            </div>
            <div className="text-2xl font-bold text-destructive">
              {formatPercent(summary.todaySnapshot.delinquencyRate)}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg">
                Evolución de los Últimos 6 Meses
              </CardTitle>
              <CardDescription className="text-sm">
                Pasa el cursor por cada barra para ver el monto exacto.
              </CardDescription>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-brand-sky" />
                Interés Cobrado
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-brand-lime" />
                Beneficio Neto
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-6 items-end gap-1.5 pt-4 sm:gap-3">
            {historicalMonths.map((point) => {
              const intPct = Math.round(
                (point.interestCollectedBOB / maxInterest) * 100
              );
              const netPct = Math.round(
                (point.netProfitBOB / maxInterest) * 100
              );
              return (
                <div
                  key={point.month}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="flex h-36 w-full items-end justify-center gap-1 sm:h-44 sm:gap-2">
                    <div
                      className="w-3 rounded-t bg-brand-sky transition-all sm:w-5"
                      style={{ height: `${Math.max(12, intPct)}%` }}
                      title={`Interés: ${formatCurrency(point.interestCollectedBOB, "BOB")}`}
                    />
                    <div
                      className="w-3 rounded-t bg-brand-lime transition-all sm:w-5"
                      style={{ height: `${Math.max(10, netPct)}%` }}
                      title={`Neto: ${formatCurrency(point.netProfitBOB, "BOB")}`}
                    />
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground sm:text-sm">
                    {point.month}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
