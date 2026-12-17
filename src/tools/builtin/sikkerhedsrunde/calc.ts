export type CheckStatus = "ok" | "issue" | "na" | "unset";

export type CheckItem = {
  id: string;
  textDa: string;
  textEn: string;
  status: CheckStatus;
  note: string;
};

export type RoundTemplateId =
  | "general"
  | "lager"
  | "truck"
  | "byggeri"
  | "kontor"
  | "handel"
  | "industri"
  | "sundhed"
  | "hotel"
  | "fysisk"
  | "psykisk"
  | "kemisk";

export type RoundTemplate = {
  id: RoundTemplateId;
  titleDa: string;
  titleEn: string;
  items: Array<{ id: string; textDa: string; textEn: string }>;
};

/** Preferred walk template for a stored AMO trade id. */
export function templateForTrade(tradeId: string): RoundTemplateId {
  const map: Record<string, RoundTemplateId> = {
    general: "general",
    lager: "lager",
    byggeri: "byggeri",
    kontor: "kontor",
    handel: "handel",
    industri: "industri",
    sundhed: "sundhed",
    hotel: "hotel",
  };
  return map[tradeId] ?? "general";
}

export const ROUND_TEMPLATES: readonly RoundTemplate[] = [
  {
    id: "general",
    titleDa: "Generel runde",
    titleEn: "General walk",
    items: [
      {
        id: "g1",
        textDa: "Er nødudgange og flugtveje frie?",
        textEn: "Are emergency exits and escape routes clear?",
      },
      {
        id: "g2",
        textDa: "Er gulve tørre og uden snublefare?",
        textEn: "Are floors dry and free of trip hazards?",
      },
      {
        id: "g3",
        textDa: "Er lyset godt nok til arbejdet?",
        textEn: "Is the lighting good enough for the work?",
      },
      {
        id: "g4",
        textDa: "Kan man hurtigt finde førstehjælp og brandudstyr?",
        textEn: "Can people quickly find first aid and fire equipment?",
      },
      {
        id: "g5",
        textDa: "Er instruktioner og skilte tydelige?",
        textEn: "Are instructions and signs clear?",
      },
      {
        id: "g6",
        textDa: "Kan folk sige fra ved usikkert arbejde?",
        textEn: "Can people refuse unsafe work?",
      },
      {
        id: "g7",
        textDa: "Er der orden og ryddelighed i arbejdsområdet?",
        textEn: "Is the work area tidy and in order?",
      },
      {
        id: "g8",
        textDa: "Virker ventilation og indeklima rimeligt?",
        textEn: "Do ventilation and indoor climate feel reasonable?",
      },
    ],
  },
  {
    id: "lager",
    titleDa: "Lager / terminal",
    titleEn: "Warehouse / terminal",
    items: [
      {
        id: "l1",
        textDa: "Er gange og udgange fri for gods og affald?",
        textEn: "Are aisles and exits clear of goods and waste?",
      },
      {
        id: "l2",
        textDa: "Står paller stabilt og inden for mærkningen?",
        textEn: "Are pallets stacked stably and inside markings?",
      },
      {
        id: "l3",
        textDa: "Er der afspærring ved lastning og losning?",
        textEn: "Are barriers in place during loading and unloading?",
      },
      {
        id: "l4",
        textDa: "Er lyset godt nok til arbejdet?",
        textEn: "Is the lighting good enough for the work?",
      },
      {
        id: "l5",
        textDa: "Er gulvene tørre og uden snublefare?",
        textEn: "Are floors dry and free of trip hazards?",
      },
      {
        id: "l6",
        textDa: "Bruges værnemidler dér, hvor det kræves?",
        textEn: "Is protective equipment used where required?",
      },
      {
        id: "l7",
        textDa: "Er gods sikret, så det ikke kan falde ned?",
        textEn: "Is goods secured so it cannot fall?",
      },
      {
        id: "l8",
        textDa: "Kan man hurtigt finde førstehjælp og brandudstyr?",
        textEn: "Can people quickly find first aid and fire equipment?",
      },
    ],
  },
  {
    id: "truck",
    titleDa: "Truck / intern transport",
    titleEn: "Forklift / internal transport",
    items: [
      {
        id: "t1",
        textDa:
          "Kører kun personer med dokumenteret truckuddannelse / gyldigt bevis for den pågældende truck?",
        textEn:
          "Do only people with documented forklift training / a valid certificate for that truck type drive?",
      },
      {
        id: "t2",
        textDa: "Er dagens tjek lavet (bremser, horn, lys, gafler)?",
        textEn: "Has today's check been done (brakes, horn, lights, forks)?",
      },
      {
        id: "t3",
        textDa: "Er fodgængere og truck tydeligt adskilt eller markeret?",
        textEn: "Are pedestrians and forklifts clearly separated or marked?",
      },
      {
        id: "t4",
        textDa: "Køres der i en hastighed der passer til området?",
        textEn: "Is the speed suited to the area?",
      },
      {
        id: "t5",
        textDa: "Er lasten sikret under kørsel?",
        textEn: "Is the load secured while moving?",
      },
      {
        id: "t6",
        textDa: "Er opladning eller brændstof håndteret forsvarligt?",
        textEn: "Is charging or fuel handled safely?",
      },
      {
        id: "t7",
        textDa: "Er udsyn og spejle frie?",
        textEn: "Are visibility and mirrors clear?",
      },
    ],
  },
  {
    id: "byggeri",
    titleDa: "Byggeri / anlæg",
    titleEn: "Construction",
    items: [
      {
        id: "b1",
        textDa: "Er stillads, stiger og arbejde i højde sikret?",
        textEn: "Are scaffolding, ladders, and work at height secured?",
      },
      {
        id: "b2",
        textDa: "Bruges hjelm, fodværn og øvrige værnemidler hvor krævet?",
        textEn: "Are helmets, footwear, and other PPE used where required?",
      },
      {
        id: "b3",
        textDa: "Er maskiner og værktøj i forsvarlig stand?",
        textEn: "Are machines and tools in a safe condition?",
      },
      {
        id: "b4",
        textDa: "Er støv, støj og vibrationer begrænset så godt som muligt?",
        textEn: "Are dust, noise, and vibration limited as much as possible?",
      },
      {
        id: "b5",
        textDa: "Er adgangsveje og grave/åbninger afspærret?",
        textEn: "Are access routes and openings/excavations barriered?",
      },
      {
        id: "b6",
        textDa: "Er der orden på pladsen, så snuble- og faldrisiko er lav?",
        textEn: "Is the site tidy so trip and fall risk is low?",
      },
      {
        id: "b7",
        textDa: "Ved folk hvad de gør ved ulykke eller brand?",
        textEn: "Do people know what to do in an accident or fire?",
      },
    ],
  },
  {
    id: "kontor",
    titleDa: "Kontor / administration",
    titleEn: "Office / admin",
    items: [
      {
        id: "c1",
        textDa: "Er skærm, stol og bord indstillet så skulder og nakke belastes mindst?",
        textEn: "Are screen, chair, and desk set to reduce shoulder and neck strain?",
      },
      {
        id: "c2",
        textDa: "Er der mulighed for at skifte stilling og holde pauser?",
        textEn: "Can people change posture and take breaks?",
      },
      {
        id: "c3",
        textDa: "Er lys, blænding og støjniveau til at arbejde i?",
        textEn: "Are light, glare, and noise workable?",
      },
      {
        id: "c4",
        textDa: "Er kabler og gangarealer uden snublefare?",
        textEn: "Are cables and walkways free of trip hazards?",
      },
      {
        id: "c5",
        textDa: "Kan tidspres og uklare forventninger tages op?",
        textEn: "Can time pressure and unclear expectations be raised?",
      },
      {
        id: "c6",
        textDa: "Virker nødudgange og brandudstyr i kontoret?",
        textEn: "Do emergency exits and fire equipment work in the office?",
      },
    ],
  },
  {
    id: "handel",
    titleDa: "Handel / butik",
    titleEn: "Retail / shop",
    items: [
      {
        id: "h1",
        textDa: "Er gulve tørre, og er spild ryddet hurtigt?",
        textEn: "Are floors dry, and is spillage cleared quickly?",
      },
      {
        id: "h2",
        textDa: "Er hylder og varer stablet så de ikke kan falde ned?",
        textEn: "Are shelves and goods stacked so they cannot fall?",
      },
      {
        id: "h3",
        textDa: "Bruges hjælpemidler ved tunge vareleverancer?",
        textEn: "Are aids used for heavy deliveries?",
      },
      {
        id: "h4",
        textDa: "Er kasse- og kundezoner overskuelige og sikre?",
        textEn: "Are till and customer zones clear and safe?",
      },
      {
        id: "h5",
        textDa: "Er der plan for trusler, tyveri eller konflikter?",
        textEn: "Is there a plan for threats, theft, or conflicts?",
      },
      {
        id: "h6",
        textDa: "Er nødudgange frie bag og i butikken?",
        textEn: "Are emergency exits clear in the back and shop floor?",
      },
    ],
  },
  {
    id: "industri",
    titleDa: "Industri / produktion",
    titleEn: "Industry / production",
    items: [
      {
        id: "i1",
        textDa: "Er afskærmning og nødstop på maskiner i orden?",
        textEn: "Are guards and emergency stops on machines in order?",
      },
      {
        id: "i2",
        textDa: "Er der orden omkring linjer og gangarealer?",
        textEn: "Is there order around lines and walkways?",
      },
      {
        id: "i3",
        textDa: "Bruges høreværn og øvrige værnemidler dér, hvor det kræves?",
        textEn: "Are hearing and other PPE used where required?",
      },
      {
        id: "i4",
        textDa: "Er kemikalier mærket og sikkerhedsdatablade tilgængelige?",
        textEn: "Are chemicals labelled and safety data sheets available?",
      },
      {
        id: "i5",
        textDa: "Er lockout/tagout eller tilsvarende aftalt ved vedligehold?",
        textEn: "Is lockout/tagout or similar agreed for maintenance?",
      },
      {
        id: "i6",
        textDa: "Er støj, støv og varme under kontrol i området?",
        textEn: "Are noise, dust, and heat under control in the area?",
      },
      {
        id: "i7",
        textDa: "Kan folk stoppe linjen ved fare uden at blive straffet?",
        textEn: "Can people stop the line if there is danger without being punished?",
      },
    ],
  },
  {
    id: "sundhed",
    titleDa: "Sundhed / omsorg",
    titleEn: "Health / care",
    items: [
      {
        id: "s1",
        textDa: "Bruges forflytningshjælpemidler ved tunge personløft?",
        textEn: "Are transfer aids used for heavy person handling?",
      },
      {
        id: "s2",
        textDa: "Er der handsker, håndsprit og hygiejnerutiner på plads?",
        textEn: "Are gloves, hand sanitiser, and hygiene routines in place?",
      },
      {
        id: "s3",
        textDa: "Kan volds- og trusselsituationer meldes og følges op?",
        textEn: "Can violence and threats be reported and followed up?",
      },
      {
        id: "s4",
        textDa: "Er der tid og bemanding til forsvarlig pleje?",
        textEn: "Is there time and staffing for safe care?",
      },
      {
        id: "s5",
        textDa: "Er skarpe genstande og medicin opbevaret forsvarligt?",
        textEn: "Are sharps and medicine stored safely?",
      },
      {
        id: "s6",
        textDa: "Er der mulighed for debrief efter svære hændelser?",
        textEn: "Is there a chance to debrief after difficult incidents?",
      },
    ],
  },
  {
    id: "hotel",
    titleDa: "Hotel / restaurant",
    titleEn: "Hotel / restaurant",
    items: [
      {
        id: "r1",
        textDa: "Er gulve i køkken og servering tørre og skridsikre?",
        textEn: "Are kitchen and service floors dry and non-slip?",
      },
      {
        id: "r2",
        textDa: "Er knive, skæremaskiner og varme overflader sikret?",
        textEn: "Are knives, slicers, and hot surfaces secured?",
      },
      {
        id: "r3",
        textDa: "Bruges hjælpemidler ved tunge bakker og varer?",
        textEn: "Are aids used for heavy trays and goods?",
      },
      {
        id: "r4",
        textDa: "Er rengøringsmidler mærket og opbevaret sikkert?",
        textEn: "Are cleaning products labelled and stored safely?",
      },
      {
        id: "r5",
        textDa: "Er der plan for brand, evakuering og førstehjælp?",
        textEn: "Is there a plan for fire, evacuation, and first aid?",
      },
      {
        id: "r6",
        textDa: "Kan tempo og sene vagter tages op som arbejdsmiljø?",
        textEn: "Can pace and late shifts be raised as OHS topics?",
      },
    ],
  },
  {
    id: "fysisk",
    titleDa: "Fysisk / ergonomi",
    titleEn: "Physical / ergonomics",
    items: [
      {
        id: "f1",
        textDa: "Undgås tunge løft, eller bruges hjælpemidler?",
        textEn: "Are heavy lifts avoided, or are aids used?",
      },
      {
        id: "f2",
        textDa: "Kan folk skifte arbejdsstilling undervejs?",
        textEn: "Can people change posture during the work?",
      },
      {
        id: "f3",
        textDa: "Er rækkeafstand og løftehøjde rimelige?",
        textEn: "Are reach and lift height reasonable?",
      },
      {
        id: "f4",
        textDa: "Er støjen til at holde ud, eller er den dæmpet?",
        textEn: "Is noise manageable, or has it been reduced?",
      },
      {
        id: "f5",
        textDa: "Er temperatur og træk til at arbejde i?",
        textEn: "Are temperature and draughts workable?",
      },
      {
        id: "f6",
        textDa: "Bruges pauser og opgaverotation ved tungt arbejde?",
        textEn: "Are breaks and task rotation used for heavy work?",
      },
    ],
  },
  {
    id: "psykisk",
    titleDa: "Psykisk arbejdsmiljø",
    titleEn: "Psychosocial working environment",
    items: [
      {
        id: "p1",
        textDa: "Er opgaver og forventninger klare?",
        textEn: "Are tasks and expectations clear?",
      },
      {
        id: "p2",
        textDa: "Kan tidspres tages op uden problemer?",
        textEn: "Can time pressure be raised without trouble?",
      },
      {
        id: "p3",
        textDa: "Kan konflikter meldes og håndteres?",
        textEn: "Can conflicts be reported and handled?",
      },
      {
        id: "p4",
        textDa: "Har folk indflydelse på eget arbejde?",
        textEn: "Do people have influence on their own work?",
      },
      {
        id: "p5",
        textDa: "Når vigtig information ud i tide?",
        textEn: "Does important information arrive in time?",
      },
      {
        id: "p6",
        textDa: "Er der respekt og støtte mellem kolleger?",
        textEn: "Is there respect and support between colleagues?",
      },
    ],
  },
  {
    id: "kemisk",
    titleDa: "Kemisk arbejdsmiljø",
    titleEn: "Chemical working environment",
    items: [
      {
        id: "k1",
        textDa: "Er kemikalier mærket og opbevaret sikkert?",
        textEn: "Are chemicals labelled and stored safely?",
      },
      {
        id: "k2",
        textDa: "Kan man finde sikkerhedsdatabladet dér, hvor stoffet bruges?",
        textEn: "Can people find the safety data sheet where the substance is used?",
      },
      {
        id: "k3",
        textDa: "Passer handsker og andre værnemidler til stoffet?",
        textEn: "Do gloves and other protection match the substance?",
      },
      {
        id: "k4",
        textDa: "Ved I hvad I gør ved spild?",
        textEn: "Do you know what to do if something spills?",
      },
      {
        id: "k5",
        textDa: "Virker udsugning eller ventilation, hvor det skal?",
        textEn: "Does extraction or ventilation work where it should?",
      },
      {
        id: "k6",
        textDa: "Er hudkontakt og indånding begrænset så meget som muligt?",
        textEn: "Are skin contact and inhalation limited as much as possible?",
      },
    ],
  },
];

