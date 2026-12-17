export type AmoTradeId =
  | "general"
  | "lager"
  | "byggeri"
  | "kontor"
  | "handel"
  | "industri"
  | "sundhed"
  | "hotel";

export type AmoTrade = {
  id: AmoTradeId;
  nameDa: string;
  nameEn: string;
  summaryDa: string;
  summaryEn: string;
  atFocusDa: string[];
  atFocusEn: string[];
  atLinks: Array<{ labelDa: string; labelEn: string; href: string }>;
  roundHintsDa: string[];
  roundHintsEn: string[];
  apvExampleDa: string;
  apvExampleEn: string;
};

export const AMO_TRADES: readonly AmoTrade[] = [
  {
    id: "general",
    nameDa: "Alle fag (generelt)",
    nameEn: "All trades (general)",
    summaryDa:
      "Grundlæggende AMO-regler der gælder på tværs af brancher.",
    summaryEn: "Core OHS rules that apply across industries.",
    atFocusDa: [
      "Arbejdsgiveren har det overordnede ansvar.",
      "APV skal gennemføres, og afdækningen gentages mindst hvert 3. år og ved væsentlige ændringer.",
      "AMO er typisk krav fra ca. 10 ansatte. Arbejdsmiljøgrupper ses ofte fra ca. 35 ansatte.",
      "Nærved-ulykker bør meldes og bruges til forebyggelse.",
    ],
    atFocusEn: [
      "The employer has overall responsibility.",
      "A workplace assessment must be carried out, and the survey repeated at least every 3 years and when work changes significantly.",
      "An OHS organisation is typically required from about 10 employees. Health and safety groups are often used from about 35.",
      "Near misses should be reported and used for prevention.",
    ],
    atLinks: [
      {
        labelDa: "Arbejdstilsynet – AMO",
        labelEn: "AT – OHS organisation",
        href: "https://at.dk/arbejdsmiljoeproblemer/arbejdsmiljoeorganisation/",
      },
      {
        labelDa: "Arbejdsmiljøloven",
        labelEn: "Working Environment Act",
        href: "https://www.retsinformation.dk/eli/lta/2026/442",
      },
    ],
    roundHintsDa: [
      "Er nødudgange frie?",
      "Er instruktioner klare?",
      "Kan folk sige fra ved usikkert arbejde?",
    ],
    roundHintsEn: [
      "Are emergency exits clear?",
      "Are instructions clear?",
      "Can people refuse unsafe work?",
    ],
    apvExampleDa:
      "Beskriv arbejdssteder, typiske belastninger og hvordan I følger op.",
    apvExampleEn:
      "Describe workplaces, typical strains, and how you follow up.",
  },
  {
    id: "lager",
    nameDa: "Lager og transport",
    nameEn: "Warehouse and transport",
    summaryDa: "Truck, paller, løft, lastning og tempo.",
    summaryEn: "Forklifts, pallets, lifting, loading, and pace.",
    atFocusDa: [
      "Truck: uddannelse, instruktion og dagligt tjek er vigtige.",
      "Adskil gangarealer og kørsel hvor det er muligt.",
      "Sikr gods mod væltning og fald.",
      "Planlæg tunge løft og brug hjælpemidler.",
    ],
    atFocusEn: [
      "Forklifts: training, instruction, and daily checks matter.",
      "Separate walkways and driving where possible.",
      "Secure goods against tipping and falling.",
      "Plan heavy lifts and use aids.",
    ],
    atLinks: [
      {
        labelDa: "AT – fysisk arbejde og hjælpemidler",
        labelEn: "AT – physical work and aids",
        href: "https://at.dk/faa-viden/fysisk-arbejde/pas-paa-kroppen-i-fysisk-arbejde/undgaa-overbelastning-brug-egnede-hjaelpemidler/",
      },
      {
        labelDa: "AT – arbejdsmiljøproblemer (oversigt)",
        labelEn: "AT – OHS topics overview",
        href: "https://at.dk/arbejdsmiljoeproblemer/",
      },
    ],
    roundHintsDa: [
      "Er gange fri for gods?",
      "Er truckzoner markeret?",
      "Er paller stablet stabilt?",
    ],
    roundHintsEn: [
      "Are aisles clear of goods?",
      "Are forklift zones marked?",
      "Are pallets stacked stably?",
    ],
    apvExampleDa:
      "Lager og terminal: tunge løft, truckkørsel, omlæsning og tidspres i spidsbelastning.",
    apvExampleEn:
      "Warehouse and terminal: heavy lifting, forklifts, reloading, and peak-time pressure.",
  },
  {
    id: "byggeri",
    nameDa: "Byggeri og anlæg",
    nameEn: "Construction",
    summaryDa: "Højde, støv, støj, maskiner og skiftende pladser.",
    summaryEn: "Heights, dust, noise, machines, and changing sites.",
    atFocusDa: [
      "Faldsikring ved arbejde i højden.",
      "Orden og ryddelige adgangsveje på pladsen.",
      "Støj, vibrationer og støv skal vurderes.",
      "Koordinering mellem flere arbejdsgivere på samme plads.",
    ],
    atFocusEn: [
      "Fall protection for work at height.",
      "Order and clear access routes on site.",
      "Noise, vibration, and dust must be assessed.",
      "Coordination between multiple employers on the same site.",
    ],
    atLinks: [
      {
        labelDa: "AT – arbejdsmiljøvejviser (murervirksomheder, eksempel)",
        labelEn: "AT – sector guide (masonry example)",
        href: "https://at.dk/arbejdsmiljoearbejdet/arbejdspladsvurdering-apv/arbejdsmiljoevejvisere/murervirksomheder/",
      },
      {
        labelDa: "AT – arbejdsmiljøproblemer (oversigt)",
        labelEn: "AT – OHS topics overview",
        href: "https://at.dk/arbejdsmiljoeproblemer/",
      },
    ],
    roundHintsDa: [
      "Er stillads og adgang sikret?",
      "Er værnemidler på plads?",
      "Er der orden omkring maskiner?",
    ],
    roundHintsEn: [
      "Is scaffolding and access secured?",
      "Is PPE in place?",
      "Is the area around machines orderly?",
    ],
    apvExampleDa:
      "Byggeplads: arbejde i højden, støj, støv og skiftende arbejdsforhold.",
    apvExampleEn:
      "Construction site: work at height, noise, dust, and changing conditions.",
  },
  {
    id: "kontor",
    nameDa: "Kontor og administration",
    nameEn: "Office and administration",
    summaryDa: "Skærmarbejde, ergonomi, lys og psykisk arbejdsmiljø.",
    summaryEn: "Screen work, ergonomics, lighting, and mental strain.",
    atFocusDa: [
      "Skærmarbejdspladser bør kunne indstilles og varieres.",
      "Variation og pauser ved stillesiddende arbejde.",
      "Psykisk arbejdsmiljø: krav, indflydelse og konflikter.",
      "Indeklima, lys og støj påvirker koncentrationen.",
    ],
    atFocusEn: [
      "Screen workstations should be adjustable and allow variation.",
      "Variation and breaks for sedentary work.",
      "Mental working environment: demands, influence, conflicts.",
      "Indoor climate, light, and noise affect concentration.",
    ],
    atLinks: [
      {
        labelDa: "AT – arbejde ved skærm",
        labelEn: "AT – screen work",
        href: "https://at.dk/faa-viden/siddende-og-staaende-arbejde/arbejde-ved-skaerm/",
      },
      {
        labelDa: "AT – arbejdsmiljøproblemer (oversigt)",
        labelEn: "AT – OHS topics overview",
        href: "https://at.dk/arbejdsmiljoeproblemer/",
      },
    ],
    roundHintsDa: [
      "Kan stole og borde indstilles?",
      "Er der mulighed for pauser?",
      "Er forventninger til tempo klare?",
    ],
    roundHintsEn: [
      "Can chairs and desks be adjusted?",
      "Are breaks possible?",
      "Are pace expectations clear?",
    ],
    apvExampleDa:
      "Kontor: skærmarbejde, ensidige stillinger, tidspres og mødekultur.",
    apvExampleEn:
      "Office: screen work, static postures, time pressure, and meeting culture.",
  },
  {
    id: "handel",
    nameDa: "Handel og butik",
    nameEn: "Retail",
    summaryDa: "Kunder, stående arbejde, løft og åbningstider.",
    summaryEn: "Customers, standing work, lifting, and opening hours.",
    atFocusDa: [
      "Stående arbejde kræver variation og gode sko/underlag.",
      "Løft af varer og fyldning af hylder.",
      "Alene-arbejde og tryghed ved åbning/lukning.",
      "Kundekontakt kan belaste psykisk.",
    ],
    atFocusEn: [
      "Standing work needs variation and good footwear/flooring.",
      "Lifting goods and stocking shelves.",
      "Lone work and safety at opening/closing.",
      "Customer contact can strain mentally.",
    ],
    atLinks: [
      {
        labelDa: "AT – stående og siddende arbejde",
        labelEn: "AT – standing and sitting work",
        href: "https://at.dk/faa-viden/siddende-og-staaende-arbejde/",
      },
      {
        labelDa: "AT – arbejdsmiljøproblemer (oversigt)",
        labelEn: "AT – OHS topics overview",
        href: "https://at.dk/arbejdsmiljoeproblemer/",
      },
    ],
    roundHintsDa: [
      "Er der mulighed for at sidde i løbet af dagen?",
      "Er tunge varer placeret fornuftigt?",
      "Er lukkerutiner trygge?",
    ],
    roundHintsEn: [
      "Can people sit during the day?",
      "Are heavy goods placed sensibly?",
      "Are closing routines safe?",
    ],
    apvExampleDa:
      "Butik: stående arbejde, vareopfyldning, kunder og weekendtempo.",
    apvExampleEn:
      "Shop: standing work, restocking, customers, and weekend pace.",
  },
  {
    id: "industri",
    nameDa: "Industri og produktion",
    nameEn: "Industry and production",
    summaryDa: "Maskiner, støj, skift og gentagne bevægelser.",
    summaryEn: "Machines, noise, shifts, and repetitive motion.",
    atFocusDa: [
      "Maskiner bør være sikret, vedligeholdt og med fungerende nødstop.",
      "Støj og høreværn efter vurdering.",
      "Skifteholdsarbejde påvirker søvn og helbred.",
      "Ergonomi ved gentaget arbejde på linjen.",
    ],
    atFocusEn: [
      "Machines should be guarded, maintained, and have working emergency stops.",
      "Noise and hearing protection after assessment.",
      "Shift work affects sleep and health.",
      "Ergonomics for repetitive line work.",
    ],
    atLinks: [
      {
        labelDa: "AT – fysisk arbejde",
        labelEn: "AT – physical work",
        href: "https://at.dk/faa-viden/fysisk-arbejde/",
      },
      {
        labelDa: "AT – arbejdsmiljøproblemer (oversigt)",
        labelEn: "AT – OHS topics overview",
        href: "https://at.dk/arbejdsmiljoeproblemer/",
      },
    ],
    roundHintsDa: [
      "Er afskærmning på plads?",
      "Virker nødstop?",
      "Er der rotation på monotone opgaver?",
    ],
    roundHintsEn: [
      "Are guards in place?",
      "Do emergency stops work?",
      "Is there rotation on monotonous tasks?",
    ],
    apvExampleDa:
      "Produktion: maskiner, støj, skiftehold og gentagne arbejdsbevægelser.",
    apvExampleEn:
      "Production: machines, noise, shifts, and repetitive motions.",
  },
  {
    id: "sundhed",
    nameDa: "Sundhed og omsorg",
    nameEn: "Health and care",
    summaryDa: "Forflytning, smitte, natarbejde og følelsesmæssigt arbejde.",
    summaryEn: "Patient handling, infection, night work, and emotional labour.",
    atFocusDa: [
      "Forflytningsteknik og hjælpemidler ved borgere/patienter.",
      "Smitterisiko og værnemidler.",
      "Natarbejde og restitution.",
      "Psykisk belastning ved omsorg og konflikter.",
    ],
    atFocusEn: [
      "Transfer technique and aids for patients/residents.",
      "Infection risk and PPE.",
      "Night work and recovery.",
      "Mental strain from care work and conflicts.",
    ],
    atLinks: [
      {
        labelDa: "AT – forflytning og hjælpemidler",
        labelEn: "AT – transfers and aids",
        href: "https://at.dk/faa-viden/fysisk-arbejde/pas-paa-kroppen-i-fysisk-arbejde/undgaa-overbelastning-brug-egnede-hjaelpemidler/",
      },
      {
        labelDa: "AT – psykisk arbejdsmiljø",
        labelEn: "AT – psychosocial working environment",
        href: "https://at.dk/arbejdsmiljoeproblemer/psykisk-arbejdsmiljoe/",
      },
    ],
    roundHintsDa: [
      "Er der hjælpemidler til forflytning?",
      "Er værnemidler tilgængelige?",
      "Kan belastende situationer tales åbent om?",
    ],
    roundHintsEn: [
      "Are transfer aids available?",
      "Is PPE available?",
      "Can difficult situations be discussed openly?",
    ],
    apvExampleDa:
      "Omsorg: forflytninger, nattevagter, smitte og følelsesmæssigt krævende opgaver.",
    apvExampleEn:
      "Care: transfers, night shifts, infection risk, and emotionally demanding tasks.",
  },
  {
    id: "hotel",
    nameDa: "Hotel og restaurant",
    nameEn: "Hotel and restaurant",
    summaryDa: "Køkken, servering, rengøring, tempo og skæve tider.",
    summaryEn: "Kitchen, service, cleaning, pace, and odd hours.",
    atFocusDa: [
      "Varme, fedtstoffer og skarpe redskaber i køkkenet.",
      "Glatte gulve og tungt service.",
      "Rengøring: kemikalier og arbejdsstillinger.",
      "Aften-, nat- og weekendarbejde.",
    ],
    atFocusEn: [
      "Heat, grease, and sharp tools in the kitchen.",
      "Slippery floors and heavy service ware.",
      "Cleaning: chemicals and postures.",
      "Evening, night, and weekend work.",
    ],
    atLinks: [
      {
        labelDa: "AT – kemisk arbejdsmiljø",
        labelEn: "AT – chemical working environment",
        href: "https://at.dk/arbejdsmiljoeproblemer/kemisk-arbejdsmiljoe/",
      },
      {
        labelDa: "AT – arbejdsmiljøproblemer (oversigt)",
        labelEn: "AT – OHS topics overview",
        href: "https://at.dk/arbejdsmiljoeproblemer/",
      },
    ],
    roundHintsDa: [
      "Er gulve tørre og sikre?",
      "Er knive og maskiner håndteret forsvarligt?",
      "Er der tid til forsvarlig rengøring?",
    ],
    roundHintsEn: [
      "Are floors dry and safe?",
      "Are knives and machines handled safely?",
      "Is there time for proper cleaning?",
    ],
    apvExampleDa:
      "Restaurant: tempo i køkkenet, varme, glatte gulve og aftenarbejde.",
    apvExampleEn:
      "Restaurant: kitchen pace, heat, slippery floors, and evening work.",
  },
];

export const TRADE_STORAGE_KEY = "kit-amo-trade-v1";

export function getTrade(id: AmoTradeId): AmoTrade {
  return AMO_TRADES.find((t) => t.id === id) ?? AMO_TRADES[0]!;
}

export function readStoredTrade(): AmoTradeId {
  if (typeof window === "undefined") return "general";
  try {
    const raw = localStorage.getItem(TRADE_STORAGE_KEY);
    if (AMO_TRADES.some((t) => t.id === raw)) return raw as AmoTradeId;
  } catch {
    /* ignore */
  }
  return "general";
}

export function writeStoredTrade(id: AmoTradeId) {
  try {
    localStorage.setItem(TRADE_STORAGE_KEY, id);
  } catch {
    /* ignore */
  }
}
