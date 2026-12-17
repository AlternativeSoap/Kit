import type { AmoTradeId } from "../_amo/trades";

export type UnionId =
  | "3f"
  | "hk"
  | "foa"
  | "metal"
  | "tl"
  | "kost"
  | "ida"
  | "di";

export type UnionDef = {
  id: UnionId;
  nameDa: string;
  nameEn: string;
  trades: AmoTradeId[];
  coversDa: string[];
  coversEn: string[];
  links: Array<{ labelDa: string; labelEn: string; href: string }>;
};

export const UNIONS: readonly UnionDef[] = [
  {
    id: "3f",
    nameDa: "3F",
    nameEn: "3F",
    trades: ["lager", "byggeri", "industri", "hotel", "handel"],
    coversDa: [
      "Mindsteløn / timeløn i overenskomsten",
      "Tillæg (fx aften, nat, weekend)",
      "Arbejdstid og overarbejde",
      "Pension og ferie",
      "Opsigelsesvarsler",
    ],
    coversEn: [
      "Minimum / hourly pay in the agreement",
      "Allowances (e.g. evening, night, weekend)",
      "Working time and overtime",
      "Pension and holiday pay",
      "Notice periods",
    ],
    links: [
      {
        labelDa: "3F – overenskomster",
        labelEn: "3F – collective agreements",
        href: "https://www.3f.dk/",
      },
    ],
  },
  {
    id: "hk",
    nameDa: "HK",
    nameEn: "HK",
    trades: ["kontor", "handel"],
    coversDa: [
      "Funktionærlignende vilkår / kontor",
      "Løntrin og tillæg",
      "Arbejdstid og flekstid",
      "Pension og barsel",
      "Kompetenceudvikling",
    ],
    coversEn: [
      "White-collar style terms / office",
      "Pay grades and allowances",
      "Working time and flextime",
      "Pension and parental leave",
      "Skills development",
    ],
    links: [
      {
        labelDa: "HK – overenskomster",
        labelEn: "HK – collective agreements",
        href: "https://www.hk.dk/",
      },
    ],
  },
  {
    id: "foa",
    nameDa: "FOA",
    nameEn: "FOA",
    trades: ["sundhed"],
    coversDa: [
      "Løn og tillæg i omsorg/sundhed",
      "Vagter og rådighed",
      "Pension og ferie",
      "Arbejdsmiljø og tillidsrepræsentant",
    ],
    coversEn: [
      "Pay and allowances in care/health",
      "Shifts and on-call",
      "Pension and holiday",
      "OHS and shop steward",
    ],
    links: [
      {
        labelDa: "FOA – overenskomster",
        labelEn: "FOA – collective agreements",
        href: "https://www.foa.dk/",
      },
    ],
  },
  {
    id: "metal",
    nameDa: "Dansk Metal",
    nameEn: "Danish Metalworkers",
    trades: ["industri", "byggeri"],
    coversDa: [
      "Timeløn og akkord",
      "Skifteholdstillæg",
      "Uddannelse og lærlinge",
      "Pension og ferie",
    ],
    coversEn: [
      "Hourly pay and piecework",
      "Shift allowances",
      "Training and apprentices",
      "Pension and holiday",
    ],
    links: [
      {
        labelDa: "Dansk Metal",
        labelEn: "Danish Metalworkers",
        href: "https://www.danskmetal.dk/",
      },
    ],
  },
  {
    id: "tl",
    nameDa: "Teknisk Landsforbund",
    nameEn: "TL – Technical Workers",
    trades: ["kontor", "industri"],
    coversDa: [
      "Tekniske funktionærer",
      "Løn og arbejdstid",
      "Pension og ferie",
    ],
    coversEn: [
      "Technical white-collar staff",
      "Pay and working time",
      "Pension and holiday",
    ],
    links: [
      {
        labelDa: "TL",
        labelEn: "TL",
        href: "https://www.tl.dk/",
      },
    ],
  },
  {
    id: "kost",
    nameDa: "Kost & Ernæringsforbundet",
    nameEn: "Diet and Nutrition Union",
    trades: ["hotel", "sundhed"],
    coversDa: [
      "Køkken og ernæring",
      "Løn og tillæg",
      "Arbejdstid i service",
    ],
    coversEn: [
      "Kitchen and nutrition",
      "Pay and allowances",
      "Working time in service",
    ],
    links: [
      {
        labelDa: "Kost & Ernæringsforbundet",
        labelEn: "Diet and Nutrition Union",
        href: "https://www.kost.dk/",
      },
    ],
  },
  {
    id: "ida",
    nameDa: "IDA",
    nameEn: "IDA",
    trades: ["kontor", "industri"],
    coversDa: [
      "Akademiske / tekniske stillinger",
      "Individuelle aftaler og overenskomster",
      "Pension og forsikring",
    ],
    coversEn: [
      "Academic / technical roles",
      "Individual and collective agreements",
      "Pension and insurance",
    ],
    links: [
      {
        labelDa: "IDA",
        labelEn: "IDA",
        href: "https://www.ida.dk/",
      },
    ],
  },
  {
    id: "di",
    nameDa: "DI (arbejdsgiver)",
    nameEn: "DI (employer)",
    trades: ["industri", "lager", "handel", "byggeri"],
    coversDa: [
      "Arbejdsgiverside af mange private overenskomster",
      "Brancheaftaler inden for industri og service",
    ],
    coversEn: [
      "Employer side of many private agreements",
      "Sector agreements in industry and services",
    ],
    links: [
      {
        labelDa: "Dansk Industri",
        labelEn: "Confederation of Danish Industry",
        href: "https://www.danskindustri.dk/",
      },
    ],
  },
];