export function buildItems(templateId: RoundTemplateId): CheckItem[] {
  const tpl = ROUND_TEMPLATES.find((t) => t.id === templateId)!;
  return tpl.items.map((i) => ({
    id: i.id,
    textDa: i.textDa,
    textEn: i.textEn,
    status: "unset" as const,
    note: "",
  }));
}

export function roundStats(items: CheckItem[]) {
  const ok = items.filter((i) => i.status === "ok").length;
  const issue = items.filter((i) => i.status === "issue").length;
  const na = items.filter((i) => i.status === "na").length;
  const unset = items.filter((i) => i.status === "unset").length;
  const scored = ok + issue;
  const percentOk = scored ? Math.round((ok / scored) * 100) : 0;
  return { ok, issue, na, unset, scored, percentOk, total: items.length };
}

export function roundToText(
  templateId: RoundTemplateId,
  items: CheckItem[],
  meta: { date: string; area: string; by: string },
  da: boolean,
): string {
  const tpl = ROUND_TEMPLATES.find((t) => t.id === templateId)!;
  const stats = roundStats(items);
  const statusMap = da
    ? { ok: "OK", issue: "Afvigelse", na: "N/A", unset: "—" }
    : { ok: "OK", issue: "Issue", na: "N/A", unset: "—" };
  const lines = [
    da ? "Sikkerhedsrunde" : "Safety walk",
    `${da ? "Skabelon" : "Template"}: ${da ? tpl.titleDa : tpl.titleEn}`,
    `${da ? "Dato" : "Date"}: ${meta.date || "—"}`,
    `${da ? "Område" : "Area"}: ${meta.area || "—"}`,
    `${da ? "Udført af" : "Done by"}: ${meta.by || "—"}`,
    da
      ? `Resultat: ${stats.ok} OK, ${stats.issue} afvigelser (${stats.percentOk}% OK af bedømte)`
      : `Result: ${stats.ok} OK, ${stats.issue} issues (${stats.percentOk}% OK of scored)`,
    "",
  ];
  for (const item of items) {
    const text = da ? item.textDa : item.textEn;
    lines.push(`[${statusMap[item.status]}] ${text}`);
    if (item.note.trim()) lines.push(`  ${item.note.trim()}`);
  }
  return lines.join("\n");
}
