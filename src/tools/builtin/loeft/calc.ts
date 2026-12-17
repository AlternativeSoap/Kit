export type LiftFrequency = "rare" | "often" | "constant";
export type LiftPosture = "good" | "bent" | "twisted";
export type LiftHeight = "waist" | "floor" | "shoulder";
export type LiftGrip = "good" | "poor";
/** Horizontal reach: close to body / forearm / three-quarter arm (AT-style). */
export type LiftReach = "close" | "forearm" | "far";

export type LiftInput = {
  weightKg: number;
  frequency: LiftFrequency;
  posture: LiftPosture;
  height: LiftHeight;
  grip: LiftGrip;
  reach: LiftReach;
  distanceM: number;
  twoPerson: boolean;
  /** True only when a suitable aid is actually used for this lift. */
  aidsUsed: boolean;
};

export type LiftLevel = "ok" | "attention" | "high" | "stop";

export type LiftFactor = {
  labelDa: string;
  labelEn: string;
  points: number;
};

export type LiftResult = {
  score: number;
  level: LiftLevel;
  tips: string[];
  factors: LiftFactor[];
};

/**
 * Simple screening score for manual handling discussion.
 * Not a substitute for Arbejdstilsynet guidance or a full risk assessment.
 * Hard floors follow common AT teaching bands (approx. 30 / 50 kg).
 */
