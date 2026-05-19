// ============================================================
//  UniConvert – Static Conversion Data & Logic
//  Semua kurs dan rumus di-hardcode di sini (tanpa API)
// ============================================================

export type CategoryId = "temperature" | "weight" | "length" | "currency" | "area" | "speed";

export interface Unit {
  id: string;
  label: string;
  symbol: string;
}

export interface Category {
  id: CategoryId;
  label: string;
  icon: string;
  color: string;
  gradient: string;
  units: Unit[];
  convert: (value: number, from: string, to: string) => number;
}

// ─── 1. SUHU ─────────────────────────────────────────────────
function convertTemperature(value: number, from: string, to: string): number {
  if (from === to) return value;

  // convert to Celsius first
  let celsius: number;
  switch (from) {
    case "celsius":    celsius = value; break;
    case "fahrenheit": celsius = (value - 32) * (5 / 9); break;
    case "kelvin":     celsius = value - 273.15; break;
    case "rankine":    celsius = (value - 491.67) * (5 / 9); break;
    default:           celsius = value;
  }

  // convert from Celsius to target
  switch (to) {
    case "celsius":    return celsius;
    case "fahrenheit": return celsius * (9 / 5) + 32;
    case "kelvin":     return celsius + 273.15;
    case "rankine":    return (celsius + 273.15) * (9 / 5);
    default:           return celsius;
  }
}

// ─── 2. BERAT ────────────────────────────────────────────────
// Base unit: gram
const weightToGram: Record<string, number> = {
  miligram:   0.001,
  gram:       1,
  kilogram:   1000,
  ton:        1_000_000,
  ons:        31.1035,    // troy ounce
  pound:      453.592,
  stone:      6_350.29,
  ounce:      28.3495,    // avoirdupois ounce
};

function convertWeight(value: number, from: string, to: string): number {
  const grams = value * (weightToGram[from] ?? 1);
  return grams / (weightToGram[to] ?? 1);
}

// ─── 3. PANJANG ──────────────────────────────────────────────
// Base unit: meter
const lengthToMeter: Record<string, number> = {
  milimeter:  0.001,
  sentimeter: 0.01,
  meter:      1,
  kilometer:  1000,
  inci:       0.0254,
  kaki:       0.3048,
  yard:       0.9144,
  mil:        1609.344,
  nautikal:   1852,
};

function convertLength(value: number, from: string, to: string): number {
  const meters = value * (lengthToMeter[from] ?? 1);
  return meters / (lengthToMeter[to] ?? 1);
}

// ─── 4. MATA UANG ─────────────────────────────────────────────
// Kurs terhadap USD (hardcoded, per Mei 2025 – perkiraan)
const currencyToUSD: Record<string, number> = {
  usd: 1,
  idr: 0.0000628,   // 1 IDR ≈ 0.0000628 USD  →  1 USD ≈ 15,924 IDR
  eur: 1.085,
  gbp: 1.27,
  jpy: 0.00641,
  sgd: 0.734,
  myr: 0.214,
  cny: 0.138,
  aud: 0.643,
  cad: 0.725,
  chf: 1.11,
  krw: 0.000717,
  thb: 0.0277,
  inr: 0.01194,
  php: 0.0173,
};

function convertCurrency(value: number, from: string, to: string): number {
  const usd = value * (currencyToUSD[from] ?? 1);
  return usd / (currencyToUSD[to] ?? 1);
}

// ─── 5. LUAS ──────────────────────────────────────────────────
// Base unit: meter persegi
const areaToM2: Record<string, number> = {
  mm2:     0.000001,
  cm2:     0.0001,
  m2:      1,
  km2:     1_000_000,
  hektar:  10_000,
  are:     100,
  inci2:   0.00064516,
  kaki2:   0.092903,
  yard2:   0.836127,
  mil2:    2_589_988.11,
  acre:    4_046.856,
};

function convertArea(value: number, from: string, to: string): number {
  const m2 = value * (areaToM2[from] ?? 1);
  return m2 / (areaToM2[to] ?? 1);
}

// ─── 6. KECEPATAN ────────────────────────────────────────────
// Base unit: m/s
const speedToMs: Record<string, number> = {
  ms:    1,
  kmh:   1 / 3.6,
  mph:   0.44704,
  knot:  0.514444,
  fps:   0.3048,
  mach:  343,
};

function convertSpeed(value: number, from: string, to: string): number {
  const ms = value * (speedToMs[from] ?? 1);
  return ms / (speedToMs[to] ?? 1);
}

