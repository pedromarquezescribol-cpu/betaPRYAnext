"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Search,
  ShieldAlert,
  UserSearch,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { assessGlobalClientRisk } from "@/lib/client-risk";
import { formatCurrency } from "@/lib/format";
import { CLIENT_STATUS_CONFIG } from "@/lib/status-styles";
import { cn } from "@/lib/utils";

const QUICK_SAMPLES = [
  { label: "Probar CI 8392014 (Con mora)", value: "8392014" },
  { label: "Probar NIT 5192837011 (2 créditos)", value: "5192837011" },
  { label: "Probar Celular 71548291", value: "71548291" },
];

export function GlobalClientSearch() {
  const [query, setQuery] = React.useState("");
  const assessment = React.useMemo(
    () => assessGlobalClientRisk(query),
    [query]
  );

  return (
    <Card className="border-brand-sky/50 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue dark:bg-brand-sky/15 dark:text-brand-sky">
              <UserSearch className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-lg">
                Consultar Cliente Nuevo en Toda la Red
              </CardTitle>
              <CardDescription className="text-sm">
                Escribe el Carnet (CI), NIT o número de celular para saber si ya
                tiene préstamos o mora con otro prestamista.
              </CardDescription>
            </div>
          </div>
          <Badge variant="secondary" className="px-3 py-1 text-xs font-semibold">
            Busca por CI · NIT · Celular
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute top-3.5 left-3.5 h-5 w-5 text-muted-foreground" aria-hidden="true" />
            <Input
              name="client-risk-search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej. 8392014, 5192837011 o 71548291…"
              className="h-12 pl-11 text-base"
              aria-label="Buscar cliente por CI, NIT o celular"
            />
          </div>
          {query && (
            <Button
              variant="outline"
              onClick={() => setQuery("")}
              className="h-12 px-5 text-base"
            >
              Limpiar
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Ejemplos rápidos:</span>
          {QUICK_SAMPLES.map((sample) => (
            <button
              key={sample.value}
              type="button"
              onClick={() => setQuery(sample.value)}
              className="rounded-full border border-border bg-muted/60 px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {sample.label}
            </button>
          ))}
        </div>

        {query.trim() !== "" && (
          <div className="space-y-4 pt-2" aria-live="polite">
            <div
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-base font-semibold",
                assessment.riskLevel === "HIGH" &&
                  "border-destructive/40 bg-destructive/10 text-destructive",
                assessment.riskLevel === "MEDIUM" &&
                  "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300",
                assessment.riskLevel === "LOW" &&
                  "border-brand-sky/40 bg-secondary text-brand-blue dark:text-brand-sky",
                assessment.riskLevel === "NONE" &&
                  "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-brand-lime"
              )}
            >
              {assessment.riskLevel === "HIGH" && (
                <ShieldAlert className="h-5 w-5 shrink-0" />
              )}
              {assessment.riskLevel === "MEDIUM" && (
                <AlertTriangle className="h-5 w-5 shrink-0" />
              )}
              {(assessment.riskLevel === "LOW" ||
                assessment.riskLevel === "NONE") && (
                <CheckCircle2 className="h-5 w-5 shrink-0" />
              )}
              <span>{assessment.summaryMessage}</span>
            </div>

            {assessment.matches.length > 0 && (
              <div className="grid gap-3 md:grid-cols-2">
                {assessment.matches.map(({ client, admin }) => {
                  const statusCfg = CLIENT_STATUS_CONFIG[client.status];
                  return (
                    <div
                      key={`${admin.id}-${client.id}`}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-bold">
                            {client.name}
                          </span>
                          <Badge
                            variant={statusCfg.badgeVariant}
                            className="text-xs"
                          >
                            {statusCfg.label}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          CI:{" "}
                          <strong className="text-foreground">
                            {client.idNumber}
                          </strong>
                          {client.nit && (
                            <>
                              {" "}
                              · NIT:{" "}
                              <strong className="text-foreground">
                                {client.nit}
                              </strong>
                            </>
                          )}{" "}
                          · Cel:{" "}
                          <strong className="text-foreground">
                            {client.phone}
                          </strong>
                        </div>
                        <div className="text-sm font-medium text-brand-blue dark:text-brand-sky">
                          Negocio: {admin.businessName} ({admin.name})
                        </div>
                        <div className="text-sm text-muted-foreground tabular-nums">
                          Créditos activos: {client.activeLoansCount}
                          {client.totalDebtBOB > 0 &&
                            ` · Saldo: ${formatCurrency(client.totalDebtBOB, "BOB")}`}
                          {client.totalDebtUSD > 0 &&
                            ` · ${formatCurrency(client.totalDebtUSD, "USD")}`}
                        </div>
                      </div>

                      <Link href={`/inspector/${admin.id}/clients`}>
                        <Button
                          variant="outline"
                          className="h-11 shrink-0 gap-2 px-4 text-sm font-semibold"
                        >
                          <Eye className="h-4 w-4" />
                          Ver Ficha
                        </Button>
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