export function assessLift(input: LiftInput, da: boolean): LiftResult | null {
  if (!Number.isFinite(input.weightKg) || input.weightKg <= 0) return null;
  if (!Number.isFinite(input.distanceM) || input.distanceM < 0) return null;

  const factors: LiftFactor[] = [];
  let score = 0;
  let forced: LiftLevel | null = null;

  // Absolute floors aligned with common AT red-zone teaching.
  if (input.weightKg >= 50) {
    forced = "stop";
    factors.push({
      labelDa: `Vægt ${input.weightKg} kg (≥ 50 kg)`,
      labelEn: `Weight ${input.weightKg} kg (≥ 50 kg)`,
      points: 12,
    });
    score += 12;
  } else if (input.weightKg >= 30) {
    forced = input.reach === "close" ? "high" : "stop";
    factors.push({
      labelDa: `Vægt ${input.weightKg} kg (≥ 30 kg)`,
      labelEn: `Weight ${input.weightKg} kg (≥ 30 kg)`,
      points: 8,
    });
    score += 8;
  } else if (input.weightKg >= 20) {
    factors.push({
      labelDa: `Vægt ${input.weightKg} kg`,
      labelEn: `Weight ${input.weightKg} kg`,
      points: 5,
    });
    score += 5;
  } else if (input.weightKg >= 12) {
    factors.push({
      labelDa: `Vægt ${input.weightKg} kg`,
      labelEn: `Weight ${input.weightKg} kg`,
      points: 3,
    });
    score += 3;
  } else if (input.weightKg >= 7) {
    factors.push({
      labelDa: `Vægt ${input.weightKg} kg`,
      labelEn: `Weight ${input.weightKg} kg`,
      points: 2,
    });
    score += 2;
  } else {
    factors.push({
      labelDa: `Vægt ${input.weightKg} kg`,
      labelEn: `Weight ${input.weightKg} kg`,
      points: 1,
    });
    score += 1;
  }

  const reachPoints =
    input.reach === "far" ? 4 : input.reach === "forearm" ? 2 : 0;
  if (reachPoints) {
    factors.push({
      labelDa:
        input.reach === "far"
          ? "Rækkeafstand ca. ¾ arms længde"
          : "Rækkeafstand ca. underarms afstand",
      labelEn:
        input.reach === "far"
          ? "Reach about ¾ arm length"
          : "Reach about forearm distance",
      points: reachPoints,
    });
    score += reachPoints;
  }

  const freqPoints =
    input.frequency === "constant" ? 3 : input.frequency === "often" ? 2 : 0;
  if (freqPoints) {
    factors.push({
      labelDa:
        input.frequency === "constant"
          ? "Løftes næsten hele tiden"
          : "Løftes ofte",
      labelEn:
        input.frequency === "constant"
          ? "Lifted almost constantly"
          : "Lifted often",
      points: freqPoints,
    });
    score += freqPoints;
  }

  const posturePoints =
    input.posture === "twisted" ? 3 : input.posture === "bent" ? 2 : 0;
  if (posturePoints) {
    factors.push({
      labelDa:
        input.posture === "twisted" ? "Vrid i kroppen" : "Bøjet ryg",
      labelEn:
        input.posture === "twisted" ? "Twisting the body" : "Bent back",
      points: posturePoints,
    });
    score += posturePoints;
  }

  if (input.height === "floor" || input.height === "shoulder") {
    factors.push({
      labelDa:
        input.height === "floor"
          ? "Løft fra gulv"
          : "Løft til skulder eller over",
      labelEn:
        input.height === "floor"
          ? "Lift from floor"
          : "Lift to shoulder or above",
      points: 2,
    });
    score += 2;
  }

  if (input.grip === "poor") {
    factors.push({
      labelDa: "Dårligt greb",
      labelEn: "Poor grip",
      points: 2,
    });
    score += 2;
  }

  if (input.distanceM > 10) {
    factors.push({
      labelDa: "Lang bæreafstand",
      labelEn: "Long carry distance",
      points: 2,
    });
    score += 2;
  } else if (input.distanceM > 2) {
    factors.push({
      labelDa: "Bæreafstand over 2 m",
      labelEn: "Carry distance over 2 m",
      points: 1,
    });
    score += 1;
  }

  // Notes only — never reduce score. Two people / unused aids do not make a
  // red-zone lift OK under AT teaching.
  if (input.twoPerson) {
    factors.push({
      labelDa: "To personer (noter, ingen point-rabat)",
      labelEn: "Two people (note only, no score credit)",
      points: 0,
    });
  }
  if (input.aidsUsed) {
    factors.push({
      labelDa: "Hjælpemiddel bruges (noter, ingen point-rabat)",
      labelEn: "Aid is used (note only, no score credit)",
      points: 0,
    });
  }

  let level: LiftLevel = "ok";
  if (score >= 12) level = "stop";
  else if (score >= 9) level = "high";
  else if (score >= 6) level = "attention";

  if (forced === "stop") level = "stop";
  else if (forced === "high" && level !== "stop") level = "high";

  const tips: string[] = [];
  if (da) {
    if (input.weightKg >= 50)
      tips.push(
        "Vægt på 50 kg eller mere kræver typisk tekniske hjælpemidler. Ændr metoden nu.",
      );
    else if (input.weightKg >= 30)
      tips.push(
        "Fra ca. 30 kg er rækkeafstand afgørende. Hold byrden tæt på kroppen, eller brug hjælpemidler.",
      );
    if (input.reach !== "close" && input.weightKg >= 15)
      tips.push("Forkort rækkeafstanden. Løft tæt ved kroppen.");
    if (input.posture !== "good")
      tips.push("Hold byrden tæt på kroppen. Undgå bøjning og vrid.");
    if (input.height !== "waist")
      tips.push("Placér gods i midterhøjde, når det er muligt.");
    if (input.grip === "poor")
      tips.push("Giv bedre greb med håndtag, stropper eller anden emballage.");
    if (input.frequency !== "rare")
      tips.push("Skift opgaver og hold pauser, når løftene gentages.");
    if (input.twoPerson)
      tips.push(
        "Flere personer erstatter ikke et egnet teknisk hjælpemiddel. Kapaciteten falder typisk pr. person.",
      );
    if (!input.aidsUsed)
      tips.push("Undersøg palleløfter, sækkevogn eller andet egnet hjælpemiddel.");
    if (level === "stop" || level === "high")
      tips.push(
        "Tag det op i AMO. Skriv en handling med ansvarlig og frist i APV.",
      );
    if (!tips.length)
      tips.push("Hold øje med teknik, variation og tidlige tegn på smerter.");
  } else {
    if (input.weightKg >= 50)
      tips.push(
        "50 kg or more typically needs technical aids. Change the method now.",
      );
    else if (input.weightKg >= 30)
      tips.push(
        "From about 30 kg, reach is critical. Keep the load close, or use aids.",
      );
    if (input.reach !== "close" && input.weightKg >= 15)
      tips.push("Shorten the reach. Lift close to the body.");
    if (input.posture !== "good")
      tips.push("Keep the load close to the body. Avoid bending and twisting.");
    if (input.height !== "waist")
      tips.push("Place goods at mid height when possible.");
    if (input.grip === "poor")
      tips.push("Improve the grip with handles, straps, or better packaging.");
    if (input.frequency !== "rare")
      tips.push("Rotate tasks and take breaks when lifts are repeated.");
    if (input.twoPerson)
      tips.push(
        "More people do not replace a suitable technical aid. Capacity per person usually falls.",
      );
    if (!input.aidsUsed)
      tips.push("Look into a pallet jack, sack truck, or other suitable aid.");
    if (level === "stop" || level === "high")
      tips.push(
        "Raise it in the health and safety organisation. Put an action with an owner and deadline in the APV.",
      );
    if (!tips.length)
      tips.push("Watch technique, variation, and early signs of pain.");
  }

  return { score, level, tips, factors };
}

