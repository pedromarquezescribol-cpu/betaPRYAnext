"use client";

import * as React from "react";
import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency, formatDateTimeBO } from "@/lib/format";
import type { CollectionItem } from "@/lib/mock-data";
import { COLLECTION_STATUS_LABEL } from "@/lib/status-styles";

export function CollectionsInspectorView({
  collections,
}: {
  collections: CollectionItem[];
}) {
  const [selectedDate, setSelectedDate] = React.useState("2026-12-26");

  const pending = collections.filter(
    (c) => c.status === "PENDING" || c.status === "PARTIAL"
  );
  const paid = collections.filter((c) => c.status === "PAID");
  const overdue = collections.filter((c) => c.status === "OVERDUE");

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Cobros del Día
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            Elige una fecha para ver qué cuotas tocaba cobrar, cuáles se pagaron
            y cuáles están vencidas.
          </p>
        </div>
        <div className="flex w-full items-center gap-2.5 sm:w-auto">
          <Calendar className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Input
            type="date"
            aria-label="Seleccionar fecha de cobros"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="h-11 w-full text-sm sm:w-48 sm:text-base"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-sm font-medium">
              Avance del día ({selectedDate}) — Bolivianos
            </CardDescription>
            <CardTitle className="text-2xl text-brand-blue dark:text-brand-sky">
              {formatCurrency(3600, "BOB")} de {formatCurrency(5250, "BOB")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Progress value={68.5} className="h-3" />
            <p className="text-sm text-muted-foreground">
              68.5% cobrado en Bolivianos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-sm font-medium">
              Avance del día ({selectedDate}) — Dólares
            </CardDescription>
            <CardTitle className="text-2xl text-emerald-700 dark:text-brand-lime">
              {formatCurrency(0, "USD")} de {formatCurrency(900, "USD")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Progress value={0} className="h-3" />
            <p className="text-sm text-muted-foreground">
              1 cuota pendiente en Dólares
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList className="grid h-11 w-full grid-cols-3 sm:h-12 md:w-[580px]">
          <TabsTrigger value="pending" className="px-1.5 text-xs font-semibold sm:px-3 sm:text-sm">
            Por Cobrar ({pending.length})
          </TabsTrigger>
          <TabsTrigger value="paid" className="px-1.5 text-xs font-semibold sm:px-3 sm:text-sm">
            Cobrados ({paid.length})
          </TabsTrigger>
          <TabsTrigger value="overdue" className="px-1.5 text-xs font-semibold sm:px-3 sm:text-sm">
            Vencidos ({overdue.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-3">
          {pending.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-3 py-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-base font-bold">{item.clientName}</span>
                  <Badge variant="outline" className="font-mono text-xs">
                    {item.loanCode} · Cuota #{item.installmentNumber}
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    {COLLECTION_STATUS_LABEL[item.status]}
                  </Badge>
                </div>
                <div className="text-xl font-bold text-brand-blue dark:text-brand-sky">
                  {formatCurrency(item.amount, item.currency)}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="paid" className="space-y-3">
          {paid.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-3 py-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-base font-bold">
                      {item.clientName}
                    </span>
                    <Badge variant="outline" className="font-mono text-xs">
                      {item.loanCode} · Cuota #{item.installmentNumber}
                    </Badge>
                    <Badge className="bg-brand-lime text-slate-900">
                      {item.method === "transfer"
                        ? "Transferencia QR"
                        : "Efectivo"}
                    </Badge>
                  </div>
                  {item.paidAt && (
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      Cobrado el: {formatDateTimeBO(item.paidAt)}
                    </p>
                  )}
                </div>
                <div className="text-xl font-bold text-emerald-700 dark:text-brand-lime">
                  {formatCurrency(item.amount, item.currency)}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="overdue" className="space-y-3">
          {overdue.map((item) => (
            <Card key={item.id} className="border-destructive/30">
              <CardContent className="flex flex-wrap items-center justify-between gap-3 py-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-base font-bold">{item.clientName}</span>
                  <Badge variant="outline" className="font-mono text-xs">
                    {item.loanCode} · Cuota #{item.installmentNumber}
                  </Badge>
                  <Badge variant="destructive" className="text-xs font-semibold">
                    ⚠ {item.daysOverdue} días de atraso
                  </Badge>
                </div>
                <div className="text-xl font-bold text-destructive">
                  {formatCurrency(item.amount, item.currency)}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
