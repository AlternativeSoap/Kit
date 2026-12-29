/** Extra popular utilities appended into SIMPLE_TOOL_DEFS. */
import type { SimpleResultRow, SimpleToolDef } from "./defs";

function num(v: string | undefined): number | undefined {
  if (v === undefined || !v.trim()) return undefined;
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) ? n : undefined;
}

function round(n: number, d = 4): string {
  const f = 10 ** d;
  return String(Math.round(n * f) / f);
}

function money(labelEn: string, labelDa: string, value: string): SimpleResultRow {
  return { labelEn, labelDa, value, numeric: true };
}

const MORSE: Record<string, string> = {
  a: ".-",
  b: "-...",
  c: "-.-.",
  d: "-..",
  e: ".",
  f: "..-.",
  g: "--.",
  h: "....",
  i: "..",
  j: ".---",
  k: "-.-",
  l: ".-..",
  m: "--",
  n: "-.",
  o: "---",
  p: ".--.",
  q: "--.-",
  r: ".-.",
  s: "...",
  t: "-",
  u: "..-",
  v: "...-",
  w: ".--",
  x: "-..-",
  y: "-.--",
  z: "--..",
  "0": "-----",
  "1": ".----",
  "2": "..---",
  "3": "...--",
  "4": "....-",
  "5": ".....",
  "6": "-....",
  "7": "--...",
  "8": "---..",
  "9": "----.",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "!": "-.-.--",
  " ": "/",
};

const MORSE_REV = Object.fromEntries(
  Object.entries(MORSE).map(([k, v]) => [v, k]),
);

const NATO: Record<string, string> = {
  a: "Alfa",
  b: "Bravo",
  c: "Charlie",
  d: "Delta",
  e: "Echo",
  f: "Foxtrot",
  g: "Golf",
  h: "Hotel",
  i: "India",
  j: "Juliett",
  k: "Kilo",
  l: "Lima",
  m: "Mike",
  n: "November",
  o: "Oscar",
  p: "Papa",
  q: "Quebec",
  r: "Romeo",
  s: "Sierra",
  t: "Tango",
  u: "Uniform",
  v: "Victor",
  w: "Whiskey",
  x: "X-ray",
  y: "Yankee",
  z: "Zulu",
  "0": "Zero",
  "1": "One",
  "2": "Two",
  "3": "Three",
  "4": "Four",
  "5": "Five",
  "6": "Six",
  "7": "Seven",
  "8": "Eight",
  "9": "Nine",
};

/** Basic Braille patterns for a–z and 0–9 (Unicode Braille). */
const BRAILLE: Record<string, string> = {
  a: "⠁",
  b: "⠃",
  c: "⠉",
  d: "⠙",
  e: "⠑",
  f: "⠋",
  g: "⠛",
  h: "⠓",
  i: "⠊",
  j: "⠚",
  k: "⠅",
  l: "⠇",
  m: "⠍",
  n: "⠝",
  o: "⠕",
  p: "⠏",
  q: "⠟",
  r: "⠗",
  s: "⠎",
  t: "⠞",
  u: "⠥",
  v: "⠧",
  w: "⠺",
  x: "⠭",
  y: "⠽",
  z: "⠵",
  "1": "⠁",
  "2": "⠃",
  "3": "⠉",
  "4": "⠙",
  "5": "⠑",
  "6": "⠋",
  "7": "⠛",
  "8": "⠓",
  "9": "⠊",
  "0": "⠚",
  " ": "⠀",
};

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function cvrValid(digits: string): boolean {
  if (!/^\d{8}$/.test(digits)) return false;
  const w = [2, 7, 6, 5, 4, 3, 2, 1];
  let sum = 0;
  for (let i = 0; i < 8; i++) sum += Number(digits[i]) * w[i]!;
  return sum % 11 === 0;
}

function cprMod11Ok(digits: string): boolean | null {
  if (!/^\d{10}$/.test(digits)) return null;
  // CPR after Oct 2007 may skip mod-11; still useful as a soft check.
  const w = [4, 3, 2, 7, 6, 5, 4, 3, 2, 1];
  let sum = 0;
  for (let i = 0; i < 10; i++) sum += Number(digits[i]) * w[i]!;
  return sum % 11 === 0;
}

function easterSunday(year: number): Date {
  // Anonymous Gregorian algorithm
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function iso(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

function wordsEn(n: number): string {
  if (!Number.isFinite(n) || n < 0 || n > 999_999) return "";
  const ones = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "eleven",
    "twelve",
    "thirteen",
    "fourteen",
    "fifteen",
    "sixteen",
    "seventeen",
    "eighteen",
    "nineteen",
  ];
  const tens = [
    "",
    "",
    "twenty",
    "thirty",
    "forty",
    "fifty",
    "sixty",
    "seventy",
    "eighty",
    "ninety",
  ];
  const under100 = (x: number): string => {
    if (x < 20) return ones[x]!;
    const t = Math.floor(x / 10);
    const o = x % 10;
    return o ? `${tens[t]}-${ones[o]}` : tens[t]!;
  };
  const under1000 = (x: number): string => {
    if (x < 100) return under100(x);
    const h = Math.floor(x / 100);
    const r = x % 100;
    return r ? `${ones[h]} hundred ${under100(r)}` : `${ones[h]} hundred`;
  };
  if (n < 1000) return under1000(n);
  const th = Math.floor(n / 1000);
  const r = n % 1000;
  return r
    ? `${under1000(th)} thousand ${under1000(r)}`
    : `${under1000(th)} thousand`;
}

function wordsDa(n: number): string {
  if (!Number.isFinite(n) || n < 0 || n > 999_999) return "";
  const ones = [
    "nul",
    "en",
    "to",
    "tre",
    "fire",
    "fem",
    "seks",
    "syv",
    "otte",
    "ni",
    "ti",
    "elleve",
    "tolv",
    "tretten",
    "fjorten",
    "femten",
    "seksten",
    "sytten",
    "atten",
    "nitten",
  ];
  const tens = [
    "",
    "",
    "tyve",
    "tredive",
    "fyrre",
    "halvtreds",
    "tres",
    "halvfjerds",
    "firs",
    "halvfems",
  ];
  const under100 = (x: number): string => {
    if (x < 20) return ones[x]!;
    const t = Math.floor(x / 10);
    const o = x % 10;
    if (!o) return tens[t]!;
    // Danish: ones-og-tens (enogtyve)
    const oneWord = o === 1 ? "en" : ones[o]!;
    return `${oneWord}og${tens[t]}`;
  };
  const under1000 = (x: number): string => {
    if (x < 100) return under100(x);
    const h = Math.floor(x / 100);
    const r = x % 100;
    const hund = h === 1 ? "et hundrede" : `${ones[h]} hundrede`;
    return r ? `${hund} ${under100(r)}` : hund;
  };
  if (n < 1000) return under1000(n);
  const th = Math.floor(n / 1000);
  const r = n % 1000;
  const tus = th === 1 ? "et tusind" : `${under1000(th)} tusind`;
  return r ? `${tus} ${under1000(r)}` : tus;
}

/** Approx moon phase 0–1 from date (simple Conway-ish). */
function moonPhase(d: Date): { nameEn: string; nameDa: string; pct: number } {
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  let r = year % 100;
  r %= 19;
  if (r > 9) r -= 19;
  r = ((r * 11) % 30) + month + day;
  if (month < 3) r += 2;
  const age = (r < 0 ? r + 30 : r) % 30;
  const pct = Math.round((age / 29.53) * 100);
  if (age < 2) return { nameEn: "New moon", nameDa: "Nymåne", pct };
  if (age < 7) return { nameEn: "Waxing crescent", nameDa: "Tiltagende sigt", pct };
  if (age < 9) return { nameEn: "First quarter", nameDa: "Første kvarter", pct };
  if (age < 14) return { nameEn: "Waxing gibbous", nameDa: "Tiltagende næsten fuld", pct };
  if (age < 16) return { nameEn: "Full moon", nameDa: "Fuldmåne", pct };
  if (age < 22) return { nameEn: "Waning gibbous", nameDa: "Aftagende næsten fuld", pct };
  if (age < 24) return { nameEn: "Last quarter", nameDa: "Sidste kvarter", pct };
  return { nameEn: "Waning crescent", nameDa: "Aftagende sigt", pct };
}

function randomPick(lines: string[], avoid?: string): string {
  const items = lines.map((l) => l.trim()).filter(Boolean);
  if (!items.length) return "";
  if (items.length === 1) return items[0]!;
  const pool = avoid ? items.filter((i) => i !== avoid) : items;
  const use = pool.length ? pool : items;
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return use[buf[0]! % use.length]!;
}

/** Wall time in a zone → UTC ms (Intl-only, no libs). */
function zonedWallToUtcMs(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string,
): number {
  const asUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const partsOf = (ms: number) => {
    const parts = dtf.formatToParts(new Date(ms));
    const map: Record<string, string> = {};
    for (const p of parts) {
      if (p.type !== "literal") map[p.type] = p.value;
    }
    return Date.UTC(
      Number(map.year),
      Number(map.month) - 1,
      Number(map.day),
      Number(map.hour) % 24,
      Number(map.minute),
      Number(map.second || "0"),
    );
  };
  let utc = asUtc;
  for (let i = 0; i < 3; i++) {
    const got = partsOf(utc);
    utc += asUtc - got;
  }
  return utc;
}

function formatInZone(ms: number, timeZone: string): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(ms));
}

function daysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

function cprFullYear(yy: number, serial7: number): number {
  if (serial7 <= 3) return 1900 + yy;
  if (serial7 === 4 || serial7 === 9) {
    return yy <= 36 ? 2000 + yy : 1900 + yy;
  }
  if (serial7 >= 5 && serial7 <= 8) {
    return yy <= 57 ? 2000 + yy : 1800 + yy;
  }
  return 1900 + yy;
}

function textToBraille(text: string): { out: string; skipped: number } {
  let out = "";
  let skipped = 0;
  let inNumber = false;
  for (const ch of text.toLowerCase()) {
    if (/\d/.test(ch)) {
      if (!inNumber) {
        out += "⠼";
        inNumber = true;
      }
      out += BRAILLE[ch] ?? "⠿";
      continue;
    }
    inNumber = false;
    if (ch === " ") {
      out += BRAILLE[" "] ?? "⠀";
      continue;
    }
    if (BRAILLE[ch]) out += BRAILLE[ch];
    else {
      out += "⠿";
      skipped += 1;
    }
  }
  return { out, skipped };
}

let lastPick = "";

