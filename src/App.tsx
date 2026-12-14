import { useEffect, useMemo, useRef, useState } from "react";

type Page =
  | "dashboard"
  | "production"
  | "quality"
  | "machine"
  | "cost"
  | "whatif"
  | "sensitivity"
  | "etl"
  | "data"
  | "reports"
  | "etlHistory"
  | "users"
  | "roles"
  | "sources"
  | "etlMonitor"
  | "activity"
  | "settings";

type Role = "executive" | "analyst" | "admin";
type Experience = "landing" | "login" | "app";

type Row = {
  id: string;
  date?: string;
  plant: string;
  dept: string;
  machine: string;
  machineType: string;
  product: string;
  shift: string;
  planned: number;
  actual: number;
  defect: number;
  good: number;
  run: number;
  downtime: number;
  reason: string;
  material: number;
  labor: number;
  energy: number;
  cost: number;
  unitCost: number;
  oee: number;
};

const rows: Row[] = [
  {
    id: "REC-10001",
    plant: "Plant Alpha",
    dept: "Machining",
    machine: "CNC-102",
    machineType: "CNC Lathe",
    product: "Automotive Components",
    shift: "Shift C",
    planned: 752,
    actual: 707,
    defect: 3,
    good: 704,
    run: 4.75,
    downtime: 0.62,
    reason: "Power Surge",
    material: 5434.57,
    labor: 182.58,
    energy: 45.68,
    cost: 5662.83,
    unitCost: 8.04,
    oee: 82.81,
  },
  {
    id: "REC-10002",
    plant: "Plant Gamma",
    dept: "Packaging",
    machine: "PACK-401",
    machineType: "Automated Wrapper",
    product: "Automotive Components",
    shift: "Shift C",
    planned: 811,
    actual: 692,
    defect: 23,
    good: 669,
    run: 6.91,
    downtime: 0,
    reason: "—",
    material: 4355.1,
    labor: 199.54,
    energy: 31.41,
    cost: 4586.05,
    unitCost: 6.86,
    oee: 82.49,
  },
  {
    id: "REC-10003",
    plant: "Plant Gamma",
    dept: "Stamping",
    machine: "PRESS-301",
    machineType: "Hydraulic Press",
    product: "Industrial Hardware",
    shift: "Shift B",
    planned: 329,
    actual: 251,
    defect: 2,
    good: 249,
    run: 4.53,
    downtime: 0,
    reason: "—",
    material: 781.7,
    labor: 140.29,
    energy: 39.37,
    cost: 961.36,
    unitCost: 3.86,
    oee: 75.68,
  },
  {
    id: "REC-10004",
    plant: "Plant Beta",
    dept: "Quality Control",
    machine: "QC-502",
    machineType: "Optical Scanner",
    product: "Consumer Electronics",
    shift: "Shift B",
    planned: 917,
    actual: 838,
    defect: 5,
    good: 833,
    run: 4.72,
    downtime: 0,
    reason: "—",
    material: 12264.69,
    labor: 179.95,
    energy: 23.26,
    cost: 12467.9,
    unitCost: 14.97,
    oee: 90.84,
  },
  {
    id: "REC-10005",
    plant: "Plant Beta",
    dept: "Quality Control",
    machine: "QC-502",
    machineType: "Optical Scanner",
    product: "Medical Devices",
    shift: "Shift A",
    planned: 650,
    actual: 593,
    defect: 12,
    good: 581,
    run: 7.37,
    downtime: 0,
    reason: "—",
    material: 4722.77,
    labor: 264.5,
    energy: 40.86,
    cost: 5028.13,
    unitCost: 8.65,
    oee: 89.38,
  },
  {
    id: "REC-10006",
    plant: "Plant Delta",
    dept: "Packaging",
    machine: "PACK-402",
    machineType: "Carton Sealer",
    product: "Consumer Electronics",
    shift: "Shift B",
    planned: 922,
    actual: 804,
    defect: 9,
    good: 795,
    run: 5.05,
    downtime: 0,
    reason: "—",
    material: 5701.58,
    labor: 174.2,
    energy: 35.6,
    cost: 5911.38,
    unitCost: 7.44,
    oee: 86.23,
  },
  {
    id: "REC-10007",
    plant: "Plant Gamma",
    dept: "Stamping",
    machine: "PRESS-301",
    machineType: "Hydraulic Press",
    product: "Automotive Components",
    shift: "Shift C",
    planned: 562,
    actual: 563,
    defect: 35,
    good: 528,
    run: 7.43,
    downtime: 0,
    reason: "—",
    material: 2796.27,
    labor: 257.45,
    energy: 41.06,
    cost: 3094.78,
    unitCost: 5.86,
    oee: 93.78,
  },
  {
    id: "REC-10008",
    plant: "Plant Beta",
    dept: "Stamping",
    machine: "PRESS-301",
    machineType: "Hydraulic Press",
    product: "Industrial Hardware",
    shift: "Shift C",
    planned: 384,
    actual: 344,
    defect: 3,
    good: 341,
    run: 4.04,
    downtime: 0,
    reason: "—",
    material: 2482.15,
    labor: 160.2,
    energy: 18.09,
    cost: 2660.44,
    unitCost: 7.8,
    oee: 88.8,
  },
  {
    id: "REC-10009",
    plant: "Plant Gamma",
    dept: "Machining",
    machine: "CNC-102",
    machineType: "CNC Lathe",
    product: "Industrial Hardware",
    shift: "Shift A",
    planned: 224,
    actual: 201,
    defect: 4,
    good: 197,
    run: 7.58,
    downtime: 0,
    reason: "—",
    material: 1193.16,
    labor: 223.37,
    energy: 53.38,
    cost: 1469.91,
    unitCost: 7.46,
    oee: 87.95,
  },
  {
    id: "REC-10010",
    plant: "Plant Beta",
    dept: "Quality Control",
    machine: "QC-501",
    machineType: "CMM Inspection",
    product: "Automotive Components",
    shift: "Shift C",
    planned: 459,
    actual: 413,
    defect: 3,
    good: 410,
    run: 6.64,
    downtime: 0,
    reason: "—",
    material: 5581.54,
    labor: 264.06,
    energy: 42.99,
    cost: 5888.59,
    unitCost: 14.36,
    oee: 89.32,
  },
  {
    id: "REC-10011",
    plant: "Plant Gamma",
    dept: "Packaging",
    machine: "PACK-401",
    machineType: "Automated Wrapper",
    product: "Automotive Components",
    shift: "Shift B",
    planned: 263,
    actual: 227,
    defect: 1,
    good: 226,
    run: 7.82,
    downtime: 0,
    reason: "—",
    material: 2161.86,
    labor: 300.09,
    energy: 48.25,
    cost: 2510.2,
    unitCost: 11.11,
    oee: 85.93,
  },
  {
    id: "REC-10012",
    plant: "Plant Beta",
    dept: "Quality Control",
    machine: "QC-501",
    machineType: "CMM Inspection",
    product: "Consumer Electronics",
    shift: "Shift C",
    planned: 641,
    actual: 620,
    defect: 3,
    good: 617,
    run: 3.72,
    downtime: 2.85,
    reason: "Unplanned Maintenance",
    material: 3032.87,
    labor: 270.77,
    energy: 18.09,
    cost: 3321.73,
    unitCost: 5.38,
    oee: 54.5,
  },
  {
    id: "REC-10013",
    plant: "Plant Alpha",
    dept: "Quality Control",
    machine: "QC-501",
    machineType: "CMM Inspection",
    product: "Automotive Components",
    shift: "Shift A",
    planned: 599,
    actual: 543,
    defect: 31,
    good: 512,
    run: 6.3,
    downtime: 0,
    reason: "—",
    material: 4073.06,
    labor: 266.8,
    energy: 59.01,
    cost: 4398.87,
    unitCost: 8.59,
    oee: 85.48,
  },
  {
    id: "REC-10014",
    plant: "Plant Alpha",
    dept: "Stamping",
    machine: "PRESS-301",
    machineType: "Hydraulic Press",
    product: "Automotive Components",
    shift: "Shift B",
    planned: 1037,
    actual: 1082,
    defect: 40,
    good: 1042,
    run: 4.48,
    downtime: 0,
    reason: "—",
    material: 6295.91,
    labor: 129.64,
    energy: 48.13,
    cost: 6473.68,
    unitCost: 6.21,
    oee: 96.3,
  },
  {
    id: "REC-10015",
    plant: "Plant Alpha",
    dept: "Packaging",
    machine: "PACK-402",
    machineType: "Carton Sealer",
    product: "Automotive Components",
    shift: "Shift B",
    planned: 984,
    actual: 892,
    defect: 18,
    good: 874,
    run: 7.44,
    downtime: 0.43,
    reason: "Tooling Setup",
    material: 7344.34,
    labor: 231.71,
    energy: 69.63,
    cost: 7645.68,
    unitCost: 8.75,
    oee: 83.97,
  },
  {
    id: "REC-10016",
    plant: "Plant Delta",
    dept: "Machining",
    machine: "CNC-101",
    machineType: "CNC Milling",
    product: "Automotive Components",
    shift: "Shift A",
    planned: 937,
    actual: 910,
    defect: 109,
    good: 801,
    run: 4.95,
    downtime: 0,
    reason: "—",
    material: 8184.55,
    labor: 219.8,
    energy: 45.67,
    cost: 8450.02,
    unitCost: 10.55,
    oee: 85.49,
  },
  {
    id: "REC-10017",
    plant: "Plant Delta",
    dept: "Assembly",
    machine: "ASSM-201",
    machineType: "Robotic Assembly",
    product: "Industrial Hardware",
    shift: "Shift A",
    planned: 1006,
    actual: 910,
    defect: 5,
    good: 905,
    run: 6.62,
    downtime: 0,
    reason: "—",
    material: 10042.04,
    labor: 268.76,
    energy: 64.39,
    cost: 10375.19,
    unitCost: 11.46,
    oee: 89.96,
  },
  {
    id: "REC-10018",
    plant: "Plant Beta",
    dept: "Assembly",
    machine: "ASSM-201",
    machineType: "Robotic Assembly",
    product: "Consumer Electronics",
    shift: "Shift B",
    planned: 219,
    actual: 183,
    defect: 2,
    good: 181,
    run: 7.67,
    downtime: 0,
    reason: "—",
    material: 735.07,
    labor: 221.27,
    energy: 58.25,
    cost: 1014.59,
    unitCost: 5.61,
    oee: 82.65,
  },
  {
    id: "REC-10019",
    plant: "Plant Gamma",
    dept: "Assembly",
    machine: "ASSM-202",
    machineType: "Manual Station",
    product: "Consumer Electronics",
    shift: "Shift C",
    planned: 1037,
    actual: 970,
    defect: 21,
    good: 949,
    run: 6.46,
    downtime: 0,
    reason: "—",
    material: 7447.1,
    labor: 261.92,
    energy: 36.73,
    cost: 7745.75,
    unitCost: 8.16,
    oee: 91.51,
  },
];

type NavItem = [Page, string, string];
type NavGroup = { label: string; items: NavItem[] };

const roleNav: Record<Role, NavGroup[]> = {
  executive: [
    { label: "EXECUTIVE OVERVIEW", items: [["dashboard", "Dashboard Overview", "grid"]] },
    {
      label: "PERFORMANCE ANALYTICS",
      items: [
        ["production", "Analisis Produksi", "chart"],
        ["quality", "Analisis Kualitas", "shield"],
        ["machine", "Performa Mesin", "machine"],
        ["cost", "Analisis Biaya", "wallet"],
      ],
    },
    {
      label: "DECISION SUPPORT",
      items: [
        ["whatif", "What-If Simulation", "sliders"],
        ["reports", "Laporan Eksekutif", "table"],
      ],
    },
  ],
  analyst: [
    {
      label: "ANALYTICS",
      items: [
        ["dashboard", "Dashboard", "grid"],
        ["production", "Analisis Produksi", "chart"],
        ["quality", "Analisis Kualitas", "shield"],
        ["machine", "Performa Mesin", "machine"],
        ["cost", "Analisis Biaya", "wallet"],
        ["whatif", "What-If Simulation", "sliders"],
      ],
    },
    {
      label: "DATA OPERATIONS",
      items: [
        ["etl", "ETL Management", "database"],
        ["data", "Production Records", "table"],
        ["etlHistory", "Riwayat ETL", "history"],
      ],
    },
  ],
  admin: [
    { label: "SYSTEM OVERVIEW", items: [["dashboard", "Dashboard", "grid"]] },
    {
      label: "ADMINISTRATION",
      items: [
        ["users", "Manajemen Pengguna", "users"],
        ["roles", "Peran & Izin", "shield"],
        ["sources", "Sumber Data", "database"],
        ["etlMonitor", "Monitoring ETL", "chart"],
        ["activity", "Log Aktivitas", "history"],
        ["settings", "Pengaturan Sistem", "settings"],
      ],
    },
  ],
};

const pageInfo: Record<Page, [string, string]> = {
  dashboard: ["Dashboard Eksekutif", "Ringkasan kinerja produksi manufaktur"],
  production: ["Analisis Produksi", "Analisis pencapaian planned vs actual production"],
  quality: ["Analisis Kualitas", "Pemantauan good production dan defect rate"],
  machine: ["Performa Mesin", "OEE, runtime, dan downtime setiap mesin"],
  cost: ["Analisis Biaya", "Komposisi dan efisiensi biaya produksi"],
  whatif: ["What-If Simulation", "Evaluasi dampak pengurangan downtime"],
  sensitivity: ["Sensitivity & Goal Seeking", "Uji sensitivitas model dan target pencapaian"],
  etl: ["ETL Management", "Validasi pipeline Extract, Transform, dan Load"],
  data: ["Data Produksi", "Eksplorasi transaksi sumber TPS"],
  reports: ["Laporan Eksekutif", "Susun dan ekspor ringkasan kinerja terotorisasi"],
  etlHistory: ["Riwayat ETL", "Jejak eksekusi dan hasil validasi pipeline"],
  users: ["Manajemen Pengguna", "Kelola akun dan status akses aplikasi"],
  roles: ["Peran & Izin", "Konfigurasi matriks akses berbasis peran"],
  sources: ["Sumber Data", "Kelola koneksi dan dataset produksi"],
  etlMonitor: ["Monitoring ETL", "Pantau kesehatan dan hasil pipeline data"],
  activity: ["Log Aktivitas", "Audit aktivitas pengguna dan sistem"],
  settings: ["Pengaturan Sistem", "Konfigurasi umum aplikasi"],
};

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V9" />
        <path d="M10 19V5" />
        <path d="M16 19v-7" />
        <path d="M22 19H2" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    machine: (
      <>
        <rect x="3" y="8" width="18" height="11" rx="2" />
        <path d="M7 8V5h10v3M7 13h3M15 13h2M8 19v2M16 19v2" />
      </>
    ),
    wallet: (
      <>
        <path d="M3 6h16a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2V6Z" />
        <path d="M3 6l13-3v3M16 11h5v4h-5a2 2 0 0 1 0-4Z" />
      </>
    ),
    sliders: (
      <>
        <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" />
        <path d="M1 14h6M9 8h6M17 16h6" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </>
    ),
    table: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 10h18M9 4v16" />
      </>
    ),
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" />
      </>
    ),
    arrow: (
      <>
        <path d="m9 18 6-6-6-6" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7h.01" />
      </>
    ),
    check: (
      <>
        <path d="m5 12 4 4L19 6" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V4m0 0L7 9m5-5 5 5M4 20h16" />
      </>
    ),
    filter: (
      <>
        <path d="M4 5h16l-6 7v6l-4 2v-8Z" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21v-2a6 6 0 0 1 12 0v2M16 3.5a4 4 0 0 1 0 8M18 15a5 5 0 0 1 4 5" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
      </>
    ),
    history: (
      <>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5M12 7v5l3 2" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] ?? paths.info}
    </svg>
  );
}

const FULL_MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

const SHORT_MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

function formatIsoShort(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const y = iso.slice(0, 4);
  const m = Number(iso.slice(5, 7));
  const d = iso.slice(8, 10);
  return `${d} ${SHORT_MONTH_NAMES[m - 1] || ""} ${y}`.trim();
}

function formatDateRangeLabel(
  dateRange: string,
  customStart: string,
  customEnd: string,
  minDate = "2024-01-01",
  maxDate = "2024-12-30",
): string {
  const formatSpan = (start: string, end: string) => {
    if (start === end) return formatIsoShort(start);
    const sameYear = start.slice(0, 4) === end.slice(0, 4);
    const sDay = start.slice(8, 10);
    const sMon = SHORT_MONTH_NAMES[Number(start.slice(5, 7)) - 1] || "";
    const eDay = end.slice(8, 10);
    const eMon = SHORT_MONTH_NAMES[Number(end.slice(5, 7)) - 1] || "";
    const eYr = end.slice(0, 4);
    return sameYear
      ? `${sDay} ${sMon} – ${eDay} ${eMon} ${eYr}`
      : `${formatIsoShort(start)} – ${formatIsoShort(end)}`;
  };
  if (dateRange === "all") return formatSpan(minDate, maxDate);
  if (/^\d{4}-\d{2}$/.test(dateRange)) {
    const y = dateRange.slice(0, 4);
    const m = Number(dateRange.slice(5, 7));
    return `${FULL_MONTH_NAMES[m - 1] || dateRange} ${y}`;
  }
  if (dateRange === "custom" && customStart && customEnd) {
    return formatSpan(customStart, customEnd);
  }
  return formatSpan(minDate, maxDate);
}

function computeDatasetDateBounds(sourceRows: Row[]): {
  minDate: string;
  maxDate: string;
  months: string[];
} {
  let minDate = "";
  let maxDate = "";
  const monthSet = new Set<string>();
  for (const r of sourceRows) {
    if (!r.date || !/^\d{4}-\d{2}-\d{2}$/.test(r.date)) continue;
    if (!minDate || r.date < minDate) minDate = r.date;
    if (!maxDate || r.date > maxDate) maxDate = r.date;
    monthSet.add(r.date.slice(0, 7));
  }
  if (!minDate || !maxDate) {
    return {
      minDate: "2024-01-01",
      maxDate: "2024-12-30",
      months: FULL_MONTH_NAMES.map((_, i) => `2024-${String(i + 1).padStart(2, "0")}`),
    };
  }
  return {
    minDate,
    maxDate,
    months: [...monthSet].sort(),
  };
}

function matchesDateRange(
  rowDate: string | undefined,
  dateRange: string,
  customStart: string,
  customEnd: string,
): boolean {
  if (dateRange === "all") return true;
  if (!rowDate || !/^\d{4}-\d{2}-\d{2}$/.test(rowDate)) return false;
  if (/^\d{4}-\d{2}$/.test(dateRange)) {
    return rowDate.startsWith(dateRange);
  }
  if (dateRange === "custom") {
    if (!customStart || !customEnd || customStart > customEnd) return false;
    return rowDate >= customStart && rowDate <= customEnd;
  }
  return true;
}

