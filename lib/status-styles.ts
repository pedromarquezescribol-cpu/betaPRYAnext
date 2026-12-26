import type {
  ClientItem,
  CollectionItem,
  GuaranteeItem,
  InstallmentItem,
  LoanItem,
} from "./mock-data";

export const CLIENT_STATUS_CONFIG: Record<
  ClientItem["status"],
  {
    label: string;
    dotClass: string;
    colorHex: string;
    badgeVariant: "secondary" | "destructive";
  }
> = {
  CURRENT: {
    label: "Al día",
    dotClass: "bg-emerald-500",
    colorHex: "#10b981",
    badgeVariant: "secondary",
  },
  DELINQUENT: {
    label: "En mora",
    dotClass: "bg-destructive",
    colorHex: "#d9383a",
    badgeVariant: "destructive",
  },
  NO_LOAN: {
    label: "Sin préstamo",
    dotClass: "bg-slate-400",
    colorHex: "#94a3b8",
    badgeVariant: "secondary",
  },
};

export const GUARANTEE_TYPE_LABEL: Record<GuaranteeItem["type"], string> = {
  VEHICLE: "Vehículo",
  REAL_ESTATE: "Inmueble",
  FURNITURE: "Mobiliario / Equipo",
  OTHER: "Otro",
};

export const GUARANTEE_STATUS_LABEL: Record<GuaranteeItem["status"], string> = {
  AVAILABLE: "Disponible",
  IN_USE: "En uso",
  RELEASED: "Liberada",
};

export const LOAN_FREQUENCY_LABEL: Record<LoanItem["frequency"], string> = {
  daily: "Diario",
  weekly: "Semanal",
  fortnightly: "Quincenal",
  monthly: "Mensual",
};

export const LOAN_STATUS_LABEL: Record<LoanItem["status"], string> = {
  active: "Activo",
  up_to_date: "Al día",
  overdue: "En mora",
  completed: "Finalizado",
};

export const INSTALLMENT_STATUS_LABEL: Record<
  InstallmentItem["status"],
  string
> = {
  PAID: "Pagada",
  PENDING: "Pendiente",
  PARTIAL: "Parcial",
  OVERDUE: "Vencida",
};

export const COLLECTION_STATUS_LABEL: Record<
  CollectionItem["status"],
  string
> = {
  PENDING: "Pendiente",
  PARTIAL: "Parcial",
  PAID: "Pagada",
  OVERDUE: "Vencida",
};