// ─── EXPORT CATEGORIES ───────────────────────────────────────
export const CATEGORIES: Category[] = [
  {
    id: "temperature",
    label: "Suhu",
    icon: "🌡️",
    color: "#f43f5e",
    gradient: "linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)",
    convert: convertTemperature,
    units: [
      { id: "celsius",    label: "Celsius",    symbol: "°C" },
      { id: "fahrenheit", label: "Fahrenheit", symbol: "°F" },
      { id: "kelvin",     label: "Kelvin",     symbol: "K"  },
      { id: "rankine",    label: "Rankine",    symbol: "°R" },
    ],
  },
  {
    id: "weight",
    label: "Berat",
    icon: "⚖️",
    color: "#6c63ff",
    gradient: "linear-gradient(135deg, #6c63ff 0%, #a78bfa 100%)",
    convert: convertWeight,
    units: [
      { id: "miligram",  label: "Miligram",  symbol: "mg" },
      { id: "gram",      label: "Gram",      symbol: "g"  },
      { id: "kilogram",  label: "Kilogram",  symbol: "kg" },
      { id: "ton",       label: "Ton",       symbol: "t"  },
      { id: "ons",       label: "Ons (troy)",symbol: "oz t" },
      { id: "pound",     label: "Pound",     symbol: "lb" },
      { id: "stone",     label: "Stone",     symbol: "st" },
      { id: "ounce",     label: "Ounce",     symbol: "oz" },
    ],
  },
  {
    id: "length",
    label: "Panjang",
    icon: "📏",
    color: "#22d3ee",
    gradient: "linear-gradient(135deg, #22d3ee 0%, #6c63ff 100%)",
    convert: convertLength,
    units: [
      { id: "milimeter",  label: "Milimeter",  symbol: "mm" },
      { id: "sentimeter", label: "Sentimeter", symbol: "cm" },
      { id: "meter",      label: "Meter",      symbol: "m"  },
      { id: "kilometer",  label: "Kilometer",  symbol: "km" },
      { id: "inci",       label: "Inci",       symbol: "in" },
      { id: "kaki",       label: "Kaki",       symbol: "ft" },
      { id: "yard",       label: "Yard",       symbol: "yd" },
      { id: "mil",        label: "Mil",        symbol: "mi" },
      { id: "nautikal",   label: "Mil Nautikal", symbol: "nmi" },
    ],
  },
  {
    id: "currency",
    label: "Mata Uang",
    icon: "💱",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #f43f5e 100%)",
    convert: convertCurrency,
    units: [
      { id: "idr", label: "Rupiah",          symbol: "IDR" },
      { id: "usd", label: "Dolar AS",        symbol: "USD" },
      { id: "eur", label: "Euro",            symbol: "EUR" },
      { id: "gbp", label: "Pound Sterling",  symbol: "GBP" },
      { id: "jpy", label: "Yen Jepang",      symbol: "JPY" },
      { id: "sgd", label: "Dolar Singapura", symbol: "SGD" },
      { id: "myr", label: "Ringgit Malaysia",symbol: "MYR" },
      { id: "cny", label: "Yuan Tiongkok",   symbol: "CNY" },
      { id: "aud", label: "Dolar Australia", symbol: "AUD" },
      { id: "cad", label: "Dolar Kanada",    symbol: "CAD" },
      { id: "chf", label: "Franc Swiss",     symbol: "CHF" },
      { id: "krw", label: "Won Korea",       symbol: "KRW" },
      { id: "thb", label: "Baht Thailand",   symbol: "THB" },
      { id: "inr", label: "Rupee India",     symbol: "INR" },
      { id: "php", label: "Peso Filipina",   symbol: "PHP" },
    ],
  },
  {
    id: "area",
    label: "Luas",
    icon: "🗺️",
    color: "#10b981",
    gradient: "linear-gradient(135deg, #10b981 0%, #22d3ee 100%)",
    convert: convertArea,
    units: [
      { id: "mm2",    label: "mm²",          symbol: "mm²" },
      { id: "cm2",    label: "cm²",          symbol: "cm²" },
      { id: "m2",     label: "Meter Persegi",symbol: "m²"  },
      { id: "km2",    label: "km²",          symbol: "km²" },
      { id: "hektar", label: "Hektar",       symbol: "ha"  },
      { id: "are",    label: "Are",          symbol: "a"   },
      { id: "inci2",  label: "Inci Persegi", symbol: "in²" },
      { id: "kaki2",  label: "Kaki Persegi", symbol: "ft²" },
      { id: "yard2",  label: "Yard Persegi", symbol: "yd²" },
      { id: "acre",   label: "Acre",         symbol: "ac"  },
    ],
  },
  {
    id: "speed",
    label: "Kecepatan",
    icon: "🚀",
    color: "#a78bfa",
    gradient: "linear-gradient(135deg, #a78bfa 0%, #f43f5e 100%)",
    convert: convertSpeed,
    units: [
      { id: "ms",   label: "Meter/detik",  symbol: "m/s"  },
      { id: "kmh",  label: "Kilometer/jam",symbol: "km/h" },
      { id: "mph",  label: "Mil/jam",      symbol: "mph"  },
      { id: "knot", label: "Knot",         symbol: "kn"   },
      { id: "fps",  label: "Kaki/detik",   symbol: "fps"  },
      { id: "mach", label: "Mach",         symbol: "Ma"   },
    ],
  },
];

export function getCategoryById(id: CategoryId): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function formatResult(value: number): string {
  if (!isFinite(value)) return "∞";
  if (isNaN(value)) return "—";
  if (Math.abs(value) >= 1e12 || (Math.abs(value) < 0.0001 && value !== 0)) {
    return value.toExponential(6);
  }
  // trim trailing zeros up to 8 decimal places
  return parseFloat(value.toFixed(8)).toLocaleString("id-ID", {
    maximumFractionDigits: 8,
  });
}
