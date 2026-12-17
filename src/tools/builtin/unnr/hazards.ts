import type { PackingGroup, UnEntry } from "./data";

/** Visual danger band for quick triage (teaching aid, not a legal grade). */
export type DangerLevel = "critical" | "high" | "elevated" | "moderate" | "low";

export type HazardClassMeta = {
  /** Primary ADR class digit or full code key, e.g. "3" or "2.1" */
  id: string;
  nameDa: string;
  nameEn: string;
  shortDa: string;
  shortEn: string;
  /** Approx. placard / label colour for UI chips */
  color: string;
  textOn: string;
};

export const HAZARD_CLASSES: readonly HazardClassMeta[] = [
  {
    id: "1",
    nameDa: "Eksplosiver",
    nameEn: "Explosives",
    shortDa: "Eksplosiv",
    shortEn: "Explosive",
    color: "#f97316",
    textOn: "#111",
  },
  {
    id: "2.1",
    nameDa: "Brandfarlige gasser",
    nameEn: "Flammable gases",
    shortDa: "Brandfarlig gas",
    shortEn: "Flammable gas",
    color: "#ef4444",
    textOn: "#fff",
  },
  {
    id: "2.2",
    nameDa: "Ikke-brandfarlige gasser",
    nameEn: "Non-flammable gases",
    shortDa: "Gas",
    shortEn: "Gas",
    color: "#22c55e",
    textOn: "#111",
  },
  {
    id: "2.3",
    nameDa: "Giftige gasser",
    nameEn: "Toxic gases",
    shortDa: "Giftig gas",
    shortEn: "Toxic gas",
    color: "#ffffff",
    textOn: "#111",
  },
  {
    id: "3",
    nameDa: "Brandfarlige væsker",
    nameEn: "Flammable liquids",
    shortDa: "Brandfarlig væske",
    shortEn: "Flammable liquid",
    color: "#ef4444",
    textOn: "#fff",
  },
  {
    id: "4.1",
    nameDa: "Brandfarlige faste stoffer",
    nameEn: "Flammable solids",
    shortDa: "Brandfarligt fast",
    shortEn: "Flammable solid",
    color: "#f97316",
    textOn: "#111",
  },
  {
    id: "4.2",
    nameDa: "Selvantændelige stoffer",
    nameEn: "Spontaneously combustible",
    shortDa: "Selvantændelig",
    shortEn: "Spontaneous",
    color: "#f97316",
    textOn: "#111",
  },
  {
    id: "4.3",
    nameDa: "Farlige ved vand",
    nameEn: "Dangerous when wet",
    shortDa: "Farlig ved vand",
    shortEn: "Dangerous when wet",
    color: "#3b82f6",
    textOn: "#fff",
  },
  {
    id: "5.1",
    nameDa: "Brandnærende stoffer",
    nameEn: "Oxidizing substances",
    shortDa: "Brandnærende",
    shortEn: "Oxidizer",
    color: "#facc15",
    textOn: "#111",
  },
  {
    id: "5.2",
    nameDa: "Organiske peroxider",
    nameEn: "Organic peroxides",
    shortDa: "Peroxid",
    shortEn: "Peroxide",
    color: "#facc15",
    textOn: "#111",
  },
  {
    id: "6.1",
    nameDa: "Giftige stoffer",
    nameEn: "Toxic substances",
    shortDa: "Giftig",
    shortEn: "Toxic",
    color: "#ffffff",
    textOn: "#111",
  },
  {
    id: "6.2",
    nameDa: "Smitsomme stoffer",
    nameEn: "Infectious substances",
    shortDa: "Smitsom",
    shortEn: "Infectious",
    color: "#ffffff",
    textOn: "#111",
  },
  {
    id: "7",
    nameDa: "Radioaktive stoffer",
    nameEn: "Radioactive material",
    shortDa: "Radioaktiv",
    shortEn: "Radioactive",
    color: "#facc15",
    textOn: "#111",
  },
  {
    id: "8",
    nameDa: "Ætsende stoffer",
    nameEn: "Corrosive substances",
    shortDa: "Ætsende",
    shortEn: "Corrosive",
    color: "#000000",
    textOn: "#fff",
  },
  {
    id: "9",
    nameDa: "Diverse farlige stoffer",
    nameEn: "Miscellaneous dangerous goods",
    shortDa: "Diverse",
    shortEn: "Misc.",
    color: "#eab308",
    textOn: "#111",
  },
];

