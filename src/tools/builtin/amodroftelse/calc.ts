export type DiscussItem = {
  id: string;
  titleDa: string;
  titleEn: string;
  hintDa: string;
  hintEn: string;
  done: boolean;
  notes: string;
};

export type DiscussMeta = {
  date: string;
  participants: string;
  workplace: string;
};

/**
 * Agenda for the yearly health and safety discussion.
 * First items mirror the statutory minimum topics; later items are practical prompts.
 */
export const DISCUSS_AGENDA: ReadonlyArray<
  Omit<DiscussItem, "done" | "notes">
> = [
  {
    id: "d1",
    titleDa: "Hvordan skal samarbejdet om arbejdsmiljø køre næste år?",
    titleEn: "How will health and safety cooperation run next year?",
    hintDa:
      "Form, mødefrekvens, roller og hvordan I følger op. Gælder også hvis I ikke har AMO.",
    hintEn:
      "Form, meeting frequency, roles, and follow-up. Also applies if you have no OHS organisation.",
  },
  {
    id: "d2",
    titleDa: "Blev sidste års mål nået?",
    titleEn: "Were last year’s goals met?",
    hintDa: "Hvad lykkedes, hvad haltede, og hvad skal justeres?",
    hintEn: "What worked, what struggled, and what should change?",
  },
  {
    id: "d3",
    titleDa: "Har virksomheden de nødvendige kompetencer?",
    titleEn: "Does the workplace have the needed skills?",
    hintDa:
      "Viden om risiko, lovkrav og praktiske løsninger. Hvor mangler I hjælp?",
    hintEn:
      "Knowledge of risk, legal requirements, and practical fixes. Where do you need help?",
  },
  {
    id: "d4",
    titleDa: "Supplerende uddannelse (hvis I har AMO)",
    titleEn: "Supplementary training (if you have an OHS organisation)",
    hintDa:
      "Har AMR og udpegede ledere brug for mere end den lovpligtige arbejdsmiljøuddannelse?",
    hintEn:
      "Do representatives and appointed supervisors need more than the mandatory OHS course?",
  },
  {
    id: "d5",
    titleDa: "Skriftlig dokumentation for drøftelsen",
    titleEn: "Written record that the discussion took place",
    hintDa:
      "Dato, deltagere og hovedaftaler. Kopiér referatet nedenunder når I er færdige.",
    hintEn:
      "Date, participants, and main agreements. Copy the record below when you finish.",
  },
  {
    id: "d6",
    titleDa: "Hvor står APV og handlingsplanerne?",
    titleEn: "Where do the APV and action plans stand?",
    hintDa: "Hvad er åbent, hvem har ansvaret, og hvilke frister er overskredet?",
    hintEn: "What is open, who owns it, and which deadlines are overdue?",
  },
  {
    id: "d7",
    titleDa: "Ulykker og nærved-ulykker",
    titleEn: "Accidents and near misses",
    hintDa: "Hvad siger tallene, og hvad fortæller kollegerne?",
    hintEn: "What do the numbers say, and what do colleagues report?",
  },
  {
    id: "d8",
    titleDa: "Kroppen i arbejdet: løft, stillinger, støj og truck",
    titleEn: "The body at work: lifting, postures, noise, and forklifts",
    hintDa: "Hvor slides folk mest i hverdagen?",
    hintEn: "Where do people strain most in daily work?",
  },
  {
    id: "d9",
    titleDa: "Psykisk arbejdsmiljø",
    titleEn: "Mental working environment",
    hintDa: "Tidspres, kommunikation, konflikter og indflydelse.",
    hintEn: "Time pressure, communication, conflicts, and influence.",
  },
  {
    id: "d10",
    titleDa: "Kemikalier og værnemidler",
    titleEn: "Chemicals and protective equipment",
    hintDa: "Er datablade, opbevaring og brug i orden?",
    hintEn: "Are data sheets, storage, and use in order?",
  },
  {
    id: "d11",
    titleDa: "Hvad prioriterer I næste år?",
    titleEn: "What do you prioritise next year?",
    hintDa: "Sæt få, konkrete mål med ansvar og opfølgning.",
    hintEn: "Set a few concrete goals with owners and follow-up.",
  },
];

export function buildAgenda(): DiscussItem[] {
  return DISCUSS_AGENDA.map((a) => ({
    ...a,
    done: false,
    notes: "",
  }));
}

export function discussStats(items: DiscussItem[]) {
  const done = items.filter((i) => i.done).length;
  const withNotes = items.filter((i) => i.notes.trim()).length;
  return { done, total: items.length, withNotes };
}

export function discussToText(
  meta: DiscussMeta,
  items: DiscussItem[],
  da: boolean,
): string {
  const stats = discussStats(items);
  const lines = [
    da ? "Årlig arbejdsmiljødrøftelse" : "Annual health and safety discussion",
    `${da ? "Dato" : "Date"}: ${meta.date || "—"}`,
    `${da ? "Arbejdssted" : "Workplace"}: ${meta.workplace || "—"}`,
    `${da ? "Deltagere" : "Participants"}: ${meta.participants || "—"}`,
    da
      ? `Gennemgået: ${stats.done}/${stats.total}`
      : `Covered: ${stats.done}/${stats.total}`,
    "",
  ];
  for (const item of items) {
    const title = da ? item.titleDa : item.titleEn;
    lines.push(`${item.done ? "[x]" : "[ ]"} ${title}`);
    if (item.notes.trim()) lines.push(`  ${item.notes.trim()}`);
  }
  return lines.join("\n");
}