function CustomDatePopover({
  minDate,
  maxDate,
  activeRange,
  startDate,
  endDate,
  onApplyRange,
  onReset,
  onClose,
}: {
  minDate: string;
  maxDate: string;
  activeRange: string;
  startDate: string;
  endDate: string;
  onApplyRange: (nextRange: string, start: string, end: string) => void;
  onReset: () => void;
  onClose: () => void;
}) {
  const [draftRange, setDraftRange] = useState(activeRange);
  const [draftStart, setDraftStart] = useState(() => {
    if (activeRange === "all") return minDate;
    if (/^\d{4}-\d{2}$/.test(activeRange)) {
      const mStart = `${activeRange}-01`;
      return mStart < minDate ? minDate : mStart;
    }
    return startDate || minDate;
  });
  const [draftEnd, setDraftEnd] = useState(() => {
    if (activeRange === "all") return maxDate;
    if (/^\d{4}-\d{2}$/.test(activeRange)) {
      const y = Number(activeRange.slice(0, 4));
      const m = Number(activeRange.slice(5, 7));
      const lastDay = String(new Date(y, m, 0).getDate()).padStart(2, "0");
      const mEnd = `${activeRange}-${lastDay}`;
      return mEnd > maxDate ? maxDate : mEnd;
    }
    return endDate || maxDate;
  });
  const [viewMonth, setViewMonth] = useState(() => {
    if (/^\d{4}-\d{2}$/.test(activeRange)) return activeRange;
    if (activeRange === "custom" && startDate) return startDate.slice(0, 7);
    return minDate.slice(0, 7);
  });
  const [pickingEnd, setPickingEnd] = useState(false);

  const viewYear = Number(viewMonth.slice(0, 4));
  const viewMonthNum = Number(viewMonth.slice(5, 7));
  const daysInMonth = new Date(viewYear, viewMonthNum, 0).getDate();
  const firstWeekday = (new Date(viewYear, viewMonthNum - 1, 1).getDay() + 6) % 7;

  const minMonth = minDate.slice(0, 7);
  const maxMonth = maxDate.slice(0, 7);

  const validationError = useMemo(() => {
    if (!draftStart || !draftEnd) return "Pilih tanggal mulai dan tanggal akhir.";
    if (draftStart < minDate || draftStart > maxDate || draftEnd < minDate || draftEnd > maxDate) {
      return `Rentang harus berada dalam periode dataset (${formatIsoShort(minDate)} – ${formatIsoShort(maxDate)}).`;
    }
    if (draftStart > draftEnd) {
      return "Tanggal mulai tidak boleh lebih akhir dari tanggal akhir.";
    }
    return "";
  }, [draftStart, draftEnd, minDate, maxDate]);

  const shiftMonth = (delta: number) => {
    const dt = new Date(viewYear, viewMonthNum - 1 + delta, 1);
    const next = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`;
    if (next >= minMonth && next <= maxMonth) {
      setViewMonth(next);
    }
  };

  const selectFullYear = () => {
    setDraftRange("all");
    setDraftStart(minDate);
    setDraftEnd(maxDate);
    setViewMonth(minDate.slice(0, 7));
    setPickingEnd(false);
  };

  const selectMonthPreset = (monthKey: string) => {
    const y = Number(monthKey.slice(0, 4));
    const m = Number(monthKey.slice(5, 7));
    const lastDay = String(new Date(y, m, 0).getDate()).padStart(2, "0");
    const mStart = `${monthKey}-01` < minDate ? minDate : `${monthKey}-01`;
    const mEnd = `${monthKey}-${lastDay}` > maxDate ? maxDate : `${monthKey}-${lastDay}`;
    setDraftRange(monthKey);
    setDraftStart(mStart);
    setDraftEnd(mEnd);
    setViewMonth(monthKey);
    setPickingEnd(false);
  };

  const handleDayClick = (iso: string) => {
    if (iso < minDate || iso > maxDate) return;
    setDraftRange("custom");
    if (!pickingEnd || iso < draftStart) {
      setDraftStart(iso);
      setDraftEnd(iso);
      setPickingEnd(true);
    } else {
      setDraftEnd(iso);
      setPickingEnd(false);
    }
  };

  const handleStartInput = (val: string) => {
    setDraftRange("custom");
    setDraftStart(val);
    if (val && val >= minDate && val <= maxDate) {
      setViewMonth(val.slice(0, 7));
    }
  };

  const handleEndInput = (val: string) => {
    setDraftRange("custom");
    setDraftEnd(val);
    if (val && val >= minDate && val <= maxDate) {
      setViewMonth(val.slice(0, 7));
    }
  };

  return (
    <div
      className="date-popover"
      role="dialog"
      aria-label="Pilih rentang tanggal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="date-popover-head">
        <div>
          <b>Pilih rentang tanggal</b>
          <span>
            Dataset: {formatIsoShort(minDate)} – {formatIsoShort(maxDate)}
          </span>
        </div>
        <button
          type="button"
          className="date-close-btn"
          onClick={onClose}
          aria-label="Tutup kalender"
        >
          <Icon name="close" size={14} />
        </button>
      </div>

      <div className="date-presets-block">
        <button
          type="button"
          className={`date-preset-full ${draftRange === "all" ? "active" : ""}`}
          onClick={selectFullYear}
        >
          <span>Tahun Penuh 2024</span>
          <small className="mono">
            {formatIsoShort(minDate).slice(0, 6)} – {formatIsoShort(maxDate)}
          </small>
        </button>
        <div className="date-month-pills" role="group" aria-label="Pilih periode bulanan">
          {SHORT_MONTH_NAMES.map((shortName, idx) => {
            const monthKey = `${minDate.slice(0, 4)}-${String(idx + 1).padStart(2, "0")}`;
            const outOfBounds = monthKey < minMonth || monthKey > maxMonth;
            return (
              <button
                key={monthKey}
                type="button"
                disabled={outOfBounds}
                className={`date-month-pill ${draftRange === monthKey ? "active" : ""}`}
                onClick={() => selectMonthPreset(monthKey)}
              >
                {shortName}
              </button>
            );
          })}
        </div>
      </div>

      <div className="date-inputs-row">
        <label className="date-input-field">
          <span>Tanggal mulai</span>
          <input
            type="date"
            min={minDate}
            max={maxDate}
            value={draftStart}
            onChange={(e) => handleStartInput(e.target.value)}
          />
        </label>
        <label className="date-input-field">
          <span>Tanggal akhir</span>
          <input
            type="date"
            min={minDate}
            max={maxDate}
            value={draftEnd}
            onChange={(e) => handleEndInput(e.target.value)}
          />
        </label>
      </div>

      <div className="calendar-nav">
        <button
          type="button"
          className="cal-nav-btn"
          disabled={viewMonth <= minMonth}
          onClick={() => shiftMonth(-1)}
          aria-label="Bulan sebelumnya"
        >
          <Icon name="arrow" size={14} />
        </button>
        <b>
          {FULL_MONTH_NAMES[viewMonthNum - 1]} {viewYear}
        </b>
        <button
          type="button"
          className="cal-nav-btn next"
          disabled={viewMonth >= maxMonth}
          onClick={() => shiftMonth(1)}
          aria-label="Bulan berikutnya"
        >
          <Icon name="arrow" size={14} />
        </button>
      </div>

      <div className="calendar-weekdays">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="calendar-grid">
        {Array.from({ length: firstWeekday }).map((_, idx) => (
          <span key={`empty-${idx}`} className="cal-empty" />
        ))}
        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const day = String(idx + 1).padStart(2, "0");
          const iso = `${viewMonth}-${day}`;
          const disabled = iso < minDate || iso > maxDate;
          const isStart = iso === draftStart;
          const isEnd = iso === draftEnd;
          const inRange =
            !disabled &&
            draftStart <= draftEnd &&
            iso > draftStart &&
            iso < draftEnd;
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              className={[
                "cal-day",
                isStart || isEnd ? "is-edge" : "",
                inRange ? "is-in-range" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => handleDayClick(iso)}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {validationError && <p className="date-validation-error">{validationError}</p>}

      <div className="date-popover-foot">
        <button type="button" className="text-btn" onClick={onReset}>
          Reset ke 2024
        </button>
        <div className="date-popover-actions">
          <button type="button" className="outline-btn compact-btn" onClick={onClose}>
            Batal
          </button>
          <button
            type="button"
            className="primary-btn compact-btn"
            disabled={Boolean(validationError)}
            onClick={() => onApplyRange(draftRange, draftStart, draftEnd)}
          >
            Terapkan
          </button>
        </div>
      </div>
    </div>
  );
}

const getSysSettings = (): Record<string, string> => {
  try {
    const raw = localStorage.getItem("mi_sys_settings");
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    Locale: "Indonesia (id-ID)",
    "Mata uang sumber": "USD",
    "Zona waktu": "Asia/Jakarta (WIB)",
  };
};
const getLocaleCode = () => (getSysSettings().Locale?.includes("en-US") ? "en-US" : "id-ID");
const getCurrencyCode = () => (getSysSettings()["Mata uang sumber"] === "IDR" ? "IDR" : "USD");
const getSysTimeZone = () => {
  const tz = getSysSettings()["Zona waktu"] || "";
  if (tz.includes("Makassar") || tz.includes("WITA")) return "Asia/Makassar";
  if (tz.includes("UTC")) return "UTC";
  return "Asia/Jakarta";
};
const fmtDateTime = (iso?: string | null) => {
  if (!iso) return "Baru saja";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Baru saja";
  return d.toLocaleString(getLocaleCode(), { timeZone: getSysTimeZone() });
};
const fmt = (n: number) =>
  new Intl.NumberFormat(getLocaleCode(), { maximumFractionDigits: 0 }).format(n);
const usd = (n: number) => {
  const cur = getCurrencyCode();
  const val = cur === "IDR" ? n * 16000 : n;
  return new Intl.NumberFormat(getLocaleCode(), {
    style: "currency",
    currency: cur,
    maximumFractionDigits: 0,
  }).format(val);
};
const pct = (n: number) => `${n.toLocaleString(getLocaleCode(), { maximumFractionDigits: 1 })}%`;
const sum = (data: Row[], key: keyof Row) => data.reduce((a, r) => a + (Number(r[key]) || 0), 0);

function aggregate(data: Row[], key: keyof Row) {
  const map = new Map<string, Row[]>();
  data.forEach((r) => {
    const k = String(r[key]);
    map.set(k, [...(map.get(k) || []), r]);
  });
  return [...map].map(([name, list]) => ({
    name,
    planned: sum(list, "planned"),
    actual: sum(list, "actual"),
    defect: sum(list, "defect"),
    good: sum(list, "good"),
    downtime: sum(list, "downtime"),
    cost: sum(list, "cost"),
    oee: sum(list, "oee") / list.length,
    count: list.length,
  }));
}

function downloadCsv(dataRows: Record<string, unknown>[], filename: string) {
  if (dataRows.length === 0) return;
  const headers = Object.keys(dataRows[0]);
  const esc = (v: unknown) => {
    const s = String(v ?? "");
    return s.includes(",") || s.includes('"') || s.includes("\n")
      ? `"${s.replace(/"/g, '""')}"`
      : s;
  };
  const csv = [
    headers.join(","),
    ...dataRows.map((row) => headers.map((h) => esc(row[h])).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportReportPdf(
  title: string,
  desc: string,
  periodLabel: string,
  summaryRows: { plant: string; actual: number; planned: number; defect: number; cost: number; oee: number }[],
) {
  const win = window.open("", "_blank", "width=920,height=720");
  if (!win) {
    window.print();
    return;
  }
  const rowsHtml = summaryRows
    .map(
      (r) => `<tr>
        <td>${r.plant}</td>
        <td style="text-align:right">${fmt(r.planned)}</td>
        <td style="text-align:right">${fmt(r.actual)}</td>
        <td style="text-align:right">${pct(r.planned > 0 ? (r.actual / r.planned) * 100 : 0)}</td>
        <td style="text-align:right">${pct(r.actual > 0 ? (r.defect / r.actual) * 100 : 0)}</td>
        <td style="text-align:right">${pct(r.oee)}</td>
        <td style="text-align:right">${usd(r.cost)}</td>
      </tr>`,
    )
    .join("");
  win.document.write(`<!doctype html><html><head><title>${title}</title><style>
    body{font-family:system-ui,-apple-system,sans-serif;padding:32px;color:#181a1d;line-height:1.5}
    h1{margin:0 0 6px;font-size:22px} p{margin:0 0 18px;color:#525860}
    .meta{font-size:12px;color:#7a8088;margin-bottom:20px;padding-bottom:12px;border-bottom:2px solid #c85a32}
    table{width:100%;border-collapse:collapse;font-size:13px;margin-top:14px}
    th,td{padding:9px 10px;border-bottom:1px solid #e5e2da;text-align:left}
    th{background:#f7f5f0;font-size:11px;text-transform:uppercase}
    @media print{button{display:none}}
  </style></head><body>
    <h1>${title}</h1>
    <p>${desc}</p>
    <div class="meta">Manufacturing Insight · Periode: ${periodLabel} · Dicetak: ${new Date().toLocaleString("id-ID")}</div>
    <table>
      <thead><tr><th>Plant</th><th style="text-align:right">Planned</th><th style="text-align:right">Actual</th><th style="text-align:right">Achievement</th><th style="text-align:right">Defect Rate</th><th style="text-align:right">OEE</th><th style="text-align:right">Total Biaya</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <p style="margin-top:24px"><button onclick="window.print()" style="padding:8px 16px;background:#c85a32;color:#fff;border:0;border-radius:6px;cursor:pointer">Simpan sebagai PDF / Cetak</button></p>
  </body></html>`);
  win.document.close();
  win.focus();
  window.setTimeout(() => win.print(), 250);
}

function useAutoDismiss(active: unknown, clear: () => void, ms = 3500) {
  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(clear, ms);
    return () => window.clearTimeout(t);
  }, [active, ms]);
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>;
}

function Kpi({
  label,
  value,
  unit,
  icon,
  tone = "teal",
  note,
}: {
  label: string;
  value: string;
  unit?: string;
  icon: string;
  tone?: string;
  note: string;
}) {
  return (
    <Card className="kpi">
      <div className={`kpi-icon ${tone}`}>
        <Icon name={icon} />
      </div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">
        {value} {unit && <small>{unit}</small>}
      </div>
      <div className="kpi-note">{note}</div>
    </Card>
  );
}