export const EXTRA_SIMPLE_TOOL_DEFS: SimpleToolDef[] = [
  {
    id: "amortisering",
    nameEn: "Amortization schedule",
    nameDa: "Amortiseringstabel",
    descriptionEn:
      "See monthly payment and a full principal vs interest schedule for a fixed loan.",
    descriptionDa:
      "Se månedlig ydelse og en fuld tabel med afdrag kontra renter for et fast lån.",
    aliases: [
      "amortization",
      "amortisation",
      "loan schedule",
      "afdragstabel",
      "ydelsestabel",
      "låneplan",
    ],
    intents: ["loan", "amortization", "afdrag", "lan"],
    tags: ["finance"],
    popularity: 90,
    fields: [
      {
        key: "principal",
        labelEn: "Principal",
        labelDa: "Hovedstol",
        defaultValue: "200000",
        kind: "number",
      },
      {
        key: "rate",
        labelEn: "Annual rate (%)",
        labelDa: "Årlig rente (%)",
        defaultValue: "4.5",
        kind: "number",
      },
      {
        key: "years",
        labelEn: "Years",
        labelDa: "År",
        defaultValue: "20",
        kind: "number",
      },
      {
        key: "extra",
        labelEn: "Extra monthly",
        labelDa: "Ekstra pr. måned",
        defaultValue: "0",
        kind: "number",
      },
      {
        key: "rows",
        labelEn: "Rows to show",
        labelDa: "Rækker at vise",
        defaultValue: "6",
        kind: "number",
        hintEn: "Show 1 to 360 payments. Copy all includes the rows shown.",
        hintDa: "Vis 1 til 360 ydelser. Kopiér alle tager de viste rækker med.",
      },
    ],
    compute: (v) => {
      const P = num(v.principal);
      const annual = num(v.rate);
      const years = num(v.years);
      const extra = Math.max(0, num(v.extra) ?? 0);
      const show = Math.min(360, Math.max(1, Math.floor(num(v.rows) ?? 6)));
      if (
        P === undefined ||
        annual === undefined ||
        years === undefined ||
        P <= 0 ||
        years <= 0
      ) {
        return null;
      }
      const n = Math.round(years * 12);
      const r = annual / 100 / 12;
      const basePayment =
        r === 0 ? P / n : (P * r * (1 + r) ** n) / ((1 + r) ** n - 1);
      const payment = basePayment + extra;
      const out: SimpleResultRow[] = [
        money("Monthly payment", "Månedlig ydelse", round(payment, 2)),
        money(
          "Of which scheduled",
          "Heraf planlagt ydelse",
          round(basePayment, 2),
        ),
      ];
      let balance = P;
      let totalInterest = 0;
      let months = 0;
      let lastPrincipal = 0;
      let lastInterest = 0;
      const schedule: SimpleResultRow[] = [];
      while (balance > 0.005 && months < n + 600) {
        months += 1;
        const interest = balance * r;
        const principal = Math.min(payment - interest, balance);
        if (principal <= 0) {
          return [
            {
              labelEn: "Error",
              labelDa: "Fejl",
              value: "Payment is too small to cover interest.",
              valueDa: "Ydelsen dækker ikke renten.",
            },
          ];
        }
        balance = Math.max(0, balance - principal);
        totalInterest += interest;
        lastPrincipal = principal;
        lastInterest = interest;
        if (months <= show) {
          schedule.push({
            labelEn: `Payment ${months}`,
            labelDa: `Ydelse ${months}`,
            value: `Principal ${round(principal, 2)}\nInterest ${round(interest, 2)}\nBalance ${round(balance, 2)}`,
            valueDa: `Afdrag ${round(principal, 2)}\nRente ${round(interest, 2)}\nRestgæld ${round(balance, 2)}`,
          });
        }
      }
      out.push(money("Total interest", "Samlede renter", round(totalInterest, 2)));
      out.push(
        money("Months to pay off", "Måneder til fri", String(months)),
      );
      out.push(...schedule);
      if (months > show) {
        out.push({
          labelEn: `Final payment (${months})`,
          labelDa: `Sidste ydelse (${months})`,
          value: `Principal ${round(lastPrincipal, 2)}\nInterest ${round(lastInterest, 2)}\nBalance 0`,
          valueDa: `Afdrag ${round(lastPrincipal, 2)}\nRente ${round(lastInterest, 2)}\nRestgæld 0`,
        });
      }
      return out;
    },
  },
  {
    id: "emailcheck",
    nameEn: "Email format check",
    nameDa: "Email-tjek",
    descriptionEn: "Check whether an address looks like a valid email format.",
    descriptionDa: "Tjek om en adresse ligner et gyldigt e-mailformat.",
    aliases: ["email", "email validator", "validate email", "mail tjek"],
    intents: ["email", "validate"],
    tags: ["developer", "everyday"],
    popularity: 91,
    fields: [
      {
        key: "email",
        labelEn: "Email",
        labelDa: "E-mail",
        defaultValue: "navn@firma.dk",
        kind: "text",
      },
    ],
    compute: (v) => {
      const email = (v.email ?? "").trim();
      if (!email) return null;
      const reasons: string[] = [];
      const reasonsDa: string[] = [];
      if (!email.includes("@")) {
        reasons.push("Missing @");
        reasonsDa.push("Mangler @");
      }
      if (email.includes("..")) {
        reasons.push("Consecutive dots");
        reasonsDa.push("Dobbelte punktummer");
      }
      if (email.length > 254) {
        reasons.push("Longer than 254 characters");
        reasonsDa.push("Længere end 254 tegn");
      }
      const okShape =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email) &&
        !email.includes("..") &&
        email.length <= 254;
      if (!okShape && reasons.length === 0) {
        reasons.push("Local part or domain looks wrong");
        reasonsDa.push("Lokaldel eller domæne ser forkert ud");
      }
      const domain = email.includes("@") ? email.split("@").pop() ?? "" : "";
      const rows: SimpleResultRow[] = [
        {
          labelEn: "Verdict",
          labelDa: "Resultat",
          value: okShape ? "Valid format" : "Invalid format",
          valueDa: okShape ? "Gyldigt format" : "Ugyldigt format",
        },
        { labelEn: "Domain", labelDa: "Domæne", value: domain || "—" },
      ];
      if (!okShape && reasons.length) {
        rows.push({
          labelEn: "Why",
          labelDa: "Årsag",
          value: reasons.join("; "),
          valueDa: reasonsDa.join("; "),
        });
      }
      if (domain && /[A-Z]/.test(domain)) {
        rows.push({
          labelEn: "Tip",
          labelDa: "Tip",
          value: `Domain is usually lowercase: ${domain.toLowerCase()}`,
          valueDa: `Domæner skrives normalt med små bogstaver: ${domain.toLowerCase()}`,
        });
      }
      rows.push({
        labelEn: "Note",
        labelDa: "Note",
        value: "Does not prove the inbox exists.",
        valueDa: "Beviser ikke at postkassen findes.",
      });
      return rows;
    },
  },
  {
    id: "cvrcheck",
    nameEn: "CVR check",
    nameDa: "CVR-tjek",
    descriptionEn:
      "Validate an 8-digit Danish CVR number with the mod-11 checksum. This is a format check, last reviewed for Kit in 2026.",
    descriptionDa:
      "Valider et 8-cifret dansk CVR-nummer med mod-11-kontrolciffer. Dette er et formattjek, senest gennemgået til Kit i 2026.",
    aliases: ["cvr", "cvr nummer", "virksomhedsnummer", "company number denmark"],
    intents: ["cvr", "denmark", "business"],
    tags: ["denmark", "everyday"],
    popularity: 88,
    fields: [
      {
        key: "cvr",
        labelEn: "CVR",
        labelDa: "CVR",
        defaultValue: "10103940",
        hintEn: "8 digits",
        hintDa: "8 cifre",
      },
    ],
    compute: (v) => {
      const digits = (v.cvr ?? "").replace(/\D/g, "");
      if (!digits) return null;
      const ok = cvrValid(digits);
      const pretty =
        digits.length === 8
          ? `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)}`
          : digits;
      return [
        {
          labelEn: "Checksum",
          labelDa: "Kontrolciffer",
          value: ok ? "Valid" : digits.length === 8 ? "Invalid" : "Need 8 digits",
          valueDa:
            ok ? "Gyldigt" : digits.length === 8 ? "Ugyldigt" : "Skal være 8 cifre",
        },
        { labelEn: "Normalized", labelDa: "Normaliseret", value: pretty || "—" },
        {
          labelEn: "Note",
          labelDa: "Note",
          value: "Checksum only. Does not look up a live CVR register. Helper last reviewed 2026.",
          valueDa: "Kun kontrolciffer. Slår ikke et live CVR-register op. Hjælperen er senest gennemgået i 2026.",
        },
      ];
    },
  },
  {
    id: "cprcheck",
    nameEn: "CPR format check",
    nameDa: "CPR-format-tjek",
    descriptionEn:
      "Check Danish CPR format and date parts locally. Soft mod-11 note only; newer numbers may skip it.",
    descriptionDa:
      "Tjek dansk CPR-format og datodele lokalt. Blød mod-11-note; nyere numre kan springe den over.",
    aliases: ["cpr", "personnummer", "cpr nummer", "danish ssn"],
    intents: ["cpr", "denmark"],
    tags: ["denmark", "everyday"],
    popularity: 86,
    fields: [
      {
        key: "cpr",
        labelEn: "CPR",
        labelDa: "CPR",
        defaultValue: "0101901234",
        hintEn: "DDMMYYXXXX or with hyphen",
        hintDa: "DDMMÅÅXXXX eller med bindestreg",
      },
    ],
    compute: (v) => {
      const raw = (v.cpr ?? "").trim();
      const digits = raw.replace(/\D/g, "");
      if (!digits) return null;
      if (digits.length !== 10) {
        return [
          {
            labelEn: "Format",
            labelDa: "Format",
            value: "Need 10 digits",
            valueDa: "Skal være 10 cifre",
          },
        ];
      }
      const dd = Number(digits.slice(0, 2));
      const mm = Number(digits.slice(2, 4));
      const yy = Number(digits.slice(4, 6));
      const serial7 = Number(digits[6]);
      const fullYear = cprFullYear(yy, serial7);
      const dateOk =
        mm >= 1 &&
        mm <= 12 &&
        dd >= 1 &&
        dd <= daysInMonth(fullYear, mm);
      const mod = cprMod11Ok(digits);
      const formatted = `${digits.slice(0, 6)}-${digits.slice(6)}`;
      return [
        {
          labelEn: "Formatted",
          labelDa: "Formatteret",
          value: formatted,
        },
        {
          labelEn: "Date part",
          labelDa: "Datodel",
          value: dateOk
            ? `${String(dd).padStart(2, "0")}.${String(mm).padStart(2, "0")}.${fullYear}`
            : "Invalid calendar date",
          valueDa: dateOk
            ? `${String(dd).padStart(2, "0")}.${String(mm).padStart(2, "0")}.${fullYear}`
            : "Ugyldig kalenderdato",
        },
        {
          labelEn: "Mod-11",
          labelDa: "Mod-11",
          value:
            mod === true
              ? "Passes (legacy rule)"
              : mod === false
                ? "Fails (may still be valid if issued after 2007)"
                : "—",
          valueDa:
            mod === true
              ? "Består (ældre regel)"
              : mod === false
                ? "Fejler (kan stadig være gyldigt hvis udstedt efter 2007)"
                : "—",
        },
        {
          labelEn: "Privacy",
          labelDa: "Privatliv",
          value: "Checked only in your browser. Nothing is uploaded.",
          valueDa: "Tjekkes kun i din browser. Intet uploades.",
        },
      ];
    },
  },
  {
    id: "morse",
    nameEn: "Morse code",
    nameDa: "Morsealfabet",
    descriptionEn: "Encode text to Morse or decode Morse back to text.",
    descriptionDa: "Kod tekst til Morse eller afkod Morse tilbage til tekst.",
    aliases: ["morse", "morse code", "morsekode", "sos"],
    intents: ["morse", "encode", "decode"],
    tags: ["education", "convert"],
    popularity: 84,
    fields: [
      {
        key: "mode",
        labelEn: "Mode",
        labelDa: "Tilstand",
        kind: "select",
        defaultValue: "encode",
        options: [
          { value: "encode", labelEn: "Text → Morse", labelDa: "Tekst → Morse" },
          { value: "decode", labelEn: "Morse → Text", labelDa: "Morse → Tekst" },
        ],
      },
      {
        key: "text",
        labelEn: "Input",
        labelDa: "Input",
        multiline: true,
        defaultValue: "SOS KIT",
      },
    ],
    compute: (v) => {
      const text = (v.text ?? "").trim();
      if (!text) return null;
      if (v.mode === "decode") {
        let skipped = 0;
        const words = text
          .replace(/\//g, " / ")
          .split(/\s+/)
          .filter(Boolean)
          .map((tok) => {
            if (tok === "/") return " ";
            const hit = MORSE_REV[tok];
            if (!hit) skipped += 1;
            return hit ?? "?";
          })
          .join("")
          .replace(/ +/g, " ")
          .trim();
        const rows: SimpleResultRow[] = [
          { labelEn: "Text", labelDa: "Tekst", value: words || "—" },
        ];
        if (skipped) {
          rows.push({
            labelEn: "Unknown tokens",
            labelDa: "Ukendte tegn",
            value: String(skipped),
            numeric: true,
          });
        }
        rows.push({
          labelEn: "Legend",
          labelDa: "Forklaring",
          value: ". − = dit/dah · space = letter · / = word",
          valueDa: ". − = dit/dah · mellemrum = bogstav · / = ord",
        });
        return rows;
      }
      let skipped = 0;
      const out = text
        .toLowerCase()
        .split("")
        .map((ch) => {
          if (ch === " ") return "/";
          const hit = MORSE[ch];
          if (!hit) skipped += 1;
          return hit ?? "?";
        })
        .join(" ");
      const rows: SimpleResultRow[] = [
        { labelEn: "Morse", labelDa: "Morse", value: out },
      ];
      if (skipped) {
        rows.push({
          labelEn: "Skipped characters",
          labelDa: "Sprunget over",
          value: String(skipped),
          numeric: true,
        });
      }
      rows.push({
        labelEn: "Legend",
        labelDa: "Forklaring",
        value: ". − = dit/dah · space = letter · / = word",
        valueDa: ". − = dit/dah · mellemrum = bogstav · / = ord",
      });
      return rows;
    },
  },
  {
    id: "nato",
    nameEn: "NATO phonetic alphabet",
    nameDa: "NATO-alfabet",
    descriptionEn: "Spell text with the NATO phonetic alphabet.",
    descriptionDa: "Stav tekst med NATO-fonetiske alfabet.",
    aliases: ["nato", "phonetic alphabet", "alfa bravo", "fonetisk alfabet"],
    intents: ["nato", "phonetic", "spell"],
    tags: ["education", "everyday"],
    popularity: 83,
    fields: [
      {
        key: "text",
        labelEn: "Text",
        labelDa: "Tekst",
        defaultValue: "KIT",
      },
    ],
    compute: (v) => {
      const text = (v.text ?? "").trim();
      if (!text) return null;
      const spelled = text
        .toLowerCase()
        .split("")
        .map((ch) => {
          if (ch === " ") return "\n";
          return NATO[ch] ?? ch.toUpperCase();
        })
        .join(" ")
        .replace(/ *\n */g, "\n")
        .trim();
      const letters = text.replace(/\s+/g, "").length;
      return [
        { labelEn: "Spelled", labelDa: "Stavet", value: spelled },
        {
          labelEn: "Characters",
          labelDa: "Tegn",
          value: String(letters),
          numeric: true,
        },
      ];
    },
  },
  {
    id: "braille",
    nameEn: "Braille converter",
    nameDa: "Blindeskrift",
    descriptionEn:
      "Convert letters and digits to Unicode Braille cells (with number indicator).",
    descriptionDa:
      "Konverter bogstaver og cifre til Unicode-blindeskrift (med talkendetegn).",
    aliases: ["braille", "blindeskrift", "punktskrift"],
    intents: ["braille", "accessibility"],
    tags: ["education", "accessibility"],
    popularity: 78,
    fields: [
      {
        key: "text",
        labelEn: "Text",
        labelDa: "Tekst",
        defaultValue: "hello 12",
      },
    ],
    compute: (v) => {
      const text = (v.text ?? "").trim();
      if (!text) return null;
      const { out, skipped } = textToBraille(text);
      const rows: SimpleResultRow[] = [
        { labelEn: "Braille", labelDa: "Blindeskrift", value: out },
      ];
      if (skipped) {
        rows.push({
          labelEn: "Unknown characters",
          labelDa: "Ukendte tegn",
          value: String(skipped),
          numeric: true,
        });
      }
      rows.push({
        labelEn: "Note",
        labelDa: "Note",
        value: "Digits are prefixed with ⠼. Basic Latin only.",
        valueDa: "Cifre får talkendetegnet ⠼. Kun grundlæggende latin.",
      });
      return rows;
    },
  },
  {
    id: "quadratic",
    nameEn: "Quadratic equation",
    nameDa: "Andengradsligning",
    descriptionEn: "Solve ax² + bx + c = 0 for real or complex roots.",
    descriptionDa: "Løs ax² + bx + c = 0 for reelle eller komplekse rødder.",
    aliases: ["quadratic", "andengradsligning", "abc formel", "roots"],
    intents: ["math", "quadratic", "school"],
    tags: ["education", "math"],
    popularity: 87,
    fields: [
      { key: "a", labelEn: "a", labelDa: "a", defaultValue: "1" },
      { key: "b", labelEn: "b", labelDa: "b", defaultValue: "-3" },
      { key: "c", labelEn: "c", labelDa: "c", defaultValue: "2" },
    ],
    compute: (v) => {
      const a = num(v.a);
      const b = num(v.b);
      const c = num(v.c);
      if (a === undefined || b === undefined || c === undefined) return null;
      const eq = `${a}x² ${b >= 0 ? "+" : "−"} ${Math.abs(b)}x ${c >= 0 ? "+" : "−"} ${Math.abs(c)} = 0`;
      if (a === 0) {
        if (b === 0) return null;
        return [
          {
            labelEn: "Type",
            labelDa: "Type",
            value: "Not quadratic (linear)",
            valueDa: "Ikke andengrads (lineær)",
          },
          {
            labelEn: "Linear root",
            labelDa: "Lineær rod",
            value: round(-c / b, 8),
            numeric: true,
          },
        ];
      }
      const d = b * b - 4 * a * c;
      const head: SimpleResultRow = {
        labelEn: "Equation",
        labelDa: "Ligning",
        value: eq,
      };
      if (d > 0) {
        const s = Math.sqrt(d);
        return [
          head,
          { labelEn: "x₁", labelDa: "x₁", value: round((-b + s) / (2 * a), 8), numeric: true },
          { labelEn: "x₂", labelDa: "x₂", value: round((-b - s) / (2 * a), 8), numeric: true },
          { labelEn: "Discriminant", labelDa: "Diskriminant", value: round(d, 8), numeric: true },
        ];
      }
      if (d === 0) {
        return [
          head,
          { labelEn: "x", labelDa: "x", value: round(-b / (2 * a), 8), numeric: true },
          { labelEn: "Discriminant", labelDa: "Diskriminant", value: "0" },
        ];
      }
      const s = Math.sqrt(-d);
      const re = -b / (2 * a);
      const im = s / (2 * a);
      return [
        head,
        {
          labelEn: "x₁",
          labelDa: "x₁",
          value: `${round(re, 6)} + ${round(im, 6)}i`,
        },
        {
          labelEn: "x₂",
          labelDa: "x₂",
          value: `${round(re, 6)} − ${round(im, 6)}i`,
        },
        { labelEn: "Discriminant", labelDa: "Diskriminant", value: round(d, 8), numeric: true },
      ];
    },
  },
  {
    id: "idealweight",
    nameEn: "Ideal weight estimate",
    nameDa: "Idealvægt",
    descriptionEn: "Devine and Robinson ideal body weight estimates from height.",
    descriptionDa: "Devine- og Robinson-estimater for idealvægt ud fra højde.",
    aliases: ["ideal weight", "idealvægt", "devine", "robinson"],
    intents: ["health", "weight"],
    tags: ["health"],
    popularity: 85,
    fields: [
      { key: "height", labelEn: "Height (cm)", labelDa: "Højde (cm)", defaultValue: "175" },
      {
        key: "sex",
        labelEn: "Sex",
        labelDa: "Køn",
        kind: "select",
        defaultValue: "male",
        options: [
          { value: "male", labelEn: "Male", labelDa: "Mand" },
          { value: "female", labelEn: "Female", labelDa: "Kvinde" },
        ],
      },
    ],
    compute: (v) => {
      const cm = num(v.height);
      if (cm === undefined || cm < 100 || cm > 250) {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Use a height between 100 and 250 cm.",
            valueDa: "Brug en højde mellem 100 og 250 cm.",
          },
        ];
      }
      const inches = cm / 2.54;
      const over5 = Math.max(0, inches - 60);
      const male = v.sex !== "female";
      const devine = male ? 50 + 2.3 * over5 : 45.5 + 2.3 * over5;
      const robinson = male ? 52 + 1.9 * over5 : 49 + 1.7 * over5;
      const m = cm / 100;
      const bmiLow = 18.5 * m * m;
      const bmiHigh = 24.9 * m * m;
      return [
        money("Devine (kg)", "Devine (kg)", round(devine, 1)),
        money("Robinson (kg)", "Robinson (kg)", round(robinson, 1)),
        {
          labelEn: "BMI 18.5–24.9 band (kg)",
          labelDa: "BMI 18,5–24,9-spænd (kg)",
          value: `${round(bmiLow, 1)} – ${round(bmiHigh, 1)}`,
        },
        {
          labelEn: "Note",
          labelDa: "Note",
          value: "Population formulas, not medical advice.",
          valueDa: "Populationsformler, ikke lægelig rådgivning.",
        },
      ];
    },
  },
  {
    id: "onerm",
    nameEn: "One-rep max",
    nameDa: "1RM-beregner",
    descriptionEn: "Estimate one-rep max from weight and reps (Epley and Brzycki).",
    descriptionDa: "Estimer 1RM ud fra vægt og gentagelser (Epley og Brzycki).",
    aliases: ["1rm", "one rep max", "epley", "styrkeløft", "maxløft"],
    intents: ["fitness", "gym", "1rm"],
    tags: ["health", "fitness"],
    popularity: 89,
    fields: [
      {
        key: "weight",
        labelEn: "Weight lifted",
        labelDa: "Løftet vægt",
        defaultValue: "80",
        kind: "number",
        hintEn: "kg or lb (same unit out)",
        hintDa: "kg eller lb (samme enhed ud)",
      },
      {
        key: "reps",
        labelEn: "Reps",
        labelDa: "Gentagelser",
        defaultValue: "5",
        kind: "number",
        hintEn: "1–12 (Epley is less reliable above ~10)",
        hintDa: "1–12 (Epley er mindre sikker over ca. 10)",
      },
    ],
    compute: (v) => {
      const w = num(v.weight);
      const reps = num(v.reps);
      if (w === undefined || w <= 0) {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Enter a positive weight.",
            valueDa: "Angiv en positiv vægt.",
          },
        ];
      }
      if (reps === undefined || reps < 1 || reps > 12 || !Number.isInteger(reps)) {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Reps must be a whole number from 1 to 12.",
            valueDa: "Gentagelser skal være et helt tal fra 1 til 12.",
          },
        ];
      }
      const epley = w * (1 + reps / 30);
      const brzycki = reps === 1 ? w : (w * 36) / (37 - reps);
      const avg = (epley + brzycki) / 2;
      return [
        money("Estimated 1RM", "Estimeret 1RM", round(avg, 1)),
        money("Epley", "Epley", round(epley, 1)),
        money("Brzycki", "Brzycki", round(brzycki, 1)),
        money("90%", "90%", round(avg * 0.9, 1)),
        money("80%", "80%", round(avg * 0.8, 1)),
        money("70%", "70%", round(avg * 0.7, 1)),
      ];
    },
  },
  {
    id: "picklist",
    nameEn: "Random picker",
    nameDa: "Tilfældig vælger",
    descriptionEn: "Pick one random item from a list.",
    descriptionDa: "Vælg ét tilfældigt punkt fra en liste.",
    aliases: ["picker", "random choice", "vælg tilfældigt", "lodtrækning"],
    intents: ["random", "pick", "choice"],
    tags: ["everyday", "random"],
    popularity: 90,
    volatile: true,
    actionEn: "Pick again",
    actionDa: "Vælg igen",
    fields: [
      {
        key: "list",
        labelEn: "Options",
        labelDa: "Valg",
        multiline: true,
        defaultValue: "Pizza\nSushi\nBurger\nSalat",
        hintEn: "One option per line",
        hintDa: "Ét valg pr. linje",
      },
    ],
    compute: (v) => {
      const lines = (v.list ?? "").split(/\r?\n/);
      const pick = randomPick(lines, lastPick);
      if (!pick) return null;
      lastPick = pick;
      const items = lines.map((l) => l.trim()).filter(Boolean);
      const shuffled = [...items];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const buf = new Uint32Array(1);
        crypto.getRandomValues(buf);
        const j = buf[0]! % (i + 1);
        [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
      }
      return [
        { labelEn: "Picked", labelDa: "Valgt", value: pick },
        { labelEn: "From", labelDa: "Fra", value: String(items.length), numeric: true },
        {
          labelEn: "Shuffled order",
          labelDa: "Blandet rækkefølge",
          value: shuffled.join("\n"),
        },
      ];
    },
  },
  {
    // Routed to CoinFlipTool (3D). Kept here for search copy and registry.
    id: "coinflip",
    nameEn: "Coin flip",
    nameDa: "Plat eller krone",
    descriptionEn: "Flip a fair 3D coin in the browser.",
    descriptionDa: "Kast en fair 3D-mønt i browseren.",
    aliases: ["coin", "coin flip", "plat eller krone", "møntkast"],
    intents: ["random", "coin", "game"],
    tags: ["everyday", "random", "spil"],
    popularity: 90,
    fields: [],
    compute: () => null,
  },
  {
    id: "timezoneconvert",
    nameEn: "Timezone convert",
    nameDa: "Tidszone-omregning",
    descriptionEn: "Convert a local date-time between two IANA time zones.",
    descriptionDa: "Omregn lokal dato-tid mellem to IANA-tidszoner.",
    aliases: ["timezone", "tz convert", "tidszone", "utc convert"],
    intents: ["timezone", "convert", "time"],
    tags: ["time"],
    popularity: 88,
    fields: [
      {
        key: "when",
        labelEn: "Date-time",
        labelDa: "Dato-tid",
        defaultValue: "2026-06-15T14:00",
        hintEn: "YYYY-MM-DDTHH:mm as wall time in the from zone",
        hintDa: "ÅÅÅÅ-MM-DDTT:mm som lokal tid i fra-zonen",
      },
      {
        key: "from",
        labelEn: "From zone",
        labelDa: "Fra zone",
        kind: "select",
        defaultValue: "Europe/Copenhagen",
        options: [
          { value: "Europe/Copenhagen", labelEn: "Copenhagen", labelDa: "København" },
          { value: "UTC", labelEn: "UTC", labelDa: "UTC" },
          { value: "Europe/London", labelEn: "London", labelDa: "London" },
          { value: "America/New_York", labelEn: "New York", labelDa: "New York" },
          { value: "America/Los_Angeles", labelEn: "Los Angeles", labelDa: "Los Angeles" },
          { value: "Asia/Tokyo", labelEn: "Tokyo", labelDa: "Tokyo" },
        ],
      },
      {
        key: "to",
        labelEn: "To zone",
        labelDa: "Til zone",
        kind: "select",
        defaultValue: "America/New_York",
        options: [
          { value: "America/New_York", labelEn: "New York", labelDa: "New York" },
          { value: "Europe/Copenhagen", labelEn: "Copenhagen", labelDa: "København" },
          { value: "UTC", labelEn: "UTC", labelDa: "UTC" },
          { value: "Europe/London", labelEn: "London", labelDa: "London" },
          { value: "America/Los_Angeles", labelEn: "Los Angeles", labelDa: "Los Angeles" },
          { value: "Asia/Tokyo", labelEn: "Tokyo", labelDa: "Tokyo" },
        ],
      },
    ],
    compute: (v) => {
      const when = (v.when ?? "").trim();
      const from = (v.from ?? "").trim();
      const to = (v.to ?? "").trim();
      if (!when || !from || !to) return null;
      const m = when.match(
        /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::\d{2})?$/,
      );
      if (!m) {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Use YYYY-MM-DDTHH:mm",
            valueDa: "Brug ÅÅÅÅ-MM-DDTT:mm",
          },
        ];
      }
      try {
        const utcMs = zonedWallToUtcMs(
          Number(m[1]),
          Number(m[2]),
          Number(m[3]),
          Number(m[4]),
          Number(m[5]),
          from,
        );
        return [
          {
            labelEn: "In from zone",
            labelDa: "I fra-zone",
            value: formatInZone(utcMs, from),
          },
          {
            labelEn: "In to zone",
            labelDa: "I til-zone",
            value: formatInZone(utcMs, to),
          },
          {
            labelEn: "UTC",
            labelDa: "UTC",
            value: formatInZone(utcMs, "UTC"),
          },
        ];
      } catch {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Unknown timezone id",
            valueDa: "Ukendt tidszone-id",
          },
        ];
      }
    },
  },
  {
    id: "moonphase",
    nameEn: "Moon phase",
    nameDa: "Månefase",
    descriptionEn: "Approximate moon phase for a given date.",
    descriptionDa: "Omtrentlig månefase for en given dato.",
    aliases: ["moon", "moon phase", "månefase", "fuldmåne"],
    intents: ["moon", "astronomy"],
    tags: ["education", "everyday"],
    popularity: 82,
    fields: [
      {
        key: "date",
        labelEn: "Date",
        labelDa: "Dato",
        defaultValue: "",
        hintEn: "YYYY-MM-DD (empty = today)",
        hintDa: "ÅÅÅÅ-MM-DD (tom = i dag)",
      },
    ],
    compute: (v) => {
      const raw = (v.date ?? "").trim();
      const today = new Date();
      const fallback = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      const d = new Date((raw || fallback) + "T12:00:00");
      if (Number.isNaN(d.getTime())) return null;
      const phase = moonPhase(d);
      const icons: Record<string, string> = {
        "New moon": "●",
        "Waxing crescent": "☽",
        "First quarter": "◐",
        "Waxing gibbous": "◕",
        "Full moon": "○",
        "Waning gibbous": "◔",
        "Last quarter": "◑",
        "Waning crescent": "☾",
      };
      return [
        {
          labelEn: "Phase",
          labelDa: "Fase",
          value: `${icons[phase.nameEn] ?? "☾"} ${phase.nameEn}`,
          valueDa: `${icons[phase.nameEn] ?? "☾"} ${phase.nameDa}`,
        },
        {
          labelEn: "Cycle progress",
          labelDa: "Cyklus-fremskridt",
          value: `${phase.pct}%`,
        },
        {
          labelEn: "Note",
          labelDa: "Note",
          value: "Approximate calendar estimate, not an ephemeris.",
          valueDa: "Omtrentligt kalenderestimat, ikke en ephemeris.",
        },
      ];
    },
  },
  {
    id: "fractionsimplify",
    nameEn: "Simplify fraction",
    nameDa: "Forkort brøk",
    descriptionEn: "Reduce a fraction to lowest terms.",
    descriptionDa: "Forkort en brøk til laveste termer.",
    aliases: ["fraction", "simplify fraction", "brøk", "forkort"],
    intents: ["math", "fraction", "school"],
    tags: ["education", "math"],
    popularity: 86,
    fields: [
      { key: "num", labelEn: "Numerator", labelDa: "Tæller", defaultValue: "24" },
      { key: "den", labelEn: "Denominator", labelDa: "Nævner", defaultValue: "36" },
    ],
    compute: (v) => {
      const n = num(v.num);
      const d = num(v.den);
      if (n === undefined || d === undefined || d === 0) return null;
      const sign = n < 0 !== d < 0 ? -1 : 1;
      const g = gcd(n, d);
      const nn = (sign * Math.abs(n)) / g;
      const dd = Math.abs(d) / g;
      const rows: SimpleResultRow[] = [
        { labelEn: "Simplified", labelDa: "Forkortet", value: `${nn}/${dd}` },
      ];
      if (Math.abs(nn) > dd && dd !== 0) {
        const whole = Math.trunc(nn / dd);
        const rem = Math.abs(nn % dd);
        rows.push({
          labelEn: "Mixed number",
          labelDa: "Blandet tal",
          value: rem === 0 ? String(whole) : `${whole} ${rem}/${dd}`,
        });
      }
      rows.push(
        { labelEn: "Decimal", labelDa: "Decimal", value: round(n / d, 8), numeric: true },
        { labelEn: "GCD", labelDa: "SFD", value: String(g), numeric: true },
      );
      return rows;
    },
  },
  {
    id: "percentfraction",
    nameEn: "Percent to fraction",
    nameDa: "Procent til brøk",
    descriptionEn: "Convert a percent into a simplified fraction.",
    descriptionDa: "Omregn en procent til en forkortet brøk.",
    aliases: ["percent to fraction", "procent til brøk", "% to fraction"],
    intents: ["math", "percent", "fraction"],
    tags: ["education", "math"],
    popularity: 84,
    fields: [
      { key: "percent", labelEn: "Percent", labelDa: "Procent", defaultValue: "37.5" },
    ],
    compute: (v) => {
      const raw = (v.percent ?? "").trim().replace(",", ".").replace(/%/g, "");
      const p = num(raw);
      if (p === undefined) return null;
      const decimals = (raw.split(".")[1] ?? "").length;
      const scale = 10 ** Math.min(6, decimals);
      const scaled = Math.round(p * scale);
      const den = 100 * scale;
      const g = gcd(scaled, den);
      return [
        {
          labelEn: "Fraction",
          labelDa: "Brøk",
          value: `${scaled / g}/${den / g}`,
        },
        {
          labelEn: "Before simplify",
          labelDa: "Før forkortning",
          value: `${scaled}/${den}`,
        },
        {
          labelEn: "Decimal",
          labelDa: "Decimal",
          value: round(p / 100, 8),
          numeric: true,
        },
      ];
    },
  },
  {
    id: "paaske",
    nameEn: "Easter date",
    nameDa: "Påskedato",
    descriptionEn: "Gregorian Easter Sunday and related Danish holidays for a year.",
    descriptionDa: "Gregoriansk påskesøndag og relaterede danske helligdage for et år.",
    aliases: ["easter", "påske", "skærtorsdag", "store bededag", "kristi himmelfart"],
    intents: ["easter", "holiday", "denmark"],
    tags: ["denmark", "time"],
    popularity: 87,
    fields: [
      {
        key: "year",
        labelEn: "Year",
        labelDa: "År",
        defaultValue: String(new Date().getFullYear()),
        kind: "number",
      },
    ],
    compute: (v) => {
      const year = Math.floor(num(v.year) ?? 0);
      if (year < 1583 || year > 4099) {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Use a year between 1583 and 4099.",
            valueDa: "Brug et år mellem 1583 og 4099.",
          },
        ];
      }
      const easter = easterSunday(year);
      const rows: SimpleResultRow[] = [
        { labelEn: "Easter Sunday", labelDa: "Påskedag", value: iso(easter) },
        {
          labelEn: "Maundy Thursday",
          labelDa: "Skærtorsdag",
          value: iso(addDays(easter, -3)),
        },
        {
          labelEn: "Good Friday",
          labelDa: "Langfredag",
          value: iso(addDays(easter, -2)),
        },
        {
          labelEn: "Easter Monday",
          labelDa: "2. påskedag",
          value: iso(addDays(easter, 1)),
        },
        {
          labelEn: "Ascension",
          labelDa: "Kristi himmelfart",
          value: iso(addDays(easter, 39)),
        },
        {
          labelEn: "Whit Sunday",
          labelDa: "Pinsedag",
          value: iso(addDays(easter, 49)),
        },
        {
          labelEn: "Whit Monday",
          labelDa: "2. pinsedag",
          value: iso(addDays(easter, 50)),
        },
      ];
      if (year <= 2023) {
        rows.push({
          labelEn: "Great Prayer Day",
          labelDa: "Store bededag",
          value: iso(addDays(easter, 26)),
        });
      }
      return rows;
    },
  },
  {
    id: "talord",
    nameEn: "Number to words",
    nameDa: "Tal til ord",
    descriptionEn: "Write a number in English and Danish words (up to 999,999).",
    descriptionDa: "Skriv et tal med engelske og danske ord (op til 999.999).",
    aliases: ["number to words", "talord", "say number", "in words"],
    intents: ["numbers", "words", "school"],
    tags: ["education", "everyday"],
    popularity: 85,
    fields: [
      { key: "n", labelEn: "Number", labelDa: "Tal", defaultValue: "2026" },
    ],
    compute: (v) => {
      const n = num(v.n);
      if (n === undefined || n < 0 || n > 999_999 || !Number.isInteger(n)) {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Enter a whole number from 0 to 999999.",
            valueDa: "Angiv et helt tal fra 0 til 999999.",
          },
        ];
      }
      return [
        { labelEn: "English", labelDa: "Engelsk", value: wordsEn(n) },
        { labelEn: "Danish", labelDa: "Dansk", value: wordsDa(n), valueDa: wordsDa(n) },
      ];
    },
  },
  {
    id: "svgminify",
    nameEn: "SVG minify",
    nameDa: "SVG-minify",
    descriptionEn: "Strip comments and extra whitespace from SVG markup locally.",
    descriptionDa: "Fjern kommentarer og overflødig whitespace fra SVG lokalt.",
    aliases: ["svg", "minify svg", "compress svg", "svg minify"],
    intents: ["svg", "minify", "design"],
    tags: ["design", "developer"],
    popularity: 81,
    fields: [
      {
        key: "svg",
        labelEn: "SVG markup",
        labelDa: "SVG-markup",
        multiline: true,
        defaultValue:
          '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">\n  <!-- icon -->\n  <circle cx="12" cy="12" r="10" />\n</svg>',
      },
    ],
    compute: (v) => {
      const raw = v.svg ?? "";
      if (!raw.trim()) return null;
      const min = raw
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/>\s+</g, "><")
        .replace(/\s{2,}/g, " ")
        .trim();
      const saved = Math.max(0, raw.length - min.length);
      return [
        {
          labelEn: "Saved",
          labelDa: "Sparing",
          value: `${saved} chars (${raw.length} → ${min.length})`,
          valueDa: `${saved} tegn (${raw.length} → ${min.length})`,
        },
        { labelEn: "Minified", labelDa: "Minimeret", value: min },
      ];
    },
  },
  {
    id: "passwordentropy",
    nameEn: "Password entropy",
    nameDa: "Adgangskode-entropi",
    descriptionEn: "Estimate bits of entropy from password length and character sets.",
    descriptionDa: "Estimer bits entropi ud fra længde og tegnsæt i en adgangskode.",
    aliases: ["entropy", "password bits", "password strength bits"],
    intents: ["password", "security", "entropy"],
    tags: ["security", "developer"],
    popularity: 84,
    fields: [
      {
        key: "password",
        labelEn: "Password",
        labelDa: "Adgangskode",
        defaultValue: "",
        kind: "password",
        hintEn: "Stays in your browser. Never uploaded.",
        hintDa: "Bliver i din browser. Uploades aldrig.",
      },
    ],
    compute: (v) => {
      const p = v.password ?? "";
      if (!p) return null;
      let pool = 0;
      if (/[a-z]/.test(p)) pool += 26;
      if (/[A-Z]/.test(p)) pool += 26;
      if (/\d/.test(p)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(p)) pool += 33;
      if (pool === 0) return null;
      const bits = p.length * Math.log2(pool);
      const strength =
        bits < 50
          ? { en: "Weak", da: "Svag" }
          : bits < 80
            ? { en: "Modest", da: "Moderat" }
            : { en: "Strong", da: "Stærk" };
      return [
        {
          labelEn: "Strength",
          labelDa: "Styrke",
          value: strength.en,
          valueDa: strength.da,
        },
        {
          labelEn: "Entropy (bits)",
          labelDa: "Entropi (bits)",
          value: round(bits, 1),
          numeric: true,
        },
        {
          labelEn: "Charset size",
          labelDa: "Tegnsæt-størrelse",
          value: String(pool),
          numeric: true,
        },
        {
          labelEn: "Length",
          labelDa: "Længde",
          value: String(p.length),
          numeric: true,
        },
      ];
    },
  },
  {
    id: "leet",
    nameEn: "Leet speak",
    nameDa: "Leetspeak",
    descriptionEn: "Convert text to basic leetspeak (and back lightly).",
    descriptionDa: "Konverter tekst til simpel leetspeak (og delvist tilbage).",
    aliases: ["leet", "leetspeak", "1337"],
    intents: ["leet", "fun", "encode"],
    tags: ["everyday", "fun"],
    popularity: 76,
    fields: [
      {
        key: "mode",
        labelEn: "Mode",
        labelDa: "Tilstand",
        kind: "select",
        defaultValue: "encode",
        options: [
          { value: "encode", labelEn: "To leet", labelDa: "Til leet" },
          { value: "decode", labelEn: "From leet", labelDa: "Fra leet" },
        ],
      },
      {
        key: "text",
        labelEn: "Text",
        labelDa: "Tekst",
        defaultValue: "elite kit",
      },
    ],
    compute: (v) => {
      const text = v.text ?? "";
      if (!text.trim()) return null;
      const map: Record<string, string> = {
        a: "4",
        e: "3",
        i: "1",
        o: "0",
        s: "5",
        t: "7",
        b: "8",
        g: "9",
      };
      const rev = Object.fromEntries(
        Object.entries(map).map(([k, val]) => [val, k]),
      );
      if (v.mode === "decode") {
        const out = text
          .split("")
          .map((ch) => rev[ch] ?? ch)
          .join("");
        return [{ labelEn: "Text", labelDa: "Tekst", value: out }];
      }
      const out = text
        .split("")
        .map((ch) => {
          const lower = ch.toLowerCase();
          return map[lower] ?? ch;
        })
        .join("");
      return [{ labelEn: "Leet", labelDa: "Leet", value: out }];
    },
  },
  {
    id: "boxfit",
    nameEn: "Box fit",
    nameDa: "Kassepasning",
    descriptionEn:
      "See if items fit in a box, how many of each fit, and pack several different items together.",
    descriptionDa:
      "Se om genstande passer i en kasse, hvor mange der er plads til, og pak flere forskellige emner sammen.",
    aliases: [
      "box fit",
      "fits in box",
      "kasse",
      "pakning",
      "dimensions fit",
      "packing",
      "kassepasning",
    ],
    intents: ["shipping", "pack", "fit"],
    tags: ["everyday", "freight"],
    popularity: 82,
    // Dedicated BoxfitTool UI; fields/compute kept only for registry/search metadata.
    fields: [
      { key: "bw", labelEn: "Box W", labelDa: "Kasse B", defaultValue: "65" },
      { key: "bh", labelEn: "Box H", labelDa: "Kasse H", defaultValue: "30" },
      { key: "bd", labelEn: "Box D", labelDa: "Kasse D", defaultValue: "25" },
    ],
    compute: () => null,
  },
  {
    id: "ruleof70",
    nameEn: "Doubling time",
    nameDa: "Fordoblingstid",
    descriptionEn: "Years to double from a growth rate (rule of 70 / 72) plus exact math.",
    descriptionDa: "År til fordobling ud fra vækstrate (70- / 72-reglen) plus eksakt beregning.",
    aliases: ["doubling time", "rule of 70", "fordoblingstid", "70 reglen"],
    intents: ["finance", "growth"],
    tags: ["finance"],
    popularity: 80,
    fields: [
      {
        key: "rate",
        labelEn: "Growth % per year",
        labelDa: "Vækst % pr. år",
        defaultValue: "7",
        kind: "number",
      },
    ],
    compute: (v) => {
      const rate = num(v.rate);
      if (rate === undefined || rate === 0) {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Growth rate must be non-zero.",
            valueDa: "Vækstraten må ikke være nul.",
          },
        ];
      }
      if (rate <= -100) {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Rate must be greater than -100%.",
            valueDa: "Renten skal være større end −100%.",
          },
        ];
      }
      const exact = Math.log(2) / Math.log(1 + rate / 100);
      const to10x = Math.log(10) / Math.log(1 + rate / 100);
      const rows: SimpleResultRow[] = [
        {
          labelEn: "Exact doubling (years)",
          labelDa: "Eksakt fordobling (år)",
          value: round(exact, 2),
          numeric: true,
        },
      ];
      if (rate > 0) {
        rows.push(
          {
            labelEn: "Rule of 70",
            labelDa: "70-reglen",
            value: round(70 / rate, 2),
            numeric: true,
          },
          {
            labelEn: "Rule of 72",
            labelDa: "72-reglen",
            value: round(72 / rate, 2),
            numeric: true,
          },
          {
            labelEn: "Years to 10×",
            labelDa: "År til 10×",
            value: round(to10x, 2),
            numeric: true,
          },
        );
      }
      return rows;
    },
  },
  {
    id: "fractionops",
    nameEn: "Fraction arithmetic",
    nameDa: "Brøkregning",
    descriptionEn: "Add, subtract, multiply, or divide two fractions.",
    descriptionDa: "Plus, minus, gange eller dividér to brøker.",
    aliases: [
      "fraction add",
      "brøkregning",
      "add fractions",
      "multiply fractions",
    ],
    intents: ["math", "fraction", "school"],
    tags: ["education", "math"],
    popularity: 90,
    fields: [
      { key: "a", labelEn: "Numerator A", labelDa: "Tæller A", defaultValue: "1" },
      { key: "b", labelEn: "Denominator A", labelDa: "Nævner A", defaultValue: "2" },
      { key: "op", labelEn: "Operation", labelDa: "Regneart", defaultValue: "+", kind: "select", options: [
        { value: "+", labelEn: "Add (+)", labelDa: "Plus (+)" },
        { value: "-", labelEn: "Subtract (−)", labelDa: "Minus (−)" },
        { value: "*", labelEn: "Multiply (×)", labelDa: "Gange (×)" },
        { value: "/", labelEn: "Divide (÷)", labelDa: "Dividér (÷)" },
      ]},
      { key: "c", labelEn: "Numerator B", labelDa: "Tæller B", defaultValue: "1" },
      { key: "d", labelEn: "Denominator B", labelDa: "Nævner B", defaultValue: "3" },
    ],
    compute: (v) => {
      const a = num(v.a);
      const b = num(v.b);
      const c = num(v.c);
      const d = num(v.d);
      const op = (v.op ?? "+").trim();
      if (
        a === undefined ||
        b === undefined ||
        c === undefined ||
        d === undefined ||
        b === 0 ||
        d === 0
      ) {
        return null;
      }
      let n = 0;
      let den = 1;
      if (op === "+") {
        n = a * d + c * b;
        den = b * d;
      } else if (op === "-") {
        n = a * d - c * b;
        den = b * d;
      } else if (op === "*") {
        n = a * c;
        den = b * d;
      } else if (op === "/") {
        if (c === 0) return null;
        n = a * d;
        den = b * c;
      } else {
        return null;
      }
      if (den === 0) return null;
      const sign = n < 0 !== den < 0 ? -1 : 1;
      const g = gcd(n, den);
      const nn = (sign * Math.abs(n)) / g;
      const dd = Math.abs(den) / g;
      return [
        { labelEn: "Result", labelDa: "Resultat", value: `${nn}/${dd}` },
        {
          labelEn: "Decimal",
          labelDa: "Decimal",
          value: round(nn / dd, 8),
          numeric: true,
        },
      ];
    },
  },
  {
    id: "powerroot",
    nameEn: "Powers and roots",
    nameDa: "Potens og rod",
    descriptionEn: "Compute a power or an nth root.",
    descriptionDa: "Beregn en potens eller en n’te rod.",
    aliases: ["power", "root", "potens", "kvadratrod", "nth root"],
    intents: ["math", "school"],
    tags: ["education", "math"],
    popularity: 88,
    fields: [
      { key: "mode", labelEn: "Mode", labelDa: "Tilstand", defaultValue: "power", kind: "select", options: [
        { value: "power", labelEn: "Power a^n", labelDa: "Potens a^n" },
        { value: "root", labelEn: "Root ⁿ√a", labelDa: "Rod ⁿ√a" },
      ]},
      { key: "a", labelEn: "Base a", labelDa: "Grundtal a", defaultValue: "2" },
      { key: "n", labelEn: "n", labelDa: "n", defaultValue: "8" },
    ],
    compute: (v) => {
      const a = num(v.a);
      const n = num(v.n);
      if (a === undefined || n === undefined) return null;
      if ((v.mode ?? "power") === "root") {
        if (n === 0) return null;
        if (a < 0 && Math.abs(n) % 2 === 0) return null;
        const value = Math.sign(a) * Math.abs(a) ** (1 / n);
        return [
          {
            labelEn: "Root",
            labelDa: "Rod",
            value: round(value, 8),
            numeric: true,
          },
        ];
      }
      return [
        {
          labelEn: "Power",
          labelDa: "Potens",
          value: round(a ** n, 8),
          numeric: true,
        },
      ];
    },
  },
  {
    id: "roundnum",
    nameEn: "Rounding",
    nameDa: "Afrunding",
    descriptionEn: "Round a number to decimals or significant figures.",
    descriptionDa: "Afrund et tal til decimaler eller betydende cifre.",
    aliases: ["round", "afrunding", "significant figures", "betydende cifre"],
    intents: ["math", "school"],
    tags: ["education", "math"],
    popularity: 82,
    fields: [
      { key: "x", labelEn: "Number", labelDa: "Tal", defaultValue: "12.3456" },
      { key: "mode", labelEn: "Mode", labelDa: "Tilstand", defaultValue: "decimals", kind: "select", options: [
        { value: "decimals", labelEn: "Decimal places", labelDa: "Decimaler" },
        { value: "sig", labelEn: "Significant figures", labelDa: "Betydende cifre" },
        { value: "int", labelEn: "Nearest integer", labelDa: "Nærmeste heltal" },
      ]},
      { key: "n", labelEn: "Places / figures", labelDa: "Antal", defaultValue: "2" },
    ],
    compute: (v) => {
      const x = num(v.x);
      if (x === undefined) return null;
      const mode = v.mode ?? "decimals";
      if (mode === "int") {
        return [
          {
            labelEn: "Rounded",
            labelDa: "Afrundet",
            value: String(Math.round(x)),
            numeric: true,
          },
        ];
      }
      const n = Math.max(0, Math.floor(num(v.n) ?? 0));
      if (mode === "decimals") {
        const f = 10 ** n;
        return [
          {
            labelEn: "Rounded",
            labelDa: "Afrundet",
            value: String(Math.round(x * f) / f),
            numeric: true,
          },
        ];
      }
      if (x === 0) {
        return [{ labelEn: "Rounded", labelDa: "Afrundet", value: "0", numeric: true }];
      }
      const d = Math.ceil(Math.log10(Math.abs(x)));
      const f = 10 ** (n - d);
      return [
        {
          labelEn: "Rounded",
          labelDa: "Afrundet",
          value: String(Math.round(x * f) / f),
          numeric: true,
        },
      ];
    },
  },
  {
    id: "factorize",
    nameEn: "Prime factorization",
    nameDa: "Primfaktorisering",
    descriptionEn: "Factor an integer into primes.",
    descriptionDa: "Opdel et heltal i primfaktorer.",
    aliases: ["factorize", "prime factors", "faktorisering", "primfaktorer"],
    intents: ["math", "school"],
    tags: ["education", "math"],
    popularity: 85,
    fields: [
      { key: "n", labelEn: "Integer", labelDa: "Heltal", defaultValue: "360" },
    ],
    compute: (v) => {
      let n = Math.floor(Math.abs(num(v.n) ?? NaN));
      if (!Number.isFinite(n) || n < 2) return null;
      const factors: number[] = [];
      for (let p = 2; p * p <= n; p++) {
        while (n % p === 0) {
          factors.push(p);
          n /= p;
        }
      }
      if (n > 1) factors.push(n);
      const counts = new Map<number, number>();
      for (const f of factors) counts.set(f, (counts.get(f) ?? 0) + 1);
      const pretty = [...counts.entries()]
        .map(([p, e]) => (e === 1 ? String(p) : `${p}^${e}`))
        .join(" · ");
      return [
        {
          labelEn: "Factors",
          labelDa: "Faktorer",
          value: factors.join(" × "),
        },
        {
          labelEn: "Product form",
          labelDa: "Produktform",
          value: pretty,
        },
      ];
    },
  },
  {
    id: "lineareq",
    nameEn: "Linear equation",
    nameDa: "Førstegradsligning",
    descriptionEn: "Solve ax + b = c for x.",
    descriptionDa: "Løs ax + b = c for x.",
    aliases: ["linear equation", "førstegradsligning", "solve for x", "ax+b=c"],
    intents: ["math", "algebra", "school"],
    tags: ["education", "math"],
    popularity: 91,
    fields: [
      { key: "a", labelEn: "a", labelDa: "a", defaultValue: "2" },
      { key: "b", labelEn: "b", labelDa: "b", defaultValue: "3" },
      { key: "c", labelEn: "c", labelDa: "c", defaultValue: "11" },
    ],
    compute: (v) => {
      const a = num(v.a);
      const b = num(v.b);
      const c = num(v.c);
      if (a === undefined || b === undefined || c === undefined) return null;
      if (a === 0) {
        return [
          {
            labelEn: "Result",
            labelDa: "Resultat",
            value: b === c ? "all x" : "no solution",
            valueDa: b === c ? "alle x" : "ingen løsning",
          },
        ];
      }
      const x = (c - b) / a;
      return [
        { labelEn: "x", labelDa: "x", value: round(x, 8), numeric: true },
        {
          labelEn: "Steps",
          labelDa: "Trin",
          value: `ax + b = c → ax = c − b → x = (c − b)/a`,
          valueDa: `ax + b = c → ax = c − b → x = (c − b)/a`,
        },
      ];
    },
  },
  {
    id: "quadraticeq",
    nameEn: "Quadratic equation",
    nameDa: "Andengradsligning",
    descriptionEn: "Solve ax² + bx + c = 0 with discriminant and vertex.",
    descriptionDa: "Løs ax² + bx + c = 0 med diskriminant og toppunkt.",
    aliases: [
      "quadratic",
      "andengradsligning",
      "discriminant",
      "diskriminant",
    ],
    intents: ["math", "algebra", "school"],
    tags: ["education", "math"],
    popularity: 90,
    fields: [
      { key: "a", labelEn: "a", labelDa: "a", defaultValue: "1" },
      { key: "b", labelEn: "b", labelDa: "b", defaultValue: "-5" },
      { key: "c", labelEn: "c", labelDa: "c", defaultValue: "6" },
    ],
    compute: (v) => {
      const a = num(v.a);
      const b = num(v.b);
      const c = num(v.c);
      if (a === undefined || b === undefined || c === undefined || a === 0) {
        return null;
      }
      const D = b * b - 4 * a * c;
      const vx = -b / (2 * a);
      const vy = a * vx * vx + b * vx + c;
      const rows: SimpleResultRow[] = [
        { labelEn: "Discriminant D", labelDa: "Diskriminant D", value: round(D, 8), numeric: true },
        {
          labelEn: "Vertex",
          labelDa: "Toppunkt",
          value: `(${round(vx, 6)}, ${round(vy, 6)})`,
        },
      ];
      if (D < 0) {
        rows.push({
          labelEn: "Roots",
          labelDa: "Rødder",
          value: "no real roots",
          valueDa: "ingen reelle rødder",
        });
      } else if (D === 0) {
        rows.push({
          labelEn: "Root",
          labelDa: "Rod",
          value: round(-b / (2 * a), 8),
          numeric: true,
        });
      } else {
        const s = Math.sqrt(D);
        rows.push(
          { labelEn: "x₁", labelDa: "x₁", value: round((-b + s) / (2 * a), 8), numeric: true },
          { labelEn: "x₂", labelDa: "x₂", value: round((-b - s) / (2 * a), 8), numeric: true },
        );
      }
      return rows;
    },
  },
  {
    id: "circlemath",
    nameEn: "Circle",
    nameDa: "Cirkel",
    descriptionEn: "Radius, diameter, circumference, and area.",
    descriptionDa: "Radius, diameter, omkreds og areal.",
    aliases: ["circle", "cirkel", "circumference", "omkreds"],
    intents: ["math", "geometry", "school"],
    tags: ["education", "math"],
    popularity: 87,
    fields: [
      { key: "known", labelEn: "Known", labelDa: "Givet", defaultValue: "r", kind: "select", options: [
        { value: "r", labelEn: "Radius r", labelDa: "Radius r" },
        { value: "d", labelEn: "Diameter d", labelDa: "Diameter d" },
        { value: "C", labelEn: "Circumference C", labelDa: "Omkreds O" },
        { value: "A", labelEn: "Area A", labelDa: "Areal A" },
      ]},
      { key: "value", labelEn: "Value", labelDa: "Værdi", defaultValue: "5" },
    ],
    compute: (v) => {
      const value = num(v.value);
      if (value === undefined || value <= 0) return null;
      let r = value;
      const known = v.known ?? "r";
      if (known === "d") r = value / 2;
      else if (known === "C") r = value / (2 * Math.PI);
      else if (known === "A") r = Math.sqrt(value / Math.PI);
      const d = 2 * r;
      const C = 2 * Math.PI * r;
      const A = Math.PI * r * r;
      return [
        { labelEn: "Radius r", labelDa: "Radius r", value: round(r, 6), numeric: true },
        { labelEn: "Diameter d", labelDa: "Diameter d", value: round(d, 6), numeric: true },
        { labelEn: "Circumference", labelDa: "Omkreds", value: round(C, 6), numeric: true },
        { labelEn: "Area", labelDa: "Areal", value: round(A, 6), numeric: true },
      ];
    },
  },
  {
    id: "angleconvert",
    nameEn: "Angle convert",
    nameDa: "Vinkler",
    descriptionEn: "Convert between degrees and radians.",
    descriptionDa: "Omregn mellem grader og radianer.",
    aliases: ["radians", "degrees", "radianer", "grader", "vinkel"],
    intents: ["math", "geometry", "school"],
    tags: ["education", "math"],
    popularity: 84,
    fields: [
      { key: "mode", labelEn: "Direction", labelDa: "Retning", defaultValue: "deg2rad", kind: "select", options: [
        { value: "deg2rad", labelEn: "Degrees → radians", labelDa: "Grader → radianer" },
        { value: "rad2deg", labelEn: "Radians → degrees", labelDa: "Radianer → grader" },
      ]},
      { key: "x", labelEn: "Value", labelDa: "Værdi", defaultValue: "180" },
    ],
    compute: (v) => {
      const x = num(v.x);
      if (x === undefined) return null;
      if ((v.mode ?? "deg2rad") === "rad2deg") {
        return [
          {
            labelEn: "Degrees",
            labelDa: "Grader",
            value: round((x * 180) / Math.PI, 8),
            numeric: true,
          },
        ];
      }
      return [
        {
          labelEn: "Radians",
          labelDa: "Radianer",
          value: round((x * Math.PI) / 180, 8),
          numeric: true,
        },
      ];
    },
  },
  {
    id: "trigsolve",
    nameEn: "Trigonometry",
    nameDa: "Trigonometri",
    descriptionEn: "Right-triangle trig from an angle and one side.",
    descriptionDa: "Retvinklet trig ud fra en vinkel og én side.",
    aliases: ["trigonometry", "sin cos tan", "trigonometri", "sinus"],
    intents: ["math", "trigonometry", "school"],
    tags: ["education", "math"],
    popularity: 89,
    fields: [
      { key: "angle", labelEn: "Angle (°)", labelDa: "Vinkel (°)", defaultValue: "30" },
      { key: "side", labelEn: "Known side", labelDa: "Kendt side", defaultValue: "hyp", kind: "select", options: [
        { value: "hyp", labelEn: "Hypotenuse", labelDa: "Hypotenuse" },
        { value: "opp", labelEn: "Opposite", labelDa: "Modstående" },
        { value: "adj", labelEn: "Adjacent", labelDa: "Hosliggende" },
      ]},
      { key: "len", labelEn: "Length", labelDa: "Længde", defaultValue: "10" },
    ],
    compute: (v) => {
      const deg = num(v.angle);
      const len = num(v.len);
      if (deg === undefined || len === undefined || len <= 0) return null;
      if (deg <= 0 || deg >= 90) return null;
      const rad = (deg * Math.PI) / 180;
      const s = Math.sin(rad);
      const c = Math.cos(rad);
      const t = Math.tan(rad);
      let hyp = len;
      let opp = len;
      let adj = len;
      const side = v.side ?? "hyp";
      if (side === "hyp") {
        hyp = len;
        opp = len * s;
        adj = len * c;
      } else if (side === "opp") {
        opp = len;
        hyp = len / s;
        adj = len / t;
      } else {
        adj = len;
        hyp = len / c;
        opp = len * t;
      }
      return [
        { labelEn: "sin", labelDa: "sin", value: round(s, 6), numeric: true },
        { labelEn: "cos", labelDa: "cos", value: round(c, 6), numeric: true },
        { labelEn: "tan", labelDa: "tan", value: round(t, 6), numeric: true },
        { labelEn: "Opposite", labelDa: "Modstående", value: round(opp, 6), numeric: true },
        { labelEn: "Adjacent", labelDa: "Hosliggende", value: round(adj, 6), numeric: true },
        { labelEn: "Hypotenuse", labelDa: "Hypotenuse", value: round(hyp, 6), numeric: true },
      ];
    },
  },
  {
    id: "coordgeom",
    nameEn: "Coordinate geometry",
    nameDa: "Koordinatsystem",
    descriptionEn: "Distance, midpoint, and slope between two points.",
    descriptionDa: "Afstand, midtpunkt og hældning mellem to punkter.",
    aliases: [
      "coordinate geometry",
      "koordinatsystem",
      "midpoint",
      "slope",
      "hældning",
    ],
    intents: ["math", "geometry", "school"],
    tags: ["education", "math"],
    popularity: 86,
    fields: [
      { key: "x1", labelEn: "x₁", labelDa: "x₁", defaultValue: "0" },
      { key: "y1", labelEn: "y₁", labelDa: "y₁", defaultValue: "0" },
      { key: "x2", labelEn: "x₂", labelDa: "x₂", defaultValue: "3" },
      { key: "y2", labelEn: "y₂", labelDa: "y₂", defaultValue: "4" },
    ],
    compute: (v) => {
      const x1 = num(v.x1);
      const y1 = num(v.y1);
      const x2 = num(v.x2);
      const y2 = num(v.y2);
      if (
        x1 === undefined ||
        y1 === undefined ||
        x2 === undefined ||
        y2 === undefined
      ) {
        return null;
      }
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      const rows: SimpleResultRow[] = [
        {
          labelEn: "Distance",
          labelDa: "Afstand",
          value: round(dist, 6),
          numeric: true,
        },
        {
          labelEn: "Midpoint",
          labelDa: "Midtpunkt",
          value: `(${round((x1 + x2) / 2, 6)}, ${round((y1 + y2) / 2, 6)})`,
        },
      ];
      if (dx === 0) {
        rows.push({
          labelEn: "Slope",
          labelDa: "Hældning",
          value: "undefined (vertical)",
          valueDa: "udefineret (lodret)",
        });
      } else {
        rows.push({
          labelEn: "Slope",
          labelDa: "Hældning",
          value: round(dy / dx, 6),
          numeric: true,
        });
      }
      return rows;
    },
  },
  {
    id: "combinatorics",
    nameEn: "Combinatorics",
    nameDa: "Kombinatorik",
    descriptionEn: "Factorial, permutations P(n,k), and combinations C(n,k).",
    descriptionDa: "Fakultet, permutationer P(n,k) og kombinationer C(n,k).",
    aliases: [
      "combinatorics",
      "kombinatorik",
      "factorial",
      "nCr",
      "nPr",
      "fakultet",
    ],
    intents: ["math", "probability", "school"],
    tags: ["education", "math"],
    popularity: 85,
    fields: [
      { key: "n", labelEn: "n", labelDa: "n", defaultValue: "10" },
      { key: "k", labelEn: "k", labelDa: "k", defaultValue: "3" },
    ],
    compute: (v) => {
      const n = Math.floor(num(v.n) ?? NaN);
      const k = Math.floor(num(v.k) ?? NaN);
      if (!Number.isFinite(n) || !Number.isFinite(k) || n < 0 || k < 0 || k > n) {
        return null;
      }
      if (n > 170) return null;
      let factN = 1;
      for (let i = 2; i <= n; i++) factN *= i;
      let p = 1;
      for (let i = 0; i < k; i++) p *= n - i;
      const factK = (() => {
        let f = 1;
        for (let i = 2; i <= k; i++) f *= i;
        return f;
      })();
      const c = p / factK;
      return [
        { labelEn: "n!", labelDa: "n!", value: String(factN), numeric: true },
        { labelEn: "P(n,k)", labelDa: "P(n,k)", value: String(p), numeric: true },
        { labelEn: "C(n,k)", labelDa: "C(n,k)", value: String(c), numeric: true },
      ];
    },
  },
];

