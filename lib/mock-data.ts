import type { Currency } from "./format";

export interface BusinessConfig {
  businessName: string;
  primaryCurrency: Currency;
  exchangeRate: number;
  defaultInterestRate: number;
  defaultPeriodType: "daily" | "weekly" | "fortnightly" | "monthly";
  graceDays: number;
}

export interface AdminTenant {
  id: string;
  name: string;
  username: string;
  businessName: string;
  isActive: boolean;
  pushActive: boolean;
  createdAt: string;
  lastActivity: string;
  clientsCount: number;
  activeLoans: number;
  capitalBOB: number;
  capitalUSD: number;
  atRiskBOB: number;
  atRiskUSD: number;
  interestCollectedBOB: number;
  interestCollectedUSD: number;
  collectionRate: number;
  delinquencyRate: number;
  config: BusinessConfig;
}

export interface TopOverdueInstallment {
  id: string;
  loanCode: string;
  clientName: string;
  clientPhone: string;
  installmentNumber: number;
  daysOverdue: number;
  pendingAmount: number;
  currency: Currency;
  dueDate: string;
}

export interface CollectionItem {
  id: string;
  loanCode: string;
  clientName: string;
  installmentNumber: number;
  amount: number;
  currency: Currency;
  status: "PENDING" | "PARTIAL" | "PAID" | "OVERDUE";
  method?: "cash" | "transfer";
  daysOverdue?: number;
  paidAt?: string;
}

export interface GuaranteeItem {
  id: string;
  type: "VEHICLE" | "REAL_ESTATE" | "FURNITURE" | "OTHER";
  title: string;
  description: string;
  estimatedValue: number;
  currency: Currency;
  status: "AVAILABLE" | "IN_USE" | "RELEASED";
  photoUrl?: string;
}

export interface ClientItem {
  id: string;
  adminId: string;
  name: string;
  idNumber: string;
  nit?: string;
  phone: string;
  address: string;
  city: string;
  photoUrl?: string;
  status: "CURRENT" | "DELINQUENT" | "NO_LOAN";
  lat: number;
  lng: number;
  activeLoansCount: number;
  totalDebtBOB: number;
  totalDebtUSD: number;
  guarantees: GuaranteeItem[];
}

export interface InstallmentItem {
  number: number;
  dueDate: string;
  capital: number;
  interest: number;
  total: number;
  paid: number;
  balance: number;
  status: "PAID" | "PENDING" | "PARTIAL" | "OVERDUE";
  daysOverdue: number;
}

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  currency: Currency;
  method: "cash" | "transfer";
  note: string;
  voided: boolean;
  voidedAt?: string;
  voidReason?: string;
}

export interface LoanItem {
  id: string;
  code: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  principal: number;
  interestRate: number;
  currency: Currency;
  frequency: "daily" | "weekly" | "fortnightly" | "monthly";
  status: "active" | "up_to_date" | "overdue" | "completed";
  totalPaid: number;
  pendingBalance: number;
  disbursedAt: string;
  installments: InstallmentItem[];
  payments: PaymentRecord[];
}

export interface HistoricalMonthPoint {
  month: string;
  netProfitBOB: number;
  interestCollectedBOB: number;
}