export function levelLabel(level: LiftLevel, da: boolean): string {
  if (da) {
    if (level === "stop") return "Ændr metoden nu";
    if (level === "high") return "Høj belastning";
    if (level === "attention") return "Vær opmærksom";
    return "Lavere score i denne screening";
  }
  if (level === "stop") return "Change the method now";
  if (level === "high") return "High load";
  if (level === "attention") return "Pay attention";
  return "Lower score in this screen";
}

export function liftToText(
  input: LiftInput,
  result: LiftResult,
  da: boolean,
): string {
  const freq = da
    ? { rare: "Sjældent", often: "Ofte", constant: "Næsten konstant" }
    : { rare: "Rare", often: "Often", constant: "Almost constant" };
  const posture = da
    ? { good: "God", bent: "Bøjet", twisted: "Vredet" }
    : { good: "Good", bent: "Bent", twisted: "Twisted" };
  const height = da
    ? { waist: "Midterhøjde", floor: "Gulv", shoulder: "Skulder eller over" }
    : { waist: "Waist", floor: "Floor", shoulder: "Shoulder or above" };
  const grip = da
    ? { good: "Godt greb", poor: "Dårligt greb" }
    : { good: "Good grip", poor: "Poor grip" };
  const reach = da
    ? {
        close: "Tæt ved kroppen",
        forearm: "Underarms afstand",
        far: "Ca. ¾ arms længde",
      }
    : {
        close: "Close to the body",
        forearm: "Forearm distance",
        far: "About ¾ arm length",
      };

  return [
    da ? "Løfte-screening" : "Manual handling screening",
    da
      ? `Vægt: ${input.weightKg} kg | Hyppighed: ${freq[input.frequency]}`
      : `Weight: ${input.weightKg} kg | Frequency: ${freq[input.frequency]}`,
    da
      ? `Stilling: ${posture[input.posture]} | Højde: ${height[input.height]} | Greb: ${grip[input.grip]}`
      : `Posture: ${posture[input.posture]} | Height: ${height[input.height]} | Grip: ${grip[input.grip]}`,
    da
      ? `Rækkeafstand: ${reach[input.reach]} | Bæreafstand: ${input.distanceM} m`
      : `Reach: ${reach[input.reach]} | Carry distance: ${input.distanceM} m`,
    da
      ? `To personer: ${input.twoPerson ? "Ja" : "Nej"} | Hjælpemiddel bruges: ${input.aidsUsed ? "Ja" : "Nej"}`
      : `Two people: ${input.twoPerson ? "Yes" : "No"} | Aid used: ${input.aidsUsed ? "Yes" : "No"}`,
    da
      ? `Score: ${result.score} (${levelLabel(result.level, true)})`
      : `Score: ${result.score} (${levelLabel(result.level, false)})`,
    "",
    ...(da ? ["Faktorer:"] : ["Factors:"]),
    ...result.factors.map(
      (f) =>
        `- ${da ? f.labelDa : f.labelEn}: ${f.points > 0 ? "+" : ""}${f.points}`,
    ),
    "",
    ...(da ? ["Gode næste skridt:"] : ["Good next steps:"]),
    ...result.tips.map((t) => `- ${t}`),
    "",
    da
      ? "Bemærk: Dette er en simpel screening til dialog. Den erstatter ikke Arbejdstilsynets vejledning."
      : "Note: This is a simple screening for discussion. It does not replace official guidance.",
  ].join("\n");
}