function randomInt(min: number, max: number): number {
  const span = max - min + 1;
  if (span <= 0) return min;
  const buf = new Uint32Array(1);
  const maxUnbiased = Math.floor(0x100000000 / span) * span;
  let x = 0;
  do {
    crypto.getRandomValues(buf);
    x = buf[0]!;
  } while (x >= maxUnbiased);
  return min + (x % span);
}

function pickOne<T>(items: readonly T[]): T {
  return items[randomInt(0, items.length - 1)]!;
}

/** Approximate solar noon offset and day length for mid-latitudes (teaching aid). */
function approxSunTimes(dayOfYear: number, latDeg: number) {
  const lat = (latDeg * Math.PI) / 180;
  const decl =
    ((23.44 * Math.PI) / 180) *
    Math.sin(((2 * Math.PI) / 365) * (dayOfYear - 81));
  const cosH = -Math.tan(lat) * Math.tan(decl);
  const clamped = Math.min(1, Math.max(-1, cosH));
  const hourAngle = Math.acos(clamped);
  const dayHours = (2 * hourAngle * 12) / Math.PI;
  const sunrise = 12 - dayHours / 2;
  const sunset = 12 + dayHours / 2;
  return { dayHours, sunrise, sunset };
}

function formatClock(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  const hh = String((h + 24) % 24).padStart(2, "0");
  const mm = String(((m % 60) + 60) % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

const COMPLIMENTS_DA = [
  "Du får folk omkring dig til at føle sig trygge.",
  "Din måde at forklare ting på er klar og tålmodig.",
  "Du husker de små detaljer, andre glemmer.",
  "Du har en rolig energi, der smitter.",
  "Du er god til at finde en praktisk vej ud af rod.",
  "Dit humør løfter rummet uden at fylde det.",
  "Du lytter rigtigt, ikke kun for at svare.",
  "Du gør svære opgaver mere overskuelige.",
] as const;

const COMPLIMENTS_EN = [
  "You make people around you feel at ease.",
  "You explain things clearly and patiently.",
  "You notice the small details others miss.",
  "Your calm energy is contagious.",
  "You find practical ways out of messy situations.",
  "Your mood lifts a room without taking it over.",
  "You listen to understand, not just to reply.",
  "You make hard tasks feel manageable.",
] as const;

const EXCUSES_DA = [
  "Kalenderen og virkeligheden var uenige i morges.",
  "Der var et uventet møde med en meget vigtig kaffemaskine.",
  "Min cykel og jeg havde en filosofisk diskussion om ruter.",
  "Jeg hjalp nogen, og tiden glemte at vente.",
  "Notifikationerne holdt et hemmeligt møde uden mig.",
  "Jeg var klar, men døren havde andre planer.",
] as const;

const EXCUSES_EN = [
  "My calendar and reality disagreed this morning.",
  "There was an unexpected meeting with a very important coffee machine.",
  "My bike and I had a philosophical talk about routes.",
  "I helped someone, and time forgot to wait.",
  "My notifications held a secret meeting without me.",
  "I was ready, but the door had other plans.",
] as const;

const EIGHTBALL_DA = [
  "Ja, klart.",
  "Nej, ikke nu.",
  "Spørg igen senere.",
  "Tegnene peger på ja.",
  "Tvivlsomt.",
  "Gør det, hvis det føles rigtigt.",
  "Vent en dag.",
  "Absolut.",
  "Hellere ikke.",
  "Sandsynligheden er god.",
] as const;

const EIGHTBALL_EN = [
  "Yes, clearly.",
  "No, not now.",
  "Ask again later.",
  "Signs point to yes.",
  "Doubtful.",
  "Do it if it feels right.",
  "Wait a day.",
  "Absolutely.",
  "Better not.",
  "The odds look good.",
] as const;

const DK_NAME_DAYS: Record<string, string> = {
  "01-01": "Nytårsdag",
  "01-06": "Helvig",
  "01-07": "Knud",
  "01-13": "Hilmar",
  "01-17": "Anton",
  "01-25": "Paul",
  "02-05": "Agathe",
  "02-14": "Valentinsdag",
  "03-01": "Albin",
  "03-12": "Gregor",
  "03-19": "Josef",
  "03-25": "Mariæ bebudelsesdag",
  "04-01": "Hugbert",
  "04-23": "Georg",
  "05-01": "Valborg",
  "05-15": "Sophie",
  "06-01": "Nikomedes",
  "06-11": "Barnabas",
  "06-24": "Sankt Hans",
  "07-02": "Maria",
  "07-22": "Maria Magdalene",
  "07-29": "Olav",
  "08-10": "Lars",
  "08-15": "Maria",
  "08-24": "Bartholomæus",
  "09-01": "Ægidius",
  "09-21": "Matthæus",
  "09-29": "Michael",
  "10-04": "Frans",
  "10-07": "Birgitte",
  "10-23": "Søren",
  "10-28": "Simon og Judas",
  "11-01": "Allehelgensdag",
  "11-11": "Martin",
  "11-25": "Cathrine",
  "11-30": "Andreas",
  "12-06": "Nikolaj",
  "12-13": "Lucia",
  "12-24": "Adam og Eva",
  "12-26": "Stefan",
};

const WAVE_20_TOOLS: SimpleToolDef[] = [
  {
    id: "co2rejse",
    nameEn: "Trip CO₂ estimate",
    nameDa: "CO₂ for rejse",
    descriptionEn:
      "Rough CO₂ for a trip by car, train, bus, or plane. Order-of-magnitude only.",
    descriptionDa:
      "Grov CO₂ for en tur med bil, tog, bus eller fly. Kun størrelsesorden.",
    aliases: ["co2", "carbon", "co2rejse", "klimaaftryk rejse", "flight co2"],
    intents: ["climate", "travel", "calculate"],
    tags: ["climate", "travel", "everyday"],
    popularity: 90,
    fields: [
      {
        key: "km",
        labelEn: "Distance (km)",
        labelDa: "Distance (km)",
        kind: "number",
        defaultValue: "450",
      },
      {
        key: "mode",
        labelEn: "Mode",
        labelDa: "Transport",
        kind: "select",
        defaultValue: "car",
        options: [
          { value: "car", labelEn: "Car (petrol/diesel mix)", labelDa: "Bil (blandet)" },
          { value: "train", labelEn: "Train", labelDa: "Tog" },
          { value: "bus", labelEn: "Bus", labelDa: "Bus" },
          { value: "plane", labelEn: "Plane (short/medium)", labelDa: "Fly (kort/mellem)" },
          { value: "bike", labelEn: "Bike / walk", labelDa: "Cykel / gang" },
        ],
      },
      {
        key: "people",
        labelEn: "People in vehicle",
        labelDa: "Personer i køretøjet",
        kind: "number",
        defaultValue: "1",
        hintEn: "Splits car emissions. Ignored for train/bus/plane per seat.",
        hintDa: "Deler biludledning. Ignoreres for tog/bus/fly pr. sæde.",
      },
    ],
    compute: (v) => {
      const km = num(v.km);
      const people = Math.max(1, Math.floor(num(v.people) ?? 1));
      const mode = v.mode ?? "car";
      if (km === undefined || km < 0) return null;
      const factors: Record<string, number> = {
        car: 0.17,
        train: 0.035,
        bus: 0.08,
        plane: 0.25,
        bike: 0,
      };
      const f = factors[mode];
      if (f === undefined) return null;
      const total =
        mode === "car" ? (km * f) / people : km * f;
      return [
        {
          labelEn: "CO₂ (kg)",
          labelDa: "CO₂ (kg)",
          value: round(total, 1),
          numeric: true,
        },
        {
          labelEn: "Per person",
          labelDa: "Pr. person",
          value: round(mode === "car" ? total : total, 1),
          numeric: true,
        },
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Rough averages. Real trips vary a lot by vehicle and load.",
          valueDa: "Grove gennemsnit. Rigtige ture varierer meget med køretøj og belægning.",
        },
      ];
    },
  },
  {
    id: "abonnement",
    nameEn: "Subscription true cost",
    nameDa: "Abonnementets rigtige pris",
    descriptionEn:
      "See monthly, yearly, and multi-year cost of a subscription, with optional unused months.",
    descriptionDa:
      "Se måneds-, års- og flerårig pris på et abonnement, med valgfri ubrugte måneder.",
    aliases: [
      "subscription",
      "abonnement",
      "streaming pris",
      "saas cost",
      "netflix pris",
    ],
    intents: ["money", "calculate", "everyday"],
    tags: ["finance", "everyday"],
    popularity: 91,
    fields: [
      {
        key: "price",
        labelEn: "Price",
        labelDa: "Pris",
        kind: "number",
        defaultValue: "99",
      },
      {
        key: "period",
        labelEn: "Billed every",
        labelDa: "Opkræves hver",
        kind: "select",
        defaultValue: "month",
        options: [
          { value: "week", labelEn: "Week", labelDa: "Uge" },
          { value: "month", labelEn: "Month", labelDa: "Måned" },
          { value: "year", labelEn: "Year", labelDa: "År" },
        ],
      },
      {
        key: "years",
        labelEn: "Years to project",
        labelDa: "År at regne frem",
        kind: "number",
        defaultValue: "5",
      },
      {
        key: "unused",
        labelEn: "Unused months per year",
        labelDa: "Ubrugte måneder pr. år",
        kind: "number",
        defaultValue: "0",
        hintEn: "Shows money paid while you barely use it.",
        hintDa: "Viser penge betalt mens du næsten ikke bruger det.",
      },
    ],
    compute: (v) => {
      const price = num(v.price);
      const years = num(v.years);
      const unused = num(v.unused) ?? 0;
      const period = v.period ?? "month";
      if (price === undefined || years === undefined || price < 0 || years < 0) {
        return null;
      }
      if (unused < 0 || unused > 12) return null;
      const monthly =
        period === "week"
          ? (price * 52) / 12
          : period === "year"
            ? price / 12
            : price;
      const yearly = monthly * 12;
      const total = yearly * years;
      const waste = monthly * unused * years;
      return [
        money("Per month", "Pr. måned", round(monthly, 2)),
        money("Per year", "Pr. år", round(yearly, 2)),
        money(`Over ${years} years`, `Over ${years} år`, round(total, 2)),
        money("Paid while unused", "Betalt uden brug", round(waste, 2)),
      ];
    },
  },
  {
    id: "surdej",
    nameEn: "Baker’s percentages",
    nameDa: "Bagerprocent / surdej",
    descriptionEn:
      "Turn flour weight into water, starter, salt, and total dough with baker’s percentages.",
    descriptionDa:
      "Omregn melvægt til vand, surdej, salt og dej med bagerprocenter.",
    aliases: ["surdej", "bakers percentage", "bagerprocent", "dej", "bread formula"],
    intents: ["cook", "calculate"],
    tags: ["food", "everyday"],
    popularity: 88,
    fields: [
      {
        key: "flour",
        labelEn: "Flour (g)",
        labelDa: "Mel (g)",
        kind: "number",
        defaultValue: "500",
      },
      {
        key: "hydration",
        labelEn: "Hydration (%)",
        labelDa: "Hydrering (%)",
        kind: "number",
        defaultValue: "70",
      },
      {
        key: "starter",
        labelEn: "Starter (%)",
        labelDa: "Surdej (%)",
        kind: "number",
        defaultValue: "20",
      },
      {
        key: "salt",
        labelEn: "Salt (%)",
        labelDa: "Salt (%)",
        kind: "number",
        defaultValue: "2",
      },
    ],
    compute: (v) => {
      const flour = num(v.flour);
      const hydration = num(v.hydration);
      const starter = num(v.starter);
      const salt = num(v.salt);
      if (
        [flour, hydration, starter, salt].some(
          (x) => x === undefined || x! < 0,
        )
      ) {
        return null;
      }
      if (flour === undefined || !(flour > 0)) return null;
      const water = (flour * (hydration ?? 0)) / 100;
      const levain = (flour * (starter ?? 0)) / 100;
      const saltG = (flour * (salt ?? 0)) / 100;
      const total = flour + water + levain + saltG;
      return [
        { labelEn: "Water", labelDa: "Vand", value: `${round(water, 0)} g` },
        { labelEn: "Starter", labelDa: "Surdej", value: `${round(levain, 0)} g` },
        { labelEn: "Salt", labelDa: "Salt", value: `${round(saltG, 1)} g` },
        {
          labelEn: "Total dough",
          labelDa: "Samlet dej",
          value: `${round(total, 0)} g`,
        },
      ];
    },
  },
  {
    id: "cocktail",
    nameEn: "Cocktail ABV",
    nameDa: "Cocktail-alkoholprocent",
    descriptionEn:
      "Estimate drink ABV from spirit volume/strength plus non-alcoholic mixer.",
    descriptionDa:
      "Skøn drinkens alkoholprocent ud fra spiritusmængde/styrke plus alkoholfri mixer.",
    aliases: ["cocktail", "abv", "drink styrke", "alkoholprocent drink"],
    intents: ["calculate", "food"],
    tags: ["food", "everyday"],
    popularity: 87,
    fields: [
      {
        key: "spiritMl",
        labelEn: "Spirit (ml)",
        labelDa: "Spiritus (ml)",
        kind: "number",
        defaultValue: "45",
      },
      {
        key: "abv",
        labelEn: "Spirit ABV (%)",
        labelDa: "Spiritus ABV (%)",
        kind: "number",
        defaultValue: "40",
      },
      {
        key: "mixerMl",
        labelEn: "Mixer / juice (ml)",
        labelDa: "Mixer / juice (ml)",
        kind: "number",
        defaultValue: "120",
      },
    ],
    compute: (v) => {
      const spirit = num(v.spiritMl);
      const abv = num(v.abv);
      const mixer = num(v.mixerMl);
      if (
        spirit === undefined ||
        abv === undefined ||
        mixer === undefined ||
        spirit < 0 ||
        mixer < 0 ||
        abv < 0 ||
        abv > 100
      ) {
        return null;
      }
      const total = spirit + mixer;
      if (total <= 0) return null;
      const pure = spirit * (abv / 100);
      const drinkAbv = (pure / total) * 100;
      const units = pure / 15;
      return [
        {
          labelEn: "Drink ABV",
          labelDa: "Drink ABV",
          value: `${round(drinkAbv, 1)} %`,
        },
        {
          labelEn: "Approx. units (15 ml)",
          labelDa: "Ca. genstande (15 ml)",
          value: round(units, 2),
          numeric: true,
        },
        {
          labelEn: "Total volume",
          labelDa: "Samlet volumen",
          value: `${round(total, 0)} ml`,
        },
      ];
    },
  },
  {
    id: "hundalder",
    nameEn: "Pet age in human years",
    nameDa: "Hund/kat i menneskeår",
    descriptionEn:
      "Rough human-year equivalent for dog or cat age. Not a vet diagnosis.",
    descriptionDa:
      "Grov omregning af hund- eller katealder til menneskeår. Ikke en dyrlægediagnose.",
    aliases: ["hundalder", "katalder", "dog years", "pet age", "menneskeår"],
    intents: ["calculate", "pets"],
    tags: ["everyday", "fun"],
    popularity: 89,
    fields: [
      {
        key: "species",
        labelEn: "Animal",
        labelDa: "Dyr",
        kind: "select",
        defaultValue: "dog",
        options: [
          { value: "dog", labelEn: "Dog", labelDa: "Hund" },
          { value: "cat", labelEn: "Cat", labelDa: "Kat" },
        ],
      },
      {
        key: "years",
        labelEn: "Age (years)",
        labelDa: "Alder (år)",
        kind: "number",
        defaultValue: "5",
      },
      {
        key: "size",
        labelEn: "Dog size",
        labelDa: "Hundestørrelse",
        kind: "select",
        defaultValue: "medium",
        options: [
          { value: "small", labelEn: "Small", labelDa: "Lille" },
          { value: "medium", labelEn: "Medium", labelDa: "Mellem" },
          { value: "large", labelEn: "Large", labelDa: "Stor" },
        ],
      },
    ],
    compute: (v) => {
      const years = num(v.years);
      if (years === undefined || years < 0 || years > 30) return null;
      const species = v.species ?? "dog";
      let human: number;
      if (species === "cat") {
        if (years <= 1) human = years * 15;
        else if (years <= 2) human = 15 + (years - 1) * 9;
        else human = 24 + (years - 2) * 4;
      } else {
        const first =
          v.size === "large" ? 14 : v.size === "small" ? 15 : 15;
        const after = v.size === "large" ? 7.5 : v.size === "small" ? 4 : 5;
        if (years <= 1) human = years * first;
        else if (years <= 2) human = first + (years - 1) * 9;
        else human = first + 9 + (years - 2) * after;
      }
      return [
        {
          labelEn: "About",
          labelDa: "Ca.",
          value: `${round(human, 0)} human years`,
          valueDa: `${round(human, 0)} menneskeår`,
        },
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Popular rule of thumb only.",
          valueDa: "Kun en populær tommelfingerregel.",
        },
      ];
    },
  },
  {
    id: "tvafstand",
    nameEn: "TV viewing distance",
    nameDa: "TV-kiggeafstand",
    descriptionEn:
      "Suggested sofa distance for a TV size, plus approximate visual angle.",
    descriptionDa:
      "Foreslået sofafstand til en TV-størrelse, plus ca. synsvinkel.",
    aliases: ["tv distance", "tvafstand", "sofa afstand", "skærmstørrelse"],
    intents: ["calculate", "home"],
    tags: ["everyday", "home"],
    popularity: 88,
    fields: [
      {
        key: "inches",
        labelEn: "Diagonal (inches)",
        labelDa: "Diagonal (tommer)",
        kind: "number",
        defaultValue: "55",
      },
      {
        key: "use",
        labelEn: "Use",
        labelDa: "Brug",
        kind: "select",
        defaultValue: "mixed",
        options: [
          { value: "cinema", labelEn: "Cinema feel", labelDa: "Biograf-fornemmelse" },
          { value: "mixed", labelEn: "Mixed / living room", labelDa: "Blandet / stue" },
          { value: "comfort", labelEn: "Comfortable / farther", labelDa: "Bekvem / længere væk" },
        ],
      },
    ],
    compute: (v) => {
      const inches = num(v.inches);
      if (inches === undefined || inches < 20 || inches > 120) return null;
      const factor =
        v.use === "cinema" ? 1.2 : v.use === "comfort" ? 2.0 : 1.6;
      const distanceM = (inches * 0.0254 * factor);
      const heightM = inches * 0.0254 * (9 / Math.sqrt(16 ** 2 + 9 ** 2));
      const angle =
        (2 * Math.atan(heightM / (2 * distanceM)) * 180) / Math.PI;
      return [
        {
          labelEn: "Suggested distance",
          labelDa: "Foreslået afstand",
          value: `${round(distanceM, 2)} m`,
        },
        {
          labelEn: "Approx. vertical FOV",
          labelDa: "Ca. lodret synsvinkel",
          value: `${round(angle, 0)}°`,
        },
      ];
    },
  },
  {
    id: "gaveindpakning",
    nameEn: "Gift wrap estimate",
    nameDa: "Gavepapir-skøn",
    descriptionEn:
      "Estimate wrapping paper area for a rectangular gift box with overlap.",
    descriptionDa:
      "Skøn gavepapir-areal til en rektangulær æske med overlap.",
    aliases: ["gavepapir", "wrapping paper", "indpakning", "gaveindpakning"],
    intents: ["calculate", "everyday"],
    tags: ["everyday", "fun"],
    popularity: 86,
    fields: [
      {
        key: "l",
        labelEn: "Length (cm)",
        labelDa: "Længde (cm)",
        kind: "number",
        defaultValue: "30",
      },
      {
        key: "w",
        labelEn: "Width (cm)",
        labelDa: "Bredde (cm)",
        kind: "number",
        defaultValue: "20",
      },
      {
        key: "h",
        labelEn: "Height (cm)",
        labelDa: "Højde (cm)",
        kind: "number",
        defaultValue: "10",
      },
    ],
    compute: (v) => {
      const l = num(v.l);
      const w = num(v.w);
      const h = num(v.h);
      if ([l, w, h].some((x) => x === undefined || x! <= 0)) return null;
      const sheetL = 2 * (w! + h!) + 4;
      const sheetW = l! + 2 * h! + 4;
      const area = (sheetL * sheetW) / 10000;
      return [
        {
          labelEn: "Paper piece",
          labelDa: "Papirstykke",
          value: `${round(sheetL, 0)} × ${round(sheetW, 0)} cm`,
        },
        {
          labelEn: "Area",
          labelDa: "Areal",
          value: `${round(area, 3)} m²`,
        },
      ];
    },
  },
  {
    id: "lotto",
    nameEn: "Lottery picks",
    nameDa: "Lottotal",
    descriptionEn:
      "Draw unique lottery numbers in a range and show rough odds for guessing all.",
    descriptionDa:
      "Træk unikke lottotal i et interval og se grove odds for at ramme dem alle.",
    aliases: ["lotto", "lottery", "lottotal", "tips", "eurojackpot"],
    intents: ["fun", "generate", "game"],
    tags: ["fun", "everyday", "spil"],
    popularity: 90,
    volatile: true,
    actionEn: "Draw numbers",
    actionDa: "Træk tal",
    fields: [
      {
        key: "count",
        labelEn: "How many numbers",
        labelDa: "Antal tal",
        kind: "number",
        defaultValue: "7",
      },
      {
        key: "max",
        labelEn: "Highest number",
        labelDa: "Højeste tal",
        kind: "number",
        defaultValue: "36",
      },
    ],
    compute: (v) => {
      const count = Math.floor(num(v.count) ?? NaN);
      const max = Math.floor(num(v.max) ?? NaN);
      if (
        !Number.isFinite(count) ||
        !Number.isFinite(max) ||
        count < 1 ||
        count > 15 ||
        max < count ||
        max > 99
      ) {
        return null;
      }
      const pool = Array.from({ length: max }, (_, i) => i + 1);
      const picks: number[] = [];
      while (picks.length < count) {
        const i = randomInt(0, pool.length - 1);
        picks.push(pool.splice(i, 1)[0]!);
      }
      picks.sort((a, b) => a - b);
      let odds = 1;
      for (let i = 0; i < count; i++) {
        odds *= max - i;
        odds /= i + 1;
      }
      return [
        {
          labelEn: "Numbers",
          labelDa: "Tal",
          value: picks.join(" · "),
        },
        {
          labelEn: "Odds (all correct)",
          labelDa: "Odds (alle rigtige)",
          value: `1 in ${Math.round(odds).toLocaleString("en-GB")}`,
          valueDa: `1 ud af ${Math.round(odds).toLocaleString("da-DK")}`,
        },
      ];
    },
  },
  {
    id: "ottebold",
    nameEn: "Magic decision ball",
    nameDa: "Magisk beslutningsbold",
    descriptionEn:
      "Ask a yes/no question and get a playful answer. Not advice.",
    descriptionDa:
      "Stil et ja/nej-spørgsmål og få et legende svar. Ikke rådgivning.",
    aliases: ["magic 8 ball", "ottebold", "ja nej bold", "beslutningsbold"],
    intents: ["fun", "decide", "game"],
    tags: ["fun", "spil"],
    popularity: 92,
    volatile: true,
    actionEn: "Shake",
    actionDa: "Ryst",
    fields: [
      {
        key: "q",
        labelEn: "Your question",
        labelDa: "Dit spørgsmål",
        defaultValue: "Should I send that message?",
        multiline: true,
      },
    ],
    compute: (v) => {
      const q = (v.q ?? "").trim();
      if (!q) return null;
      const answerEn = pickOne(EIGHTBALL_EN);
      const answerDa = pickOne(EIGHTBALL_DA);
      return [
        {
          labelEn: "Answer",
          labelDa: "Svar",
          value: answerEn,
          valueDa: answerDa,
        },
      ];
    },
  },
  {
    id: "kompliment",
    nameEn: "Compliment generator",
    nameDa: "Kompliment-generator",
    descriptionEn: "Get a short, specific compliment you can send or keep.",
    descriptionDa: "Få et kort, konkret kompliment du kan sende eller beholde.",
    aliases: ["compliment", "kompliment", "ros", "nice message"],
    intents: ["fun", "generate"],
    tags: ["fun", "everyday"],
    popularity: 88,
    volatile: true,
    actionEn: "New compliment",
    actionDa: "Nyt kompliment",
    fields: [
      {
        key: "name",
        labelEn: "Name (optional)",
        labelDa: "Navn (valgfrit)",
        defaultValue: "",
      },
    ],
    compute: (v) => {
      const name = (v.name ?? "").trim();
      const bodyEn = pickOne(COMPLIMENTS_EN);
      const bodyDa = pickOne(COMPLIMENTS_DA);
      return [
        {
          labelEn: "Compliment",
          labelDa: "Kompliment",
          value: name ? `${name}, ${bodyEn.charAt(0).toLowerCase()}${bodyEn.slice(1)}` : bodyEn,
          valueDa: name
            ? `${name}, ${bodyDa.charAt(0).toLowerCase()}${bodyDa.slice(1)}`
            : bodyDa,
        },
      ];
    },
  },
  {
    id: "undskyldning",
    nameEn: "Light excuse generator",
    nameDa: "Let undskyldnings-generator",
    descriptionEn:
      "Playful late/busy excuses for low-stakes situations. Do not use for real harm.",
    descriptionDa:
      "Legende forsent/travlt-undskyldninger til små situationer. Brug dem ikke til at gøre skade.",
    aliases: ["excuse", "undskyldning", "forsinkelse", "sorry generator"],
    intents: ["fun", "generate"],
    tags: ["fun"],
    popularity: 85,
    volatile: true,
    actionEn: "New excuse",
    actionDa: "Ny undskyldning",
    fields: [
      {
        key: "tone",
        labelEn: "Tone",
        labelDa: "Tone",
        kind: "select",
        defaultValue: "light",
        options: [
          { value: "light", labelEn: "Light", labelDa: "Let" },
          { value: "polite", labelEn: "Polite", labelDa: "Høflig" },
        ],
      },
    ],
    compute: (v) => {
      const coreEn = pickOne(EXCUSES_EN);
      const coreDa = pickOne(EXCUSES_DA);
      const polite = v.tone === "polite";
      return [
        {
          labelEn: "Excuse",
          labelDa: "Undskyldning",
          value: polite
            ? `Sorry I'm late. ${coreEn}`
            : coreEn,
          valueDa: polite
            ? `Undskyld jeg er sen. ${coreDa}`
            : coreDa,
        },
      ];
    },
  },
  {
    id: "soltider",
    nameEn: "Sunrise & sunset (approx.)",
    nameDa: "Solopgang og solnedgang (skøn)",
    descriptionEn:
      "Approximate sunrise and sunset from date and latitude. Local solar time, not exact civil times.",
    descriptionDa:
      "Ca. solopgang og solnedgang ud fra dato og breddegrad. Lokal soltid, ikke præcise civile tider.",
    aliases: ["sunrise", "sunset", "solopgang", "solnedgang", "soltider"],
    intents: ["calculate", "time", "outdoors"],
    tags: ["time", "outdoors", "everyday"],
    popularity: 89,
    fields: [
      {
        key: "date",
        labelEn: "Date (YYYY-MM-DD)",
        labelDa: "Dato (ÅÅÅÅ-MM-DD)",
        defaultValue: new Date().toISOString().slice(0, 10),
      },
      {
        key: "lat",
        labelEn: "Latitude",
        labelDa: "Breddegrad",
        kind: "number",
        defaultValue: "55.7",
        hintEn: "Copenhagen ≈ 55.7. Positive north.",
        hintDa: "København ≈ 55,7. Positiv nord.",
      },
    ],
    compute: (v) => {
      const date = (v.date ?? "").trim();
      const lat = num(v.lat);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || lat === undefined) return null;
      if (lat < -66 || lat > 66) {
        return [
          {
            labelEn: "Error",
            labelDa: "Fejl",
            value: "Use a latitude between -66 and 66 for this simple model.",
            valueDa: "Brug en breddegrad mellem -66 og 66 til denne simple model.",
          },
        ];
      }
      const d = new Date(`${date}T12:00:00Z`);
      if (Number.isNaN(d.getTime())) return null;
      const start = Date.UTC(d.getUTCFullYear(), 0, 0);
      const day =
        Math.floor((d.getTime() - start) / (24 * 60 * 60 * 1000));
      const { dayHours, sunrise, sunset } = approxSunTimes(day, lat);
      return [
        {
          labelEn: "Sunrise (solar)",
          labelDa: "Solopgang (soltid)",
          value: formatClock(sunrise),
        },
        {
          labelEn: "Sunset (solar)",
          labelDa: "Solnedgang (soltid)",
          value: formatClock(sunset),
        },
        {
          labelEn: "Day length",
          labelDa: "Dagslængde",
          value: `${round(dayHours, 1)} h`,
        },
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Add your timezone offset for clock time. Polar extremes are excluded.",
          valueDa: "Læg din tidszone til for urtid. Polare yderpunkter er udeladt.",
        },
      ];
    },
  },
  {
    id: "akvarie",
    nameEn: "Aquarium volume",
    nameDa: "Akvarievolumen",
    descriptionEn:
      "Litres for a rectangular tank plus a suggested weekly water change.",
    descriptionDa:
      "Liter for et rektangulært akvarium plus et foreslået ugentligt vandskift.",
    aliases: ["aquarium", "akvarie", "vandskift", "tank liters"],
    intents: ["calculate", "pets"],
    tags: ["everyday", "pets"],
    popularity: 86,
    fields: [
      {
        key: "l",
        labelEn: "Length (cm)",
        labelDa: "Længde (cm)",
        kind: "number",
        defaultValue: "100",
      },
      {
        key: "w",
        labelEn: "Width (cm)",
        labelDa: "Bredde (cm)",
        kind: "number",
        defaultValue: "40",
      },
      {
        key: "h",
        labelEn: "Water height (cm)",
        labelDa: "Vandhøjde (cm)",
        kind: "number",
        defaultValue: "45",
      },
      {
        key: "change",
        labelEn: "Water change (%)",
        labelDa: "Vandskift (%)",
        kind: "number",
        defaultValue: "30",
      },
    ],
    compute: (v) => {
      const l = num(v.l);
      const w = num(v.w);
      const h = num(v.h);
      const change = num(v.change);
      if ([l, w, h].some((x) => x === undefined || x! <= 0)) return null;
      if (change === undefined || change < 0 || change > 100) return null;
      const liters = (l! * w! * h!) / 1000;
      const changeL = liters * (change / 100);
      return [
        {
          labelEn: "Volume",
          labelDa: "Volumen",
          value: `${round(liters, 1)} L`,
        },
        {
          labelEn: "Water change",
          labelDa: "Vandskift",
          value: `${round(changeL, 1)} L`,
        },
      ];
    },
  },
  {
    id: "bordeplads",
    nameEn: "Table seating",
    nameDa: "Bordeplads",
    descriptionEn:
      "How many people fit around a rectangular or round table with a chosen spacing.",
    descriptionDa:
      "Hvor mange der kan sidde omkring et rektangulært eller rundt bord med valgt afstand.",
    aliases: ["seating", "bordeplads", "kuverter", "table seats", "festbord"],
    intents: ["calculate", "event"],
    tags: ["everyday", "events"],
    popularity: 87,
    fields: [
      {
        key: "shape",
        labelEn: "Shape",
        labelDa: "Form",
        kind: "select",
        defaultValue: "rect",
        options: [
          { value: "rect", labelEn: "Rectangle", labelDa: "Rektangel" },
          { value: "round", labelEn: "Round", labelDa: "Rundt" },
        ],
      },
      {
        key: "a",
        labelEn: "Length or diameter (cm)",
        labelDa: "Længde eller diameter (cm)",
        kind: "number",
        defaultValue: "180",
      },
      {
        key: "b",
        labelEn: "Width (cm, rectangle)",
        labelDa: "Bredde (cm, rektangel)",
        kind: "number",
        defaultValue: "90",
      },
      {
        key: "space",
        labelEn: "Space per person (cm)",
        labelDa: "Plads pr. person (cm)",
        kind: "number",
        defaultValue: "60",
      },
    ],
    compute: (v) => {
      const a = num(v.a);
      const b = num(v.b);
      const space = num(v.space);
      if (a === undefined || space === undefined || a <= 0 || space < 40) {
        return null;
      }
      let seats: number;
      if (v.shape === "round") {
        const circumference = Math.PI * a;
        seats = Math.floor(circumference / space);
      } else {
        if (b === undefined || b <= 0) return null;
        const long = Math.floor(a / space) * 2;
        const short = Math.floor(b / space) * 2;
        seats = Math.max(2, long + short - 4);
        if (long === 0 || short === 0) {
          seats = Math.floor(((2 * a + 2 * b) / space));
        }
      }
      return [
        {
          labelEn: "Seats",
          labelDa: "Pladser",
          value: String(Math.max(1, seats)),
          numeric: true,
        },
      ];
    },
  },
  {
    id: "festflasker",
    nameEn: "Party drinks planner",
    nameDa: "Festflaske-plan",
    descriptionEn:
      "Estimate bottles of wine, beer, or soft drinks for a party from guests and hours.",
    descriptionDa:
      "Skøn flasker vin, øl eller sodavand til en fest ud fra gæster og timer.",
    aliases: [
      "party drinks",
      "festflasker",
      "vin flasker",
      "øl gæster",
      "drinks calculator",
    ],
    intents: ["calculate", "event"],
    tags: ["events", "everyday", "fun"],
    popularity: 90,
    fields: [
      {
        key: "guests",
        labelEn: "Guests",
        labelDa: "Gæster",
        kind: "number",
        defaultValue: "20",
      },
      {
        key: "hours",
        labelEn: "Hours",
        labelDa: "Timer",
        kind: "number",
        defaultValue: "4",
      },
      {
        key: "drink",
        labelEn: "Drink",
        labelDa: "Drik",
        kind: "select",
        defaultValue: "wine",
        options: [
          { value: "wine", labelEn: "Wine (0.75 L)", labelDa: "Vin (0,75 L)" },
          { value: "beer", labelEn: "Beer (0.33 L)", labelDa: "Øl (0,33 L)" },
          { value: "soda", labelEn: "Soda (1.5 L)", labelDa: "Sodavand (1,5 L)" },
        ],
      },
    ],
    compute: (v) => {
      const guests = Math.floor(num(v.guests) ?? NaN);
      const hours = num(v.hours);
      if (
        !Number.isFinite(guests) ||
        hours === undefined ||
        guests < 1 ||
        hours <= 0
      ) {
        return null;
      }
      const drink = v.drink ?? "wine";
      const perHour =
        drink === "beer" ? 0.7 : drink === "soda" ? 0.4 : 0.5;
      const servings = guests * hours * perHour;
      const perBottle = drink === "beer" ? 1 : drink === "soda" ? 6 : 5;
      const bottles = Math.ceil(servings / perBottle);
      return [
        {
          labelEn: "Approx. servings",
          labelDa: "Ca. serveringer",
          value: round(servings, 0),
          numeric: true,
        },
        {
          labelEn: "Bottles to buy",
          labelDa: "Flasker at købe",
          value: String(bottles),
          numeric: true,
        },
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Add a buffer for thirsty crowds.",
          valueDa: "Læg en buffer til tørstige gæster.",
        },
      ];
    },
  },
  {
    id: "eksponering",
    nameEn: "Exposure triangle",
    nameDa: "Eksponeringstriangel",
    descriptionEn:
      "See how ISO, aperture, and shutter relate, and get an EV-style summary.",
    descriptionDa:
      "Se hvordan ISO, blænde og lukker hænger sammen, og få en EV-agtig opsummering.",
    aliases: [
      "exposure",
      "eksponering",
      "iso blænde",
      "shutter speed",
      "photography",
    ],
    intents: ["calculate", "photo"],
    tags: ["photo", "education"],
    popularity: 88,
    fields: [
      {
        key: "iso",
        labelEn: "ISO",
        labelDa: "ISO",
        kind: "number",
        defaultValue: "200",
      },
      {
        key: "f",
        labelEn: "Aperture (f-number)",
        labelDa: "Blænde (f-tal)",
        kind: "number",
        defaultValue: "2.8",
      },
      {
        key: "shutter",
        labelEn: "Shutter (1/x seconds)",
        labelDa: "Lukker (1/x sekund)",
        kind: "number",
        defaultValue: "250",
        hintEn: "Enter 250 for 1/250 s.",
        hintDa: "Skriv 250 for 1/250 s.",
      },
    ],
    compute: (v) => {
      const iso = num(v.iso);
      const f = num(v.f);
      const shutter = num(v.shutter);
      if (
        iso === undefined ||
        f === undefined ||
        shutter === undefined ||
        iso < 25 ||
        f <= 0 ||
        shutter <= 0
      ) {
        return null;
      }
      const t = 1 / shutter;
      const ev = Math.log2((f * f) / t) - Math.log2(iso / 100);
      return [
        {
          labelEn: "Exposure value (approx.)",
          labelDa: "Eksponeringsværdi (ca.)",
          value: round(ev, 1),
          numeric: true,
        },
        {
          labelEn: "Shutter",
          labelDa: "Lukker",
          value: `1/${round(shutter, 0)} s`,
        },
        {
          labelEn: "Tip",
          labelDa: "Tip",
          value:
            "Raise ISO or open aperture (lower f) for a faster shutter in low light.",
          valueDa:
            "Hæv ISO eller åbn blænden (lavere f) for hurtigere lukker i dårligt lys.",
        },
      ];
    },
  },
  {
    id: "haiku",
    nameEn: "Haiku syllable check",
    nameDa: "Haiku-stavelsestjek",
    descriptionEn:
      "Count vowel-group syllables in three lines and check a 5-7-5 pattern.",
    descriptionDa:
      "Tæl vokalgruppe-stavelser i tre linjer og tjek et 5-7-5-mønster.",
    aliases: ["haiku", "stavelse", "syllable", "digt"],
    intents: ["write", "fun"],
    tags: ["fun", "writing", "education"],
    popularity: 86,
    fields: [
      {
        key: "l1",
        labelEn: "Line 1",
        labelDa: "Linje 1",
        defaultValue: "An old silent pond",
      },
      {
        key: "l2",
        labelEn: "Line 2",
        labelDa: "Linje 2",
        defaultValue: "A frog jumps into the pond",
      },
      {
        key: "l3",
        labelEn: "Line 3",
        labelDa: "Linje 3",
        defaultValue: "Splash soft water sound",
      },
    ],
    compute: (v) => {
      const count = (line: string) => {
        const cleaned = line
          .toLowerCase()
          .replace(/[^a-zæøåäöüéè\s']/gi, " ")
          .trim();
        if (!cleaned) return 0;
        return cleaned
          .split(/\s+/)
          .reduce((sum, word) => {
            const groups = word.match(/[aeiouyæøåäöüéè]+/gi);
            return sum + Math.max(1, groups?.length ?? 0);
          }, 0);
      };
      const a = count(v.l1 ?? "");
      const b = count(v.l2 ?? "");
      const c = count(v.l3 ?? "");
      if (a + b + c === 0) return null;
      const ok = a === 5 && b === 7 && c === 5;
      return [
        {
          labelEn: "Syllables",
          labelDa: "Stavelser",
          value: `${a} / ${b} / ${c}`,
        },
        {
          labelEn: "5-7-5",
          labelDa: "5-7-5",
          value: ok ? "Yes" : "Not yet",
          valueDa: ok ? "Ja" : "Ikke endnu",
        },
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Simple vowel-group count. Spoken rhythm can differ.",
          valueDa: "Simpel vokalgruppe-tælling. Talt rytme kan afvige.",
        },
      ];
    },
  },
  {
    id: "stoej",
    nameEn: "Noise distance drop",
    nameDa: "Støjfald med afstand",
    descriptionEn:
      "Estimate how loud a sound is farther away using the inverse-square rule.",
    descriptionDa:
      "Skøn hvor høj en lyd er længere væk med den omvendte kvadratregel.",
    aliases: ["noise", "støj", "db afstand", "decibel distance"],
    intents: ["calculate", "safety"],
    tags: ["everyday", "safety", "education"],
    popularity: 87,
    fields: [
      {
        key: "db",
        labelEn: "Level at near point (dB)",
        labelDa: "Niveau tæt på (dB)",
        kind: "number",
        defaultValue: "90",
      },
      {
        key: "near",
        labelEn: "Near distance (m)",
        labelDa: "Nær afstand (m)",
        kind: "number",
        defaultValue: "1",
      },
      {
        key: "far",
        labelEn: "Far distance (m)",
        labelDa: "Fjern afstand (m)",
        kind: "number",
        defaultValue: "10",
      },
    ],
    compute: (v) => {
      const db = num(v.db);
      const near = num(v.near);
      const far = num(v.far);
      if (
        db === undefined ||
        near === undefined ||
        far === undefined ||
        near <= 0 ||
        far <= 0
      ) {
        return null;
      }
      const drop = 20 * Math.log10(far / near);
      const farDb = db - drop;
      return [
        {
          labelEn: "Level farther away",
          labelDa: "Niveau længere væk",
          value: `${round(farDb, 1)} dB`,
        },
        {
          labelEn: "Drop",
          labelDa: "Fald",
          value: `${round(drop, 1)} dB`,
        },
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Open-field estimate. Walls and reflections change real levels.",
          valueDa: "Skøn i åbent felt. Vægge og refleksioner ændrer det rigtige niveau.",
        },
      ];
    },
  },
  {
    id: "batteri",
    nameEn: "Battery runtime",
    nameDa: "Batteritid",
    descriptionEn:
      "Estimate runtime from battery capacity (mAh) and device current (mA).",
    descriptionDa:
      "Skøn driftstid ud fra batterikapacitet (mAh) og enhedens strøm (mA).",
    aliases: ["battery life", "batteritid", "mah", "runtime battery"],
    intents: ["calculate", "tech"],
    tags: ["tech", "everyday"],
    popularity: 88,
    fields: [
      {
        key: "mah",
        labelEn: "Capacity (mAh)",
        labelDa: "Kapacitet (mAh)",
        kind: "number",
        defaultValue: "5000",
      },
      {
        key: "ma",
        labelEn: "Draw (mA)",
        labelDa: "Forbrug (mA)",
        kind: "number",
        defaultValue: "400",
      },
      {
        key: "eff",
        labelEn: "Usable capacity (%)",
        labelDa: "Brugbar kapacitet (%)",
        kind: "number",
        defaultValue: "85",
      },
    ],
    compute: (v) => {
      const mah = num(v.mah);
      const ma = num(v.ma);
      const eff = num(v.eff);
      if (
        mah === undefined ||
        ma === undefined ||
        eff === undefined ||
        mah <= 0 ||
        ma <= 0 ||
        eff <= 0 ||
        eff > 100
      ) {
        return null;
      }
      const hours = (mah * (eff / 100)) / ma;
      const h = Math.floor(hours);
      const m = Math.round((hours - h) * 60);
      return [
        {
          labelEn: "Runtime",
          labelDa: "Driftstid",
          value: `${h} h ${m} min`,
        },
        {
          labelEn: "Hours",
          labelDa: "Timer",
          value: round(hours, 2),
          numeric: true,
        },
      ];
    },
  },
  {
    id: "navnedag",
    nameEn: "Danish name day",
    nameDa: "Navnedag",
    descriptionEn:
      "Look up a traditional Danish name day for a month and day (selected dates).",
    descriptionDa:
      "Slå en traditionel dansk navnedag op for måned og dag (udvalgte datoer).",
    aliases: ["navnedag", "name day", "navne dag", "helgendag"],
    intents: ["lookup", "denmark", "fun"],
    tags: ["denmark", "fun", "everyday"],
    popularity: 86,
    fields: [
      {
        key: "month",
        labelEn: "Month",
        labelDa: "Måned",
        kind: "number",
        defaultValue: String(new Date().getMonth() + 1),
      },
      {
        key: "day",
        labelEn: "Day",
        labelDa: "Dag",
        kind: "number",
        defaultValue: String(new Date().getDate()),
      },
    ],
    compute: (v) => {
      const month = Math.floor(num(v.month) ?? NaN);
      const day = Math.floor(num(v.day) ?? NaN);
      if (
        !Number.isFinite(month) ||
        !Number.isFinite(day) ||
        month < 1 ||
        month > 12 ||
        day < 1 ||
        day > 31
      ) {
        return null;
      }
      const key = `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const name = DK_NAME_DAYS[key];
      return [
        {
          labelEn: "Date",
          labelDa: "Dato",
          value: key,
        },
        {
          labelEn: "Name day",
          labelDa: "Navnedag",
          value: name ?? "No entry in this short list",
          valueDa: name ?? "Ingen post i denne korte liste",
        },
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Curated subset of traditional name days.",
          valueDa: "Udvalg af traditionelle navnedage.",
        },
      ];
    },
  },
];

EXTRA_SIMPLE_TOOL_DEFS.push(...WAVE_20_TOOLS);

EXTRA_SIMPLE_TOOL_DEFS.push(
  {
    id: "su",
    nameEn: "SU estimate",
    nameDa: "SU-overslag",
    descriptionEn:
      "Estimate monthly SU from a grant rate you enter. Check su.dk for official amounts.",
    descriptionDa:
      "Anslå månedlig SU ud fra en sats du selv indtaster. Tjek su.dk for officielle beløb.",
    aliases: ["su", "uddannelsesstøtte", "student grant", "su sats"],
    intents: ["su", "study", "grant"],
    tags: ["denmark", "finance"],
    popularity: 84,
    fields: [
      {
        key: "rate",
        labelEn: "Monthly grant before tax",
        labelDa: "Månedlig sats før skat",
        kind: "number",
        defaultValue: "7000",
        hintEn: "Enter the current rate from su.dk. Kit does not store official SU tables.",
        hintDa: "Indtast den aktuelle sats fra su.dk. Kit gemmer ikke officielle SU-tabeller.",
      },
      {
        key: "months",
        labelEn: "Months",
        labelDa: "Måneder",
        kind: "number",
        defaultValue: "12",
      },
    ],
    compute: (v) => {
      const rate = num(v.rate);
      const months = num(v.months);
      if (rate === undefined || months === undefined || rate < 0 || months <= 0) {
        return null;
      }
      return [
        money("Yearly grant", "Årlig ydelse", round(rate * months, 2)),
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "This is not a SU decision. Income limits and tax are not included.",
          valueDa: "Dette er ikke en SU-afgørelse. Fribeløb og skat er ikke med.",
        },
      ];
    },
  },
  {
    id: "ejendomsskat",
    nameEn: "Property tax estimate",
    nameDa: "Ejendomsskat-overslag",
    descriptionEn:
      "Estimate yearly property tax from assessment value and a municipal rate you enter.",
    descriptionDa:
      "Anslå årlig ejendomsskat ud fra ejendomsværdi og en kommunal sats du selv indtaster.",
    aliases: ["ejendomsskat", "property tax", "grundskyld", "ejendomsværdiskat"],
    intents: ["tax", "property", "denmark"],
    tags: ["denmark", "finance"],
    popularity: 80,
    fields: [
      {
        key: "value",
        labelEn: "Assessment value",
        labelDa: "Ejendomsværdi",
        kind: "number",
        defaultValue: "2000000",
      },
      {
        key: "rate",
        labelEn: "Municipal rate (per mille)",
        labelDa: "Kommunal sats (promille)",
        kind: "number",
        defaultValue: "8",
      },
    ],
    compute: (v) => {
      const value = num(v.value);
      const rate = num(v.rate);
      if (value === undefined || rate === undefined || value < 0 || rate < 0) {
        return null;
      }
      const yearly = (value * rate) / 1000;
      return [
        money("Yearly tax", "Årlig skat", round(yearly, 2)),
        money("Monthly share", "Månedlig andel", round(yearly / 12, 2)),
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Municipal rates differ. This is not a tax assessment.",
          valueDa: "Kommunale satser er forskellige. Dette er ikke en skatteansættelse.",
        },
      ];
    },
  },
  {
    id: "zoner",
    nameEn: "Transit zones",
    nameDa: "Rejsekort-zoner",
    descriptionEn:
      "Count the zones between two zone numbers. Look up the current fare with the transit operator.",
    descriptionDa:
      "Tæl zonerne mellem to zonenumre. Slå den aktuelle pris op hos trafikselskabet.",
    aliases: ["rejsekort", "zoner", "zonepris", "transit zones"],
    intents: ["transit", "zone", "rejsekort"],
    tags: ["denmark", "everyday"],
    popularity: 78,
    fields: [
      { key: "from", labelEn: "From zone", labelDa: "Fra zone", kind: "number", defaultValue: "1" },
      { key: "to", labelEn: "To zone", labelDa: "Til zone", kind: "number", defaultValue: "3" },
    ],
    compute: (v) => {
      const from = num(v.from);
      const to = num(v.to);
      if (from === undefined || to === undefined) return null;
      const zones = Math.abs(Math.round(to) - Math.round(from)) + 1;
      return [
        { labelEn: "Zones", labelDa: "Zoner", value: String(zones), numeric: true },
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Zone prices change. Confirm the fare with DOT, Movia, or Rejsekort.",
          valueDa: "Zonepriser ændrer sig. Bekræft prisen hos DOT, Movia eller Rejsekort.",
        },
      ];
    },
  },
  {
    id: "nummerplade",
    nameEn: "Danish plate check",
    nameDa: "Nummerpladetjek",
    descriptionEn: "Check whether a plate matches the Danish two-letter, five-digit format.",
    descriptionDa: "Tjek om en nummerplade matcher det danske format med to bogstaver og fem cifre.",
    aliases: ["nummerplade", "license plate", "p-skilt", "parkering"],
    intents: ["car", "plate", "denmark"],
    tags: ["denmark", "everyday"],
    popularity: 74,
    fields: [
      {
        key: "plate",
        labelEn: "Plate",
        labelDa: "Nummerplade",
        defaultValue: "AB12345",
      },
    ],
    compute: (v) => {
      const plate = (v.plate ?? "").toUpperCase().replace(/[\s-]/g, "");
      const ok = /^[A-Z]{2}\d{5}$/.test(plate);
      return [
        {
          labelEn: "Format",
          labelDa: "Format",
          value: ok ? "Looks like a Danish plate" : "Does not match AA12345",
          valueDa: ok ? "Ligner en dansk nummerplade" : "Matcher ikke AA12345",
        },
        {
          labelEn: "Normalized",
          labelDa: "Normaliseret",
          value: plate || "-",
        },
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "This checks format only. It does not look up the vehicle.",
          valueDa: "Dette tjekker kun formatet. Køretøjet slås ikke op.",
        },
      ];
    },
  },
  {
    id: "borneydelse",
    nameEn: "Child benefit estimate",
    nameDa: "Børne- og ungeydelse",
    descriptionEn:
      "Estimate yearly child benefit from an amount you enter. Check borger.dk for official rates.",
    descriptionDa:
      "Anslå årlig børne- og ungeydelse ud fra et beløb du selv indtaster. Tjek borger.dk for officielle satser.",
    aliases: ["børneydelse", "ungeydelse", "børnecheck", "child benefit"],
    intents: ["benefit", "denmark", "family"],
    tags: ["denmark", "finance"],
    popularity: 76,
    fields: [
      {
        key: "amount",
        labelEn: "Quarterly amount",
        labelDa: "Kvartalsbeløb",
        kind: "number",
        defaultValue: "5000",
      },
      {
        key: "children",
        labelEn: "Children",
        labelDa: "Børn",
        kind: "number",
        defaultValue: "1",
      },
    ],
    compute: (v) => {
      const amount = num(v.amount);
      const children = num(v.children);
      if (
        amount === undefined ||
        children === undefined ||
        amount < 0 ||
        children <= 0
      ) {
        return null;
      }
      return [
        money("Yearly total", "Årligt i alt", round(amount * 4 * children, 2)),
        {
          labelEn: "Note",
          labelDa: "Bemærkning",
          value: "Rates depend on age. Confirm the current amount on borger.dk.",
          valueDa: "Satser afhænger af alder. Bekræft det aktuelle beløb på borger.dk.",
        },
      ];
    },
  },
  {
    id: "telefonnummer",
    nameEn: "Danish phone format",
    nameDa: "Dansk telefonnummer",
    descriptionEn: "Group an 8-digit Danish phone number.",
    descriptionDa: "Gruppér et 8-cifret dansk telefonnummer.",
    aliases: ["telefonnummer", "phone number", "mobilnummer"],
    intents: ["phone", "denmark"],
    tags: ["denmark", "everyday"],
    popularity: 70,
    fields: [
      {
        key: "digits",
        labelEn: "Number",
        labelDa: "Nummer",
        defaultValue: "12345678",
      },
    ],
    compute: (v) => {
      const digits = (v.digits ?? "").replace(/\D/g, "");
      if (digits.length !== 8) return null;
      const grouped = `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)}`;
      return [
        { labelEn: "Grouped", labelDa: "Grupperet", value: grouped },
        { labelEn: "Digits", labelDa: "Cifre", value: digits },
      ];
    },
  },
  {
    id: "forbrug",
    nameEn: "Budget vs spend",
    nameDa: "Budget og forbrug",
    descriptionEn:
      "Compare this month’s budget with what you have spent. Figures stay on this device.",
    descriptionDa:
      "Sammenlign månedens budget med det, du har brugt. Tallene bliver på denne enhed.",
    aliases: ["budget vs spend", "forbrug", "spent", "over budget"],
    intents: ["budget", "spend", "money"],
    tags: ["finance", "everyday"],
    popularity: 80,
    fields: [
      {
        key: "budget",
        labelEn: "Budget",
        labelDa: "Budget",
        kind: "number",
        defaultValue: "4000",
      },
      {
        key: "spend",
        labelEn: "Spent",
        labelDa: "Forbrug",
        kind: "number",
        defaultValue: "2500",
      },
    ],
    compute: (v) => {
      const budget = num(v.budget);
      const spend = num(v.spend);
      if (budget === undefined || spend === undefined) return null;
      const left = budget - spend;
      return [
        money("Left", "Tilbage", round(left, 2)),
        {
          labelEn: "Status",
          labelDa: "Status",
          value: left < 0 ? "Over budget" : "Within budget",
          valueDa: left < 0 ? "Over budget" : "Inden for budget",
        },
      ];
    },
  },
);