export const ADMIN_TENANTS: AdminTenant[] = [
  {
    id: "adm-01",
    name: "Carlos Mendoza",
    username: "cmendoza",
    businessName: "CrediSur Bolivia",
    isActive: true,
    pushActive: true,
    createdAt: "2025-03-14T10:30:00-04:00",
    lastActivity: "2026-12-26T10:42:00-04:00",
    clientsCount: 142,
    activeLoans: 96,
    capitalBOB: 284500,
    capitalUSD: 14200,
    atRiskBOB: 31200,
    atRiskUSD: 1200,
    interestCollectedBOB: 28400,
    interestCollectedUSD: 1450,
    collectionRate: 91.4,
    delinquencyRate: 10.9,
    config: {
      businessName: "CrediSur Bolivia",
      primaryCurrency: "BOB",
      exchangeRate: 6.96,
      defaultInterestRate: 12,
      defaultPeriodType: "monthly",
      graceDays: 3,
    },
  },
  {
    id: "adm-02",
    name: "Lucía Vargas",
    username: "lvargas",
    businessName: "Inversiones Oriente",
    isActive: true,
    pushActive: true,
    createdAt: "2025-06-02T09:15:00-04:00",
    lastActivity: "2026-12-26T09:58:00-04:00",
    clientsCount: 198,
    activeLoans: 134,
    capitalBOB: 412000,
    capitalUSD: 28500,
    atRiskBOB: 24800,
    atRiskUSD: 900,
    interestCollectedBOB: 43900,
    interestCollectedUSD: 2680,
    collectionRate: 94.8,
    delinquencyRate: 6.2,
    config: {
      businessName: "Inversiones Oriente",
      primaryCurrency: "BOB",
      exchangeRate: 6.96,
      defaultInterestRate: 10,
      defaultPeriodType: "fortnightly",
      graceDays: 2,
    },
  },
  {
    id: "adm-03",
    name: "Jorge Quispe",
    username: "jquispe",
    businessName: "Préstamos Altiplano",
    isActive: true,
    pushActive: true,
    createdAt: "2025-08-19T14:20:00-04:00",
    lastActivity: "2026-12-25T18:10:00-04:00",
    clientsCount: 84,
    activeLoans: 61,
    capitalBOB: 156000,
    capitalUSD: 3400,
    atRiskBOB: 37440,
    atRiskUSD: 850,
    interestCollectedBOB: 14200,
    interestCollectedUSD: 310,
    collectionRate: 76.5,
    delinquencyRate: 24.0,
    config: {
      businessName: "Préstamos Altiplano",
      primaryCurrency: "BOB",
      exchangeRate: 6.96,
      defaultInterestRate: 15,
      defaultPeriodType: "weekly",
      graceDays: 1,
    },
  },
  {
    id: "adm-04",
    name: "María Elena Rojas",
    username: "merojas",
    businessName: "FinanYa Tarija",
    isActive: true,
    pushActive: false,
    createdAt: "2026-01-11T11:00:00-04:00",
    lastActivity: "2026-12-24T16:25:00-04:00",
    clientsCount: 67,
    activeLoans: 48,
    capitalBOB: 118900,
    capitalUSD: 6800,
    atRiskBOB: 25200,
    atRiskUSD: 1400,
    interestCollectedBOB: 11300,
    interestCollectedUSD: 640,
    collectionRate: 81.2,
    delinquencyRate: 21.2,
    config: {
      businessName: "FinanYa Tarija",
      primaryCurrency: "BOB",
      exchangeRate: 6.96,
      defaultInterestRate: 12,
      defaultPeriodType: "monthly",
      graceDays: 5,
    },
  },
  {
    id: "adm-05",
    name: "Roberto Mamani",
    username: "rmamani",
    businessName: "MicroCrédito Norte",
    isActive: false,
    pushActive: false,
    createdAt: "2025-04-22T08:45:00-04:00",
    lastActivity: "2026-11-18T12:15:00-04:00",
    clientsCount: 39,
    activeLoans: 14,
    capitalBOB: 42500,
    capitalUSD: 0,
    atRiskBOB: 14800,
    atRiskUSD: 0,
    interestCollectedBOB: 1800,
    interestCollectedUSD: 0,
    collectionRate: 62.0,
    delinquencyRate: 34.8,
    config: {
      businessName: "MicroCrédito Norte",
      primaryCurrency: "BOB",
      exchangeRate: 6.96,
      defaultInterestRate: 14,
      defaultPeriodType: "daily",
      graceDays: 2,
    },
  },
];

