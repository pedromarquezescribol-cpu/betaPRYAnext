"use client";

import * as React from "react";
import Link from "next/link";
import { Download, Eye, Trophy } from "lucide-react";
import { GlobalShell } from "@/components/global-shell";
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
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatPercent, type Currency } from "@/lib/format";
import { ADMIN_TENANTS } from "@/lib/mock-data";

const PERIOD_LABELS: Record<string, string> = {
  "2026-12": "Diciembre 2026",
  "2026-11": "Noviembre 2026",
  "2026-10": "Octubre 2026",
};

const CURRENCY_LABELS: Record<Currency, string> = {
  BOB: "Bolivianos (Bs.-)",
  USD: "Dólares ($us)",
};

const METRIC_LABELS: Record<
  "capital" | "interest" | "collection" | "delinquency",
  string
> = {
  capital: "Mayor Capital en Calle",
  interest: "Mayor Ganancia del Mes",
  collection: "Mejor Cobranza (%)",
  delinquency: "Mayor Morosidad (%)",
};

export default function ComparativeReportsPage() {
  const [currency, setCurrency] = React.useState<Currency>("BOB");
  const [period, setPeriod] = React.useState("2026-12");
  const [metric, setMetric] = React.useState<
    "capital" | "interest" | "collection" | "delinquency"
  >("capital");

  const sorted = [...ADMIN_TENANTS].sort((a, b) => {
    if (metric === "capital") {
      return currency === "BOB"
        ? b.capitalBOB - a.capitalBOB
        : b.capitalUSD - a.capitalUSD;
    }
    if (metric === "interest") {
      return currency === "BOB"
        ? b.interestCollectedBOB - a.interestCollectedBOB
        : b.interestCollectedUSD - a.interestCollectedUSD;
    }
    if (metric === "collection") return b.collectionRate - a.collectionRate;
    return b.delinquencyRate - a.delinquencyRate;
  });

  return (
    <GlobalShell>
      <div className="mx-auto max-w-7xl space-y-6">
        <PageHeader
          title="Comparativa entre Negocios"
          description="Compara qué negocio tiene más capital colocado, mayor ganancia o más morosidad."
          actions={
            <Button
              variant="outline"
              className="h-11 w-full gap-2 px-5 text-sm sm:h-12 sm:w-auto sm:text-base"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              Descargar Tabla (Excel / CSV)
            </Button>
          }
        />

        {/* Filtros alineados y responsivos */}
        <Card>
          <CardContent className="grid gap-3 pt-6 sm:grid-cols-3">
            <Select value={period} onValueChange={(v) => v && setPeriod(v)}>
              <SelectTrigger className="w-full text-sm data-[size=default]:h-11">
                <SelectValue placeholder="Mes / Año">
                  {PERIOD_LABELS[period]}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2026-12">Diciembre 2026</SelectItem>
                <SelectItem value="2026-11">Noviembre 2026</SelectItem>
                <SelectItem value="2026-10">Octubre 2026</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={currency}
              onValueChange={(v) => v && setCurrency(v as Currency)}
            >
              <SelectTrigger className="w-full text-sm data-[size=default]:h-11">
                <SelectValue placeholder="Moneda">
                  {CURRENCY_LABELS[currency]}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BOB">Bolivianos (Bs.-)</SelectItem>
                <SelectItem value="USD">Dólares ($us)</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={metric}
              onValueChange={(v) =>
                v &&
                setMetric(
                  v as "capital" | "interest" | "collection" | "delinquency"
                )
              }
            >
              <SelectTrigger className="w-full text-sm data-[size=default]:h-11">
                <SelectValue placeholder="Ordenar por">
                  {METRIC_LABELS[metric]}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="capital">Mayor Capital en Calle</SelectItem>
                <SelectItem value="interest">Mayor Ganancia del Mes</SelectItem>
                <SelectItem value="collection">Mejor Cobranza (%)</SelectItem>
                <SelectItem value="delinquency">Mayor Morosidad (%)</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <Trophy
                className="h-6 w-6 text-brand-blue dark:text-brand-sky"
                aria-hidden="true"
              />
              <CardTitle className="text-xl">
                Ranking en {currency === "BOB" ? "Bolivianos" : "Dólares"}
              </CardTitle>
            </div>
            <CardDescription className="text-sm">
              Los montos en Bolivianos y Dólares se muestran siempre por
              separado.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Vista Móvil (Tarjetas) */}
            <div className="space-y-3 md:hidden">
              {sorted.map((admin, idx) => {
                const capital =
                  currency === "BOB" ? admin.capitalBOB : admin.capitalUSD;
                const interest =
                  currency === "BOB"
                    ? admin.interestCollectedBOB
                    : admin.interestCollectedUSD;
                return (
                  <div
                    key={admin.id}
                    className="space-y-3 rounded-xl border border-border p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-muted-foreground">
                            #{idx + 1}
                          </span>
                          <span className="text-base font-bold">
                            {admin.businessName}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {admin.name} (@{admin.username})
                        </div>
                      </div>
                      <Badge
                        variant={
                          admin.delinquencyRate >= 20
                            ? "destructive"
                            : "secondary"
                        }
                      >
                        {admin.delinquencyRate >= 20 ? "⚠ " : ""}
                        {formatPercent(admin.delinquencyRate)} mora
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/40 p-3 text-xs tabular-nums">
                      <div>
                        <div className="text-muted-foreground">Capital</div>
                        <div className="text-sm font-bold text-brand-blue dark:text-brand-sky">
                          {formatCurrency(capital, currency)}
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Interés mes</div>
                        <div className="text-sm font-bold text-emerald-700 dark:text-brand-lime">
                          {formatCurrency(interest, currency)}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span>Cobranza</span>
                        <span>{formatPercent(admin.collectionRate)}</span>
                      </div>
                      <Progress value={admin.collectionRate} className="h-2" />
                    </div>

                    <Link href={`/inspector/${admin.id}`} className="block">
                      <Button className="h-10 w-full gap-2 bg-brand-blue text-sm font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950">
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        Ver Reportes
                      </Button>
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Vista Escritorio (Tabla) */}
            <div className="hidden md:block">
              <Table className="w-full table-fixed">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10 px-2 text-xs">#</TableHead>
                    <TableHead className="w-[26%] px-2.5 text-xs">
                      Negocio y Responsable
                    </TableHead>
                    <TableHead className="w-[15%] px-2.5 text-xs">
                      Capital en Calle
                    </TableHead>
                    <TableHead className="w-[15%] px-2.5 text-xs">
                      Interés del Mes
                    </TableHead>
                    <TableHead className="w-[17%] px-2.5 text-xs">
                      Cobranza
                    </TableHead>
                    <TableHead className="w-[11%] px-2.5 text-xs">
                      Morosidad
                    </TableHead>
                    <TableHead className="w-[144px] px-2.5 text-right text-xs">
                      Revisar
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="tabular-nums">
                  {sorted.map((admin, idx) => {
                    const capital =
                      currency === "BOB" ? admin.capitalBOB : admin.capitalUSD;
                    const interest =
                      currency === "BOB"
                        ? admin.interestCollectedBOB
                        : admin.interestCollectedUSD;

                    return (
                      <TableRow key={admin.id}>
                        <TableCell className="px-2 py-3.5 text-sm font-bold text-muted-foreground">
                          {idx + 1}
                        </TableCell>
                        <TableCell className="min-w-0 px-2.5 py-3.5 whitespace-normal">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="break-words text-sm font-bold">
                              {admin.businessName}
                            </span>
                            {!admin.isActive && (
                              <Badge variant="destructive" className="text-[11px]">
                                Desactivado
                              </Badge>
                            )}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {admin.name} (@{admin.username})
                          </div>
                        </TableCell>
                        <TableCell className="px-2.5 py-3.5 text-sm font-bold text-brand-blue dark:text-brand-sky">
                          {formatCurrency(capital, currency)}
                        </TableCell>
                        <TableCell className="px-2.5 py-3.5 text-sm font-bold text-emerald-700 dark:text-brand-lime">
                          {formatCurrency(interest, currency)}
                        </TableCell>
                        <TableCell className="px-2.5 py-3.5">
                          <div className="space-y-1">
                            <div className="text-xs font-semibold">
                              {formatPercent(admin.collectionRate)}
                            </div>
                            <Progress
                              value={admin.collectionRate}
                              className="h-2"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="px-2.5 py-3.5">
                          <Badge
                            variant={
                              admin.delinquencyRate >= 20
                                ? "destructive"
                                : "secondary"
                            }
                            className="px-2 py-0.5 text-xs font-semibold"
                          >
                            {admin.delinquencyRate >= 20 ? "⚠ " : ""}
                            {formatPercent(admin.delinquencyRate)}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-2.5 py-3.5 text-right">
                          <Link href={`/inspector/${admin.id}`}>
                            <Button className="h-9 gap-1.5 bg-brand-blue px-3 text-xs font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950">
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              Ver Reportes
                            </Button>
                          </Link>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </GlobalShell>
  );
}