export function classMeta(hazardClass: string): HazardClassMeta {
  const exact = HAZARD_CLASSES.find((c) => c.id === hazardClass);
  if (exact) return exact;
  const primary = hazardClass.split(".")[0] ?? hazardClass;
  return (
    HAZARD_CLASSES.find((c) => c.id === primary) ?? {
      id: hazardClass,
      nameDa: `Klasse ${hazardClass}`,
      nameEn: `Class ${hazardClass}`,
      shortDa: `Kl. ${hazardClass}`,
      shortEn: `Cl. ${hazardClass}`,
      color: "#64748b",
      textOn: "#fff",
    }
  );
}

function pgRank(pg: PackingGroup): number {
  if (pg === "I") return 3;
  if (pg === "II") return 2;
  if (pg === "III") return 1;
  return 0;
}

/**
 * Rough triage band from class + packing group.
 * Not a substitute for SDS / emergency cards.
 */
export function dangerLevel(row: UnEntry): DangerLevel {
  const cls = row.hazardClass;
  const pg = pgRank(row.packingGroup);

  if (
    cls.startsWith("1") ||
    cls === "2.3" ||
    cls === "6.2" ||
    cls === "7" ||
    (cls === "6.1" && pg >= 3)
  ) {
    return "critical";
  }
  if (
    cls === "2.1" ||
    cls === "5.2" ||
    (cls === "3" && pg >= 2) ||
    (cls === "8" && pg >= 2) ||
    (cls === "5.1" && pg >= 2) ||
    (cls === "6.1" && pg >= 2) ||
    cls.startsWith("4.2") ||
    cls.startsWith("4.3")
  ) {
    return "high";
  }
  if (pg >= 2 || cls === "3" || cls === "8" || cls === "5.1" || cls === "2.2") {
    return "elevated";
  }
  if (cls === "9" || pg === 1) return "moderate";
  return "low";
}

export const DANGER_LABEL: Record<
  DangerLevel,
  { da: string; en: string; hintDa: string; hintEn: string }
> = {
  critical: {
    da: "Meget høj fare",
    en: "Very high hazard",
    hintDa: "Hold afstand. Ring 112 ved eksponering eller stort udslip.",
    hintEn: "Keep clear. Call emergency services on exposure or large release.",
  },
  high: {
    da: "Høj fare",
    en: "High hazard",
    hintDa: "Brug værnemidler. Stop spredning. Følg SDS og nødprocedurer.",
    hintEn: "Use PPE. Stop spread. Follow SDS and emergency procedures.",
  },
  elevated: {
    da: "Forhøjet fare",
    en: "Elevated hazard",
    hintDa: "Behandl som farligt. Undgå hud, øjne og indånding.",
    hintEn: "Treat as hazardous. Avoid skin, eyes, and inhalation.",
  },
  moderate: {
    da: "Moderat fare",
    en: "Moderate hazard",
    hintDa: "Følg mærkning og almindelige forholdsregler.",
    hintEn: "Follow labelling and normal precautions.",
  },
  low: {
    da: "Lavere fare i ADR-sammenhæng",
    en: "Lower hazard in ADR terms",
    hintDa: "Stadig farligt gods. Tjek SDS før du handler.",
    hintEn: "Still dangerous goods. Check the SDS before you act.",
  },
};

export type ViewMode = "info" | "accident";

export type AccidentScenarioId =
  | "spill"
  | "eyes"
  | "skin"
  | "ingest"
  | "inhale"
  | "pallet"
  | "drain"
  | "fire"
  | "damage";

export type AccidentScenario = {
  id: AccidentScenarioId;
  titleDa: string;
  titleEn: string;
  hintDa: string;
  hintEn: string;
};