export const PLATFORM_KPIS = {
  totalAdmins: ADMIN_TENANTS.length,
  activeAdmins: ADMIN_TENANTS.filter((a) => a.isActive).length,
  inactiveAdmins: ADMIN_TENANTS.filter((a) => !a.isActive).length,
  pushDevicesActive: ADMIN_TENANTS.filter((a) => a.pushActive).length,
  totalCapitalBOB: ADMIN_TENANTS.reduce((acc, a) => acc + a.capitalBOB, 0),
  totalCapitalUSD: ADMIN_TENANTS.reduce((acc, a) => acc + a.capitalUSD, 0),
  totalAtRiskBOB: ADMIN_TENANTS.reduce((acc, a) => acc + a.atRiskBOB, 0),
  totalAtRiskUSD: ADMIN_TENANTS.reduce((acc, a) => acc + a.atRiskUSD, 0),
  totalInterestMonthBOB: ADMIN_TENANTS.reduce((acc, a) => acc + a.interestCollectedBOB, 0),
  totalInterestMonthUSD: ADMIN_TENANTS.reduce((acc, a) => acc + a.interestCollectedUSD, 0),
  avgDelinquencyRate:
    ADMIN_TENANTS.reduce((acc, a) => acc + a.delinquencyRate, 0) / ADMIN_TENANTS.length,
};

/**
 * Clientes distribuidos en Cochabamba con casos multi-tenant reales
 * (ej. Sonia Condori y Rodrigo Torrez aparecen en más de un prestamista para medición de riesgo).
 */
