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
            <Button variant="outline" className="h-12 gap-2 px-5 text-base">
              <Download className="h-5 w-5" />
              Descargar Tabla (Excel / CSV)
            </Button>
          }
        />

        {/* Filtros amplios */}
        <Card>
          <CardContent className="flex flex-wrap items-center gap-4 pt-6">
            <Select value={period} onValueChange={(v) => v && setPeriod(v)}>
              <SelectTrigger className="h-11 w-48 text-base">
                <SelectValue placeholder="Mes / Año" />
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
              <SelectTrigger className="h-11 w-48 text-base">
                <SelectValue placeholder="Moneda" />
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
              <SelectTrigger className="h-11 w-64 text-base">
                <SelectValue placeholder="Ordenar por" />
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
              <Trophy className="h-6 w-6 text-brand-blue dark:text-brand-sky" />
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12 text-sm">#</TableHead>
                  <TableHead className="text-sm">Negocio y Responsable</TableHead>
                  <TableHead className="text-sm">Capital en Calle</TableHead>
                  <TableHead className="text-sm">Interés del Mes</TableHead>
                  <TableHead className="text-sm">Cobranza</TableHead>
                  <TableHead className="text-sm">Morosidad</TableHead>
                  <TableHead className="text-right text-sm">Revisar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((admin, idx) => {
                  const capital =
                    currency === "BOB" ? admin.capitalBOB : admin.capitalUSD;
                  const interest =
                    currency === "BOB"
                      ? admin.interestCollectedBOB
                      : admin.interestCollectedUSD;

                  return (
                    <TableRow key={admin.id}>
                      <TableCell className="py-4 text-base font-bold text-muted-foreground">
                        {idx + 1}
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-base font-bold">
                            {admin.businessName}
                          </span>
                          {!admin.isActive && (
                            <Badge variant="destructive">Desactivado</Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {admin.name} (@{admin.username})
                        </div>
                      </TableCell>
                      <TableCell className="py-4 text-base font-bold text-brand-blue dark:text-brand-sky">
                        {formatCurrency(capital, currency)}
                      </TableCell>
                      <TableCell className="py-4 text-base font-bold text-emerald-700 dark:text-brand-lime">
                        {formatCurrency(interest, currency)}
                      </TableCell>
                      <TableCell className="w-48 py-4">
                        <div className="space-y-1.5">
                          <div className="text-sm font-semibold">
                            {formatPercent(admin.collectionRate)}
                          </div>
                          <Progress
                            value={admin.collectionRate}
                            className="h-2.5"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <Badge
                          variant={
                            admin.delinquencyRate >= 20
                              ? "destructive"
                              : "secondary"
                          }
                          className="px-2.5 py-1 text-sm font-semibold"
                        >
                          {admin.delinquencyRate >= 20 ? "⚠ " : ""}
                          {formatPercent(admin.delinquencyRate)}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-4 text-right">
                        <Link href={`/inspector/${admin.id}`}>
                          <Button className="h-10 gap-2 bg-brand-blue px-3.5 text-sm font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950">
                            <Eye className="h-4 w-4" />
                            Ver Reportes
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </GlobalShell>
  );
}