export const PACKAGE_TOPICS = {
  da: [
    "Grundløn / timeløn",
    "Personlige tillæg",
      "Aften-, nat- eller weekendtillæg",
    "Pension (arbejdsgiverandel i pakke-skønnet)",
    "Feriepenge / feriefridage (kun hvis relevant)",
    "Sundhedsordning / forsikring",
    "Andre goder (fx fri telefon, frokost)",
  ],
  en: [
    "Base / hourly pay",
    "Personal allowances",
    "Evening, night, or weekend pay",
    "Pension (employer share in the package estimate)",
    "Holiday pay / extra holiday days (only if relevant)",
    "Health plan / insurance",
    "Other benefits (e.g. phone, lunch)",
  ],
} as const;

export type PayPackageInput = {
  baseMonthly: number;
  allowancesMonthly: number;
  pensionPercent: number;
  holidayPercent: number;
  otherMonthly: number;
};

export type PayPackageResult = {
  /** Base + allowances + other benefits per month (not necessarily cash in hand). */
  monthlyCash: number;
  employerPensionMonthly: number;
  holidayMonthly: number;
  holidayYearly: number;
  /** Rough package value per month (pay + employer pension + holiday accrual). */
  monthlyTotal: number;
  yearlyTotal: number;
};

/**
 * Rough package overview from user-entered numbers.
 * Holiday % is treated as the usual Danish accrual rate on monthly
 * holiday-qualifying pay (e.g. 12.5% → yearly ≈ monthly × 12 × 12.5%).
 * Not take-home pay and not an official settlement.
 */
export function calculatePayPackage(
  input: PayPackageInput,
): PayPackageResult | null {
  const {
    baseMonthly,
    allowancesMonthly,
    pensionPercent,
    holidayPercent,
    otherMonthly,
  } = input;
  if (
    !(baseMonthly > 0) ||
    ![allowancesMonthly, pensionPercent, holidayPercent, otherMonthly].every(
      (n) => Number.isFinite(n) && n >= 0,
    )
  ) {
    return null;
  }
  const monthlyCash = baseMonthly + allowancesMonthly + otherMonthly;
  const pensionBase = baseMonthly + allowancesMonthly;
  const employerPensionMonthly = (pensionBase * pensionPercent) / 100;
  const holidayMonthly = (pensionBase * holidayPercent) / 100;
  const holidayYearly = holidayMonthly * 12;
  const monthlyTotal =
    monthlyCash + employerPensionMonthly + holidayMonthly;
  return {
    monthlyCash,
    employerPensionMonthly,
    holidayMonthly,
    holidayYearly,
    monthlyTotal,
    yearlyTotal: monthlyCash * 12 + employerPensionMonthly * 12 + holidayYearly,
  };
}

export function unionsForTrade(tradeId: AmoTradeId | "all"): UnionDef[] {
  if (tradeId === "all" || tradeId === "general") return [...UNIONS];
  return UNIONS.filter((u) => u.trades.includes(tradeId));
}