export const ACCIDENT_SCENARIOS: readonly AccidentScenario[] = [
  {
    id: "spill",
    titleDa: "Væltet eller spildt",
    titleEn: "Tipped or spilled",
    hintDa: "Lille til mellem udslip på gulv eller last",
    hintEn: "Small to medium spill on floor or cargo",
  },
  {
    id: "eyes",
    titleDa: "Fået i øjnene",
    titleEn: "Got in the eyes",
    hintDa: "Stænk eller væske i øjne",
    hintEn: "Splash or liquid in the eyes",
  },
  {
    id: "skin",
    titleDa: "Fået på hud eller hænder",
    titleEn: "Got on skin or hands",
    hintDa: "Kontakt med hud uden at det er slugt",
    hintEn: "Skin contact without ingestion",
  },
  {
    id: "ingest",
    titleDa: "Drukket eller slugt",
    titleEn: "Drunk or swallowed",
    hintDa: "Mund eller mave",
    hintEn: "Mouth or stomach",
  },
  {
    id: "inhale",
    titleDa: "Indåndet dampe eller støv",
    titleEn: "Inhaled vapours or dust",
    hintDa: "Irritation i luftveje eller bevidsthedspåvirkning",
    hintEn: "Airway irritation or altered consciousness",
  },
  {
    id: "pallet",
    titleDa: "Palle væltet, stort udslip",
    titleEn: "Pallet tipped, large spill",
    hintDa: "Mange kolli eller væske over et stort område",
    hintEn: "Many packages or liquid over a large area",
  },
  {
    id: "drain",
    titleDa: "Røget i kloak eller afløb",
    titleEn: "Entered a drain or sewer",
    hintDa: "Stof er løbet i gulvafløb, brønd eller kloak",
    hintEn: "Substance entered floor drain, gully, or sewer",
  },
  {
    id: "fire",
    titleDa: "Brand eller brandfare",
    titleEn: "Fire or fire risk",
    hintDa: "Flammer, røg eller stærk varme nær godset",
    hintEn: "Flames, smoke, or strong heat near the goods",
  },
  {
    id: "damage",
    titleDa: "Emballage beskadiget",
    titleEn: "Packaging damaged",
    hintDa: "Lækage, buler, punktering uden stort udslip endnu",
    hintEn: "Leak, dent, puncture without a large spill yet",
  },
];

export type ResponsePlan = {
  urgency: DangerLevel;
  call112: boolean;
  steps: string[];
  avoid: string[];
  ppe: string;
  entryNote: string;
};

function classFamily(cls: string): string {
  if (cls.startsWith("2.")) return "2";
  if (cls.startsWith("4.")) return "4";
  if (cls.startsWith("5.")) return "5";
  if (cls.startsWith("6.")) return "6";
  return cls.split(".")[0] ?? cls;
}