export const ALL_NETWORK_CLIENTS: ClientItem[] = [
  {
    id: "cli-101",
    adminId: "adm-01",
    name: "Juan Pablo Arce",
    idNumber: "6748291 CB",
    nit: "6748291015",
    phone: "71548291",
    address: "Av. Blanco Galindo Km 4.5, Zona Coña Coña",
    city: "Cochabamba",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    status: "CURRENT",
    lat: -17.3895,
    lng: -66.1912,
    activeLoansCount: 1,
    totalDebtBOB: 11200,
    totalDebtUSD: 0,
    guarantees: [
      {
        id: "gar-1",
        type: "VEHICLE",
        title: "Toyota Corolla 2016",
        description: "Placa 4218-XYZ, color blanco, papeles al día",
        estimatedValue: 68000,
        currency: "BOB",
        status: "IN_USE",
        photoUrl: "https://images.unsplash.com/photo-1549317661-bd82c8e747a2?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "cli-102",
    adminId: "adm-01",
    name: "Sonia Condori Mamani",
    idNumber: "8392014 CB",
    nit: "8392014018",
    phone: "76492011",
    address: "Calle Sucre #412, Zona Central",
    city: "Cochabamba",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    status: "DELINQUENT",
    lat: -17.3935,
    lng: -66.1568,
    activeLoansCount: 2,
    totalDebtBOB: 16000,
    totalDebtUSD: 850,
    guarantees: [
      {
        id: "gar-2",
        type: "FURNITURE",
        title: "Equipamiento de Panadería Industrial",
        description: "Horno rotativo + amasadora 50kg",
        estimatedValue: 22000,
        currency: "BOB",
        status: "IN_USE",
        photoUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      },
      {
        id: "gar-3",
        type: "REAL_ESTATE",
        title: "Folio Real Lote Pacata Baja",
        description: "Terreno 280 m2, testimonio en custodia",
        estimatedValue: 18000,
        currency: "USD",
        status: "AVAILABLE",
        photoUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "cli-103",
    adminId: "adm-01",
    name: "Rodrigo Torrez Claure",
    idNumber: "5192837 CB",
    nit: "5192837011",
    phone: "70918273",
    address: "Av. América Oeste #889, Cala Cala",
    city: "Cochabamba",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    status: "CURRENT",
    lat: -17.3728,
    lng: -66.1645,
    activeLoansCount: 1,
    totalDebtBOB: 0,
    totalDebtUSD: 2400,
    guarantees: [
      {
        id: "gar-4",
        type: "OTHER",
        title: "Stock Mercadería Electrónica",
        description: "Inventario valorado en almacén",
        estimatedValue: 4500,
        currency: "USD",
        status: "IN_USE",
        photoUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "cli-104",
    adminId: "adm-01",
    name: "Elena Flores Gutiérrez",
    idNumber: "4829103 CB",
    nit: "4829103019",
    phone: "68419203",
    address: "Barrio Petrolero, Calle 3 #19",
    city: "Cochabamba",
    status: "NO_LOAN",
    lat: -17.4102,
    lng: -66.1431,
    activeLoansCount: 0,
    totalDebtBOB: 0,
    totalDebtUSD: 0,
    guarantees: [
      {
        id: "gar-5",
        type: "VEHICLE",
        title: "Motocicleta Honda CB190",
        description: "Garantía liberada tras cancelación",
        estimatedValue: 14500,
        currency: "BOB",
        status: "RELEASED",
        photoUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "cli-105",
    adminId: "adm-01",
    name: "Álvaro Zambrana Siles",
    idNumber: "7910234 CB",
    nit: "7910234012",
    phone: "72288104",
    address: "Av. Circunvalación Este, Queru Queru",
    city: "Cochabamba",
    status: "CURRENT",
    lat: -17.3679,
    lng: -66.1489,
    activeLoansCount: 1,
    totalDebtBOB: 8400,
    totalDebtUSD: 0,
    guarantees: [],
  },
  // Clientes en otros Admins (incluyendo clientes compartidos para Buscador de Riesgo)
  {
    id: "cli-201",
    adminId: "adm-02",
    name: "Rodrigo Torrez Claure",
    idNumber: "5192837 CB",
    nit: "5192837011",
    phone: "70918273",
    address: "Av. América Oeste #889, Cala Cala",
    city: "Cochabamba",
    status: "CURRENT",
    lat: -17.3735,
    lng: -66.1652,
    activeLoansCount: 1,
    totalDebtBOB: 19500,
    totalDebtUSD: 0,
    guarantees: [],
  },
  {
    id: "cli-202",
    adminId: "adm-02",
    name: "Valeria Antezana Pardo",
    idNumber: "6129384 CB",
    nit: "6129384014",
    phone: "71722901",
    address: "Av. Melchor Pérez de Olguín #1420, Sarco",
    city: "Cochabamba",
    status: "CURRENT",
    lat: -17.3792,
    lng: -66.1788,
    activeLoansCount: 1,
    totalDebtBOB: 14000,
    totalDebtUSD: 0,
    guarantees: [],
  },
  {
    id: "cli-301",
    adminId: "adm-03",
    name: "Sonia Condori Mamani",
    idNumber: "8392014 CB",
    nit: "8392014018",
    phone: "76492011",
    address: "Calle Sucre #412, Zona Central",
    city: "Cochabamba",
    status: "DELINQUENT",
    lat: -17.3941,
    lng: -66.1575,
    activeLoansCount: 1,
    totalDebtBOB: 9200,
    totalDebtUSD: 0,
    guarantees: [],
  },
  {
    id: "cli-302",
    adminId: "adm-03",
    name: "Marco Antonio Choque",
    idNumber: "5541209 CB",
    nit: "5541209017",
    phone: "69410293",
    address: "Av. 6 de Agosto y Panamericana, Zona Sud",
    city: "Cochabamba",
    status: "DELINQUENT",
    lat: -17.4215,
    lng: -66.1618,
    activeLoansCount: 1,
    totalDebtBOB: 6800,
    totalDebtUSD: 0,
    guarantees: [],
  },
  {
    id: "cli-401",
    adminId: "adm-04",
    name: "Gabriela Mérida Quiroga",
    idNumber: "7029182 CB",
    nit: "7029182010",
    phone: "75901234",
    address: "Av. Villazón Km 2, Sacaba",
    city: "Cochabamba",
    status: "CURRENT",
    lat: -17.3991,
    lng: -66.1084,
    activeLoansCount: 1,
    totalDebtBOB: 11500,
    totalDebtUSD: 400,
    guarantees: [],
  },
  {
    id: "cli-501",
    adminId: "adm-05",
    name: "Juan Pablo Arce",
    idNumber: "6748291 CB",
    nit: "6748291015",
    phone: "71548291",
    address: "Av. Blanco Galindo Km 4.5, Zona Coña Coña",
    city: "Cochabamba",
    status: "NO_LOAN",
    lat: -17.3895,
    lng: -66.1912,
    activeLoansCount: 0,
    totalDebtBOB: 0,
    totalDebtUSD: 0,
    guarantees: [],
  },
];

const BASE_LOANS: LoanItem[] = [
  {
    id: "loan-501",
    code: "PR-2026-0501",
    clientId: "cli-101",
    clientName: "Juan Pablo Arce",
    clientPhone: "71548291",
    principal: 15000,
    interestRate: 12,
    currency: "BOB",
    frequency: "monthly",
    status: "up_to_date",
    totalPaid: 5600,
    pendingBalance: 11200,
    disbursedAt: "2026-09-15T10:00:00-04:00",
    installments: [
      { number: 1, dueDate: "2026-10-15T00:00:00-04:00", capital: 2500, interest: 300, total: 2800, paid: 2800, balance: 0, status: "PAID", daysOverdue: 0 },
      { number: 2, dueDate: "2026-11-15T00:00:00-04:00", capital: 2500, interest: 300, total: 2800, paid: 2800, balance: 0, status: "PAID", daysOverdue: 0 },
      { number: 3, dueDate: "2026-12-28T00:00:00-04:00", capital: 2500, interest: 300, total: 2800, paid: 0, balance: 2800, status: "PENDING", daysOverdue: 0 },
      { number: 4, dueDate: "2027-01-28T00:00:00-04:00", capital: 2500, interest: 300, total: 2800, paid: 0, balance: 2800, status: "PENDING", daysOverdue: 0 },
    ],
    payments: [
      {
        id: "pay-1",
        date: "2026-10-15T11:20:00-04:00",
        amount: 2800,
        currency: "BOB",
        method: "transfer",
        note: "Transferencia QR Banco Unión",
        voided: false,
      },
      {
        id: "pay-2",
        date: "2026-11-15T15:05:00-04:00",
        amount: 2800,
        currency: "BOB",
        method: "cash",
        note: "Cobro en domicilio",
        voided: false,
      },
    ],
  },
  {
    id: "loan-502",
    code: "PR-2026-0502",
    clientId: "cli-102",
    clientName: "Sonia Condori Mamani",
    clientPhone: "76492011",
    principal: 20000,
    interestRate: 12,
    currency: "BOB",
    frequency: "fortnightly",
    status: "overdue",
    totalPaid: 6400,
    pendingBalance: 16000,
    disbursedAt: "2026-08-20T09:30:00-04:00",
    installments: [
      { number: 1, dueDate: "2026-09-05T00:00:00-04:00", capital: 2500, interest: 700, total: 3200, paid: 3200, balance: 0, status: "PAID", daysOverdue: 0 },
      { number: 2, dueDate: "2026-09-20T00:00:00-04:00", capital: 2500, interest: 700, total: 3200, paid: 3200, balance: 0, status: "PAID", daysOverdue: 0 },
      { number: 3, dueDate: "2026-12-10T00:00:00-04:00", capital: 2500, interest: 700, total: 3200, paid: 1200, balance: 2000, status: "OVERDUE", daysOverdue: 16 },
      { number: 4, dueDate: "2026-12-24T00:00:00-04:00", capital: 2500, interest: 700, total: 3200, paid: 0, balance: 3200, status: "OVERDUE", daysOverdue: 2 },
    ],
    payments: [
      {
        id: "pay-3",
        date: "2026-09-05T10:12:00-04:00",
        amount: 3200,
        currency: "BOB",
        method: "cash",
        note: "Pago puntual cuota #1",
        voided: false,
      },
      {
        id: "pay-4-void",
        date: "2026-09-20T14:00:00-04:00",
        amount: 3500,
        currency: "BOB",
        method: "transfer",
        note: "Registro duplicado por error de digitación",
        voided: true,
        voidedAt: "2026-09-20T14:18:00-04:00",
        voidReason: "Monto incorrecto, se volvió a registrar por Bs.- 3.200",
      },
      {
        id: "pay-5",
        date: "2026-09-20T14:21:00-04:00",
        amount: 3200,
        currency: "BOB",
        method: "transfer",
        note: "Pago correcto cuota #2",
        voided: false,
      },
    ],
  },
  {
    id: "loan-503",
    code: "PR-2026-0503",
    clientId: "cli-103",
    clientName: "Rodrigo Torrez Claure",
    clientPhone: "70918273",
    principal: 3000,
    interestRate: 10,
    currency: "USD",
    frequency: "monthly",
    status: "active",
    totalPaid: 900,
    pendingBalance: 2400,
    disbursedAt: "2026-10-01T16:00:00-04:00",
    installments: [
      { number: 1, dueDate: "2026-11-01T00:00:00-04:00", capital: 750, interest: 150, total: 900, paid: 900, balance: 0, status: "PAID", daysOverdue: 0 },
      { number: 2, dueDate: "2026-12-26T00:00:00-04:00", capital: 750, interest: 150, total: 900, paid: 0, balance: 900, status: "PENDING", daysOverdue: 0 },
      { number: 3, dueDate: "2027-01-26T00:00:00-04:00", capital: 750, interest: 150, total: 900, paid: 0, balance: 900, status: "PENDING", daysOverdue: 0 },
    ],
    payments: [
      {
        id: "pay-6",
        date: "2026-11-01T09:40:00-04:00",
        amount: 900,
        currency: "USD",
        method: "transfer",
        note: "Transferencia en dólares",
        voided: false,
      },
    ],
  },
  {
    id: "loan-504",
    code: "PR-2026-0412",
    clientId: "cli-104",
    clientName: "Elena Flores Gutiérrez",
    clientPhone: "68419203",
    principal: 8000,
    interestRate: 10,
    currency: "BOB",
    frequency: "weekly",
    status: "completed",
    totalPaid: 8800,
    pendingBalance: 0,
    disbursedAt: "2026-06-10T11:00:00-04:00",
    installments: [
      { number: 1, dueDate: "2026-06-17T00:00:00-04:00", capital: 2000, interest: 200, total: 2200, paid: 2200, balance: 0, status: "PAID", daysOverdue: 0 },
      { number: 2, dueDate: "2026-06-24T00:00:00-04:00", capital: 2000, interest: 200, total: 2200, paid: 2200, balance: 0, status: "PAID", daysOverdue: 0 },
      { number: 3, dueDate: "2026-07-01T00:00:00-04:00", capital: 2000, interest: 200, total: 2200, paid: 2200, balance: 0, status: "PAID", daysOverdue: 0 },
      { number: 4, dueDate: "2026-07-08T00:00:00-04:00", capital: 2000, interest: 200, total: 2200, paid: 2200, balance: 0, status: "PAID", daysOverdue: 0 },
    ],
    payments: [
      {
        id: "pay-7",
        date: "2026-07-08T17:10:00-04:00",
        amount: 2200,
        currency: "BOB",
        method: "cash",
        note: "Cancelación total del crédito",
        voided: false,
      },
    ],
  },
];

export function getAdminById(adminId: string): AdminTenant | undefined {
  return ADMIN_TENANTS.find((admin) => admin.id === adminId);
}

export function getInspectorData(admin: AdminTenant) {
  const adminClients = ALL_NETWORK_CLIENTS.filter((c) => c.adminId === admin.id);
  const clients =
    adminClients.length > 0
      ? adminClients
      : ALL_NETWORK_CLIENTS.filter((c) => c.adminId === "adm-01");

  const topOverdue: TopOverdueInstallment[] = [
    {
      id: "ov-1",
      loanCode: "PR-2026-0502",
      clientName: "Sonia Condori Mamani",
      clientPhone: "+591 76492011",
      installmentNumber: 3,
      daysOverdue: 16,
      pendingAmount: 2000,
      currency: "BOB",
      dueDate: "2026-12-10T00:00:00-04:00",
    },
    {
      id: "ov-2",
      loanCode: "PR-2026-0488",
      clientName: "Marcelo Villarroel",
      clientPhone: "+591 72219402",
      installmentNumber: 5,
      daysOverdue: 11,
      pendingAmount: 1450,
      currency: "BOB",
      dueDate: "2026-12-15T00:00:00-04:00",
    },
    {
      id: "ov-3",
      loanCode: "PR-2026-0495",
      clientName: "Patricia Guzmán",
      clientPhone: "+591 79301844",
      installmentNumber: 2,
      daysOverdue: 6,
      pendingAmount: 420,
      currency: "USD",
      dueDate: "2026-12-20T00:00:00-04:00",
    },
  ];

  const collections: CollectionItem[] = [
    {
      id: "col-1",
      loanCode: "PR-2026-0503",
      clientName: "Rodrigo Torrez Claure",
      installmentNumber: 2,
      amount: 900,
      currency: "USD",
      status: "PENDING",
    },
    {
      id: "col-2",
      loanCode: "PR-2026-0510",
      clientName: "Álvaro Zambrana Siles",
      installmentNumber: 4,
      amount: 1650,
      currency: "BOB",
      status: "PARTIAL",
    },
    {
      id: "col-3",
      loanCode: "PR-2026-0477",
      clientName: "Beatriz Soliz",
      installmentNumber: 3,
      amount: 2400,
      currency: "BOB",
      status: "PAID",
      method: "transfer",
      paidAt: "2026-12-26T09:15:00-04:00",
    },
    {
      id: "col-4",
      loanCode: "PR-2026-0491",
      clientName: "Grover Ayala",
      installmentNumber: 6,
      amount: 1200,
      currency: "BOB",
      status: "PAID",
      method: "cash",
      paidAt: "2026-12-26T10:30:00-04:00",
    },
    {
      id: "col-5",
      loanCode: "PR-2026-0502",
      clientName: "Sonia Condori Mamani",
      installmentNumber: 3,
      amount: 2000,
      currency: "BOB",
      status: "OVERDUE",
      daysOverdue: 16,
    },
  ];

  const historicalMonths: HistoricalMonthPoint[] = [
    { month: "Jul", netProfitBOB: Math.round(admin.interestCollectedBOB * 0.72), interestCollectedBOB: Math.round(admin.interestCollectedBOB * 0.78) },
    { month: "Ago", netProfitBOB: Math.round(admin.interestCollectedBOB * 0.8), interestCollectedBOB: Math.round(admin.interestCollectedBOB * 0.85) },
    { month: "Sep", netProfitBOB: Math.round(admin.interestCollectedBOB * 0.84), interestCollectedBOB: Math.round(admin.interestCollectedBOB * 0.89) },
    { month: "Oct", netProfitBOB: Math.round(admin.interestCollectedBOB * 0.91), interestCollectedBOB: Math.round(admin.interestCollectedBOB * 0.95) },
    { month: "Nov", netProfitBOB: Math.round(admin.interestCollectedBOB * 0.96), interestCollectedBOB: Math.round(admin.interestCollectedBOB * 1.02) },
    { month: "Dic", netProfitBOB: Math.round(admin.interestCollectedBOB * 0.93), interestCollectedBOB: admin.interestCollectedBOB },
  ];

  return {
    admin,
    topOverdue,
    collections,
    clients,
    loans: BASE_LOANS,
    historicalMonths,
    summary: {
      incomeBreakdown: {
        interestCollectedBOB: admin.interestCollectedBOB,
        capitalRecoveredBOB: Math.round(admin.capitalBOB * 0.24),
        totalFlowBOB: admin.interestCollectedBOB + Math.round(admin.capitalBOB * 0.24),
        discountsBOB: 650,
      },
      performanceSummary: {
        expectedBOB: Math.round(admin.interestCollectedBOB * 1.12 + admin.capitalBOB * 0.26),
        actualBOB: admin.interestCollectedBOB + Math.round(admin.capitalBOB * 0.24),
        collectionRate: admin.collectionRate,
        revenueEfficiency: Math.min(98.5, admin.collectionRate + 2.1),
        installmentsOnTime: 68,
        installmentsLate: 14,
        installmentsPartial: 7,
        installmentsOverdue: 11,
      },
      monthlyBalance: {
        netProfitBOB: Math.round(admin.interestCollectedBOB * 0.92),
        returnOnCapital: Number(((admin.interestCollectedBOB / Math.max(1, admin.capitalBOB)) * 100).toFixed(1)),
        newLoansCount: 18,
        capitalPlacedBOB: Math.round(admin.capitalBOB * 0.19),
        finishedLoansCount: 11,
        newClientsCount: 9,
      },
      todaySnapshot: {
        capitalDeployedBOB: admin.capitalBOB,
        portfolioAtRiskBOB: admin.atRiskBOB,
        loansInMora: Math.max(2, Math.round(admin.activeLoans * (admin.delinquencyRate / 100))),
        delinquencyRate: admin.delinquencyRate,
      },
    },
  };
}