function BarChart({
  data,
  primary = "actual",
  secondary,
  title,
  onSelect,
  compact = false,
}: {
  data: any[];
  primary?: string;
  secondary?: string;
  title: string;
  onSelect?: (name: string) => void;
  compact?: boolean;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const max = Math.max(
    ...data.map((d) => Math.max(d[primary] || 0, secondary ? d[secondary] || 0 : 0)),
    1,
  );
  const w = compact ? 380 : 720;
  const h = compact ? 210 : 280;
  const padL = compact ? 58 : 70;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const count = Math.max(data.length, 1);
  const groupW = plotW / count;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="svg-chart-container" aria-label={title}>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "auto", display: "block" }}>
        {ticks.map((t) => {
          const y = padT + plotH * (1 - t);
          return (
            <g key={t}>
              <line
                x1={padL}
                x2={w - padR}
                y1={y}
                y2={y}
                stroke="#E5E2DA"
                strokeDasharray={t === 0 ? undefined : "3 3"}
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fill="#7A8088"
              >
                {fmt(Math.round(max * t))}
              </text>
            </g>
          );
        })}
        {data.map((d, i) => {
          const cx = padL + i * groupW + groupW / 2;
          const pVal = d[primary] || 0;
          const sVal = secondary ? d[secondary] || 0 : 0;
          const pH = Math.max(3, (pVal / max) * plotH);
          const sH = secondary ? Math.max(3, (sVal / max) * plotH) : 0;
          const barW = Math.min(
            secondary ? 22 : data.length === 1 ? 84 : 36,
            groupW * (secondary ? 0.3 : 0.45),
          );
          const gap = secondary ? 4 : 0;
          const isHover = hoverIdx === i;
          return (
            <g
              key={d.name}
              style={{ cursor: onSelect ? "pointer" : "default" }}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              onClick={() => onSelect?.(d.name)}
            >
              {isHover && (
                <rect
                  x={padL + i * groupW + 3}
                  y={padT}
                  width={Math.max(groupW - 6, 4)}
                  height={plotH}
                  rx="6"
                  fill="#FDF1EC"
                  opacity="0.9"
                />
              )}
              {secondary && (
                <rect
                  x={cx - barW - gap / 2}
                  y={padT + plotH - sH}
                  width={barW}
                  height={sH}
                  rx="4"
                  fill={isHover ? "#334155" : "#475569"}
                  opacity="0.88"
                />
              )}
              <rect
                x={secondary ? cx + gap / 2 : cx - barW / 2}
                y={padT + plotH - pH}
                width={barW}
                height={pH}
                rx="4"
                fill={isHover ? "#AE4924" : "#C85A32"}
              />
              <text
                x={cx}
                y={h - 8}
                textAnchor="middle"
                fontSize={data.length > 16 ? "8.5" : "10"}
                fontWeight={isHover ? "700" : "500"}
                fill={isHover ? "#181A1D" : "#525860"}
              >
                {data.length > 16 && i % 3 !== 0 && !isHover
                  ? ""
                  : d.name.replace("Plant ", "").replace(" Components", "")}
              </text>
            </g>
          );
        })}
      </svg>
      {hoverIdx !== null && data[hoverIdx] && (
        <div
          className="svg-chart-tooltip"
          style={{
            left: `${((padL + hoverIdx * groupW + groupW / 2) / w) * 100}%`,
            top: "14px",
          }}
        >
          <b>{data[hoverIdx].name}</b>
          <span>
            {primary}: {fmt(data[hoverIdx][primary] || 0)}
          </span>
          {secondary && (
            <span>
              {secondary}: {fmt(data[hoverIdx][secondary] || 0)}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function Donut({ good, bad, label }: { good: number; bad: number; label: string }) {
  const [hovered, setHovered] = useState<"good" | "bad" | null>(null);
  const total = Math.max(good + bad, 1);
  const p = (good / total) * 100;
  const badPct = 100 - p;
  const r = 56;
  const c = 2 * Math.PI * r;
  const goodLen = (p / 100) * c;
  const badLen = Math.max(c - goodLen, 0);
  const centerPct = hovered === "bad" ? badPct : p;
  const centerLabel = hovered === "bad" ? "Tenaga & energi" : label;

  return (
    <div className="donut-row">
      <div className={`donut-svg-wrap ${hovered ? "is-hovered" : ""}`}>
        <svg viewBox="0 0 148 148" width="148" height="148">
          <circle cx="74" cy="74" r={r} fill="none" stroke="#F1EDE6" strokeWidth="18" />
          <circle
            className={`donut-segment is-bad ${hovered === "bad" ? "is-active" : ""} ${
              hovered === "good" ? "is-dimmed" : ""
            }`}
            cx="74"
            cy="74"
            r={r}
            fill="none"
            stroke="#F59E0B"
            strokeWidth={hovered === "bad" ? 22 : 18}
            strokeDasharray={`${badLen} ${c - badLen}`}
            strokeDashoffset={-goodLen}
            transform="rotate(-90 74 74)"
            onMouseEnter={() => setHovered("bad")}
            onMouseLeave={() => setHovered(null)}
          />
          <circle
            className={`donut-segment is-good ${hovered === "good" ? "is-active" : ""} ${
              hovered === "bad" ? "is-dimmed" : ""
            }`}
            cx="74"
            cy="74"
            r={r}
            fill="none"
            stroke="#C85A32"
            strokeWidth={hovered === "good" ? 22 : 18}
            strokeDasharray={`${goodLen} ${c - goodLen}`}
            strokeLinecap="round"
            transform="rotate(-90 74 74)"
            onMouseEnter={() => setHovered("good")}
            onMouseLeave={() => setHovered(null)}
          />
        </svg>
        <div className={`donut-center ${hovered ? "is-active" : ""}`}>
          <strong>{pct(centerPct)}</strong>
          <span>{centerLabel}</span>
        </div>
      </div>
      <div className="legend-stack">
        <div
          className={hovered === "good" ? "is-active" : ""}
          onMouseEnter={() => setHovered("good")}
          onMouseLeave={() => setHovered(null)}
        >
          <i className="legend teal" />
          <span>Material</span>
          <b>{usd(good)}</b>
        </div>
        <div
          className={hovered === "bad" ? "is-active" : ""}
          onMouseEnter={() => setHovered("bad")}
          onMouseLeave={() => setHovered(null)}
        >
          <i className="legend amber" />
          <span>Tenaga & energi</span>
          <b>{usd(bad)}</b>
        </div>
      </div>
    </div>
  );
}

function DataTable({
  data,
  onMachine,
  compact = false,
}: {
  data: Row[];
  onMachine?: (id: string) => void;
  compact?: boolean;
}) {
  const visible = data.slice(0, 50);
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>ID Record</th>
            <th>Plant</th>
            <th>Mesin</th>
            <th>Product Line</th>
            <th>Shift</th>
            <th className="num">Actual</th>
            <th className="num">Defect</th>
            {!compact && (
              <>
                <th className="num">Downtime</th>
                <th className="num">OEE</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {visible.map((r) => (
            <tr key={r.id}>
              <td>
                <b>{r.id}</b>
                <small>{r.date || "01 Jan 2024"}</small>
              </td>
              <td>{r.plant}</td>
              <td>
                <button className="table-link" onClick={() => onMachine?.(r.machine)}>
                  {r.machine}
                </button>
                <small>{r.machineType}</small>
              </td>
              <td>{r.product}</td>
              <td>
                <span className="badge neutral">{r.shift}</span>
              </td>
              <td className="num">{fmt(r.actual)}</td>
              <td className="num">
                <span className={`badge ${r.defect / r.actual > 0.05 ? "danger" : "success"}`}>
                  {fmt(r.defect)}
                </span>
              </td>
              {!compact && (
                <>
                  <td className="num">{r.downtime.toLocaleString("id-ID")} jam</td>
                  <td className="num">
                    <b>{pct(r.oee)}</b>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Dashboard({
  data,
  navigate,
  periodLabel,
}: {
  data: Row[];
  navigate: (p: Page) => void;
  periodLabel: string;
}) {
  const planned = sum(data, "planned"),
    actual = sum(data, "actual"),
    defect = sum(data, "defect"),
    good = sum(data, "good");
  const plants = aggregate(data, "plant");
  const products = aggregate(data, "product");
  const machines = aggregate(data, "machine").sort((a, b) => b.downtime - a.downtime);
  const best = [...plants].sort(
    (a, b) => b.actual / Math.max(b.planned, 1) - a.actual / Math.max(a.planned, 1),
  )[0];
  const risk = [...products].sort(
    (a, b) => b.defect / Math.max(b.actual, 1) - a.defect / Math.max(a.actual, 1),
  )[0];
  const material = sum(data, "material"),
    support = sum(data, "labor") + sum(data, "energy");
  const { trendData, trendSubtitle } = useMemo(() => {
    const monthMap = new Map<number, { actual: number; planned: number }>();
    const dayMap = new Map<string, { actual: number; planned: number }>();
    for (const r of data) {
      if (!r.date) continue;
      const m = Number(r.date.slice(5, 7));
      if (m >= 1 && m <= 12) {
        const curM = monthMap.get(m) || { actual: 0, planned: 0 };
        curM.actual += r.actual;
        curM.planned += r.planned;
        monthMap.set(m, curM);
      }
      const curD = dayMap.get(r.date) || { actual: 0, planned: 0 };
      curD.actual += r.actual;
      curD.planned += r.planned;
      dayMap.set(r.date, curD);
    }
    if (monthMap.size > 1) {
      return {
        trendData: [...monthMap.entries()]
          .sort((a, b) => a[0] - b[0])
          .map(([m, v]) => ({
            name: SHORT_MONTH_NAMES[m - 1],
            actual: v.actual,
            planned: v.planned,
          })),
        trendSubtitle: `Planned vs actual per bulan · ${periodLabel}`,
      };
    }
    if (dayMap.size > 1) {
      return {
        trendData: [...dayMap.entries()]
          .sort((a, b) => a[0].localeCompare(b[0]))
          .map(([iso, v]) => ({
            name: iso.slice(8, 10),
            actual: v.actual,
            planned: v.planned,
          })),
        trendSubtitle: `Planned vs actual harian · ${periodLabel}`,
      };
    }
    if (dayMap.size === 1) {
      const shiftRows = aggregate(data, "shift").sort((a, b) => a.name.localeCompare(b.name));
      return {
        trendData: shiftRows.map((s) => ({
          name: s.name,
          actual: s.actual,
          planned: s.planned,
        })),
        trendSubtitle: `Planned vs actual per shift · ${periodLabel}`,
      };
    }
    return {
      trendData: plants.map((p) => ({ name: p.name, actual: p.actual, planned: p.planned })),
      trendSubtitle: `Planned vs actual per plant · ${periodLabel}`,
    };
  }, [data, plants, periodLabel]);
  return (
    <>
      <div className="kpi-grid seven">
        <Kpi
          label="Produksi aktual"
          value={fmt(actual)}
          unit="unit"
          icon="chart"
          note={`${fmt(data.length)} record aktif`}
        />
        <Kpi
          label="Production achievement"
          value={pct(planned > 0 ? (actual / planned) * 100 : 0)}
          icon="target"
          tone="blue"
          note={`${fmt(planned)} unit terencana`}
        />
        <Kpi
          label="Production gap"
          value={fmt(actual - planned)}
          unit="unit"
          icon="chart"
          tone="red"
          note="Actual − planned"
        />
        <Kpi
          label="Defect rate"
          value={pct(actual > 0 ? (defect / actual) * 100 : 0)}
          icon="shield"
          tone="red"
          note={`${fmt(good)} good production`}
        />
        <Kpi
          label="Rata-rata OEE"
          value={pct(data.length > 0 ? sum(data, "oee") / data.length : 0)}
          icon="machine"
          tone="green"
          note={`Rata-rata ${fmt(data.length)} record`}
        />
        <Kpi
          label="Total downtime"
          value={sum(data, "downtime").toLocaleString("id-ID", { maximumFractionDigits: 1 })}
          unit="jam"
          icon="machine"
          tone="red"
          note="Akumulasi downtime mesin"
        />
        <Kpi
          label="Total biaya produksi"
          value={usd(sum(data, "cost"))}
          icon="wallet"
          tone="navy"
          note={`Mata uang sumber: ${getCurrencyCode()}`}
        />
      </div>
      <div className="content-grid wide-left">
        <Card>
          <div className="card-head">
            <div>
              <h3>Tren produksi</h3>
              <p>{trendSubtitle}</p>
            </div>
            <div className="chart-legend">
              <span>
                <i className="legend blue" />
                Planned
              </span>
              <span>
                <i className="legend teal" />
                Actual
              </span>
            </div>
          </div>
          <BarChart title="Tren produksi" data={trendData} secondary="planned" />
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h3>Komposisi biaya</h3>
              <p>Berdasarkan mata uang sumber</p>
            </div>
          </div>
          <Donut good={material} bad={support} label="Material" />
        </Card>
      </div>
      <div className="content-grid thirds">
        <Card>
          <div className="card-head">
            <div>
              <h3>Achievement per plant</h3>
              <p>Klik bar untuk drill down</p>
            </div>
            <button className="text-btn" onClick={() => navigate("production")}>
              Analisis <Icon name="arrow" size={14} />
            </button>
          </div>
          <BarChart
            title="Achievement per plant"
            data={plants}
            secondary="planned"
            compact
            onSelect={() => navigate("production")}
          />
          <div className="plant-pill-strip">
            {plants.map((p) => (
              <div key={p.name}>
                <span>{p.name.replace("Plant ", "")}</span>
                <b>{pct((p.actual / Math.max(p.planned, 1)) * 100)}</b>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h3>Downtime per mesin</h3>
              <p>Total jam downtime</p>
            </div>
            <button className="text-btn" onClick={() => navigate("machine")}>
              Detail <Icon name="arrow" size={14} />
            </button>
          </div>
          <div className="rank-list">
            {machines.slice(0, 5).map((m, i) => (
              <div key={m.name}>
                <span className="rank">{i + 1}</span>
                <div>
                  <b>{m.name}</b>
                  <small>{m.downtime.toLocaleString("id-ID")} jam</small>
                </div>
                <span className="meter">
                  <i style={{ width: `${(m.downtime / (machines[0].downtime || 1)) * 100}%` }} />
                </span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="insights">
          <div className="card-head">
            <div>
              <h3>Executive insights</h3>
              <p>Dihitung dari sampel terfilter</p>
            </div>
            <span className="badge info">3 insight</span>
          </div>
          <div className="insight">
            <Icon name="target" />
            <p>
              {best ? (
                <>
                  <b>{best.name}</b> memiliki achievement tertinggi, yaitu{" "}
                  {pct(best.planned > 0 ? (best.actual / best.planned) * 100 : 0)}.
                </>
              ) : (
                "Tidak ada data plant pada periode terpilih."
              )}
            </p>
          </div>
          <div className="insight warning">
            <Icon name="shield" />
            <p>
              {risk ? (
                <>
                  <b>{risk.name}</b> memiliki defect rate tertinggi (
                  {pct(risk.actual > 0 ? (risk.defect / risk.actual) * 100 : 0)}).
                </>
              ) : (
                "Tidak ada data produk pada periode terpilih."
              )}
            </p>
          </div>
          <div className="insight critical">
            <Icon name="machine" />
            <p>
              {machines[0] ? (
                <>
                  <b>{machines[0].name}</b> mencatat downtime tertinggi,{" "}
                  {machines[0].downtime.toLocaleString("id-ID")} jam.
                </>
              ) : (
                "Tidak ada data mesin pada periode terpilih."
              )}
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}

const DRILL_HIERARCHY = ["Tahun", "Bulan", "Tanggal", "Shift", "Transaksi"] as const;
type DrillLevel = (typeof DRILL_HIERARCHY)[number];
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

type KpiConfigItem = {
  label: string;
  value: string;
  unit?: string;
  icon: string;
  tone?: string;
  note: string;
};

function buildAnalysisKpis(
  type: "production" | "quality" | "machine" | "cost",
  rowsScope: Row[],
  periodLabel: string,
): KpiConfigItem[] {
  const hasData = rowsScope.length > 0;
  const actual = sum(rowsScope, "actual");
  const planned = sum(rowsScope, "planned");
  const defect = sum(rowsScope, "defect");
  const good = sum(rowsScope, "good");
  const countNote = hasData ? `${periodLabel} · ${fmt(rowsScope.length)} transaksi` : "Data tidak tersedia";

  if (type === "production") {
    return [
      {
        label: "Produksi aktual",
        value: hasData ? fmt(actual) : "—",
        unit: hasData ? "unit" : undefined,
        icon: "chart",
        note: countNote,
      },
      {
        label: "Produksi terencana",
        value: hasData ? fmt(planned) : "—",
        unit: hasData ? "unit" : undefined,
        icon: "target",
        tone: "blue",
        note: hasData ? `Target ${periodLabel}` : "Data tidak tersedia",
      },
      {
        label: "Achievement rate",
        value: hasData && planned > 0 ? pct((actual / planned) * 100) : "—",
        icon: "target",
        tone: "green",
        note: hasData && planned > 0 ? `Actual ÷ planned (${periodLabel})` : "Data tidak tersedia",
      },
      {
        label: "Selisih produksi",
        value: hasData ? fmt(actual - planned) : "—",
        unit: hasData ? "unit" : undefined,
        icon: "chart",
        tone: "red",
        note: hasData ? `Actual − planned (${periodLabel})` : "Data tidak tersedia",
      },
    ];
  }

  if (type === "quality") {
    return [
      {
        label: "Good production",
        value: hasData ? fmt(good) : "—",
        unit: hasData ? "unit" : undefined,
        icon: "check",
        tone: "green",
        note: countNote,
      },
      {
        label: "Total defect",
        value: hasData ? fmt(defect) : "—",
        unit: hasData ? "unit" : undefined,
        icon: "shield",
        tone: "red",
        note: hasData ? `Akumulasi ${periodLabel}` : "Data tidak tersedia",
      },
      {
        label: "Defect rate",
        value: hasData && actual > 0 ? pct((defect / actual) * 100) : "—",
        icon: "shield",
        tone: "red",
        note: hasData && actual > 0 ? `Defect ÷ actual (${periodLabel})` : "Data tidak tersedia",
      },
      {
        label: "Quality rate",
        value: hasData && actual > 0 ? pct((good / actual) * 100) : "—",
        icon: "check",
        tone: "green",
        note: hasData && actual > 0 ? `Good ÷ actual (${periodLabel})` : "Data tidak tersedia",
      },
    ];
  }

  if (type === "machine") {
    return [
      {
        label: "Rata-rata OEE",
        value: hasData ? pct(sum(rowsScope, "oee") / rowsScope.length) : "—",
        icon: "machine",
        note: countNote,
      },
      {
        label: "Total runtime",
        value: hasData
          ? sum(rowsScope, "run").toLocaleString("id-ID", { maximumFractionDigits: 1 })
          : "—",
        unit: hasData ? "jam" : undefined,
        icon: "chart",
        tone: "blue",
        note: hasData ? `Operasional ${periodLabel}` : "Data tidak tersedia",
      },
      {
        label: "Total downtime",
        value: hasData ? sum(rowsScope, "downtime").toLocaleString("id-ID") : "—",
        unit: hasData ? "jam" : undefined,
        icon: "machine",
        tone: "red",
        note: hasData ? `Downtime ${periodLabel}` : "Data tidak tersedia",
      },
      {
        label: "Mesin terpantau",
        value: hasData ? String(new Set(rowsScope.map((r) => r.machine)).size) : "—",
        icon: "machine",
        tone: "green",
        note: hasData ? `Mesin unik (${periodLabel})` : "Data tidak tersedia",
      },
    ];
  }

  return [
    {
      label: "Total biaya",
      value: hasData ? usd(sum(rowsScope, "cost")) : "—",
      icon: "wallet",
      tone: "navy",
      note: countNote,
    },
    {
      label: "Biaya material",
      value: hasData ? usd(sum(rowsScope, "material")) : "—",
      icon: "wallet",
      note: hasData ? `Material ${periodLabel}` : "Data tidak tersedia",
    },
    {
      label: "Biaya tenaga kerja",
      value: hasData ? usd(sum(rowsScope, "labor")) : "—",
      icon: "wallet",
      tone: "blue",
      note: hasData ? `Tenaga kerja ${periodLabel}` : "Data tidak tersedia",
    },
    {
      label: "Biaya energi",
      value: hasData ? usd(sum(rowsScope, "energy")) : "—",
      icon: "wallet",
      tone: "green",
      note: hasData ? `Energi ${periodLabel}` : "Data tidak tersedia",
    },
  ];
}

function useDrillDown(data: Row[], defaultPeriodLabel = "01 Jan – 31 Des 2024") {
  const [levelIndex, setLevelIndex] = useState(0);
  const [trail, setTrail] = useState<string[]>([]);
  const [selectedTxId, setSelectedTxId] = useState<string | null>(null);

  useEffect(() => {
    setLevelIndex(0);
    setTrail([]);
    setSelectedTxId(null);
  }, [data]);

  const level: DrillLevel = DRILL_HIERARCHY[levelIndex];
  const selectedYear = trail[0] ?? null;
  const selectedMonth = trail[1] ?? null;
  const selectedDate = trail[2] ?? null;
  const selectedShift = trail[3] ?? null;

  const dateScopedData = useMemo(() => {
    let cur = data;
    if (selectedYear) {
      cur = cur.filter((r) => (r.date ? r.date.startsWith(selectedYear) : selectedYear === "2024"));
    }
    if (selectedMonth) {
      const mIdx = MONTH_NAMES.indexOf(selectedMonth) + 1;
      if (mIdx > 0) {
        const mStr = String(mIdx).padStart(2, "0");
        cur = cur.filter((r) => r.date?.slice(5, 7) === mStr);
      }
    }
    if (selectedDate) {
      const dayNum = selectedDate.split(" ")[0];
      cur = cur.filter((r) => r.date?.slice(8, 10) === dayNum);
    }
    return cur;
  }, [data, selectedYear, selectedMonth, selectedDate]);

  const scopedData = useMemo(() => {
    if (selectedShift) {
      return dateScopedData.filter((r) => r.shift === selectedShift);
    }
    return dateScopedData;
  }, [dateScopedData, selectedShift]);

  const kpiData = useMemo(() => {
    if (level === "Transaksi" && selectedTxId) {
      const match = scopedData.filter((r) => r.id === selectedTxId);
      if (match.length > 0) return match;
    }
    return scopedData;
  }, [level, scopedData, selectedTxId]);

  const groups = useMemo(() => {
    if (level === "Tahun") {
      const years = [...new Set(scopedData.map((r) => (r.date ? r.date.slice(0, 4) : "2024")))].sort();
      return years.map((yr) => {
        const list = scopedData.filter((r) => (r.date ? r.date.slice(0, 4) === yr : yr === "2024"));
        return {
          name: yr,
          actual: sum(list, "actual"),
          planned: sum(list, "planned"),
          defect: sum(list, "defect"),
          good: sum(list, "good"),
          cost: sum(list, "cost"),
          oee: sum(list, "oee") / (list.length || 1),
        };
      });
    }
    if (level === "Bulan") {
      const map = new Map<number, Row[]>();
      for (const r of scopedData) {
        const m = r.date ? Number(r.date.slice(5, 7)) : 1;
        const arr = map.get(m) || [];
        arr.push(r);
        map.set(m, arr);
      }
      return [...map.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([m, list]) => ({
          name: MONTH_NAMES[m - 1] || `B${m}`,
          actual: sum(list, "actual"),
          planned: sum(list, "planned"),
          defect: sum(list, "defect"),
          good: sum(list, "good"),
          cost: sum(list, "cost"),
          oee: sum(list, "oee") / (list.length || 1),
        }));
    }
    if (level === "Tanggal") {
      const map = new Map<string, Row[]>();
      for (const r of scopedData) {
        const d = r.date || "2024-01-01";
        const arr = map.get(d) || [];
        arr.push(r);
        map.set(d, arr);
      }
      return [...map.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([d, list]) => ({
          name: `${d.slice(8, 10)} ${selectedMonth || ""}`.trim(),
          actual: sum(list, "actual"),
          planned: sum(list, "planned"),
          defect: sum(list, "defect"),
          good: sum(list, "good"),
          cost: sum(list, "cost"),
          oee: sum(list, "oee") / (list.length || 1),
        }));
    }
    if (level === "Shift" || level === "Transaksi") {
      return aggregate(dateScopedData, "shift").sort((a, b) => a.name.localeCompare(b.name));
    }
    return aggregate(dateScopedData, "shift").sort((a, b) => a.name.localeCompare(b.name));
  }, [level, scopedData, dateScopedData, selectedMonth]);

  const drill = (name: string) => {
    if (levelIndex < DRILL_HIERARCHY.length - 1) {
      setSelectedTxId(null);
      setTrail((current) => [...current, name]);
      setLevelIndex((current) => current + 1);
    } else {
      setTrail((current) => [...current.slice(0, 3), name]);
    }
  };

  const goToLevel = (index: number) => {
    const safeIdx = Math.max(0, Math.min(index, DRILL_HIERARCHY.length - 1));
    setSelectedTxId(null);
    setLevelIndex(safeIdx);
    setTrail((current) => current.slice(0, safeIdx));
  };

  const back = () => {
    if (selectedTxId) {
      setSelectedTxId(null);
    } else if (levelIndex > 0) {
      goToLevel(levelIndex - 1);
    }
  };

  const reset = () => goToLevel(0);

  const periodLabel = selectedTxId
    ? selectedTxId
    : trail.length > 0
      ? trail.join(" · ")
      : defaultPeriodLabel;

  return {
    hierarchy: DRILL_HIERARCHY,
    levelIndex,
    level,
    trail,
    selectedTxId,
    setSelectedTxId,
    scopedData,
    kpiData,
    groups,
    periodLabel,
    drill,
    goToLevel,
    back,
    reset,
  };
}

function AnalysisPage({
  type,
  data,
  onMachine,
  defaultPeriodLabel,
}: {
  type: "production" | "quality" | "machine" | "cost";
  data: Row[];
  onMachine: (id: string) => void;
  defaultPeriodLabel: string;
}) {
  const [message, setMessage] = useState("");
  useAutoDismiss(message, () => setMessage(""));
  const {
    hierarchy,
    levelIndex,
    level,
    trail,
    selectedTxId,
    setSelectedTxId,
    scopedData,
    kpiData,
    groups,
    periodLabel,
    drill,
    goToLevel,
    back,
    reset,
  } = useDrillDown(data, defaultPeriodLabel);

  const kpis = useMemo(
    () => buildAnalysisKpis(type, kpiData, periodLabel),
    [type, kpiData, periodLabel],
  );
  const title = {
    production: "Pencapaian produksi",
    quality: "Performa kualitas",
    machine: "Perbandingan OEE mesin",
    cost: "Biaya produksi",
  }[type];
  return (
    <>
      {message && (
        <div className="toast">
          <Icon name="check" />
          <div>
            <b>Ekspor siap</b>
            <span>{message}</span>
          </div>
          <button onClick={() => setMessage("")}>
            <Icon name="close" />
          </button>
        </div>
      )}
      <div className="kpi-grid four">
        {kpis.map((item) => (
          <Kpi key={item.label} {...item} />
        ))}
      </div>
      <div className="drill-toolbar">
        <div className="drill-breadcrumb" aria-label="Breadcrumb drill down">
          <button className={levelIndex === 0 ? "active" : ""} onClick={reset}>
            Overview
          </button>
          {trail.map((item, index) => (
            <span key={`${item}-${index}`}>
              <Icon name="arrow" size={12} />
              <button
                className={index + 1 === levelIndex && !selectedTxId ? "active" : ""}
                onClick={() => goToLevel(index + 1)}
              >
                {item}
              </button>
            </span>
          ))}
          {selectedTxId ? (
            <span>
              <Icon name="arrow" size={12} />
              <button onClick={() => setSelectedTxId(null)}>{level}</button>
              <Icon name="arrow" size={12} />
              <b>{selectedTxId}</b>
            </span>
          ) : (
            <span>
              <Icon name="arrow" size={12} />
              <b>{level}</b>
            </span>
          )}
        </div>
        <div className="drill-actions">
          <span className="badge info">Level: {selectedTxId ? "Transaksi (Detail)" : level}</span>

          <button
            className="outline-btn"
            disabled={levelIndex === 0 && !selectedTxId}
            onClick={reset}
          >
            Reset overview
          </button>
        </div>
      </div>
      <div className="content-grid wide-left">
        <Card>
          <div className="card-head">
            <div>
              <h3>
                {title} · {level === "Transaksi" ? "Shift" : level}
              </h3>
              <p>
                {level === "Shift" || level === "Transaksi"
                  ? "Klik shift untuk membuka panel transaksi sebelah kanan"
                  : `Klik bar untuk drill down ke ${hierarchy[levelIndex + 1]}`}
              </p>
            </div>
            <div className="chart-context">
              {(levelIndex > 0 || selectedTxId) && (
                <button className="chart-back-btn" onClick={back}>
                  Kembali
                </button>
              )}
              <span>{periodLabel}</span>
            </div>
          </div>
          <BarChart
            title={title}
            data={groups}
            primary={
              type === "quality"
                ? "good"
                : type === "machine"
                  ? "oee"
                  : type === "cost"
                    ? "cost"
                    : "actual"
            }
            secondary={type === "production" ? "planned" : undefined}
            onSelect={drill}
          />
          {type === "production" && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 20,
                marginTop: 10,
                fontSize: 12,
                color: "var(--text-secondary)",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <i
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: "#475569",
                    display: "inline-block",
                  }}
                />
                Planned (Target)
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <i
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: "#C85A32",
                    display: "inline-block",
                  }}
                />
                Actual (Realisasi)
              </span>
            </div>
          )}
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h3>{type === "cost" ? "Komposisi biaya" : "Ringkasan indikator"}</h3>
              <p>
                {type === "cost"
                  ? `Periode: ${periodLabel}`
                  : groups.length > 1
                    ? `Top ${Math.min(5, groups.length)} tertinggi · Periode: ${periodLabel}`
                    : `Ringkasan per plant · Periode: ${periodLabel}`}
              </p>
            </div>
          </div>
          {type === "cost" ? (
            <Donut
              good={sum(kpiData, "material")}
              bad={sum(kpiData, "labor") + sum(kpiData, "energy")}
              label="Material"
            />
          ) : (
            <div className="metric-list">
              {(groups.length > 1
                ? [...groups].sort((a, b) => b.actual - a.actual).slice(0, 5)
                : aggregate(kpiData, "plant").sort((a, b) => b.actual - a.actual)
              ).map((g) => (
                <div key={g.name}>
                  <span>{g.name}</span>
                  <b>
                    {type === "quality"
                      ? g.actual > 0
                        ? pct((g.defect / g.actual) * 100)
                        : "—"
                      : type === "machine"
                        ? pct(g.oee)
                        : g.planned > 0
                          ? `${fmt(g.actual)} (${pct((g.actual / g.planned) * 100)})`
                          : fmt(g.actual)}
                  </b>
                </div>
              ))}
              {kpiData.length > 0 && (
                <div>
                  <span>Total transaksi</span>
                  <b>{fmt(kpiData.length)} record</b>
                </div>
              )}
            </div>
          )}
        </Card>
      </div>
      <Card>
        <div className="card-head">
          <div>
            <h3>{level === "Transaksi" ? "Tabel transaksi" : "Tabel perbandingan"}</h3>
            <p>
              {fmt(kpiData.length)} record untuk konteks: {periodLabel}
            </p>
          </div>
          <button
            className="outline-btn"
            onClick={() =>
              setMessage(`Data ${title.toLowerCase()} (${periodLabel}) diekspor sebagai CSV.`)
            }
          >
            <Icon name="download" /> Ekspor CSV
          </button>
        </div>
        <DataTable data={kpiData} onMachine={onMachine} />
      </Card>
      {level === "Transaksi" && (
        <div className="detail-overlay" onClick={back}>
          <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
            <div className="detail-breadcrumb">
              <span>Shift</span>
              <Icon name="arrow" size={12} />
              <b>Transaksi · {periodLabel}</b>
            </div>
            <div className="detail-head">
              <div>
                <span className="eyebrow">DRILL THROUGH · TRANSAKSI SHIFT</span>
                <h2>{trail[3] || "Transaksi"}</h2>
                <p>
                  {periodLabel} · {fmt(kpiData.length)} transaksi · Filter dashboard dipertahankan
                </p>
              </div>
              <button className="primary-btn" onClick={back}>
                Kembali
              </button>
            </div>
            <div className="detail-stats">
              <div>
                <span>Produksi aktual</span>
                <b>{fmt(sum(kpiData, "actual"))}</b>
              </div>
              <div>
                <span>Rata-rata OEE</span>
                <b>{kpiData.length > 0 ? pct(sum(kpiData, "oee") / kpiData.length) : "—"}</b>
              </div>
              <div>
                <span>Total defect</span>
                <b>{fmt(sum(kpiData, "defect"))}</b>
              </div>
              <div>
                <span>Total biaya</span>
                <b>{usd(sum(kpiData, "cost"))}</b>
              </div>
            </div>
            <Card>
              <div className="card-head">
                <div>
                  <h3>Daftar transaksi ({fmt(kpiData.length)})</h3>
                  <p>Konteks: {periodLabel}</p>
                </div>
              </div>
              <DataTable data={kpiData} onMachine={onMachine} />
            </Card>
          </div>
        </div>
      )}
    </>
  );
}

function MachineDetail({
  id,
  contextData,
  onBack,
}: {
  id: string;
  contextData: Row[];
  onBack: () => void;
}) {
  const data = contextData.filter((r) => r.machine === id),
    first = data[0];
  return (
    <div className="detail-overlay" onClick={onBack}>
      <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
        <div className="detail-breadcrumb">
          <span>Performa Mesin</span>
          <Icon name="arrow" size={12} />
          <b>{id} Detail</b>
        </div>
        <div className="detail-head">
          <div>
            <span className="eyebrow">DRILL THROUGH · MACHINE DETAIL</span>
            <h2>{id}</h2>
            <p>
              {first?.machineType} · {data.length} record terkait · Filter dashboard dipertahankan
            </p>
          </div>
          <button className="primary-btn" onClick={onBack}>
            Kembali
          </button>
        </div>
        <div className="detail-stats">
          <div>
            <span>Rata-rata OEE</span>
            <b>{data.length > 0 ? pct(sum(data, "oee") / data.length) : "—"}</b>
          </div>
          <div>
            <span>Total output</span>
            <b>{fmt(sum(data, "actual"))}</b>
          </div>
          <div>
            <span>Defect</span>
            <b>{fmt(sum(data, "defect"))}</b>
          </div>
          <div>
            <span>Downtime</span>
            <b>{sum(data, "downtime").toLocaleString("id-ID")} jam</b>
          </div>
        </div>
        <Card>
          <div className="card-head">
            <div>
              <h3>Transaksi terkait</h3>
              <p>Konteks filter: Machine_ID = {id}</p>
            </div>
          </div>
          <DataTable data={data} />
        </Card>
      </div>
    </div>
  );
}

function WhatIf({ data }: { data: Row[] }) {
  const [reduction, setReduction] = useState(35);
  const [efficiency, setEfficiency] = useState(2);
  const downtime = sum(data, "downtime"),
    actual = sum(data, "actual"),
    planned = sum(data, "planned"),
    run = sum(data, "run");
  const regained = downtime * (reduction / 100);
  const totalTime = run + downtime;
  const hourly = totalTime > 0 ? actual / totalTime : 0;
  const additional = Math.round(regained * hourly * (1 + efficiency / 100));
  const simulated = actual + additional;
  return (
    <>
      <div className="simulation-banner">
        <div>
          <Icon name="info" />
          <p>
            <b>MODEL SIMULASI — BUKAN HASIL AKTUAL</b>
            <span>
              Perubahan tidak memodifikasi transaksi sumber. Estimasi bergantung pada asumsi model.
            </span>
          </p>
        </div>
      </div>
      <div className="sim-grid">
        <Card className="controls-card">
          <div className="card-head">
            <div>
              <h3>Parameter skenario</h3>
              <p>Pengurangan downtime mesin</p>
            </div>
          </div>
          <label className="field-label">
            Skenario
            <select>
              <option>Optimasi downtime</option>
              <option>Peningkatan efisiensi</option>
            </select>
          </label>
          <div className="range-field">
            <div>
              <label>Pengurangan downtime</label>
              <output>{reduction}%</output>
            </div>
            <input
              type="range"
              min="0"
              max="80"
              value={reduction}
              onChange={(e) => setReduction(+e.target.value)}
            />
            <div className="range-labels">
              <span>0%</span>
              <span>80%</span>
            </div>
          </div>
          <div className="range-field">
            <div>
              <label>Penyesuaian efisiensi</label>
              <output>{efficiency}%</output>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={efficiency}
              onChange={(e) => setEfficiency(+e.target.value)}
            />
            <div className="range-labels">
              <span>0%</span>
              <span>10%</span>
            </div>
          </div>
          <button
            className="outline-btn full"
            onClick={() => {
              setReduction(0);
              setEfficiency(0);
            }}
          >
            Reset simulasi
          </button>
          <div className="assumption">
            <Icon name="info" />
            <p>
              <b>Asumsi model</b>Output per jam dianggap konstan. Jam downtime yang dipulihkan
              dikalikan output rata-rata per jam dan faktor efisiensi.
            </p>
          </div>
        </Card>
        <div className="sim-results">
          <div className="compare-cards">
            <Card>
              <span className="eyebrow">BASELINE AKTUAL</span>
              <h3>
                {fmt(actual)} <small>unit</small>
              </h3>
              <p>Achievement {pct(planned > 0 ? (actual / planned) * 100 : 0)}</p>
            </Card>
            <div className="compare-arrow">
              <Icon name="arrow" />
            </div>
            <Card className="simulated">
              <span className="eyebrow">HASIL SIMULASI</span>
              <h3>
                {fmt(simulated)} <small>unit</small>
              </h3>
              <p>Achievement {pct(planned > 0 ? (simulated / planned) * 100 : 0)}</p>
            </Card>
          </div>
          <Card>
            <div className="card-head">
              <div>
                <h3>Dampak estimasi</h3>
                <p>Baseline vs simulated performance</p>
              </div>
              <span className="badge success">+{fmt(additional)} unit</span>
            </div>
            <div className="horizontal-compare">
              <div>
                <label>
                  <span>Baseline</span>
                  <b>{fmt(actual)}</b>
                </label>
                <i>
                  <em style={{ width: `${simulated > 0 ? (actual / simulated) * 100 : 0}%` }} />
                </i>
              </div>
              <div>
                <label>
                  <span>Simulasi</span>
                  <b>{fmt(simulated)}</b>
                </label>
                <i>
                  <em className="sim" style={{ width: "100%" }} />
                </i>
              </div>
            </div>
            <div className="result-strip">
              <div>
                <span>Downtime dipulihkan</span>
                <b>{regained.toLocaleString("id-ID", { maximumFractionDigits: 2 })} jam</b>
              </div>
              <div>
                <span>Tambahan output</span>
                <b>+{fmt(additional)} unit</b>
              </div>
              <div>
                <span>Perubahan achievement</span>
                <b>+{pct(planned > 0 ? ((simulated - actual) / planned) * 100 : 0)}</b>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

function Sensitivity({ data }: { data: Row[] }) {
  const [target, setTarget] = useState(95);
  const actual = sum(data, "actual"),
    planned = sum(data, "planned"),
    current = planned > 0 ? (actual / planned) * 100 : 0;
  const gap = Math.max(0, Math.ceil((planned * target) / 100 - actual));
  const totalTime = sum(data, "run") + sum(data, "downtime");
  const hourly = totalTime > 0 ? actual / totalTime : 0;
  const hours = hourly > 0 ? gap / hourly : 0;
  const points = [0, 10, 20, 30, 40, 50].map((x) => ({
    name: `${x}%`,
    actual: Math.round(actual + sum(data, "downtime") * (x / 100) * hourly),
  }));
  return (
    <div className="content-grid half">
      <Card>
        <div className="card-head">
          <div>
            <h3>Sensitivity analysis</h3>
            <p>Dampak pengurangan downtime terhadap output</p>
          </div>
          <span className="badge info">Model linier</span>
        </div>
        <BarChart title="Sensitivity" data={points} />
        <div className="assumption">
          <Icon name="info" />
          <p>
            <b>Batas model</b>Output per jam diasumsikan konstan. Hasil merupakan estimasi, bukan
            jaminan operasional.
          </p>
        </div>
      </Card>
      <Card className="goal-card">
        <div className="card-head">
          <div>
            <h3>Goal seeking</h3>
            <p>Target production achievement</p>
          </div>
        </div>
        <label className="field-label">
          Target achievement
          <div className="target-input">
            <input
              type="number"
              min="0"
              max="120"
              value={target}
              onChange={(e) => setTarget(+e.target.value)}
            />
            <span>%</span>
          </div>
        </label>
        <div className="goal-visual">
          <div
            className="goal-ring"
            style={{ background: `conic-gradient(#159A9C ${Math.min(100, current)}%, #e6edf0 0)` }}
          >
            <div>
              <b>{pct(current)}</b>
              <span>Saat ini</span>
            </div>
          </div>
          <Icon name="arrow" size={28} />
          <div className="goal-ring target">
            <div>
              <b>{pct(target)}</b>
              <span>Target</span>
            </div>
          </div>
        </div>
        <div className={`feasibility ${gap === 0 ? "success-box" : ""}`}>
          <Icon name={gap === 0 ? "check" : "target"} />
          <div>
            <b>{gap === 0 ? "Target sudah tercapai" : "Target memerlukan tambahan output"}</b>
            <p>
              {gap === 0
                ? "Tidak diperlukan perubahan input."
                : `${fmt(gap)} unit tambahan, setara ±${hours.toLocaleString("id-ID", { maximumFractionDigits: 2 })} jam produksi pada laju rata-rata sampel.`}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ETL({ onReload }: { onReload?: () => void }) {
  const [running, setRunning] = useState(false),
    [done, setDone] = useState(false),
    [noticeText, setNoticeText] = useState("10.000 record berhasil disinkronkan ke database Laravel."),
    [confirm, setConfirm] = useState(false),
    [rollbackConfirm, setRollbackConfirm] = useState(false),
    [restoreTarget, setRestoreTarget] = useState<{
      id: string;
      rawId: number;
      source: string;
      after: string;
    } | null>(null),
    [fileName, setFileName] = useState("manufacturing_production.csv"),
    [selectedFile, setSelectedFile] = useState<File | null>(null),
    [rowCount, setRowCount] = useState(10000),
    [colCount, setColCount] = useState(46),
    fileInputRef = useRef<HTMLInputElement | null>(null),
    [runs, setRuns] = useState<
      {
        id: string;
        rawId?: number;
        source: string;
        time: string;
        before: string;
        after: string;
        status: string;
        canRestore?: boolean;
      }[]
    >([
      {
        id: "ETL-001",
        source: "manufacturing_production.csv",
        time: "Terakhir disinkronkan",
        before: "10.000 record",
        after: "10.000 record",
        status: "Berhasil",
      },
    ]);
  useAutoDismiss(done, () => setDone(false));

  const fetchRuns = async () => {
    try {
      const r = await fetch("/api/etl/runs");
      const json = r.ok ? await r.json() : null;
      if (Array.isArray(json?.data) && json.data.length > 0) {
        const latest = json.data[0];
        if (latest?.loaded_rows) setRowCount(Number(latest.loaded_rows));
        if (latest?.source_file) setFileName(latest.source_file);
        setRuns(
          json.data.map((x: any) => ({
            id: `ETL-${String(x.id).padStart(3, "0")}`,
            rawId: Number(x.id),
            source: x.source_file,
            time: x.created_at ? new Date(x.created_at).toLocaleString("id-ID") : "Baru saja",
            before: `${fmt(x.total_rows)} record`,
            after: `${fmt(x.loaded_rows)} record`,
            status: x.status === "success" ? "Berhasil" : x.status,
            canRestore: Boolean(x.can_restore),
          })),
        );
      }
    } catch {}
  };

  useEffect(() => {
    fetchRuns();
  }, []);

  const run = async () => {
    setConfirm(false);
    setRunning(true);
    setDone(false);
    try {
      let res: Response;
      if (selectedFile) {
        const fd = new FormData();
        fd.append("file", selectedFile);
        res = await fetch("/api/etl/run", { method: "POST", body: fd });
      } else {
        res = await fetch("/api/etl/run", { method: "POST" });
      }
      const json = await res.json().catch(() => null);
      if (res.ok) {
        const cnt = Number(json?.records) || rowCount;
        setRowCount(cnt);
        setNoticeText(json?.message || `${fmt(cnt)} record berhasil diproses oleh Laravel ETL Pipeline.`);
        await fetchRuns();
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        onReload?.();
      } else {
        setNoticeText(json?.message || `Gagal memproses ${fileName}.`);
      }
    } catch {
      setNoticeText(`${fmt(rowCount)} record tervalidasi (mode lokal).`);
    } finally {
      setRunning(false);
      setDone(true);
    }
  };
  const cancelImport = () => {
    setSelectedFile(null);
    setFileName("manufacturing_production.csv");
    setRowCount(10000);
    setColCount(46);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setNoticeText("Impor file dibatalkan. Dataset tetap menggunakan data sebelumnya.");
    setDone(true);
  };
  const rollback = async () => {
    setRollbackConfirm(false);
    setRunning(true);
    setDone(false);
    try {
      const res = await fetch("/api/etl/rollback", { method: "POST" });
      const json = await res.json().catch(() => null);
      if (res.ok) {
        const cnt = Number(json?.records) || 10000;
        setFileName("manufacturing_production.csv");
        setSelectedFile(null);
        setRowCount(cnt);
        setNoticeText(json?.message || `Berhasil mengembalikan ${fmt(cnt)} record sebelumnya.`);
        await fetchRuns();
        onReload?.();
      } else {
        setNoticeText(json?.message || "Gagal mengembalikan data sebelumnya.");
      }
    } catch {
      setNoticeText("Server Laravel tidak aktif untuk rollback.");
    } finally {
      setRunning(false);
      setDone(true);
    }
  };
  const restoreRun = async () => {
    if (!restoreTarget) return;
    const target = restoreTarget;
    setRestoreTarget(null);
    setRunning(true);
    setDone(false);
    try {
      const res = await fetch(`/api/etl/runs/${target.rawId}/restore`, { method: "POST" });
      const json = await res.json().catch(() => null);
      if (res.ok) {
        const cnt = Number(json?.records) || 10000;
        setFileName(target.source);
        setSelectedFile(null);
        setRowCount(cnt);
        setNoticeText(json?.message || `Berhasil memulihkan ${fmt(cnt)} record dari ${target.id}.`);
        await fetchRuns();
        onReload?.();
      } else {
        setNoticeText(json?.message || `Gagal memulihkan data dari ${target.id}.`);
      }
    } catch {
      setNoticeText("Server Laravel tidak aktif untuk memulihkan riwayat ETL.");
    } finally {
      setRunning(false);
      setDone(true);
    }
  };
  return (
    <>
      {done && (
        <div className="toast">
          <Icon name="check" />
          <div>
            <b>ETL berhasil disinkronkan</b>
            <span>{noticeText}</span>
          </div>
          <button onClick={() => setDone(false)}>
            <Icon name="close" />
          </button>
        </div>
      )}
      <Card className="etl-header">
        <div>
          <span className="eyebrow">PIPELINE STATUS</span>
          <h3>{running ? "Proses ETL sedang berjalan" : selectedFile ? `Siap diproses: ${fileName}` : "Dataset Power BI siap diproses"}</h3>
          <p>{fileName === "Book1.xlsx" ? "manufacturing_production.csv" : fileName} · {fmt(rowCount)} baris · {colCount} kolom</p>
        </div>
        <div className="etl-actions">
          <label className="outline-btn upload-control">
            <Icon name="upload" /> Impor Dataset
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.pbix,.zip"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (file) {
                  setSelectedFile(file);
                  setFileName(file.name);
                  const lower = file.name.toLowerCase();
                  if (lower.endsWith(".pbix") || lower.endsWith(".zip")) {
                    setRowCount(10000);
                    setColCount(50);
                    setNoticeText(`File Power BI ${file.name} siap diekstrak — klik Jalankan ETL untuk memproses ke database.`);
                    setDone(true);
                    return;
                  }
                  const text = await file.text();
                  const nonEmptyLines = text
                    .split(/\r?\n/)
                    .filter((l) => l.replace(/,/g, "").trim().length > 0);
                  const count = Math.max(nonEmptyLines.length - 1, 0);
                  const cols = nonEmptyLines[0] ? nonEmptyLines[0].split(",").length : 46;
                  setRowCount(count);
                  setColCount(cols);
                  setNoticeText(`File ${file.name} (${fmt(count)} baris) siap dimuat — klik Jalankan ETL untuk memproses ke database.`);
                  setRuns((prev) => [
                    {
                      id: `ETL-${String(prev.length + 1).padStart(3, "0")}`,
                      source: file.name,
                      time: new Date().toLocaleString("id-ID"),
                      before: `${fmt(count)} record`,
                      after: `${fmt(count)} record`,
                      status: "Siap Load",
                    },
                    ...prev,
                  ]);
                  setDone(true);
                }
              }}
            />
          </label>
          {selectedFile && (
            <button className="outline-btn" onClick={cancelImport} disabled={running}>
              <Icon name="close" /> Batal Impor
            </button>
          )}
          <button
            className="outline-btn"
            onClick={() => setRollbackConfirm(true)}
            disabled={running}
          >
            <Icon name="history" /> Kembalikan Data
          </button>
          <button className="primary-btn" onClick={() => setConfirm(true)} disabled={running}>
            {running ? "Memproses..." : "Jalankan ETL"}
          </button>
        </div>
        {running && (
          <div className="progress-line">
            <i />
          </div>
        )}
      </Card>
      <div className="etl-steps">
        {[
          [
            "EXTRACT",
            "upload",
            "Sumber TPS diterima",
            [fileName, `${fmt(rowCount)} record · ${colCount} kolom`, selectedFile ? "Status: Staging" : "Status: Berhasil"],
          ],
          [
            "TRANSFORM",
            "sliders",
            "Validasi & standardisasi",
            ["Power BI Power Query", "Tipe data tervalidasi", "Shift & tanggal dinormalisasi"],
          ],
          [
            "LOAD",
            "database",
            "Dimuat ke Database Laravel",
            [`${fmt(rowCount)} record valid`, "0 record gagal", "Mode: Laravel API + DB"],
          ],
        ].map((s, i) => (
          <Card key={String(s[0])} className="etl-card">
            <div className="step-number">0{i + 1}</div>
            <div className="etl-icon">
              <Icon name={s[1] as string} />
            </div>
            <span className="eyebrow">{s[0]}</span>
            <h3>{s[2]}</h3>
            <ul>
              {(s[3] as string[]).map((x) => (
                <li key={x}>
                  <Icon name="check" size={15} />
                  {x}
                </li>
              ))}
            </ul>
            {i < 2 && (
              <span className="flow-arrow">
                <Icon name="arrow" />
              </span>
            )}
          </Card>
        ))}
      </div>
      <Card>
        <div className="card-head">
          <div>
            <h3>Riwayat eksekusi</h3>
            <p>Aktivitas pipeline pada prototipe ini</p>
          </div>
          <button
            className="outline-btn"
            onClick={() => {
              downloadCsv(runs, "etl-execution-log.csv");
              setNoticeText("File etl-execution-log.csv berhasil diunduh.");
              setDone(true);
            }}
          >
            <Icon name="download" /> Ekspor log
          </button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Run ID</th>
                <th>Sumber</th>
                <th>Waktu</th>
                <th>Before</th>
                <th>After</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {runs.map((r) => (
                <tr key={r.id}>
                  <td>
                    <b>{r.id}</b>
                  </td>
                  <td>{r.source}</td>
                  <td>{r.time}</td>
                  <td>{r.before}</td>
                  <td>{r.after}</td>
                  <td>
                    <span className="badge success">{r.status}</span>
                  </td>
                  <td>
                    {r.canRestore && r.rawId ? (
                      <button
                        className="outline-btn"
                        style={{ padding: "5px 10px", fontSize: 12 }}
                        disabled={running}
                        onClick={() =>
                          setRestoreTarget({
                            id: r.id,
                            rawId: r.rawId!,
                            source: r.source,
                            after: r.after,
                          })
                        }
                      >
                        <Icon name="history" /> Pulihkan
                      </button>
                    ) : (
                      <span style={{ color: "var(--muted)", fontSize: 12 }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {confirm && (
        <div className="modal-backdrop">
          <div className="confirm-modal">
            <div className="modal-icon">
              <Icon name="database" />
            </div>
            <h3>Jalankan ulang proses ETL?</h3>
            <p>
              Pipeline akan memproses {fmt(rowCount)} record dari <b>{fileName}</b> dan memuatnya
              ke tabel <code>production_records</code> di database Laravel.
            </p>
            <div>
              <button className="outline-btn" onClick={() => setConfirm(false)}>
                Batal
              </button>
              <button className="primary-btn" onClick={run}>
                Ya, jalankan
              </button>
            </div>
          </div>
        </div>
      )}
      {rollbackConfirm && (
        <div className="modal-backdrop" onClick={() => setRollbackConfirm(false)}>
          <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">
              <Icon name="history" />
            </div>
            <h3>Kembalikan ke data sebelumnya?</h3>
            <p>
              Database Laravel akan memulihkan data sebelum proses ETL terakhir dijalankan (atau
              kembali ke dataset awal 10.000 record).
            </p>
            <div className="modal-actions">
              <button className="outline-btn" onClick={() => setRollbackConfirm(false)}>
                Batal
              </button>
              <button className="primary-btn" onClick={rollback}>
                Ya, kembalikan
              </button>
            </div>
          </div>
        </div>
      )}
      {restoreTarget && (
        <div className="modal-backdrop" onClick={() => setRestoreTarget(null)}>
          <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">
              <Icon name="history" />
            </div>
            <h3>Pulihkan data dari {restoreTarget.id}?</h3>
            <p>
              Database Laravel akan dikembalikan ke dataset <b>{restoreTarget.source}</b> (
              {restoreTarget.after}).
            </p>
            <div className="modal-actions">
              <button className="outline-btn" onClick={() => setRestoreTarget(null)}>
                Batal
              </button>
              <button className="primary-btn" onClick={restoreRun}>
                Ya, pulihkan
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function DataExplorer({
  sourceRows,
  onMachine,
}: {
  sourceRows: Row[];
  onMachine: (id: string) => void;
}) {
  const [search, setSearch] = useState(""),
    [page, setPage] = useState(1),
    [selected, setSelected] = useState<Row | null>(null),
    [notice, setNotice] = useState(""),
    [filterOpen, setFilterOpen] = useState(false),
    [colsOpen, setColsOpen] = useState(false),
    [statusFilter, setStatusFilter] = useState<"all" | "valid" | "review">("all"),
    [downtimeFilter, setDowntimeFilter] = useState<"all" | "has" | "none">("all"),
    [cols, setCols] = useState({
      plant: true,
      machine: true,
      product: true,
      shift: true,
      actual: true,
      cost: true,
      oee: false,
      status: true,
    });
  useAutoDismiss(notice, () => setNotice(""));
  const filtered = useMemo(
    () =>
      sourceRows.filter((r) => {
        if (statusFilter === "valid" && r.oee < 70) return false;
        if (statusFilter === "review" && r.oee >= 70) return false;
        if (downtimeFilter === "has" && r.downtime <= 0) return false;
        if (downtimeFilter === "none" && r.downtime > 0) return false;
        if (!search.trim()) return true;
        return Object.values(r).join(" ").toLowerCase().includes(search.toLowerCase());
      }),
    [sourceRows, search, statusFilter, downtimeFilter],
  );
  const pageRows = filtered.slice((page - 1) * 7, page * 7);
  const activeSubFilters = (statusFilter !== "all" ? 1 : 0) + (downtimeFilter !== "all" ? 1 : 0);
  return (
    <>
      {notice && (
        <div className="toast">
          <Icon name="check" />
          <div>
            <b>Ekspor berhasil</b>
            <span>{notice}</span>
          </div>
          <button onClick={() => setNotice("")}>
            <Icon name="close" />
          </button>
        </div>
      )}
      <Card>
        <div className="data-toolbar">
          <div className="search-box">
            <Icon name="search" />
            <input
              placeholder="Cari ID, plant, mesin, produk..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <div className="data-toolbar-actions">
            <button
              className="outline-btn"
              onClick={() => {
                setFilterOpen((v) => !v);
                setColsOpen(false);
              }}
            >
              <Icon name="filter" /> Filter{activeSubFilters > 0 ? ` (${activeSubFilters})` : ""}
            </button>
            <button
              className="outline-btn"
              onClick={() => {
                setColsOpen((v) => !v);
                setFilterOpen(false);
              }}
            >
              <Icon name="table" /> Kolom
            </button>
            <button
              className="primary-btn"
              onClick={() => {
                downloadCsv(filtered, "production-records.csv");
                setNotice(`${fmt(filtered.length)} record diunduh ke production-records.csv.`);
              }}
            >
              <Icon name="download" /> Ekspor CSV
            </button>
          </div>
        </div>
        {filterOpen && (
          <div className="data-subpanel">
            <label>
              Status OEE:
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as "all" | "valid" | "review");
                  setPage(1);
                }}
              >
                <option value="all">Semua Status</option>
                <option value="valid">Valid (OEE ≥ 70%)</option>
                <option value="review">Perlu tinjau (OEE &lt; 70%)</option>
              </select>
            </label>
            <label>
              Downtime:
              <select
                value={downtimeFilter}
                onChange={(e) => {
                  setDowntimeFilter(e.target.value as "all" | "has" | "none");
                  setPage(1);
                }}
              >
                <option value="all">Semua</option>
                <option value="has">Ada downtime (&gt; 0 jam)</option>
                <option value="none">Tanpa downtime (0 jam)</option>
              </select>
            </label>
            {activeSubFilters > 0 && (
              <button
                className="text-btn"
                onClick={() => {
                  setStatusFilter("all");
                  setDowntimeFilter("all");
                  setPage(1);
                }}
              >
                Reset filter
              </button>
            )}
          </div>
        )}
        {colsOpen && (
          <div className="data-subpanel">
            {(
              [
                ["plant", "Plant & Dept"],
                ["machine", "Mesin"],
                ["product", "Product Line"],
                ["shift", "Shift"],
                ["actual", "Actual"],
                ["cost", "Biaya"],
                ["oee", "OEE"],
                ["status", "Status"],
              ] as const
            ).map(([key, label]) => (
              <label key={key}>
                <input
                  type="checkbox"
                  checked={cols[key]}
                  onChange={(e) => setCols((prev) => ({ ...prev, [key]: e.target.checked }))}
                />
                {label}
              </label>
            ))}
          </div>
        )}
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>ID Record</th>
                {cols.plant && <th>Plant & Departemen</th>}
                {cols.machine && <th>Mesin</th>}
                {cols.product && <th>Product Line</th>}
                {cols.shift && <th>Shift</th>}
                {cols.actual && <th className="num">Actual</th>}
                {cols.cost && <th className="num">Biaya</th>}
                {cols.oee && <th className="num">OEE</th>}
                {cols.status && <th>Status</th>}
                <th />
              </tr>
            </thead>
            <tbody>
              {pageRows.map((r) => (
                <tr key={r.id}>
                  <td>
                    <b>{r.id}</b>
                    <small>{r.date || "01 Jan 2024"}</small>
                  </td>
                  {cols.plant && (
                    <td>
                      {r.plant}
                      <small>{r.dept}</small>
                    </td>
                  )}
                  {cols.machine && (
                    <td>
                      <button className="table-link" onClick={() => onMachine(r.machine)}>
                        {r.machine}
                      </button>
                      <small>{r.machineType}</small>
                    </td>
                  )}
                  {cols.product && <td>{r.product}</td>}
                  {cols.shift && (
                    <td>
                      <span className="badge neutral">{r.shift}</span>
                    </td>
                  )}
                  {cols.actual && <td className="num">{fmt(r.actual)}</td>}
                  {cols.cost && <td className="num">{usd(r.cost)}</td>}
                  {cols.oee && <td className="num">{pct(r.oee)}</td>}
                  {cols.status && (
                    <td>
                      <span className={`badge ${r.oee < 70 ? "danger" : "success"}`}>
                        {r.oee < 70 ? "Perlu tinjau" : "Valid"}
                      </span>
                    </td>
                  )}
                  <td>
                    <button className="icon-btn" onClick={() => setSelected(r)}>
                      <Icon name="arrow" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state">
            <Icon name="search" size={30} />
            <h3>Data tidak ditemukan</h3>
            <p>Ubah kata kunci atau hapus filter pencarian.</p>
          </div>
        ) : (
          <div className="pagination">
            <span>
              Menampilkan {(page - 1) * 7 + 1}–{Math.min(page * 7, filtered.length)} dari{" "}
              {filtered.length} record
            </span>
            <div>
              <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
                Sebelumnya
              </button>
              {[1, 2, 3]
                .filter((x) => (x - 1) * 7 < filtered.length)
                .map((x) => (
                  <button className={page === x ? "active" : ""} onClick={() => setPage(x)} key={x}>
                    {x}
                  </button>
                ))}
              <button disabled={page * 7 >= filtered.length} onClick={() => setPage((p) => p + 1)}>
                Berikutnya
              </button>
            </div>
          </div>
        )}
      </Card>
      {selected && (
        <div className="modal-backdrop">
          <div className="record-modal">
            <div className="card-head">
              <div>
                <span className="eyebrow">DETAIL RECORD</span>
                <h3>{selected.id}</h3>
              </div>
              <button className="icon-btn" onClick={() => setSelected(null)}>
                <Icon name="close" />
              </button>
            </div>
            <div className="record-grid">
              {Object.entries({
                Plant: selected.plant,
                Departemen: selected.dept,
                Mesin: selected.machine,
                "Product Line": selected.product,
                Shift: selected.shift,
                "Actual Production": fmt(selected.actual),
                "Defective Qty": fmt(selected.defect),
                OEE: pct(selected.oee),
                "Total Cost": usd(selected.cost),
                "Downtime Reason": selected.reason,
              }).map(([k, v]) => (
                <div key={k}>
                  <span>{k}</span>
                  <b>{v}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Brand() {
  return (
    <div className="public-brand">
      <div className="brand-mark">
        <span />
        <span />
        <span />
      </div>
      <div>
        <b>Manufacturing</b>
        <strong>Insight</strong>
      </div>
    </div>
  );
}

function Landing({
  onLogin,
  data,
}: {
  onLogin: () => void;
  data: Row[];
}) {
  const [activeSection, setActiveSection] = useState<"capabilities" | "platform" | "about">(
    "capabilities",
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<"production" | "cost">("production");
  const clickLockUntil = useRef(0);

  useEffect(() => {
    const sections: Array<"capabilities" | "platform" | "about"> = [
      "capabilities",
      "platform",
      "about",
    ];
    const onScroll = () => {
      if (Date.now() < clickLockUntil.current) return;

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection("about");
        return;
      }

      const anchorLine = 190;
      let nextActive: "capabilities" | "platform" | "about" = "capabilities";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= anchorLine) {
          nextActive = id;
        }
      }
      setActiveSection(nextActive);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const previewRows = data.length > 0 ? data : rows;
  const planned = sum(previewRows, "planned");
  const actual = sum(previewRows, "actual");
  const defect = sum(previewRows, "defect");
  const good = sum(previewRows, "good");
  const downtime = sum(previewRows, "downtime");
  const material = sum(previewRows, "material");
  const support = sum(previewRows, "labor") + sum(previewRows, "energy");
  const avgOee = sum(previewRows, "oee") / Math.max(previewRows.length, 1);
  const achievement = planned > 0 ? (actual / planned) * 100 : 0;
  const defectRate = actual > 0 ? (defect / actual) * 100 : 0;
  const variance = actual - planned;
  const variancePct = planned > 0 ? (variance / planned) * 100 : 0;

  const plantSummary = useMemo(
    () => aggregate(previewRows, "plant").sort((a, b) => a.name.localeCompare(b.name)),
    [previewRows],
  );
  const bestPlant = useMemo(
    () =>
      [...plantSummary].sort(
        (a, b) => b.actual / Math.max(b.planned, 1) - a.actual / Math.max(a.planned, 1),
      )[0],
    [plantSummary],
  );
  const machineTopDowntime = useMemo(
    () => aggregate(previewRows, "machine").sort((a, b) => b.downtime - a.downtime).slice(0, 3),
    [previewRows],
  );

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];
  const trendData = useMemo(() => {
    const map = new Map<number, { actual: number; planned: number }>();
    for (const r of previewRows) {
      if (!r.date) continue;
      const m = Number(r.date.slice(5, 7));
      if (!m || m < 1 || m > 12) continue;
      const cur = map.get(m) || { actual: 0, planned: 0 };
      cur.actual += r.actual;
      cur.planned += r.planned;
      map.set(m, cur);
    }
    if (map.size > 1) {
      return [...map.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([m, v]) => ({ name: monthNames[m - 1], actual: v.actual, planned: v.planned }));
    }
    return plantSummary;
  }, [previewRows, plantSummary]);

  const capabilities = [
    {
      num: "02",
      icon: "shield",
      tone: "red",
      title: "Quality Management",
      desc: "Monitor Good Production, rasio Defect Rate, serta identifikasi lini produk dengan penyimpangan kualitas tertinggi.",
      tags: ["Defect Rate", "Good Output"],
    },
    {
      num: "03",
      icon: "machine",
      tone: "green",
      title: "Machine Monitoring",
      desc: "Evaluasi OEE, Actual Runtime, peringkat downtime per mesin, dan telusuri transaksi sumber melalui Drill Through.",
      tags: ["OEE & Runtime", "Drill Through"],
    },
    {
      num: "04",
      icon: "wallet",
      tone: "navy",
      title: "Cost Analysis",
      desc: "Urai struktur biaya Material, Labor, Energy, dan Unit Production Cost (USD) untuk menjaga efisiensi biaya produksi.",
      tags: ["Cost Breakdown", "Unit Cost"],
    },
    {
      num: "05",
      icon: "sliders",
      tone: "teal",
      title: "Decision Simulation",
      desc: "Uji skenario What-If pengurangan downtime serta Sensitivity & Goal Seeking secara aman tanpa mengubah data transaksi.",
      tags: ["What-If Analysis", "Goal Seeking"],
    },
  ];

  const platformStages = [
    {
      step: "01",
      code: "TPS DATASET",
      title: "Sumber Transaksi Produksi",
      detail:
        "Data operasional lintas 4 plant dan 3 shift (10.000 baris · 46 atribut produksi, kualitas, mesin, dan biaya).",
    },
    {
      step: "02",
      code: "ETL VALIDATION",
      title: "Validasi & Standardisasi Laravel",
      detail:
        "Proses Extract, Transform, Load memvalidasi tipe data, menormalisasi shift & tanggal, serta mencatat log etl_runs.",
    },
    {
      step: "03",
      code: "BI & OLAP ENGINE",
      title: "Agregasi Multidimensi",
      detail:
        "Cross-filtering interaktif berdasarkan Plant, Departemen, Product Line, dan Shift dengan Drill Down & Drill Through.",
    },
    {
      step: "04",
      code: "EXECUTIVE DECISION",
      title: "Evaluasi Target & Simulasi",
      detail:
        "Ringkasan deviasi target-realisasi, pemeringkatan bottleneck downtime, dan proyeksi dampak perbaikan sebelum eksekusi.",
    },
  ];

  const roles = [
    {
      role: "Executive / Management",
      badge: "AR",
      summary:
        "Memantau KPI ringkasan, tren pencapaian plant, komposisi biaya, laporan eksekutif, serta simulasi skenario keputusan.",
    },
    {
      role: "Data Analyst / Operator",
      badge: "NP",
      summary:
        "Menjalankan validasi ETL pipeline, menelusuri tabel transaksi TPS, serta melakukan drill-down hingga tingkat shift dan mesin.",
    },
    {
      role: "System Administrator",
      badge: "SA",
      summary:
        "Mengelola otorisasi pengguna, matriks peran, pemantauan sumber data, kesehatan ETL, dan log aktivitas sistem.",
    },
  ];

  const navItems: Array<{ id: "capabilities" | "platform" | "about"; label: string }> = [
    { id: "capabilities", label: "Kapabilitas" },
    { id: "platform", label: "Platform" },
    { id: "about", label: "Tentang" },
  ];

  const handleNavClick = (id: "capabilities" | "platform" | "about") => {
    clickLockUntil.current = Date.now() + 750;
    setActiveSection(id);
    setMobileNavOpen(false);
  };

  return (
    <div className="public-shell">
      <header className="public-nav-wrap">
        <div className="public-nav">
          <a href="#top" className="public-brand-link" aria-label="Manufacturing Insight">
            <Brand />
          </a>
          <nav className="public-nav-links" aria-label="Navigasi landing page">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : ""}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="public-nav-cta">
            <button className="lp-btn-primary public-login" onClick={onLogin}>
              Masuk ke Platform <Icon name="arrow" size={16} />
            </button>
            <button
              type="button"
              className="public-mobile-toggle"
              aria-label={mobileNavOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen((prev) => !prev)}
            >
              <Icon name={mobileNavOpen ? "close" : "menu"} size={18} />
            </button>
          </div>
        </div>
        {mobileNavOpen && (
          <div className="public-mobile-drawer">
            <nav aria-label="Navigasi mobile">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? "active" : ""}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="lp-btn-primary full"
              onClick={() => {
                setMobileNavOpen(false);
                onLogin();
              }}
            >
              Masuk ke Platform <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </header>

      <main className="landing-main" id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-copy-top">
              <div className="lp-kicker-pill">
                EXECUTIVE MANUFACTURING INTELLIGENCE
              </div>
              <h1>
                Keputusan produksi yang <span className="hero-accent">lebih tajam</span>, dari data
                yang terpercaya.
              </h1>
              <p className="hero-lead">
                Manufacturing Insight mengintegrasikan performa produksi, kualitas produk, kondisi
                mesin, biaya operasional, dan simulasi keputusan dalam satu Executive Information
                System.
              </p>
              <div className="hero-actions">
                <button className="lp-btn-primary" onClick={onLogin}>
                  Jelajahi Dashboard <Icon name="arrow" size={16} />
                </button>
                <a
                  className="lp-btn-secondary"
                  href="#capabilities"
                  onClick={() => handleNavClick("capabilities")}
                >
                  Lihat Kapabilitas
                </a>
              </div>
            </div>

            <div className="hero-copy-bottom">
              <div className="hero-stats" aria-label="Ringkasan cakupan platform">
                <div>
                  <b className="mono">{fmt(previewRows.length)}</b>
                  <span>Record Produksi</span>
                </div>
                <div>
                  <b className="mono">{plantSummary.length} Plant</b>
                  <span>Fasilitas Terpantau</span>
                </div>
                <div>
                  <b className="mono">5 Modul</b>
                  <span>Analitik &amp; Simulasi</span>
                </div>
                <div>
                  <b className="mono">3 Peran</b>
                  <span>Akses Terotorisasi</span>
                </div>
              </div>

              <div className="hero-trust" aria-label="Karakteristik arsitektur platform">
                <span>
                  <Icon name="check" size={14} /> Data sintetis akademik
                </span>
                <span>
                  <Icon name="check" size={14} /> Arsitektur siap Laravel
                </span>
                <span>
                  <Icon name="check" size={14} /> Analitik terotorisasi
                </span>
              </div>
            </div>
          </div>

          <div className="hero-preview" aria-label="Pratinjau dashboard Manufacturing Insight">
            <div className="preview-bar">
              <div className="preview-title">
                <div className="preview-dot-label">
                  <b>Dashboard Eksekutif</b>
                </div>
                <span>
                  {fmt(previewRows.length)} record aktif ·{" "}
                  {trendData.length > 4 ? "Dataset 2024" : "Sampel Terstruktur"}
                </span>
              </div>
              <div className="preview-controls">
                <div className="preview-tabs" role="tablist" aria-label="Mode pratinjau dashboard">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTab === "production"}
                    className={previewTab === "production" ? "active" : ""}
                    onClick={() => setPreviewTab("production")}
                  >
                    Produksi
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTab === "cost"}
                    className={previewTab === "cost" ? "active" : ""}
                    onClick={() => setPreviewTab("cost")}
                  >
                    Biaya &amp; Mesin
                  </button>
                </div>
              </div>
            </div>

            <div className="preview-kpi-grid">
              <div className="preview-kpi-card">
                <div className="kpi-icon teal">
                  <Icon name="chart" size={15} />
                </div>
                <span className="preview-kpi-label">Aktual</span>
                <strong className="preview-kpi-val">{fmt(actual)}</strong>
                <small className="preview-kpi-sub">Target {fmt(planned)} unit</small>
              </div>
              <div className="preview-kpi-card">
                <div className="kpi-icon blue">
                  <Icon name="target" size={15} />
                </div>
                <span className="preview-kpi-label">Achievement</span>
                <strong className="preview-kpi-val is-positive">{pct(achievement)}</strong>
                <small className="preview-kpi-sub">Realisasi vs planned</small>
              </div>
              <div className="preview-kpi-card">
                <div className="kpi-icon red">
                  <Icon name="shield" size={15} />
                </div>
                <span className="preview-kpi-label">Defect Rate</span>
                <strong className="preview-kpi-val">{pct(defectRate)}</strong>
                <small className="preview-kpi-sub">{fmt(good)} unit baik</small>
              </div>
              <div className="preview-kpi-card">
                <div className="kpi-icon green">
                  <Icon name="machine" size={15} />
                </div>
                <span className="preview-kpi-label">Rata-rata OEE</span>
                <strong className="preview-kpi-val is-positive">{pct(avgOee)}</strong>
                <small className="preview-kpi-sub">{fmt(downtime)} jam downtime</small>
              </div>
            </div>

            {previewTab === "production" ? (
              <>
                <div className="preview-chart-block">
                  <div className="preview-block-head">
                    <div>
                      <b>Actual vs Planned Production</b>
                      <span>
                        {trendData.length > 4
                          ? "Tren bulanan dari dataset produksi 2024"
                          : "Perbandingan agregat per fasilitas plant"}
                      </span>
                    </div>
                    <div className="chart-legend">
                      <span>
                        <i className="legend blue" />
                        Planned
                      </span>
                      <span>
                        <i className="legend teal" />
                        Actual
                      </span>
                    </div>
                  </div>
                  <BarChart
                    title="Actual vs Planned Production"
                    data={trendData}
                    secondary="planned"
                  />
                </div>

                <div className="preview-table-block">
                  <div className="preview-block-head">
                    <div>
                      <b>Plant Performance</b>
                      <span>Ringkasan achievement, OEE, dan defect per fasilitas</span>
                    </div>
                    {bestPlant && (
                      <span className="preview-insight-chip">
                        Tertinggi: {bestPlant.name} (
                        {pct((bestPlant.actual / Math.max(bestPlant.planned, 1)) * 100)})
                      </span>
                    )}
                  </div>
                  <div className="preview-table-wrap">
                    <table className="preview-table">
                      <thead>
                        <tr>
                          <th>Plant</th>
                          <th className="num">Actual / Planned</th>
                          <th>Achievement</th>
                          <th className="num">OEE</th>
                          <th className="num">Defect</th>
                        </tr>
                      </thead>
                      <tbody>
                        {plantSummary.map((p) => {
                          const pAchv = p.planned > 0 ? (p.actual / p.planned) * 100 : 0;
                          const pDef = p.actual > 0 ? (p.defect / p.actual) * 100 : 0;
                          return (
                            <tr key={p.name}>
                              <td className="plant-name">{p.name}</td>
                              <td className="num mono">
                                {fmt(p.actual)}{" "}
                                <span className="muted-slash">/ {fmt(p.planned)}</span>
                              </td>
                              <td>
                                <div className="table-meter-cell">
                                  <span className="mono">{pct(pAchv)}</span>
                                  <div className="table-meter">
                                    <i style={{ width: `${Math.min(100, pAchv)}%` }} />
                                  </div>
                                </div>
                              </td>
                              <td className="num mono is-positive">{pct(p.oee)}</td>
                              <td className="num mono">{pct(pDef)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : (
              <div className="preview-split-tab">
                <div className="preview-chart-block">
                  <div className="preview-block-head">
                    <div>
                      <b>Komposisi Biaya Produksi</b>
                      <span>Proporsi Material terhadap Tenaga Kerja &amp; Energi (USD)</span>
                    </div>
                  </div>
                  <Donut good={material} bad={support} label="Material" />
                </div>
                <div className="preview-table-block">
                  <div className="preview-block-head">
                    <div>
                      <b>Top Downtime Mesin</b>
                      <span>Peringkat mesin dengan akumulasi downtime terbesar</span>
                    </div>
                  </div>
                  <div className="rank-list">
                    {machineTopDowntime.map((m, i) => (
                      <div key={m.name}>
                        <span className="rank">{i + 1}</span>
                        <div>
                          <b>{m.name}</b>
                          <small>{m.downtime.toLocaleString("id-ID")} jam</small>
                        </div>
                        <span className="meter">
                          <i
                            style={{
                              width: `${(m.downtime / (machineTopDowntime[0]?.downtime || 1)) * 100}%`,
                            }}
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="capability-section" id="capabilities">
          <div className="lp-section-center">
            <span className="lp-eyebrow-pill">CORE CAPABILITIES</span>
            <h2>
              Satu platform untuk <span className="hero-accent">memahami operasi</span> dari
              berbagai sudut.
            </h2>
            <p>
              Seluruh modul analitik bekerja di atas model data yang konsisten untuk mendukung
              direksi, analis data, dan administrator sistem.
            </p>
          </div>

          <div className="cap-bento-grid">
            <article className="cap-lead-card">
              <div className="cap-card-head">
                <div className="kpi-icon teal">
                  <Icon name="chart" size={18} />
                </div>
                <span className="cap-index">01 · MODUL UTAMA</span>
              </div>
              <h3>Production Performance</h3>
              <p>
                Pantau pencapaian target Planned vs Actual secara menyeluruh dan telusuri performa
                dari tingkat tahun, bulan, tanggal, hingga shift kerja tanpa kehilangan konteks
                filter aktif.
              </p>

              <div className="cap-lead-panel">
                <div className="cap-drill-path">
                  <span>Tahun</span>
                  <Icon name="arrow" size={12} />
                  <span>Bulan</span>
                  <Icon name="arrow" size={12} />
                  <span>Tanggal</span>
                  <Icon name="arrow" size={12} />
                  <span>Shift</span>
                </div>
                <div className="cap-plant-bars">
                  {plantSummary.map((p) => {
                    const pAchv = p.planned > 0 ? (p.actual / p.planned) * 100 : 0;
                    return (
                      <div key={p.name} className="cap-plant-row">
                        <span>{p.name}</span>
                        <div className="table-meter">
                          <i style={{ width: `${Math.min(100, pAchv)}%` }} />
                        </div>
                        <b className="mono">{pct(pAchv)}</b>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="cap-meta-list">
                <span>Cross-Filter 4 Dimensi</span>
                <span>Drill Down 4 Level</span>
              </div>
            </article>

            <div className="cap-sub-grid">
              {capabilities.map((cap) => (
                <article key={cap.title} className="cap-module-card">
                  <div className="cap-card-head">
                    <div className={`kpi-icon ${cap.tone}`}>
                      <Icon name={cap.icon} size={18} />
                    </div>
                    <span className="cap-index">{cap.num}</span>
                  </div>
                  <h3>{cap.title}</h3>
                  <p>{cap.desc}</p>
                  <div className="cap-meta-list">
                    {cap.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="platform-section" id="platform">
          <div className="lp-section-center">
            <span className="lp-eyebrow-pill">PLATFORM &amp; DECISION WORKFLOW</span>
            <h2>
              Dari transaksi lantai produksi menuju{" "}
              <span className="hero-accent">keputusan manajemen</span>.
            </h2>
            <p>
              Setiap indikator eksekutif terhubung ke catatan transaksi sumber, dilengkapi analisis
              penyimpangan target serta simulasi skenario operasional.
            </p>
          </div>

          <div className="platform-grid">
            <div className="platform-timeline" aria-label="Alur informasi produksi">
              {platformStages.map((stage, idx) => (
                <div className="timeline-item" key={stage.step}>
                  <div className="timeline-rail" aria-hidden="true">
                    <span className="timeline-node">{stage.step}</span>
                    {idx < platformStages.length - 1 && <i className="timeline-line" />}
                  </div>
                  <div className="timeline-card">
                    <span className="timeline-code">{stage.code}</span>
                    <h3>{stage.title}</h3>
                    <p>{stage.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <aside className="variance-panel" aria-label="Analisis penyimpangan target dan biaya">
              <div className="variance-donut-box">
                <div className="variance-head">
                  <span className="cap-index">KOMPOSISI &amp; PENYIMPANGAN</span>
                  <h3>Ringkasan Biaya &amp; Deviasi Target</h3>
                  <p>
                    Dihitung dari {fmt(previewRows.length)} record sampel aktif sebelum simulasi
                    perbaikan downtime.
                  </p>
                </div>
                <Donut good={material} bad={support} label="Material" />
              </div>

              <div className="variance-rows">
                <div>
                  <span>Target Produksi (Planned)</span>
                  <strong className="mono">{fmt(planned)} unit</strong>
                </div>
                <div>
                  <span>Realisasi Produksi (Actual)</span>
                  <strong className="mono">{fmt(actual)} unit</strong>
                </div>
                <div>
                  <span>Penyimpangan Target (Gap)</span>
                  <strong className={`mono ${variance >= 0 ? "is-positive" : "is-warn"}`}>
                    {variance >= 0 ? "+" : ""}
                    {fmt(variance)} unit ({pct(variancePct)})
                  </strong>
                </div>
                <div>
                  <span>Output Lolos Kualitas (Good)</span>
                  <strong className="mono is-positive">{fmt(good)} unit</strong>
                </div>
                <div>
                  <span>Akumulasi Downtime Mesin</span>
                  <strong className="mono">{fmt(downtime)} jam</strong>
                </div>
              </div>

              <div className="variance-foot">
                <span>
                  Simulasi What-If memproyeksikan pemulihan output dari pengurangan jam downtime
                  tanpa mengubah catatan transaksi asli.
                </span>
                <button type="button" className="lp-inline-action" onClick={onLogin}>
                  Buka Simulasi &amp; Dashboard <Icon name="arrow" size={14} />
                </button>
              </div>
            </aside>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="lp-section-center">
            <span className="lp-eyebrow-pill">TENTANG PLATFORM</span>
            <h2>
              Executive Manufacturing Intelligence{" "}
              <span className="hero-accent">yang terstruktur</span>.
            </h2>
            <p>
              Satu platform terotorisasi untuk menyatukan pemantauan produksi, mutu, utilisasi
              mesin, biaya satuan, dan simulasi keputusan.
            </p>
          </div>

          <div className="about-card-shell">
            <div className="about-copy">
              <div>
                <span className="cap-index">ARSITEKTUR &amp; MANFAAT</span>
                <h3>Visibilitas operasional terpadu untuk manajemen manufaktur.</h3>
                <p>
                  Manufacturing Insight dirancang sebagai Executive Information System untuk membantu
                  manajemen pabrik mengevaluasi kesenjangan target produksi, menjaga konsistensi
                  kualitas, memantau OEE dan downtime mesin, serta mengendalikan biaya satuan dalam
                  satu antarmuka yang konsisten.
                </p>
              </div>
              <div>
                <div className="about-specs-inline">
                  <div>
                    <span>Dataset</span>
                    <b className="mono">10.000 baris · 4 Plant · 2024</b>
                  </div>
                  <div>
                    <span>Backend API</span>
                    <b className="mono">Laravel 13 REST API + ETL</b>
                  </div>
                </div>
                <div className="about-cta-row">
                  <button type="button" className="lp-btn-primary" onClick={onLogin}>
                    Masuk ke Platform <Icon name="arrow" size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="about-roles" aria-label="Peran akses terdukung">
              {roles.map((r) => (
                <div key={r.role} className="about-role-item">
                  <div className="about-role-avatar">{r.badge}</div>
                  <div>
                    <b>{r.role}</b>
                    <p>{r.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="public-footer">
        <div className="public-footer-inner">
          <div className="public-footer-brand">
            <Brand />
            <p>
              Platform Executive Manufacturing Intelligence · Dataset manufaktur sintetis 2024
            </p>
          </div>
          <nav className="public-footer-nav" aria-label="Navigasi footer">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => handleNavClick(item.id)}>
                {item.label}
              </a>
            ))}
          </nav>
          <button type="button" className="lp-btn-secondary" onClick={onLogin}>
            Masuk ke Platform
          </button>
        </div>
      </footer>
    </div>
  );
}

function Login({
  onBack,
  onSuccess,
  data = rows,
}: {
  onBack: () => void;
  onSuccess: (role: Role, user?: { name: string; email: string }) => void;
  data?: Row[];
}) {
  const [email, setEmail] = useState("aditya.rahman@plant-ops.id");
  const [password, setPassword] = useState("demo1234");
  const [role, setRole] = useState<Role>("executive");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success" | "forgot">("idle");
  const [errorMsg, setErrorMsg] = useState("Email atau password tidak sesuai dengan akun terdaftar.");

  const previewRows = data.length > 0 ? data : rows;
  const planned = sum(previewRows, "planned");
  const actual = sum(previewRows, "actual");
  const achievement = planned > 0 ? (actual / planned) * 100 : 0;
  const avgOee = sum(previewRows, "oee") / Math.max(previewRows.length, 1);

  const roleMeta: Record<
    Role,
    { initials: string; name: string; title: string; modules: string[] }
  > = {
    executive: {
      initials: "AR",
      name: "Aditya Rahman",
      title: "Executive / Management",
      modules: ["Dashboard Eksekutif", "Analisis Biaya & OEE", "Simulasi What-If"],
    },
    analyst: {
      initials: "NP",
      name: "Nadia Putri",
      title: "Data Analyst / Operator",
      modules: ["ETL Pipeline", "Data Produksi TPS", "Drill Down & Detail Mesin"],
    },
    admin: {
      initials: "SA",
      name: "System Admin",
      title: "System Administrator",
      modules: ["Manajemen Pengguna", "Peran & Izin", "Monitoring ETL"],
    },
  };
  const currentMeta = roleMeta[role];

  const selectQuickRole = (nextRole: Role, demoEmail: string) => {
    setRole(nextRole);
    setEmail(demoEmail);
    setPassword("demo1234");
    setStatus("idle");
  };
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || password.length < 4) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      if (res.ok) {
        const json = await res.json();
        const nextRole: Role = json?.user?.role || role;
        setRole(nextRole);
        setStatus("success");
        window.setTimeout(
          () =>
            onSuccess(nextRole, {
              name: json?.user?.name || currentMeta.name,
              email: json?.user?.email || email.trim(),
            }),
          350,
        );
        return;
      }
      const errJson = await res.json().catch(() => null);
      setErrorMsg(errJson?.message || "Email atau password tidak sesuai dengan akun terdaftar.");
      setStatus("error");
      return;
    } catch {
      // Fallback when Laravel API server is offline
    }
    const validOffline =
      password === "demo1234" &&
      [
        "aditya.rahman@plant-ops.id",
        "nadia.putri@plant-ops.id",
        "admin@plant-ops.id",
      ].includes(email.trim().toLowerCase());
    if (!validOffline) {
      setErrorMsg("Email atau password tidak sesuai dengan akun terdaftar.");
      setStatus("error");
      return;
    }
    setStatus("success");
    window.setTimeout(() => onSuccess(role, { name: currentMeta.name, email: email.trim() }), 350);
  };
  return (
    <div className="login-shell">
      <aside className="login-story">
        <div className="login-story-top">
          <Brand />
          <button type="button" className="back-public" onClick={onBack}>
            <Icon name="arrow" size={14} /> Kembali
          </button>
        </div>

        <div className="story-content">
          <div className="lp-kicker-pill">
            SECURE EXECUTIVE ACCESS
          </div>
          <h1>
            Intelligence for every <span className="hero-accent">production decision</span>.
          </h1>
          <p>
            Akses insight operasional sesuai peran Anda, dari ringkasan eksekutif hingga kontrol
            kualitas data dan simulasi skenario.
          </p>

          <div className="login-preview-card" aria-label="Ringkasan akses peran dan metrik aktif">
            <div className="login-preview-head">
              <div className="login-preview-user">
                <span className="about-role-avatar">{currentMeta.initials}</span>
                <div>
                  <b>{currentMeta.name}</b>
                  <small>{currentMeta.title}</small>
                </div>
              </div>
              <span className="login-live-pill">
                TEROTORISASI
              </span>
            </div>

            <div className="login-preview-modules">
              {currentMeta.modules.map((mod) => (
                <span key={mod}>{mod}</span>
              ))}
            </div>

            <div className="story-stat">
              <div>
                <b className="mono">{fmt(previewRows.length)}</b>
                <span>Record aktif</span>
              </div>
              <div>
                <b className="mono is-positive">{pct(achievement)}</b>
                <span>Achievement</span>
              </div>
              <div>
                <b className="mono is-positive">{pct(avgOee)}</b>
                <span>Rata-rata OEE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="story-foot">
          <span>Dataset sintetis · Lingkungan prototipe akademik</span>
          <span className="mono">Laravel 13 REST API</span>
        </div>
      </aside>

      <main className="login-main">
        <form className="login-card" onSubmit={submit}>
          <div className="mobile-login-brand">
            <Brand />
            <button type="button" className="back-public" onClick={onBack}>
              <Icon name="arrow" size={14} /> Kembali
            </button>
          </div>
          <span className="eyebrow">SELAMAT DATANG KEMBALI</span>
          <h2>Masuk ke Manufacturing Insight</h2>
          <p>Pilih peran demo atau gunakan akun yang diberikan administrator.</p>
          {status === "error" && (
            <div className="form-alert error">
              <Icon name="info" />
              <span>
                <b>Login gagal</b>
                {errorMsg}
              </span>
            </div>
          )}
          {status === "success" && (
            <div className="form-alert success">
              <Icon name="check" />
              <span>
                <b>Autentikasi berhasil</b>Mengarahkan ke dashboard sesuai peran...
              </span>
            </div>
          )}
          {status === "forgot" && (
            <div className="form-alert info">
              <Icon name="info" />
              <span>
                <b>Permintaan diterima</b>Instruksi pemulihan dikirim pada prototipe ini.
              </span>
            </div>
          )}
          <div className="role-pills" aria-label="Pilih peran cepat">
            {(
              [
                ["executive", "Executive", "aditya.rahman@plant-ops.id"],
                ["analyst", "Analyst", "nadia.putri@plant-ops.id"],
                ["admin", "Admin", "admin@plant-ops.id"],
              ] as const
            ).map(([r, label, mail]) => (
              <button
                key={r}
                type="button"
                className={role === r ? "active" : ""}
                onClick={() => selectQuickRole(r, mail)}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="login-field">
            <span>Email atau username</span>
            <div>
              <Icon name="users" />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@perusahaan.com"
                autoComplete="username"
              />
            </div>
          </label>
          <label className="login-field">
            <span>Password</span>
            <div>
              <Icon name="shield" />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={show ? "text" : "password"}
                placeholder="Masukkan password"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
              >
                <Icon name="eye" />
              </button>
            </div>
          </label>
          <div className="login-options">
            <label className="login-remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Ingat saya</span>
            </label>
            <button type="button" onClick={() => setStatus("forgot")}>
              Lupa password?
            </button>
          </div>
          <button
            className="primary-btn login-submit"
            disabled={status === "loading" || status === "success"}
          >
            {status === "loading"
              ? "Memverifikasi akses..."
              : status === "success"
                ? "Berhasil"
                : "Masuk ke Platform"}
            {status === "idle" && <Icon name="arrow" />}
          </button>
          <p className="demo-hint">
            Password demo: <code>demo1234</code>.
          </p>
        </form>
      </main>
    </div>
  );
}

function Reports({ data, periodLabel }: { data: Row[]; periodLabel: string }) {
  const [notice, setNotice] = useState("");
  useAutoDismiss(notice, () => setNotice(""));
  const actual = sum(data, "actual");
  const planned = sum(data, "planned");
  const defect = sum(data, "defect");
  const avgOee = data.length > 0 ? sum(data, "oee") / data.length : 0;
  const totalDowntime = sum(data, "downtime");
  const totalCost = sum(data, "cost");
  const plantRows = aggregate(data, "plant").map((p) => ({
    plant: p.name,
    actual: p.actual,
    planned: p.planned,
    defect: p.defect,
    cost: p.cost,
    oee: p.oee,
  }));
  const reports = [
    [
      "Laporan Kinerja Produksi",
      `${fmt(actual)} unit aktual · Achievement ${pct(planned > 0 ? (actual / planned) * 100 : 0)} · Defect ${pct(actual > 0 ? (defect / actual) * 100 : 0)}`,
      "chart",
    ],
    [
      "Laporan Performa Mesin",
      `Rata-rata OEE ${pct(avgOee)} · ${totalDowntime.toLocaleString("id-ID", { maximumFractionDigits: 1 })} jam downtime`,
      "machine",
    ],
    [
      "Ringkasan Biaya Produksi",
      `Total biaya ${usd(totalCost)} · ${fmt(data.length)} record transaksi`,
      "wallet",
    ],
  ];
  return (
    <>
      {notice && (
        <div className="toast">
          <Icon name="check" />
          <div>
            <b>Laporan siap</b>
            <span>{notice}</span>
          </div>
          <button onClick={() => setNotice("")}>
            <Icon name="close" />
          </button>
        </div>
      )}
      <div className="report-grid">
        {reports.map(([title, desc, icon]) => (
          <Card className="report-card" key={title}>
            <div className="report-icon">
              <Icon name={icon} />
            </div>
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span>Periode: {periodLabel}</span>
            </div>
            <button
              className="primary-btn"
              onClick={() => {
                exportReportPdf(title, desc, periodLabel, plantRows);
                setNotice(`${title} (${periodLabel}) dibuka untuk cetak / simpan sebagai PDF.`);
              }}
            >
              <Icon name="download" /> Ekspor PDF
            </button>
          </Card>
        ))}
      </div>
    </>
  );
}

function EtlHistory() {
  const [runs, setRuns] = useState<
    {
      id: string;
      source: string;
      time: string;
      extract: string;
      transform: string;
      load: string;
      status: string;
    }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [histPage, setHistPage] = useState(1);
  const perPage = 7;

  useEffect(() => {
    fetch("/api/etl/runs")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data)) {
          setRuns(
            json.data.map((x: any) => ({
              id: `ETL-${String(x.id).padStart(3, "0")}`,
              source: x.source_file,
              time: fmtDateTime(x.created_at),
              extract: `${fmt(x.total_rows)} record`,
              transform: `${fmt(x.loaded_rows)} valid · ${fmt(x.failed_rows || 0)} gagal`,
              load: `${fmt(x.loaded_rows)} record`,
              status: x.status === "success" ? "Berhasil" : x.status,
            })),
          );
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalHistPages = Math.max(1, Math.ceil(runs.length / perPage));
  const pagedRuns = runs.slice((histPage - 1) * perPage, histPage * perPage);

  return (
    <Card>
      <div className="card-head">
        <div>
          <h3>Riwayat eksekusi pipeline</h3>
          <p>Seluruh log eksekusi ETL yang tersimpan di database Laravel ({runs.length} riwayat)</p>
        </div>
        <span className="badge success">Pipeline sehat</span>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Run ID</th>
              <th>Sumber</th>
              <th>Waktu</th>
              <th>Extract</th>
              <th>Transform</th>
              <th>Load</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", color: "var(--muted)" }}>
                  Memuat riwayat eksekusi ETL...
                </td>
              </tr>
            ) : runs.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", color: "var(--muted)" }}>
                  Belum ada riwayat eksekusi ETL.
                </td>
              </tr>
            ) : (
              pagedRuns.map((r) => (
                <tr key={r.id}>
                  <td>
                    <b>{r.id}</b>
                  </td>
                  <td>{r.source}</td>
                  <td>{r.time}</td>
                  <td>{r.extract}</td>
                  <td>{r.transform}</td>
                  <td>{r.load}</td>
                  <td>
                    <span className="badge success">{r.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {runs.length > perPage && (
        <div className="pagination">
          <span>
            Menampilkan {(histPage - 1) * perPage + 1}–{Math.min(histPage * perPage, runs.length)} dari{" "}
            {runs.length} riwayat
          </span>
          <div>
            <button disabled={histPage === 1} onClick={() => setHistPage((p) => p - 1)}>
              Sebelumnya
            </button>
            {Array.from({ length: totalHistPages }, (_, i) => i + 1).map((x) => (
              <button
                key={x}
                className={histPage === x ? "active" : ""}
                onClick={() => setHistPage(x)}
              >
                {x}
              </button>
            ))}
            <button disabled={histPage >= totalHistPages} onClick={() => setHistPage((p) => p + 1)}>
              Berikutnya
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}

function UserManagement() {
  type UserRow = { id?: number; name: string; email: string; role: string; status: string };
  const [users, setUsers] = useState<UserRow[]>([
    { id: 1, name: "Aditya Rahman", email: "aditya.rahman@plant-ops.id", role: "Executive", status: "Aktif" },
    { id: 2, name: "Nadia Putri", email: "nadia.putri@plant-ops.id", role: "Data Analyst", status: "Aktif" },
    { id: 3, name: "System Admin", email: "admin@plant-ops.id", role: "Administrator", status: "Aktif" },
  ]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<UserRow | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  useAutoDismiss(toastMsg, () => setToastMsg(""));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Executive");

  useEffect(() => {
    fetch("/api/users")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data) && json.data.length > 0) {
          setUsers(json.data);
        }
      })
      .catch(() => {});
  }, []);

  const save = async () => {
    if (!name.trim() || !email.trim()) return;
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), role }),
      });
      if (res.ok) {
        const json = await res.json();
        if (json?.user) {
          setUsers((prev) => [...prev.filter((u) => u.email !== json.user.email), json.user]);
        }
      } else {
        setUsers((prev) => [...prev, { name: name.trim(), email: email.trim(), role, status: "Aktif" }]);
      }
    } catch {
      setUsers((prev) => [...prev, { name: name.trim(), email: email.trim(), role, status: "Aktif" }]);
    }
    setOpen(false);
    setToastMsg(`Akun ${name.trim()} (${role}) berhasil disimpan ke database.`);
    setName("");
    setEmail("");
  };

  const saveEdit = async () => {
    if (!editing) return;
    const target = editing;
    setEditing(null);
    try {
      if (target.id) {
        const res = await fetch(`/api/users/${target.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ role: target.role, status: target.status }),
        });
        const json = await res.json().catch(() => null);
        if (res.ok && json?.user) {
          setUsers((prev) => prev.map((u) => (u.id === target.id || u.email === target.email ? json.user : u)));
          setToastMsg(`Akses untuk ${json.user.name} disimpan (${json.user.role} · ${json.user.status}).`);
          return;
        }
      }
    } catch {}
    setUsers((prev) => prev.map((u) => (u.email === target.email ? target : u)));
    setToastMsg(`Akses untuk ${target.name} diperbarui (${target.role} · ${target.status}).`);
  };

  return (
    <>
      {toastMsg && (
        <div className="toast">
          <Icon name="check" />
          <div>
            <b>Manajemen pengguna diperbarui</b>
            <span>{toastMsg}</span>
          </div>
          <button onClick={() => setToastMsg("")}>
            <Icon name="close" />
          </button>
        </div>
      )}
      <Card>
        <div className="card-head">
          <div>
            <h3>Daftar pengguna</h3>
            <p>{users.length} akun memiliki akses ke platform</p>
          </div>
          <button className="primary-btn" onClick={() => setOpen(true)}>
            <Icon name="users" /> Buat Pengguna
          </button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Pengguna</th>
                <th>Email</th>
                <th>Peran</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.email}>
                  <td>
                    <b>{u.name}</b>
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <span className="badge info">{u.role}</span>
                  </td>
                  <td>
                    <span className={`badge ${u.status === "Aktif" ? "success" : "warning"}`}>
                      {u.status}
                    </span>
                  </td>
                  <td>
                    {u.email === "admin@plant-ops.id" ? (
                      <span style={{ color: "var(--muted)", fontSize: 12 }}>Dilindungi</span>
                    ) : (
                      <button className="table-link" onClick={() => setEditing({ ...u })}>
                        Kelola akses
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="record-modal user-modal" onClick={(e) => e.stopPropagation()}>
            <div className="card-head">
              <div>
                <span className="eyebrow">AKUN BARU</span>
                <h3>Buat pengguna</h3>
              </div>
              <button className="icon-btn" onClick={() => setOpen(false)}>
                <Icon name="close" />
              </button>
            </div>
            <label className="field-label">
              Nama lengkap
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama pengguna"
              />
            </label>
            <label className="field-label">
              Email
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@perusahaan.com"
              />
            </label>
            <label className="field-label">
              Tetapkan peran
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option>Executive</option>
                <option>Data Analyst</option>
                <option>Administrator</option>
              </select>
            </label>
            <div className="modal-actions">
              <button className="outline-btn" onClick={() => setOpen(false)}>
                Batal
              </button>
              <button className="primary-btn" disabled={!name.trim() || !email.trim()} onClick={save}>
                Simpan Pengguna
              </button>
            </div>
          </div>
        </div>
      )}
      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="record-modal user-modal" onClick={(e) => e.stopPropagation()}>
            <div className="card-head">
              <div>
                <span className="eyebrow">KELOLA AKSES</span>
                <h3>{editing.name}</h3>
              </div>
              <button className="icon-btn" onClick={() => setEditing(null)}>
                <Icon name="close" />
              </button>
            </div>
            <label className="field-label">
              Peran akun
              <select
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
              >
                <option>Executive</option>
                <option>Data Analyst</option>
                <option>Administrator</option>
              </select>
            </label>
            <label className="field-label">
              Status akses
              <select
                value={editing.status}
                onChange={(e) => setEditing({ ...editing, status: e.target.value })}
              >
                <option>Aktif</option>
                <option>Nonaktif</option>
              </select>
            </label>
            <div className="modal-actions">
              <button className="outline-btn" onClick={() => setEditing(null)}>
                Batal
              </button>
              <button className="primary-btn" onClick={saveEdit}>
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AdminModule({ page, onConfigChange }: { page: Page; onConfigChange?: () => void }) {
  const [notice, setNotice] = useState("");
  useAutoDismiss(notice, () => setNotice(""));
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [actPage, setActPage] = useState(1);
  const actPerPage = 6;
  const [healthInfo, setHealthInfo] = useState<{ records: number; etl_runs: number; ok: boolean }>({
    records: 10000,
    etl_runs: 1,
    ok: true,
  });
  const [latestEtl, setLatestEtl] = useState<{ source: string; time: string } | null>(null);
  const [activityLogs, setActivityLogs] = useState<
    { id: string; title: string; actor: string; detail: string; time: string }[]
  >([]);
  const [perms, setPerms] = useState<Record<string, Record<string, boolean>>>(() => {
    try {
      const saved = localStorage.getItem("mi_role_perms");
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      Executive: {
        "Dashboard Overview": true,
        "Performance Analytics": true,
        "What-If Simulation": true,
        "Laporan Eksekutif": true,
        "ETL & Admin": false,
      },
      "Data Analyst": {
        "Dashboard Overview": true,
        "Performance Analytics": true,
        "What-If Simulation": true,
        "ETL Management": true,
        "Production Records": true,
      },
      Administrator: {
        "System Overview": true,
        "Manajemen Pengguna": true,
        "Peran & Izin": true,
        "Monitoring ETL": true,
        "Pengaturan Sistem": true,
      },
    };
  });
  const [sysSettings, setSysSettings] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem("mi_sys_settings");
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      Locale: "Indonesia (id-ID)",
      "Mata uang sumber": "USD",
      "Zona waktu": "Asia/Jakarta (WIB)",
    };
  });

  const refreshAdminData = () => {
    fetch("/api/health")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.status === "ok") {
          setHealthInfo({ records: json.records || 0, etl_runs: json.etl_runs || 0, ok: true });
        }
      })
      .catch(() => {});

    fetch("/api/etl/runs")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data) && json.data.length > 0) {
          const first = json.data[0];
          setLatestEtl({
            source: first.source_file || "manufacturing_production.csv",
            time: first.created_at ? new Date(first.created_at).toLocaleString("id-ID") : "Baru saja",
          });
        }
      })
      .catch(() => {});

    fetch("/api/admin/config")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.data?.perms) setPerms(json.data.perms);
        if (json?.data?.sysSettings) setSysSettings(json.data.sysSettings);
      })
      .catch(() => {});

    fetch("/api/admin/activity")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data)) setActivityLogs(json.data);
      })
      .catch(() => {});
  };

  useEffect(() => {
    setActPage(1);
    refreshAdminData();
  }, [page]);

  const content: Partial<Record<Page, [string, string, { key: string; title: string; sub: string }[]]>> = {
    roles: [
      "Matriks peran & izin",
      "Akses diterapkan secara eksplisit untuk setiap modul.",
      [
        {
          key: "Executive",
          title: `Executive · ${Object.values(perms.Executive).filter(Boolean).length} modul aktif`,
          sub: "Akses analitik, simulasi, dan laporan eksekutif",
        },
        {
          key: "Data Analyst",
          title: `Data Analyst · ${Object.values(perms["Data Analyst"]).filter(Boolean).length} modul aktif`,
          sub: "Akses analitik, ETL pipeline, dan eksplorasi record",
        },
        {
          key: "Administrator",
          title: `Administrator · ${Object.values(perms.Administrator).filter(Boolean).length} modul aktif`,
          sub: "Akses penuh konfigurasi pengguna, peran, dan sistem",
        },
      ],
    ],
    sources: [
      "Sumber data terhubung",
      "Status koneksi dataset CSV, Power BI, dan Database Laravel.",
      [
        {
          key: "csv",
          title: `${latestEtl?.source || "manufacturing_production.csv"} · Terhubung`,
          sub: `${fmt(healthInfo.records)} record aktif · Sinkronisasi terakhir: ${latestEtl?.time || "Baru saja"}`,
        },
        {
          key: "db",
          title: `Laravel Database (SQLite/MySQL) · ${healthInfo.ok ? "Terhubung" : "Offline"}`,
          sub: "Tabel production_records & etl_runs aktif",
        },
        {
          key: "pbi",
          title: "Power BI Power Query · Tervalidasi",
          sub: "Transformasi Shift & Downtime_Reason selesai",
        },
      ],
    ],
    etlMonitor: [
      "Kesehatan pipeline",
      "Status terkini proses data produksi di Laravel API.",
      [
        {
          key: "extract",
          title: "Extract · Sehat",
          sub: `${fmt(healthInfo.records)} baris sumber terbaca (${latestEtl?.source || "Dataset aktif"})`,
        },
        {
          key: "transform",
          title: "Transform · Sehat",
          sub: "Normalisasi Shift & validasi tipe data 100%",
        },
        {
          key: "load",
          title: "Load · Sehat",
          sub: `${healthInfo.etl_runs} eksekusi tersimpan · Terakhir: ${latestEtl?.time || "Baru saja"}`,
        },
      ],
    ],
    activity: [
      "Aktivitas terbaru",
      "Jejak audit sistem real-time untuk akses, ETL, dan konfigurasi.",
      activityLogs.length > 0
        ? activityLogs.map((a) => ({
            key: a.id,
            title: a.title,
            sub: `${fmtDateTime(a.time)} · Aktor: ${a.actor}`,
          }))
        : [
            {
              key: "init",
              title: "Sistem siap digunakan",
              sub: "Menunggu aktivitas audit berikutnya",
            },
          ],
    ],
    settings: [
      "Konfigurasi sistem",
      "Pengaturan global hanya tersedia untuk administrator.",
      Object.entries(sysSettings).map(([k, v]) => ({
        key: k,
        title: `${k} · ${v}`,
        sub: "Dikelola oleh System Administrator",
      })),
    ],
  };

  const selected = content[page]!;

  const triggerEtlRerun = async () => {
    try {
      const res = await fetch("/api/etl/run", { method: "POST" });
      if (res.ok) {
        const json = await res.json();
        refreshAdminData();
        setNotice(`Pipeline ETL berhasil dijalankan ulang (${fmt(json.records || 10000)} record).`);
        setActiveItem(null);
        return;
      }
    } catch {}
    setNotice("Status pipeline terverifikasi sehat.");
    setActiveItem(null);
  };

  const testSourceConnection = async () => {
    try {
      const res = await fetch("/api/health");
      const json = res.ok ? await res.json() : null;
      if (json?.status === "ok") {
        setHealthInfo({ records: json.records || 0, etl_runs: json.etl_runs || 0, ok: true });
        setNotice(
          `Koneksi sumber ${activeItem?.toUpperCase()} terverifikasi (${fmt(json.records || 0)} record aktif).`,
        );
        setActiveItem(null);
        return;
      }
    } catch {}
    setNotice("Gagal menguji koneksi ke Laravel API.");
    setActiveItem(null);
  };

  return (
    <>
      {notice && (
        <div className="toast">
          <Icon name="check" />
          <div>
            <b>Konfigurasi diterapkan</b>
            <span>{notice}</span>
          </div>
          <button onClick={() => setNotice("")}>
            <Icon name="close" />
          </button>
        </div>
      )}
      <div className="admin-overview">
        <Card className="admin-main">
          <div className="card-head">
            <div>
              <h3>{selected[0]}</h3>
              <p>{selected[1]}</p>
            </div>
            <span className="badge success">Aktif</span>
          </div>
          {(page === "activity"
            ? selected[2].slice((actPage - 1) * actPerPage, actPage * actPerPage)
            : selected[2]
          ).map((item) => (
            <div className="setting-row" key={item.key}>
              <div className="setting-icon">
                <Icon
                  name={page === "activity" ? "history" : page === "roles" ? "shield" : "settings"}
                />
              </div>
              <div>
                <b>{item.title}</b>
                <span>{item.sub}</span>
              </div>
              <button className="outline-btn" onClick={() => setActiveItem(item.key)}>
                {page === "activity" ? "Lihat detail" : "Konfigurasi"}
              </button>
            </div>
          ))}
          {page === "activity" && selected[2].length > actPerPage && (
            <div className="pagination">
              <span>
                Menampilkan {(actPage - 1) * actPerPage + 1}–
                {Math.min(actPage * actPerPage, selected[2].length)} dari {selected[2].length} log
              </span>
              <div>
                <button disabled={actPage === 1} onClick={() => setActPage((p) => p - 1)}>
                  Sebelumnya
                </button>
                {Array.from(
                  { length: Math.max(1, Math.ceil(selected[2].length / actPerPage)) },
                  (_, i) => i + 1,
                ).map((x) => (
                  <button
                    key={x}
                    className={actPage === x ? "active" : ""}
                    onClick={() => setActPage(x)}
                  >
                    {x}
                  </button>
                ))}
                <button
                  disabled={actPage * actPerPage >= selected[2].length}
                  onClick={() => setActPage((p) => p + 1)}
                >
                  Berikutnya
                </button>
              </div>
            </div>
          )}
        </Card>
        <Card className="admin-aside">
          <span className="eyebrow">SECURITY SCOPE</span>
          <h3>Akses administratif</h3>
          <p>Halaman ini tidak terlihat oleh Executive atau Data Analyst.</p>
          <div className="assumption">
            <Icon name="shield" />
            <p>
              <b>Role-based access</b>Navigasi dan tindakan sensitif dibatasi berdasarkan peran
              aktif.
            </p>
          </div>
        </Card>
      </div>
      {activeItem && (
        <div className="modal-backdrop" onClick={() => setActiveItem(null)}>
          <div className="record-modal user-modal" onClick={(e) => e.stopPropagation()}>
            <div className="card-head">
              <div>
                <span className="eyebrow">{selected[0].toUpperCase()}</span>
                <h3>{page === "roles" ? `Izin Peran: ${activeItem}` : activeItem}</h3>
              </div>
              <button className="icon-btn" onClick={() => setActiveItem(null)}>
                <Icon name="close" />
              </button>
            </div>
            {page === "roles" && perms[activeItem] && (
              <div className="perm-list">
                {Object.entries(perms[activeItem]).map(([mod, enabled]) => (
                  <label className="perm-item" key={mod}>
                    <span>{mod}</span>
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={(e) =>
                        setPerms((prev) => ({
                          ...prev,
                          [activeItem]: { ...prev[activeItem], [mod]: e.target.checked },
                        }))
                      }
                    />
                  </label>
                ))}
              </div>
            )}
            {page === "sources" && (
              <div className="assumption">
                <Icon name="database" />
                <p>
                  <b>Status Koneksi: {healthInfo.ok ? "Terhubung ke Laravel API" : "Mode Lokal"}</b>
                  Total {fmt(healthInfo.records)} record produksi aktif dengan {healthInfo.etl_runs} riwayat ETL.
                </p>
              </div>
            )}
            {page === "etlMonitor" && (
              <div className="assumption">
                <Icon name="history" />
                <p>
                  <b>Tahap {activeItem.toUpperCase()} Sehat</b>
                  Klik Jalankan Ulang untuk mengeksekusi ulang sinkronisasi CSV ke database Laravel.
                </p>
              </div>
            )}
            {page === "activity" && (
              <div className="assumption">
                <Icon name="history" />
                <p>
                  <b>{selected[2].find((x) => x.key === activeItem)?.title}</b>
                  {selected[2].find((x) => x.key === activeItem)?.sub}
                  {activityLogs.find((x) => x.id === activeItem)?.detail
                    ? ` — ${activityLogs.find((x) => x.id === activeItem)?.detail}`
                    : ""}
                </p>
              </div>
            )}
            {page === "settings" && (
              <label className="field-label">
                Nilai untuk {activeItem}
                {activeItem === "Locale" ? (
                  <select
                    value={sysSettings[activeItem] || "Indonesia (id-ID)"}
                    onChange={(e) =>
                      setSysSettings((prev) => ({ ...prev, [activeItem]: e.target.value }))
                    }
                  >
                    <option value="Indonesia (id-ID)">Indonesia (id-ID)</option>
                    <option value="English (en-US)">English (en-US)</option>
                  </select>
                ) : activeItem === "Mata uang sumber" ? (
                  <select
                    value={sysSettings[activeItem] || "USD"}
                    onChange={(e) =>
                      setSysSettings((prev) => ({ ...prev, [activeItem]: e.target.value }))
                    }
                  >
                    <option value="USD">USD</option>
                    <option value="IDR">IDR</option>
                  </select>
                ) : activeItem === "Zona waktu" ? (
                  <select
                    value={sysSettings[activeItem] || "Asia/Jakarta (WIB)"}
                    onChange={(e) =>
                      setSysSettings((prev) => ({ ...prev, [activeItem]: e.target.value }))
                    }
                  >
                    <option value="Asia/Jakarta (WIB)">Asia/Jakarta (WIB)</option>
                    <option value="Asia/Makassar (WITA)">Asia/Makassar (WITA)</option>
                    <option value="UTC">UTC</option>
                  </select>
                ) : (
                  <input
                    value={sysSettings[activeItem] || ""}
                    onChange={(e) =>
                      setSysSettings((prev) => ({ ...prev, [activeItem]: e.target.value }))
                    }
                  />
                )}
              </label>
            )}
            <div className="modal-actions">
              <button className="outline-btn" onClick={() => setActiveItem(null)}>
                Tutup
              </button>
              {page === "sources" ? (
                <button className="primary-btn" onClick={testSourceConnection}>
                  Uji Koneksi & Sinkronkan
                </button>
              ) : page === "etlMonitor" ? (
                <button className="primary-btn" onClick={triggerEtlRerun}>
                  Jalankan Ulang ETL
                </button>
              ) : page === "settings" ? (
                <button
                  className="primary-btn"
                  onClick={async () => {
                    try {
                      localStorage.setItem("mi_sys_settings", JSON.stringify(sysSettings));
                      await fetch("/api/admin/config", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ sysSettings }),
                      });
                    } catch {}
                    setNotice(`Pengaturan ${activeItem} disimpan ke server.`);
                    setActiveItem(null);
                    onConfigChange?.();
                  }}
                >
                  Simpan Pengaturan
                </button>
              ) : page === "roles" ? (
                <button
                  className="primary-btn"
                  onClick={async () => {
                    try {
                      localStorage.setItem("mi_role_perms", JSON.stringify(perms));
                      await fetch("/api/admin/config", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ perms }),
                      });
                    } catch {}
                    setNotice(`Matriks izin untuk peran ${activeItem} telah disimpan ke server.`);
                    setActiveItem(null);
                    onConfigChange?.();
                  }}
                >
                  Simpan Izin
                </button>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AdminDashboard({ navigate }: { navigate: (page: Page) => void }) {
  const [userCount, setUserCount] = useState<number>(4);
  const [recordCount, setRecordCount] = useState<number>(10000);
  const [pipelinePct, setPipelinePct] = useState<string>("100%");
  const [latestRun, setLatestRun] = useState<{ source: string; time: string } | null>(null);

  useEffect(() => {
    fetch("/api/users")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data)) {
          setUserCount(json.data.length);
        }
      })
      .catch(() => {});

    fetch("/api/health")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (typeof json?.records === "number") {
          setRecordCount(json.records);
        }
      })
      .catch(() => {});

    fetch("/api/etl/runs")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (Array.isArray(json?.data) && json.data.length > 0) {
          const okCount = json.data.filter((x: any) => x.status === "success").length;
          setPipelinePct(`${Math.round((okCount / json.data.length) * 100)}%`);
          const first = json.data[0];
          setLatestRun({
            source: first.source_file || "Dataset Produksi",
            time: first.created_at
              ? new Date(first.created_at).toLocaleString("id-ID")
              : "Baru saja",
          });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <div className="admin-kpis">
        {[
          ["users", String(userCount), "Pengguna aktif", "Terhubung ke database Laravel"],
          ["shield", "3", "Peran sistem", "Executive · Analyst · Admin"],
          ["database", "1", "Sumber data", `${fmt(recordCount)} record aktif`],
          ["history", pipelinePct, "Pipeline sehat", "Eksekusi terakhir berhasil"],
        ].map(([icon, value, label, note]) => (
          <Card className="admin-kpi" key={label}>
            <div className="admin-kpi-icon">
              <Icon name={icon} />
            </div>
            <span>{label}</span>
            <b>{value}</b>
            <small>{note}</small>
          </Card>
        ))}
      </div>
      <div className="admin-overview">
        <Card className="admin-main">
          <div className="card-head">
            <div>
              <h3>Kontrol sistem</h3>
              <p>Akses cepat ke modul administratif utama</p>
            </div>
            <span className="badge success">Semua layanan online</span>
          </div>
          {[
            ["users", "Manajemen Pengguna", "Buat akun dan tetapkan peran"],
            ["roles", "Peran & Izin", "Tinjau matriks akses"],
            ["etlMonitor", "Monitoring ETL", "Pantau kesehatan pipeline"],
          ].map(([target, title, note]) => (
            <button className="admin-quick" key={target} onClick={() => navigate(target as Page)}>
              <span>
                <Icon
                  name={target === "users" ? "users" : target === "roles" ? "shield" : "chart"}
                />
              </span>
              <div>
                <b>{title}</b>
                <small>{note}</small>
              </div>
              <Icon name="arrow" />
            </button>
          ))}
        </Card>
        <Card className="admin-aside">
          <span className="eyebrow">AKTIVITAS TERBARU</span>
          <h3>Audit sistem</h3>
          <div className="activity-mini">
            <p>
              <b>{latestRun ? `ETL: ${latestRun.source}` : "Dataset tervalidasi"}</b>
              <span>{latestRun ? latestRun.time : "Menunggu sinkronisasi"}</span>
            </p>
          </div>
          <div className="activity-mini">
            <p>
              <b>Database Laravel aktif</b>
              <span>{fmt(recordCount)} record · {userCount} pengguna</span>
            </p>
          </div>
          <button className="outline-btn full" onClick={() => navigate("activity")}>
            Buka log aktivitas
          </button>
        </Card>
      </div>
    </>
  );
}

export default function App() {
  const savedSession = (() => {
    try {
      const raw = localStorage.getItem("mi_session");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();
  const [experience, setExperience] = useState<Experience>(
    savedSession?.experience === "app" ? "app" : "landing",
  );
  const [role, setRole] = useState<Role>(
    ["executive", "analyst", "admin"].includes(savedSession?.role)
      ? savedSession.role
      : "executive",
  );
  const [page, setPage] = useState<Page>(savedSession?.page || "dashboard");
  const [sessionUser, setSessionUser] = useState<{ name: string; email: string } | null>(
    savedSession?.user || null,
  );
  const [rolePerms, setRolePerms] = useState<Record<string, Record<string, boolean>>>(() => {
    try {
      const raw = localStorage.getItem("mi_role_perms");
      if (raw) return JSON.parse(raw);
    } catch {}
    return {};
  });
  const [configRev, setConfigRev] = useState(0);
  const syncAdminConfig = () => {
    fetch("/api/admin/config")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.data?.perms) {
          setRolePerms(json.data.perms);
          try {
            localStorage.setItem("mi_role_perms", JSON.stringify(json.data.perms));
          } catch {}
        }
        if (json?.data?.sysSettings) {
          try {
            localStorage.setItem("mi_sys_settings", JSON.stringify(json.data.sysSettings));
          } catch {}
        }
        setConfigRev((v) => v + 1);
      })
      .catch(() => setConfigRev((v) => v + 1));
  };
  useEffect(() => {
    syncAdminConfig();
  }, [experience, role]);
  useEffect(() => {
    try {
      if (experience === "app") {
        localStorage.setItem(
          "mi_session",
          JSON.stringify({ experience, role, page, user: sessionUser }),
        );
      } else if (experience === "landing") {
        localStorage.removeItem("mi_session");
      }
    } catch {
      // ignore storage errors
    }
  }, [experience, role, page, sessionUser]);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dateRange, setDateRange] = useState<string>(() => {
    const raw = savedSession?.dateRange;
    if (typeof raw === "string" && (raw === "all" || raw === "custom" || /^\d{4}-\d{2}$/.test(raw))) {
      return raw;
    }
    return "all";
  });
  const [customStart, setCustomStart] = useState<string>(
    typeof savedSession?.customStart === "string" ? savedSession.customStart : "2024-01-01",
  );
  const [customEnd, setCustomEnd] = useState<string>(
    typeof savedSession?.customEnd === "string" ? savedSession.customEnd : "2024-12-30",
  );
  const [calendarOpen, setCalendarOpen] = useState(false);
  const periodWrapRef = useRef<HTMLDivElement | null>(null);
  const [plant, setPlant] = useState("Semua Plant");
  const [department, setDepartment] = useState("Semua Departemen");
  const [product, setProduct] = useState("Semua Product Line");
  const [shift, setShift] = useState("Semua Shift");
  const [machineDetail, setMachineDetail] = useState<string | null>(null);
  const [allRows, setAllRows] = useState<Row[]>(rows);
  const [datasetLoaded, setDatasetLoaded] = useState(false);
  const [dataSource, setDataSource] = useState<"laravel" | "json" | "sample">("sample");
  const [notice, setNotice] = useState("");
  const [notifications, setNotifications] = useState(false);
  const notifWrapRef = useRef<HTMLDivElement | null>(null);
  const [logoutConfirm, setLogoutConfirm] = useState(false);
  const [notifItems, setNotifItems] = useState<
    { id: string; title: string; body: string; time: string; target?: Page; read: boolean }[]
  >(() => {
    let readIds: string[] = [];
    try {
      const raw = localStorage.getItem("mi_notif_read");
      if (raw) readIds = JSON.parse(raw);
    } catch {}
    const isRead = (id: string) => Array.isArray(readIds) && readIds.includes(id);
    return [
      {
        id: "n1",
        title: "Dataset 2024 Tervalidasi",
        body: "10.000 record produksi siap dianalisis pada dashboard.",
        time: "Baru saja",
        target: "dashboard",
        read: isRead("n1"),
      },
      {
        id: "n2",
        title: "Pipeline ETL Siap",
        body: "Sumber CSV dan database Laravel tersinkronisasi.",
        time: "Hari ini",
        target: "etl",
        read: isRead("n2"),
      },
      {
        id: "n3",
        title: "Laporan Eksekutif Tersedia",
        body: "Ekspor PDF & CSV kini aktif untuk seluruh periode.",
        time: "Hari ini",
        target: "reports",
        read: isRead("n3"),
      },
    ];
  });
  const markNotifRead = (ids: string[]) => {
    setNotifItems((prev) => {
      const next = prev.map((x) => (ids.includes(x.id) ? { ...x, read: true } : x));
      try {
        localStorage.setItem(
          "mi_notif_read",
          JSON.stringify(next.filter((x) => x.read).map((x) => x.id)),
        );
      } catch {}
      return next;
    });
  };
  useEffect(() => {
    if (!notifications) return;
    const onOutside = (e: MouseEvent) => {
      if (notifWrapRef.current && !notifWrapRef.current.contains(e.target as Node)) {
        setNotifications(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [notifications]);
  const unreadCount = notifItems.filter((n) => !n.read).length;
  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(""), 3500);
    return () => window.clearTimeout(t);
  }, [notice]);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const datasetBounds = useMemo(() => computeDatasetDateBounds(allRows), [allRows]);
  useEffect(() => {
    setCustomStart((prev) =>
      !prev || prev < datasetBounds.minDate || prev > datasetBounds.maxDate
        ? datasetBounds.minDate
        : prev,
    );
    setCustomEnd((prev) =>
      !prev || prev < datasetBounds.minDate || prev > datasetBounds.maxDate
        ? datasetBounds.maxDate
        : prev,
    );
  }, [datasetBounds.minDate, datasetBounds.maxDate]);
  useEffect(() => {
    try {
      if (experience === "app") {
        localStorage.setItem(
          "mi_session",
          JSON.stringify({ experience, role, page, dateRange, customStart, customEnd }),
        );
      } else if (experience === "landing") {
        localStorage.removeItem("mi_session");
      }
    } catch {
      // ignore storage errors
    }
  }, [experience, role, page, dateRange, customStart, customEnd]);
  useEffect(() => {
    if (!calendarOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (periodWrapRef.current && !periodWrapRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCalendarOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onEsc);
    };
  }, [calendarOpen]);
  useEffect(() => {
    let active = true;
    const loadData = async () => {
      try {
        const apiRes = await fetch("/api/records");
        if (apiRes.ok) {
          const json = await apiRes.json();
          if (active && Array.isArray(json?.data) && json.data.length > 0) {
            setAllRows(json.data);
            setDatasetLoaded(true);
            setDataSource("laravel");
            return;
          }
        }
      } catch {
        // Fallback to static JSON when Laravel API server is not running
      }
      try {
        const res = await fetch("/data/production.json");
        if (res.ok) {
          const json = await res.json();
          if (active && Array.isArray(json) && json.length > 0) {
            setAllRows(json);
            setDatasetLoaded(true);
            setDataSource("json");
          }
        }
      } catch {
        // Keep bundled sample rows
      }
    };
    loadData();
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const dateRangeLabel = useMemo(
    () =>
      formatDateRangeLabel(
        dateRange,
        customStart,
        customEnd,
        datasetBounds.minDate,
        datasetBounds.maxDate,
      ),
    [dateRange, customStart, customEnd, datasetBounds.minDate, datasetBounds.maxDate],
  );
  const hasActiveFilter =
    dateRange !== "all" ||
    plant !== "Semua Plant" ||
    department !== "Semua Departemen" ||
    product !== "Semua Product Line" ||
    shift !== "Semua Shift";
  const resetAllFilters = () => {
    setDateRange("all");
    setCustomStart(datasetBounds.minDate);
    setCustomEnd(datasetBounds.maxDate);
    setCalendarOpen(false);
    setPlant("Semua Plant");
    setDepartment("Semua Departemen");
    setProduct("Semua Product Line");
    setShift("Semua Shift");
  };
  const data = useMemo(
    () =>
      allRows.filter(
        (r) =>
          matchesDateRange(r.date, dateRange, customStart, customEnd) &&
          (plant === "Semua Plant" || r.plant === plant) &&
          (department === "Semua Departemen" || r.dept === department) &&
          (product === "Semua Product Line" || r.product === product) &&
          (shift === "Semua Shift" || r.shift === shift),
      ),
    [allRows, dateRange, customStart, customEnd, plant, department, product, shift],
  );
  const navigate = (p: Page) => {
    setPage(p);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const login = (nextRole: Role, nextUser?: { name: string; email: string }) => {
    setRole(nextRole);
    setSessionUser(nextUser || null);
    setPage("dashboard");
    setExperience("app");
    syncAdminConfig();
  };
  const logout = () => {
    setExperience("landing");
    setSessionUser(null);
    setMobileOpen(false);
    setMachineDetail(null);
  };
  const permRoleKey = { executive: "Executive", analyst: "Data Analyst", admin: "Administrator" }[
    role
  ];
  const activePerms = rolePerms[permRoleKey] || {};
  const isPageAllowed = (p: Page): boolean => {
    if (Object.keys(activePerms).length === 0) return true;
    if (role === "executive") {
      if (p === "dashboard") return activePerms["Dashboard Overview"] ?? true;
      if (["production", "quality", "machine", "cost"].includes(p))
        return activePerms["Performance Analytics"] ?? true;
      if (["whatif", "sensitivity"].includes(p)) return activePerms["What-If Simulation"] ?? true;
      if (p === "reports") return activePerms["Laporan Eksekutif"] ?? true;
      if (
        ["etl", "data", "etlHistory", "users", "roles", "sources", "etlMonitor", "activity", "settings"].includes(
          p,
        )
      )
        return Boolean(activePerms["ETL & Admin"]);
      return false;
    }
    if (role === "analyst") {
      if (p === "dashboard") return activePerms["Dashboard Overview"] ?? true;
      if (["production", "quality", "machine", "cost"].includes(p))
        return activePerms["Performance Analytics"] ?? true;
      if (["whatif", "sensitivity"].includes(p)) return activePerms["What-If Simulation"] ?? true;
      if (["etl", "etlHistory"].includes(p)) return activePerms["ETL Management"] ?? true;
      if (p === "data") return activePerms["Production Records"] ?? true;
      return false;
    }
    if (role === "admin") {
      if (p === "dashboard") return activePerms["System Overview"] ?? true;
      if (p === "users") return activePerms["Manajemen Pengguna"] ?? true;
      if (p === "roles") return activePerms["Peran & Izin"] ?? true;
      if (["etlMonitor", "sources", "activity"].includes(p))
        return activePerms["Monitoring ETL"] ?? true;
      if (p === "settings") return activePerms["Pengaturan Sistem"] ?? true;
      return false;
    }
    return true;
  };
  const visibleNavGroups = useMemo(() => {
    const extraGroups =
      role === "executive" && Boolean(activePerms["ETL & Admin"])
        ? [
            ...roleNav.analyst.filter((g) => g.label === "DATA OPERATIONS"),
            ...roleNav.admin.filter((g) => g.label === "ADMINISTRATION"),
          ]
        : [];
    return [...roleNav[role], ...extraGroups]
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => isPageAllowed(item[0] as Page)),
      }))
      .filter((g) => g.items.length > 0);
  }, [role, rolePerms, configRev]);
  useEffect(() => {
    if (experience === "app" && !isPageAllowed(page)) {
      const firstAllowed = visibleNavGroups[0]?.items[0]?.[0] as Page | undefined;
      if (firstAllowed && firstAllowed !== page) {
        setPage(firstAllowed);
      }
    }
  }, [experience, page, rolePerms, configRev]);

  if (experience === "landing")
    return <Landing onLogin={() => setExperience("login")} data={allRows} />;
  if (experience === "login")
    return <Login onBack={() => setExperience("landing")} onSuccess={login} data={allRows} />;

  const roleLabel = {
    executive: "Executive / Management",
    analyst: "Data Analyst / Operator",
    admin: "System Administrator",
  }[role];
  const userName =
    sessionUser?.name ||
    { executive: "Aditya Rahman", analyst: "Nadia Putri", admin: "System Admin" }[role];
  const initials = userName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
  const adminOnly = ["users", "roles", "sources", "etlMonitor", "activity", "settings"].includes(
    page,
  );
  const showFilters = role !== "admin" && !adminOnly && !["etl", "etlHistory"].includes(page);
  return (
    <div className={`app-shell ${collapsed ? "collapsed" : ""}`}>
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`} aria-label="Navigasi utama">
        <div className="brand">
          <div className="brand-mark">
            <span />
            <span />
            <span />
          </div>
          <div>
            <b>Manufacturing</b>
            <strong>Insight</strong>
          </div>
          <button
            className="collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
            title={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
          >
            <Icon name="arrow" />
          </button>
        </div>
        <nav>
          {visibleNavGroups.map((g) => (
            <div className="nav-group" key={g.label}>
              <label>{g.label}</label>
              {g.items.map((item) => (
                <button
                  key={item[0]}
                  className={page === item[0] ? "active" : ""}
                  onClick={() => navigate(item[0] as Page)}
                  title={item[1]}
                  data-tooltip={item[1]}
                >
                  <Icon name={item[2]} />
                  <span>{item[1]}</span>
                  {page === item[0] && <i />}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="data-status">
            <div>
              <b>
                {role === "admin"
                  ? "Sistem Online"
                  : dataSource === "laravel"
                    ? "Laravel API + DB"
                    : datasetLoaded
                      ? "Dataset Power BI"
                      : "Memuat Dataset"}
              </b>
              <small>{role === "admin" ? "Semua layanan sehat" : `${fmt(allRows.length)} record siap`}</small>
            </div>
          </div>
          <div className="profile">
            <div>{initials}</div>
            <p>
              <b>{userName}</b>
              <small>{roleLabel}</small>
            </p>
            <button
              className="sidebar-logout"
              onClick={() => setLogoutConfirm(true)}
              title="Keluar"
            >
              <Icon name="logout" size={15} />
            </button>
          </div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Tutup navigasi" : "Buka navigasi"}
          >
            <Icon name="menu" />
          </button>
          <div className="breadcrumb">
            <span>Manufacturing Insight</span>
            <Icon name="arrow" size={13} />
            <b>{pageInfo[page][0]}</b>
          </div>
          <div className="top-actions" ref={notifWrapRef}>
            <div className="global-search" onClick={() => setCmdOpen(true)}>
              <Icon name="search" />
              <button type="button" onClick={() => setCmdOpen(true)}>
                Cari analisis atau mesin...
              </button>
              <kbd>⌘ K</kbd>
            </div>
            <button
              className="icon-btn"
              onClick={() => setNotifications(!notifications)}
              aria-label="Notifikasi"
            >
              <Icon name="bell" />
              {unreadCount > 0 && <span className="bell-count">{unreadCount}</span>}
            </button>
            <button
              className="avatar"
              onClick={() => setLogoutConfirm(true)}
              title="Keluar dari aplikasi"
            >
              {initials}
            </button>
            {notifications && (
              <div className="notification-popover">
                <div className="notif-head">
                  <b>Notifikasi</b>
                  <span className="badge info">{unreadCount} belum dibaca</span>
                </div>
                <div className="notif-list">
                  {notifItems.map((n) => (
                    <button
                      key={n.id}
                      className={`notif-item ${n.read ? "" : "unread"}`}
                      onClick={() => {
                        markNotifRead([n.id]);
                        setNotifications(false);
                        if (n.target) navigate(n.target);
                      }}
                    >
                      <b>{n.title}</b>
                      <p>{n.body}</p>
                      <small>{n.time}</small>
                    </button>
                  ))}
                </div>
                <button
                  className="notif-mark-btn"
                  onClick={() => {
                    markNotifRead(notifItems.map((x) => x.id));
                    setNotifications(false);
                  }}
                >
                  Tandai semua dibaca
                </button>
              </div>
            )}
          </div>
        </header>
        <main>
          {notice && (
            <div className="toast">
              <Icon name="check" />
              <div>
                <b>Informasi</b>
                <span>{notice}</span>
              </div>
              <button onClick={() => setNotice("")}>
                <Icon name="close" />
              </button>
            </div>
          )}
          <div className="page-title">
            <div>
              {page === "dashboard" && (
                <span className="welcome-line">Selamat datang, {userName.split(" ")[0]}</span>
              )}
              <div className="title-line">
                <h1>{pageInfo[page][0]}</h1>
              </div>
              <p>{pageInfo[page][1]}</p>
            </div>
            <div className="page-actions">
              <button
                className="outline-btn"
                onClick={() => {
                  downloadCsv(data, `manufacturing-insight-${page}.csv`);
                  setNotice(`File manufacturing-insight-${page}.csv (${fmt(data.length)} record) berhasil diunduh.`);
                }}
              >
                <Icon name="download" /> Ekspor Laporan
              </button>
            </div>
          </div>
          {showFilters && (
            <div className="filter-bar">
              <div className="period-control" ref={periodWrapRef}>
                <label htmlFor="global-date-range">Rentang tanggal</label>
                <button
                  id="global-date-range"
                  type="button"
                  className={`period-trigger-btn ${calendarOpen ? "is-open" : ""}`}
                  aria-expanded={calendarOpen}
                  aria-haspopup="dialog"
                  onClick={() => setCalendarOpen((v) => !v)}
                >
                  <span className="period-trigger-icon" aria-hidden="true">
                    <Icon name="calendar" size={14} />
                  </span>
                  <span className="period-trigger-text">{dateRangeLabel}</span>
                  <span className="period-trigger-chevron" aria-hidden="true">
                    <Icon name="arrow" size={13} />
                  </span>
                </button>
                {calendarOpen && (
                  <CustomDatePopover
                    minDate={datasetBounds.minDate}
                    maxDate={datasetBounds.maxDate}
                    activeRange={dateRange}
                    startDate={customStart}
                    endDate={customEnd}
                    onApplyRange={(nextRange, start, end) => {
                      setDateRange(nextRange);
                      setCustomStart(start);
                      setCustomEnd(end);
                      setCalendarOpen(false);
                    }}
                    onReset={() => {
                      setDateRange("all");
                      setCustomStart(datasetBounds.minDate);
                      setCustomEnd(datasetBounds.maxDate);
                      setCalendarOpen(false);
                    }}
                    onClose={() => setCalendarOpen(false)}
                  />
                )}
              </div>
              <label>
                Plant
                <select value={plant} onChange={(e) => setPlant(e.target.value)}>
                  <option>Semua Plant</option>
                  {[...new Set(allRows.map((r) => r.plant))].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Departemen
                <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                  <option>Semua Departemen</option>
                  {[...new Set(allRows.map((r) => r.dept))].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Product Line
                <select value={product} onChange={(e) => setProduct(e.target.value)}>
                  <option>Semua Product Line</option>
                  {[...new Set(allRows.map((r) => r.product))].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Shift
                <select value={shift} onChange={(e) => setShift(e.target.value)}>
                  <option>Semua Shift</option>
                  {[...new Set(allRows.map((r) => r.shift))].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <div className="last-update">
                {hasActiveFilter ? (
                  <button type="button" className="filter-reset-btn" onClick={resetAllFilters}>
                    Reset filter
                  </button>
                ) : (
                  <>
                    Terakhir diperbarui
                    <br />
                    <b>Preview session</b>
                  </>
                )}
              </div>
            </div>
          )}
          {data.length === 0 ? (
            <Card className="empty-state">
              <Icon name="filter" size={32} />
              <h3>Tidak ada data untuk filter ini</h3>
              <p>
                Tidak ditemukan transaksi untuk periode {dateRangeLabel} dengan kombinasi filter
                saat ini.
              </p>
              <button className="outline-btn" onClick={resetAllFilters}>
                Reset filter
              </button>
            </Card>
          ) : (
            <>
              {page === "dashboard" &&
                (role === "admin" ? (
                  <AdminDashboard navigate={navigate} />
                ) : (
                  <Dashboard data={data} navigate={navigate} periodLabel={dateRangeLabel} />
                ))}
              {(["production", "quality", "machine", "cost"] as Page[]).includes(page) && (
                <AnalysisPage
                  key={page}
                  type={page as "production" | "quality" | "machine" | "cost"}
                  data={data}
                  onMachine={setMachineDetail}
                  defaultPeriodLabel={dateRangeLabel}
                />
              )}
              {page === "whatif" && <WhatIf data={data} />}
              {page === "sensitivity" && <Sensitivity data={data} />}
              {page === "etl" && (
                <ETL
                  onReload={() => {
                    fetch("/api/records")
                      .then((r) => (r.ok ? r.json() : null))
                      .then((j) => {
                        if (Array.isArray(j?.data) && j.data.length > 0) setAllRows(j.data);
                      })
                      .catch(() => {});
                  }}
                />
              )}
              {page === "data" && <DataExplorer sourceRows={data} onMachine={setMachineDetail} />}
              {page === "reports" && <Reports data={data} periodLabel={dateRangeLabel} />}
              {page === "etlHistory" && <EtlHistory />}
              {page === "users" && <UserManagement />}
              {(["roles", "sources", "etlMonitor", "activity", "settings"] as Page[]).includes(
                page,
              ) && <AdminModule page={page} onConfigChange={syncAdminConfig} />}
            </>
          )}
          <footer>
            <span>Manufacturing Insight · Sistem Informasi Eksekutif (SIE)</span>
            <span>Sumber: dataset produksi 2024 (Power BI ETL) · {fmt(allRows.length)} record</span>
          </footer>
        </main>
      </div>
      {mobileOpen && (
        <button
          className="mobile-scrim"
          onClick={() => setMobileOpen(false)}
          aria-label="Tutup menu"
        />
      )}
      {machineDetail && (
        <MachineDetail
          id={machineDetail}
          contextData={data}
          onBack={() => setMachineDetail(null)}
        />
      )}
      {logoutConfirm && (
        <div className="modal-backdrop" onClick={() => setLogoutConfirm(false)}>
          <div className="confirm-modal logout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">
              <Icon name="logout" size={22} />
            </div>
            <h3>Keluar dari Manufacturing Insight?</h3>
            <p>Sesi Anda akan diakhiri. Anda perlu login kembali untuk mengakses dashboard.</p>
            <div className="logout-user-pill">
              <b>{userName}</b>
              <span>· {roleLabel}</span>
            </div>
            <div className="modal-actions">
              <button className="outline-btn" onClick={() => setLogoutConfirm(false)}>
                Batal
              </button>
              <button
                className="primary-btn"
                onClick={() => {
                  setLogoutConfirm(false);
                  logout();
                }}
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
      {cmdOpen && (
        <div className="modal-backdrop" onClick={() => setCmdOpen(false)}>
          <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-input-wrap">
              <Icon name="search" />
              <input
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Lompat ke halaman atau ID mesin (mis. CNC-102)..."
              />
              <button className="outline-btn" onClick={() => setCmdOpen(false)}>
                Esc
              </button>
            </div>
            <div className="cmd-list">
              {roleNav[role]
                .flatMap((g) => g.items)
                .filter(([, label]) => label.toLowerCase().includes(cmdQuery.toLowerCase()))
                .map(([key, label]) => (
                  <button
                    key={key}
                    className="cmd-item"
                    onClick={() => {
                      navigate(key as Page);
                      setCmdOpen(false);
                      setCmdQuery("");
                    }}
                  >
                    <span>{label}</span>
                    <small>Halaman</small>
                  </button>
                ))}
              {[...new Set(allRows.map((r) => r.machine))]
                .filter((m) => m.toLowerCase().includes(cmdQuery.toLowerCase()))
                .slice(0, 5)
                .map((m) => (
                  <button
                    key={m}
                    className="cmd-item"
                    onClick={() => {
                      setMachineDetail(m);
                      setCmdOpen(false);
                      setCmdQuery("");
                    }}
                  >
                    <span className="mono">{m}</span>
                    <small>Detail Mesin</small>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