export function buildAccidentPlan(
  row: UnEntry,
  scenario: AccidentScenarioId,
  da: boolean,
): ResponsePlan {
  const level = dangerLevel(row);
  const family = classFamily(row.hazardClass);
  const meta = classMeta(row.hazardClass);
  const ppe = da ? row.ppeDa : row.ppeEn;
  const spill = da ? row.spillDa : row.spillEn;
  const fire = da ? row.fireDa : row.fireEn;
  const entryNote = da
    ? `${meta.shortDa}. Brug SDS og nødskiltning. Dette er et hurtigt overblik.`
    : `${meta.shortEn}. Use the SDS and emergency marks. This is a quick overview.`;

  const call112 =
    level === "critical" ||
    scenario === "ingest" ||
    scenario === "eyes" ||
    scenario === "inhale" ||
    scenario === "fire" ||
    scenario === "pallet" ||
    (scenario === "drain" && (family === "3" || family === "6" || family === "8"));

  const steps: string[] = [];
  const avoid: string[] = [];

  const addCommonScene = () => {
    steps.push(
      da
        ? "Stop arbejdet i området. Advar kolleger. Hold uvedkommende væk."
        : "Stop work in the area. Warn colleagues. Keep bystanders away.",
    );
    if (family === "3" || family === "2" || family === "4" || family === "5") {
      steps.push(
        da
          ? "Fjern tændkilder. Ingen rygning, gnister eller hot work."
          : "Remove ignition sources. No smoking, sparks, or hot work.",
      );
    }
  };

  switch (scenario) {
    case "spill":
      addCommonScene();
      steps.push(
        da
          ? "Tag egnede værnemidler før du går tæt på."
          : "Put on suitable PPE before you go close.",
      );
      steps.push(spill);
      steps.push(
        da
          ? "Opsaml som farligt affald. Mærk beholderen. Anmeld internt."
          : "Collect as hazardous waste. Label the container. Report internally.",
      );
      avoid.push(
        da
          ? "Skyl ikke ukontrolleret i afløb."
          : "Do not rinse uncontrolled into drains.",
      );
      if (family === "8") {
        avoid.push(
          da
            ? "Brug ikke savsmuld eller klude der reagerer med ætsende stoffer, medmindre SDS siger det."
            : "Do not use sawdust or cloths that react with corrosives unless the SDS says so.",
        );
      }
      break;

    case "eyes":
      steps.push(
        da
          ? "Skyl øjet med lunkent vand i mindst 15 minutter. Hold øjet åbent."
          : "Rinse the eye with lukewarm water for at least 15 minutes. Keep the eye open.",
      );
      steps.push(
        da
          ? "Fjern kontaktlinser hvis det er nemt. Bliv ved med at skylle."
          : "Remove contact lenses if easy. Keep rinsing.",
      );
      if (family === "8" || family === "6" || level === "critical") {
        steps.push(
          da
            ? "Ring 112 eller Giftlinjen efter skylning. Tag SDS eller UN-nummer med."
            : "Call emergency services or poison control after rinsing. Bring the SDS or UN number.",
        );
      } else {
        steps.push(
          da
            ? "Søg læge hvis synet er uklart, smerterne fortsætter, eller stoffet er ætsende/giftigt."
            : "Seek medical care if vision is blurred, pain continues, or the substance is corrosive/toxic.",
        );
      }
      avoid.push(
        da
          ? "Gnid ikke i øjet. Brug ikke cremer eller øjendråber uden råd."
          : "Do not rub the eye. Do not use creams or eye drops without advice.",
      );
      break;

    case "skin":
      steps.push(
        da
          ? "Fjern forurenet tøj forsigtigt. Skyl huden med masser af vand."
          : "Remove contaminated clothing carefully. Rinse skin with plenty of water.",
      );
      if (family === "8") {
        steps.push(
          da
            ? "Skyl i længere tid ved ætsende stoffer. Fortsæt indtil smerte aftager."
            : "Rinse longer for corrosives. Continue until pain eases.",
        );
      }
      steps.push(
        da
          ? `Værnemidler til oprydning: ${ppe}`
          : `PPE for clean-up: ${ppe}`,
      );
      steps.push(
        da
          ? "Søg læge ved brandsår, vedvarende smerte, eller hvis stoffet er giftigt."
          : "Seek medical care for burns, lasting pain, or if the substance is toxic.",
      );
      avoid.push(
        da
          ? "Neutralisér ikke på huden med syre/base, medmindre SDS siger det."
          : "Do not neutralize on skin with acid/base unless the SDS says so.",
      );
      break;

    case "ingest":
      steps.push(
        da
          ? "Ring 112 eller Giftlinjen med det samme. Hav UN-nummer og SDS klar."
          : "Call emergency services or poison control at once. Have the UN number and SDS ready.",
      );
      steps.push(
        da
          ? "Skyl munden med vand hvis personen er ved bevidsthed."
          : "Rinse the mouth with water if the person is conscious.",
      );
      avoid.push(
        da
          ? "Fremkald ikke opkast, medmindre sundhedspersonale siger det."
          : "Do not induce vomiting unless medical staff say so.",
      );
      avoid.push(
        da
          ? "Giv ikke mad, drikke eller mælk uden råd."
          : "Do not give food, drink, or milk without advice.",
      );
      break;

    case "inhale":
      steps.push(
        da
          ? "Flyt personen til frisk luft. Hold dem i ro og varmt."
          : "Move the person to fresh air. Keep them calm and warm.",
      );
      if (family === "2" || family === "6" || level === "critical") {
        steps.push(
          da
            ? "Ring 112. Giftige eller kvælende gasser kan give sen symptomer."
            : "Call emergency services. Toxic or asphyxiant gases can show delayed symptoms.",
        );
      }
      steps.push(
        da
          ? "Ventilér området fra sikker afstand. Gå kun tæt på med egnet åndedrætsværn."
          : "Ventilate the area from a safe distance. Only approach with suitable respiratory protection.",
      );
      avoid.push(
        da
          ? "Gå ikke ind i en lavtliggende zone med gasser uden måling og værnemidler."
          : "Do not enter a low-lying gas zone without monitoring and PPE.",
      );
      break;

    case "pallet":
      addCommonScene();
      steps.push(
        da
          ? "Afspær et stort område. Behandl det som et større udslip, ikke et lokalspild."
          : "Cord off a large area. Treat it as a major release, not a local spill.",
      );
      steps.push(
        da
          ? "Ring virksomhedens nødnummer / 112 hvis der er personfare, brandfare eller stof i miljøet."
          : "Call the company emergency number / emergency services if there is personal risk, fire risk, or environmental release.",
      );
      steps.push(spill);
      steps.push(
        da
          ? "Stop lækager kun hvis det er sikkert. Brug absorptionsmiddel beregnet til stoffet."
          : "Stop leaks only if safe. Use absorbent suited to the substance.",
      );
      avoid.push(
        da
          ? "Gå ikke ind i væske eller dampe for at redde gods."
          : "Do not walk into liquid or vapour to save cargo.",
      );
      break;

    case "drain":
      addCommonScene();
      steps.push(
        da
          ? "Stop tilførsel hvis det er sikkert. Luk afløb/afspærringsventiler hvis I har dem."
          : "Stop the source if safe. Close drains or shut-off valves if you have them.",
      );
      steps.push(
        da
          ? "Kontakt miljømyndighed / kloakforsyning og jeres interne beredskab. Notér UN-nummer og mængde."
          : "Contact the environmental authority / sewer utility and your internal response team. Note UN number and quantity.",
      );
      if (family === "3" || family === "2") {
        steps.push(
          da
            ? "Advar om brand- og eksplosionsfare i kloakken. Hold tændkilder væk."
            : "Warn about fire and explosion risk in the sewer. Keep ignition sources away.",
        );
      }
      avoid.push(
        da
          ? "Skyl ikke efter med mere stof eller store mængder vand uden råd."
          : "Do not flush with more substance or large volumes of water without advice.",
      );
      break;

    case "fire":
      steps.push(
        da
          ? "Evakuér området. Ring 112. Sig at der er farligt gods og oplys UN-nummer."
          : "Evacuate the area. Call emergency services. Say dangerous goods are involved and give the UN number.",
      );
      steps.push(fire);
      steps.push(
        da
          ? "Bekæmp kun små brande hvis du er trænet, har ret slukker, og flugtvej er fri."
          : "Fight only small fires if you are trained, have the right extinguisher, and an escape route is clear.",
      );
      avoid.push(
        da
          ? "Brug ikke vand på stoffer der reagerer med vand, medmindre brandvæsen siger det."
          : "Do not use water on water-reactive substances unless fire services say so.",
      );
      break;

    case "damage":
      addCommonScene();
      steps.push(
        da
          ? "Rør ikke den beskadigede emballage unødigt. Se efter lækage, dampe og tryk."
          : "Do not handle the damaged package unnecessarily. Check for leaks, vapours, and pressure.",
      );
      steps.push(
        da
          ? "Sæt den i en egnet overemballage eller spildbakke hvis det er sikkert."
          : "Place it in a suitable overpack or spill tray if safe.",
      );
      steps.push(
        da
          ? "Mærk som beskadiget, isoler, og kontakt afsender / DGSA."
          : "Mark as damaged, isolate, and contact the shipper / DGSA.",
      );
      avoid.push(
        da
          ? "Forsøg ikke at “lappe” med tape der ikke er godkendt til stoffet."
          : "Do not try to patch with tape that is not approved for the substance.",
      );
      break;
  }

  return {
    urgency: level,
    call112,
    steps,
    avoid,
    ppe,
    entryNote,
  };
}
