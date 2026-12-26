"use client";

import * as React from "react";
import { Ban, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import {
  formatCurrency,
  formatDateBO,
  formatDateTimeBO,
  type Currency,
} from "@/lib/format";
import type { LoanItem } from "@/lib/mock-data";
import {
  INSTALLMENT_STATUS_LABEL,
  LOAN_FREQUENCY_LABEL,
  LOAN_STATUS_LABEL,
} from "@/lib/status-styles";
import { cn } from "@/lib/utils";

export function LoansInspectorView({ loans }: { loans: LoanItem[] }) {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<
    "all" | LoanItem["status"]
  >("all");
  const [currencyFilter, setCurrencyFilter] = React.useState<"all" | Currency>(
    "all"
  );
  const [selectedLoanId, setSelectedLoanId] = React.useState(
    loans[1]?.id ?? loans[0]?.id ?? ""
  );

  const filtered = React.useMemo(() => {
    const q = search.toLowerCase();
    return loans.filter((loan) => {
      const matchesSearch =
        loan.code.toLowerCase().includes(q) ||
        loan.clientName.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "all" || loan.status === statusFilter;
      const matchesCurrency =
        currencyFilter === "all" || loan.currency === currencyFilter;
      return matchesSearch && matchesStatus && matchesCurrency;
    });
  }, [loans, search, statusFilter, currencyFilter]);

  const selectedLoan =
    loans.find((l) => l.id === selectedLoanId) ?? filtered[0] ?? loans[0];

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="flex flex-wrap gap-3 pt-6">
          <div className="relative min-w-[240px] flex-1">
            <Search className="absolute top-3 left-3.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Input
              name="loan-search"
              autoComplete="off"
              placeholder="Buscar por código o nombre del cliente…"
              aria-label="Buscar préstamo por código o nombre del cliente"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 pl-10 text-base"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(v) =>
              v && setStatusFilter(v as "all" | LoanItem["status"])
            }
          >
            <SelectTrigger className="h-11 w-48 text-base">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="active">Activo</SelectItem>
              <SelectItem value="up_to_date">Al día</SelectItem>
              <SelectItem value="overdue">En mora</SelectItem>
              <SelectItem value="completed">Finalizado</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={currencyFilter}
            onValueChange={(v) =>
              v && setCurrencyFilter(v as "all" | Currency)
            }
          >
            <SelectTrigger className="h-11 w-44 text-base">
              <SelectValue placeholder="Moneda" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las monedas</SelectItem>
              <SelectItem value="BOB">Bolivianos (Bs.-)</SelectItem>
              <SelectItem value="USD">Dólares ($us)</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-lg">
              Lista de Préstamos ({filtered.length})
            </CardTitle>
            <CardDescription className="text-sm">
              Toca un préstamo para ver sus cuotas y pagos.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {filtered.map((loan) => (
              <button
                key={loan.id}
                type="button"
                onClick={() => setSelectedLoanId(loan.id)}
                className={cn(
                  "w-full rounded-xl border p-4 text-left transition-colors",
                  selectedLoan?.id === loan.id
                    ? "border-brand-blue bg-secondary/70 dark:border-brand-sky"
                    : "border-border hover:bg-muted/50"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold">
                    {loan.code}
                  </span>
                  <Badge
                    variant={
                      loan.status === "overdue" ? "destructive" : "secondary"
                    }
                  >
                    {LOAN_STATUS_LABEL[loan.status]}
                  </Badge>
                </div>
                <div className="mt-1.5 text-base font-semibold">
                  {loan.clientName}
                </div>
                <div className="mt-1.5 flex justify-between text-sm text-muted-foreground">
                  <span>{formatCurrency(loan.principal, loan.currency)}</span>
                  <span className="font-medium text-foreground">
                    Debe: {formatCurrency(loan.pendingBalance, loan.currency)}
                  </span>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {selectedLoan && (
          <div className="space-y-6 lg:col-span-8">
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-xl">
                      {selectedLoan.clientName} ({selectedLoan.code})
                    </CardTitle>
                    <CardDescription className="mt-1 text-sm">
                      Entregado el {formatDateBO(selectedLoan.disbursedAt)} ·
                      Pagos: {LOAN_FREQUENCY_LABEL[selectedLoan.frequency]}
                    </CardDescription>
                  </div>
                  <Badge
                    variant={
                      selectedLoan.status === "overdue"
                        ? "destructive"
                        : "secondary"
                    }
                    className="px-3 py-1 text-sm"
                  >
                    {LOAN_STATUS_LABEL[selectedLoan.status]}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-4">
                <div className="rounded-xl border border-border p-3">
                  <div className="text-xs text-muted-foreground">
                    Capital Prestado
                  </div>
                  <div className="mt-1 text-xl font-bold">
                    {formatCurrency(selectedLoan.principal, selectedLoan.currency)}
                  </div>
                </div>
                <div className="rounded-xl border border-border p-3">
                  <div className="text-xs text-muted-foreground">Interés</div>
                  <div className="mt-1 text-xl font-bold">
                    {selectedLoan.interestRate}%
                  </div>
                </div>
                <div className="rounded-xl border border-border p-3">
                  <div className="text-xs text-muted-foreground">Ya Pagó</div>
                  <div className="mt-1 text-xl font-bold text-emerald-700 dark:text-brand-lime">
                    {formatCurrency(selectedLoan.totalPaid, selectedLoan.currency)}
                  </div>
                </div>
                <div className="rounded-xl border border-border p-3">
                  <div className="text-xs text-muted-foreground">
                    Falta Pagar
                  </div>
                  <div className="mt-1 text-xl font-bold text-brand-blue dark:text-brand-sky">
                    {formatCurrency(
                      selectedLoan.pendingBalance,
                      selectedLoan.currency
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Cuotas del Préstamo</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-sm">#</TableHead>
                      <TableHead className="text-sm">Vencimiento</TableHead>
                      <TableHead className="text-sm">Total Cuota</TableHead>
                      <TableHead className="text-sm">Pagado</TableHead>
                      <TableHead className="text-sm">Saldo</TableHead>
                      <TableHead className="text-sm">Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="tabular-nums">
                    {selectedLoan.installments.map((inst) => (
                      <TableRow key={inst.number}>
                        <TableCell className="py-3.5 font-mono text-sm">
                          {inst.number}
                        </TableCell>
                        <TableCell className="py-3.5 text-sm">
                          {formatDateBO(inst.dueDate)}
                        </TableCell>
                        <TableCell className="py-3.5 text-sm font-medium">
                          {formatCurrency(inst.total, selectedLoan.currency)}
                        </TableCell>
                        <TableCell className="py-3.5 text-sm">
                          {formatCurrency(inst.paid, selectedLoan.currency)}
                        </TableCell>
                        <TableCell className="py-3.5 text-sm font-bold">
                          {formatCurrency(inst.balance, selectedLoan.currency)}
                        </TableCell>
                        <TableCell className="py-3.5">
                          <Badge
                            variant={
                              inst.status === "OVERDUE"
                                ? "destructive"
                                : "secondary"
                            }
                            className="text-xs"
                          >
                            {INSTALLMENT_STATUS_LABEL[inst.status]}
                            {inst.daysOverdue > 0 && ` (${inst.daysOverdue}d)`}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Pagos Realizados y Anulados
                </CardTitle>
                <CardDescription className="text-sm">
                  Registro completo para auditoría, incluyendo recibos anulados.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {selectedLoan.payments.map((pay) => (
                  <div
                    key={pay.id}
                    className={cn(
                      "rounded-xl border p-4 text-sm",
                      pay.voided
                        ? "border-destructive/40 bg-destructive/5"
                        : "border-border"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={cn(
                            "text-base font-bold",
                            pay.voided && "line-through text-muted-foreground"
                          )}
                        >
                          {formatCurrency(pay.amount, pay.currency)}
                        </span>
                        <Badge variant="outline">
                          {pay.method === "transfer"
                            ? "Transferencia QR"
                            : "Efectivo"}
                        </Badge>
                        {pay.voided && (
                          <Badge variant="destructive" className="gap-1">
                            <Ban className="h-3.5 w-3.5" />
                            Anulado
                          </Badge>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {formatDateTimeBO(pay.date)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      Detalle: {pay.note}
                    </p>
                    {pay.voided && (
                      <p className="mt-2 text-sm font-medium text-destructive">
                        Anulado el{" "}
                        {pay.voidedAt ? formatDateTimeBO(pay.voidedAt) : "—"} ·
                        Motivo: {pay.voidReason}
                      </p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
