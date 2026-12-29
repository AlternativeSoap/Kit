import { EXTRA_COUNTRY_ROWS } from "./extra-countries";

export type RegionId =
  | "europe"
  | "africa"
  | "asia"
  | "north-america"
  | "south-america"
  | "oceania";

export type Country = {
  /** ISO 3166-1 alpha-2 (lowercase). */
  id: string;
  nameDa: string;
  nameEn: string;
  capitalDa: string;
  capitalEn: string;
  region: RegionId;
  currency: string;
  currencyNameDa: string;
  currencyNameEn: string;
  /** Approx. mid-2024 population. */
  population: number;
  /** Land area, km². */
  areaKm2: number;
  languagesDa: string;
  languagesEn: string;
  callingCode: string;
  tzNoteDa: string;
  tzNoteEn: string;
  /** Capital latitude / longitude. */
  lat: number;
  lon: number;
};

type Row = [
  id: string,
  nameDa: string,
  nameEn: string,
  capitalDa: string,
  capitalEn: string,
  region: RegionId,
  currency: string,
  currencyNameDa: string,
  currencyNameEn: string,
  population: number,
  areaKm2: number,
  languagesDa: string,
  languagesEn: string,
  callingCode: string,
  tzNoteDa: string,
  tzNoteEn: string,
  lat: number,
  lon: number,
];

function row(r: Row): Country {
  return {
    id: r[0],
    nameDa: r[1],
    nameEn: r[2],
    capitalDa: r[3],
    capitalEn: r[4],
    region: r[5],
    currency: r[6],
    currencyNameDa: r[7],
    currencyNameEn: r[8],
    population: r[9],
    areaKm2: r[10],
    languagesDa: r[11],
    languagesEn: r[12],
    callingCode: r[13],
    tzNoteDa: r[14],
    tzNoteEn: r[15],
    lat: r[16],
    lon: r[17],
  };
}

export const REGIONS: { id: RegionId | "all"; nameDa: string; nameEn: string }[] =
  [
    { id: "all", nameDa: "Alle regioner", nameEn: "All regions" },
    { id: "europe", nameDa: "Europa", nameEn: "Europe" },
    { id: "africa", nameDa: "Afrika", nameEn: "Africa" },
    { id: "asia", nameDa: "Asien", nameEn: "Asia" },
    {
      id: "north-america",
      nameDa: "Nordamerika",
      nameEn: "North America",
    },
    {
      id: "south-america",
      nameDa: "Sydamerika",
      nameEn: "South America",
    },
    { id: "oceania", nameDa: "Oceanien", nameEn: "Oceania" },
  ];

/** Atlas dataset: ISO codes, capitals with coordinates, population ≈ mid-2024. */
const ROWS: Row[] = [
  // Europe
  ["dk", "Danmark", "Denmark", "København", "Copenhagen", "europe", "DKK", "danske kroner", "Danish krone", 5_958_000, 42_952, "dansk", "Danish", "+45", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 55.6761, 12.5683],
  ["no", "Norge", "Norway", "Oslo", "Oslo", "europe", "NOK", "norske kroner", "Norwegian krone", 5_550_000, 323_802, "norsk", "Norwegian", "+47", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 59.9139, 10.7522],
  ["se", "Sverige", "Sweden", "Stockholm", "Stockholm", "europe", "SEK", "svenske kroner", "Swedish krona", 10_620_000, 447_425, "svensk", "Swedish", "+46", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 59.3293, 18.0686],
  ["fi", "Finland", "Finland", "Helsinki", "Helsinki", "europe", "EUR", "euro", "euro", 5_580_000, 338_145, "finsk, svensk", "Finnish, Swedish", "+358", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 60.1699, 24.9384],
  ["is", "Island", "Iceland", "Reykjavík", "Reykjavík", "europe", "ISK", "islandske kroner", "Icelandic króna", 390_000, 103_000, "islandsk", "Icelandic", "+354", "UTC året rundt.", "UTC year-round.", 64.1466, -21.9426],
  ["gb", "Storbritannien", "United Kingdom", "London", "London", "europe", "GBP", "britiske pund", "pound sterling", 67_900_000, 242_495, "engelsk", "English", "+44", "GMT / BST (UTC+0/+1).", "GMT / BST (UTC+0/+1).", 51.5074, -0.1278],
  ["ie", "Irland", "Ireland", "Dublin", "Dublin", "europe", "EUR", "euro", "euro", 5_280_000, 70_273, "irsk, engelsk", "Irish, English", "+353", "GMT / IST (UTC+0/+1).", "GMT / IST (UTC+0/+1).", 53.3498, -6.2603],
  ["fr", "Frankrig", "France", "Paris", "Paris", "europe", "EUR", "euro", "euro", 68_300_000, 551_695, "fransk", "French", "+33", "CET / CEST i metropol (UTC+1/+2).", "CET / CEST in metropolitan France (UTC+1/+2).", 48.8566, 2.3522],
  ["de", "Tyskland", "Germany", "Berlin", "Berlin", "europe", "EUR", "euro", "euro", 84_500_000, 357_114, "tysk", "German", "+49", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 52.52, 13.405],
  ["nl", "Nederlandene", "Netherlands", "Amsterdam", "Amsterdam", "europe", "EUR", "euro", "euro", 18_000_000, 41_543, "nederlandsk", "Dutch", "+31", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 52.3676, 4.9041],
  ["be", "Belgien", "Belgium", "Bruxelles", "Brussels", "europe", "EUR", "euro", "euro", 11_800_000, 30_528, "nederlandsk, fransk, tysk", "Dutch, French, German", "+32", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 50.8503, 4.3517],
  ["lu", "Luxembourg", "Luxembourg", "Luxembourg", "Luxembourg", "europe", "EUR", "euro", "euro", 670_000, 2_586, "luxembourgsk, fransk, tysk", "Luxembourgish, French, German", "+352", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 49.6116, 6.1319],
  ["es", "Spanien", "Spain", "Madrid", "Madrid", "europe", "EUR", "euro", "euro", 48_400_000, 505_990, "spansk", "Spanish", "+34", "CET / CEST; Kanarieøerne UTC+0/+1.", "CET / CEST; Canary Islands UTC+0/+1.", 40.4168, -3.7038],
  ["pt", "Portugal", "Portugal", "Lissabon", "Lisbon", "europe", "EUR", "euro", "euro", 10_400_000, 92_212, "portugisisk", "Portuguese", "+351", "WET / WEST (UTC+0/+1).", "WET / WEST (UTC+0/+1).", 38.7223, -9.1393],
  ["it", "Italien", "Italy", "Rom", "Rome", "europe", "EUR", "euro", "euro", 58_900_000, 301_340, "italiensk", "Italian", "+39", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 41.9028, 12.4964],
  ["pl", "Polen", "Poland", "Warszawa", "Warsaw", "europe", "PLN", "zloty", "złoty", 36_600_000, 312_696, "polsk", "Polish", "+48", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 52.2297, 21.0122],
  ["ua", "Ukraine", "Ukraine", "Kyiv", "Kyiv", "europe", "UAH", "hryvnia", "hryvnia", 37_900_000, 603_500, "ukrainsk", "Ukrainian", "+380", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 50.4501, 30.5234],
  ["gr", "Grækenland", "Greece", "Athen", "Athens", "europe", "EUR", "euro", "euro", 10_300_000, 131_957, "græsk", "Greek", "+30", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 37.9838, 23.7275],
  ["ch", "Schweiz", "Switzerland", "Bern", "Bern", "europe", "CHF", "schweizerfranc", "Swiss franc", 8_900_000, 41_285, "tysk, fransk, italiensk, rætoromansk", "German, French, Italian, Romansh", "+41", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 46.948, 7.4474],
  ["at", "Østrig", "Austria", "Wien", "Vienna", "europe", "EUR", "euro", "euro", 9_160_000, 83_871, "tysk", "German", "+43", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 48.2082, 16.3738],
  ["cz", "Tjekkiet", "Czechia", "Prag", "Prague", "europe", "CZK", "tjekkiske kroner", "Czech koruna", 10_900_000, 78_871, "tjekkisk", "Czech", "+420", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 50.0755, 14.4378],
  ["sk", "Slovakiet", "Slovakia", "Bratislava", "Bratislava", "europe", "EUR", "euro", "euro", 5_430_000, 49_035, "slovakisk", "Slovak", "+421", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 48.1486, 17.1077],
  ["hu", "Ungarn", "Hungary", "Budapest", "Budapest", "europe", "HUF", "forint", "forint", 9_580_000, 93_028, "ungarsk", "Hungarian", "+36", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 47.4979, 19.0402],
  ["ro", "Rumænien", "Romania", "Bukarest", "Bucharest", "europe", "RON", "rumænske leu", "Romanian leu", 19_000_000, 238_397, "rumænsk", "Romanian", "+40", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 44.4268, 26.1025],
  ["bg", "Bulgarien", "Bulgaria", "Sofia", "Sofia", "europe", "BGN", "lev", "lev", 6_690_000, 110_879, "bulgarsk", "Bulgarian", "+359", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 42.6977, 23.3219],
  ["hr", "Kroatien", "Croatia", "Zagreb", "Zagreb", "europe", "EUR", "euro", "euro", 3_850_000, 56_594, "kroatisk", "Croatian", "+385", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 45.815, 15.9819],
  ["rs", "Serbien", "Serbia", "Beograd", "Belgrade", "europe", "RSD", "serbiske dinarer", "Serbian dinar", 6_640_000, 77_474, "serbisk", "Serbian", "+381", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 44.7866, 20.4489],
  ["si", "Slovenien", "Slovenia", "Ljubljana", "Ljubljana", "europe", "EUR", "euro", "euro", 2_120_000, 20_273, "slovensk", "Slovenian", "+386", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 46.0569, 14.5058],
  ["ba", "Bosnien-Hercegovina", "Bosnia and Herzegovina", "Sarajevo", "Sarajevo", "europe", "BAM", "konvertible mark", "convertible mark", 3_190_000, 51_197, "bosnisk, kroatisk, serbisk", "Bosnian, Croatian, Serbian", "+387", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 43.8563, 18.4131],
  ["al", "Albanien", "Albania", "Tirana", "Tirana", "europe", "ALL", "lek", "lek", 2_770_000, 28_748, "albansk", "Albanian", "+355", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 41.3275, 19.8187],
  ["mk", "Nordmakedonien", "North Macedonia", "Skopje", "Skopje", "europe", "MKD", "denar", "denar", 1_830_000, 25_713, "makedonsk", "Macedonian", "+389", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 41.9981, 21.4254],
  ["ee", "Estland", "Estonia", "Tallinn", "Tallinn", "europe", "EUR", "euro", "euro", 1_370_000, 45_227, "estisk", "Estonian", "+372", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 59.437, 24.7536],
  ["lv", "Letland", "Latvia", "Riga", "Riga", "europe", "EUR", "euro", "euro", 1_860_000, 64_559, "lettisk", "Latvian", "+371", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 56.9496, 24.1052],
  ["lt", "Litauen", "Lithuania", "Vilnius", "Vilnius", "europe", "EUR", "euro", "euro", 2_860_000, 65_300, "litauisk", "Lithuanian", "+370", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 54.6872, 25.2797],
  ["by", "Hviderusland", "Belarus", "Minsk", "Minsk", "europe", "BYN", "hviderussiske rubler", "Belarusian ruble", 9_100_000, 207_600, "hviderussisk, russisk", "Belarusian, Russian", "+375", "MSK (UTC+3).", "MSK (UTC+3).", 53.9006, 27.559],
  ["md", "Moldova", "Moldova", "Chișinău", "Chișinău", "europe", "MDL", "moldoviske leu", "Moldovan leu", 2_440_000, 33_851, "rumænsk", "Romanian", "+373", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 47.0105, 28.8638],
  ["mt", "Malta", "Malta", "Valletta", "Valletta", "europe", "EUR", "euro", "euro", 540_000, 316, "maltesisk, engelsk", "Maltese, English", "+356", "CET / CEST (UTC+1/+2).", "CET / CEST (UTC+1/+2).", 35.8989, 14.5146],
  ["cy", "Cypern", "Cyprus", "Nicosia", "Nicosia", "europe", "EUR", "euro", "euro", 1_360_000, 9_251, "græsk, tyrkisk", "Greek, Turkish", "+357", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 35.1856, 33.3823],
  ["ru", "Rusland", "Russia", "Moskva", "Moscow", "europe", "RUB", "russiske rubler", "Russian ruble", 144_200_000, 17_098_246, "russisk", "Russian", "+7", "11 zoner fra UTC+2 til UTC+12.", "11 zones from UTC+2 to UTC+12.", 55.7558, 37.6173],

  // Africa
  ["eg", "Egypten", "Egypt", "Kairo", "Cairo", "africa", "EGP", "egyptiske pund", "Egyptian pound", 114_500_000, 1_001_450, "arabisk", "Arabic", "+20", "EET (UTC+2).", "EET (UTC+2).", 30.0444, 31.2357],
  ["ma", "Marokko", "Morocco", "Rabat", "Rabat", "africa", "MAD", "marokkanske dirham", "Moroccan dirham", 38_100_000, 446_550, "arabisk, berbisk", "Arabic, Berber", "+212", "UTC+1 det meste af året.", "UTC+1 most of the year.", 34.0209, -6.8416],
  ["dz", "Algeriet", "Algeria", "Algier", "Algiers", "africa", "DZD", "algeriske dinarer", "Algerian dinar", 46_800_000, 2_381_741, "arabisk, berbisk", "Arabic, Berber", "+213", "CET (UTC+1).", "CET (UTC+1).", 36.7538, 3.0588],
  ["tn", "Tunesien", "Tunisia", "Tunis", "Tunis", "africa", "TND", "tunesinske dinarer", "Tunisian dinar", 12_600_000, 163_610, "arabisk", "Arabic", "+216", "CET (UTC+1).", "CET (UTC+1).", 36.8065, 10.1815],
  ["ly", "Libyen", "Libya", "Tripoli", "Tripoli", "africa", "LYD", "libyske dinarer", "Libyan dinar", 7_000_000, 1_759_540, "arabisk", "Arabic", "+218", "EET (UTC+2).", "EET (UTC+2).", 32.8872, 13.1913],
  ["ng", "Nigeria", "Nigeria", "Abuja", "Abuja", "africa", "NGN", "naira", "naira", 229_200_000, 923_768, "engelsk", "English", "+234", "WAT (UTC+1).", "WAT (UTC+1).", 9.0765, 7.3986],
  ["za", "Sydafrika", "South Africa", "Pretoria", "Pretoria", "africa", "ZAR", "rand", "rand", 63_200_000, 1_219_090, "11 officielle sprog inkl. engelsk og zulu", "11 official languages incl. English and Zulu", "+27", "SAST (UTC+2).", "SAST (UTC+2).", -25.7479, 28.2293],
  ["ke", "Kenya", "Kenya", "Nairobi", "Nairobi", "africa", "KES", "kenyanske shilling", "Kenyan shilling", 56_400_000, 580_367, "engelsk, swahili", "English, Swahili", "+254", "EAT (UTC+3).", "EAT (UTC+3).", -1.2921, 36.8219],
  ["et", "Etiopien", "Ethiopia", "Addis Abeba", "Addis Ababa", "africa", "ETB", "birr", "birr", 129_700_000, 1_104_300, "amharisk", "Amharic", "+251", "EAT (UTC+3).", "EAT (UTC+3).", 9.032, 38.7469],
  ["gh", "Ghana", "Ghana", "Accra", "Accra", "africa", "GHS", "cedi", "cedi", 34_600_000, 238_533, "engelsk", "English", "+233", "GMT (UTC+0).", "GMT (UTC+0).", 5.6037, -0.187],
  ["tz", "Tanzania", "Tanzania", "Dodoma", "Dodoma", "africa", "TZS", "tanzaniske shilling", "Tanzanian shilling", 68_600_000, 947_303, "swahili, engelsk", "Swahili, English", "+255", "EAT (UTC+3).", "EAT (UTC+3).", -6.163, 35.7516],
  ["ug", "Uganda", "Uganda", "Kampala", "Kampala", "africa", "UGX", "ugandiske shilling", "Ugandan shilling", 49_300_000, 241_038, "engelsk, swahili", "English, Swahili", "+256", "EAT (UTC+3).", "EAT (UTC+3).", 0.3476, 32.5825],
  ["rw", "Rwanda", "Rwanda", "Kigali", "Kigali", "africa", "RWF", "rwandiske franc", "Rwandan franc", 14_300_000, 26_338, "kinyarwanda, engelsk, fransk", "Kinyarwanda, English, French", "+250", "CAT (UTC+2).", "CAT (UTC+2).", -1.9441, 30.0619],
  ["sn", "Senegal", "Senegal", "Dakar", "Dakar", "africa", "XOF", "CFA-franc (vest)", "West African CFA franc", 18_500_000, 196_722, "fransk", "French", "+221", "GMT (UTC+0).", "GMT (UTC+0).", 14.7167, -17.4677],
  ["ci", "Elfenbenskysten", "Côte d'Ivoire", "Yamoussoukro", "Yamoussoukro", "africa", "XOF", "CFA-franc (vest)", "West African CFA franc", 31_900_000, 322_463, "fransk", "French", "+225", "GMT (UTC+0).", "GMT (UTC+0).", 6.8276, -5.2893],
  ["cm", "Cameroun", "Cameroon", "Yaoundé", "Yaoundé", "africa", "XAF", "CFA-franc (central)", "Central African CFA franc", 29_100_000, 475_442, "fransk, engelsk", "French, English", "+237", "WAT (UTC+1).", "WAT (UTC+1).", 3.848, 11.5021],
  ["ao", "Angola", "Angola", "Luanda", "Luanda", "africa", "AOA", "kwanza", "kwanza", 37_900_000, 1_246_700, "portugisisk", "Portuguese", "+244", "WAT (UTC+1).", "WAT (UTC+1).", -8.839, 13.2894],
  ["mz", "Mozambique", "Mozambique", "Maputo", "Maputo", "africa", "MZN", "metical", "metical", 34_800_000, 801_590, "portugisisk", "Portuguese", "+258", "CAT (UTC+2).", "CAT (UTC+2).", -25.9692, 32.5732],
  ["zw", "Zimbabwe", "Zimbabwe", "Harare", "Harare", "africa", "ZWG", "ZiG", "ZiG", 16_900_000, 390_757, "engelsk, shona, ndebele", "English, Shona, Ndebele", "+263", "CAT (UTC+2).", "CAT (UTC+2).", -17.8252, 31.0335],
  ["bw", "Botswana", "Botswana", "Gaborone", "Gaborone", "africa", "BWP", "pula", "pula", 2_720_000, 581_730, "engelsk, tswana", "English, Tswana", "+267", "CAT (UTC+2).", "CAT (UTC+2).", -24.6282, 25.9231],
  ["na", "Namibia", "Namibia", "Windhoek", "Windhoek", "africa", "NAD", "namibiske dollar", "Namibian dollar", 3_040_000, 824_292, "engelsk", "English", "+264", "CAT (UTC+2).", "CAT (UTC+2).", -22.5609, 17.0658],
  ["sd", "Sudan", "Sudan", "Khartoum", "Khartoum", "africa", "SDG", "sudanske pund", "Sudanese pound", 50_400_000, 1_861_484, "arabisk, engelsk", "Arabic, English", "+249", "CAT (UTC+2).", "CAT (UTC+2).", 15.5007, 32.5599],
  ["cd", "DR Congo", "DR Congo", "Kinshasa", "Kinshasa", "africa", "CDF", "congolesiske franc", "Congolese franc", 109_300_000, 2_344_858, "fransk", "French", "+243", "Flere zoner: UTC+1 til UTC+2.", "Several zones: UTC+1 to UTC+2.", -4.4419, 15.2663],
  ["mg", "Madagaskar", "Madagascar", "Antananarivo", "Antananarivo", "africa", "MGA", "ariary", "ariary", 31_200_000, 587_041, "malagassisk, fransk", "Malagasy, French", "+261", "EAT (UTC+3).", "EAT (UTC+3).", -18.8792, 47.5079],

  // Asia
  ["tr", "Tyrkiet", "Turkey", "Ankara", "Ankara", "asia", "TRY", "tyrkiske lira", "Turkish lira", 87_700_000, 783_562, "tyrkisk", "Turkish", "+90", "TRT (UTC+3).", "TRT (UTC+3).", 39.9334, 32.8597],
  ["sa", "Saudi-Arabien", "Saudi Arabia", "Riyadh", "Riyadh", "asia", "SAR", "saudiarabiske riyal", "Saudi riyal", 37_500_000, 2_149_690, "arabisk", "Arabic", "+966", "AST (UTC+3).", "AST (UTC+3).", 24.7136, 46.6753],
  ["ae", "Forenede Arabiske Emirater", "United Arab Emirates", "Abu Dhabi", "Abu Dhabi", "asia", "AED", "dirham", "dirham", 11_000_000, 83_600, "arabisk", "Arabic", "+971", "GST (UTC+4).", "GST (UTC+4).", 24.4539, 54.3773],
  ["qa", "Qatar", "Qatar", "Doha", "Doha", "asia", "QAR", "qatarske riyal", "Qatari riyal", 3_050_000, 11_586, "arabisk", "Arabic", "+974", "AST (UTC+3).", "AST (UTC+3).", 25.2854, 51.531],
  ["kw", "Kuwait", "Kuwait", "Kuwait City", "Kuwait City", "asia", "KWD", "kuwaitiske dinarer", "Kuwaiti dinar", 4_400_000, 17_818, "arabisk", "Arabic", "+965", "AST (UTC+3).", "AST (UTC+3).", 29.3759, 47.9774],
  ["om", "Oman", "Oman", "Muscat", "Muscat", "asia", "OMR", "omanske rial", "Omani rial", 5_200_000, 309_500, "arabisk", "Arabic", "+968", "GST (UTC+4).", "GST (UTC+4).", 23.588, 58.3829],
  ["bh", "Bahrain", "Bahrain", "Manama", "Manama", "asia", "BHD", "bahrainiske dinarer", "Bahraini dinar", 1_600_000, 765, "arabisk", "Arabic", "+973", "AST (UTC+3).", "AST (UTC+3).", 26.2235, 50.5876],
  ["iq", "Irak", "Iraq", "Bagdad", "Baghdad", "asia", "IQD", "irakiske dinarer", "Iraqi dinar", 46_500_000, 438_317, "arabisk, kurdisk", "Arabic, Kurdish", "+964", "AST (UTC+3).", "AST (UTC+3).", 33.3152, 44.3661],
  ["ir", "Iran", "Iran", "Teheran", "Tehran", "asia", "IRR", "iranske rial", "Iranian rial", 90_600_000, 1_648_195, "persisk", "Persian", "+98", "IRST (UTC+3:30).", "IRST (UTC+3:30).", 35.6892, 51.389],
  ["il", "Israel", "Israel", "Jerusalem", "Jerusalem", "asia", "ILS", "ny shekel", "new shekel", 9_800_000, 22_072, "hebraisk, arabisk", "Hebrew, Arabic", "+972", "IST / IDT (UTC+2/+3).", "IST / IDT (UTC+2/+3).", 31.7683, 35.2137],
  ["jo", "Jordan", "Jordan", "Amman", "Amman", "asia", "JOD", "jordanske dinarer", "Jordanian dinar", 11_500_000, 89_342, "arabisk", "Arabic", "+962", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 31.9454, 35.9284],
  ["lb", "Libanon", "Lebanon", "Beirut", "Beirut", "asia", "LBP", "libanesiske pund", "Lebanese pound", 5_300_000, 10_452, "arabisk", "Arabic", "+961", "EET / EEST (UTC+2/+3).", "EET / EEST (UTC+2/+3).", 33.8938, 35.5018],
  ["ye", "Yemen", "Yemen", "Sanaa", "Sanaa", "asia", "YER", "yemenitiske rial", "Yemeni rial", 35_200_000, 527_968, "arabisk", "Arabic", "+967", "AST (UTC+3).", "AST (UTC+3).", 15.3694, 44.191],
  ["in", "Indien", "India", "New Delhi", "New Delhi", "asia", "INR", "indiske rupee", "Indian rupee", 1_441_700_000, 3_287_263, "hindi, engelsk (+ flere)", "Hindi, English (+ others)", "+91", "IST (UTC+5:30) for hele landet.", "IST (UTC+5:30) nationwide.", 28.6139, 77.209],
  ["cn", "Kina", "China", "Beijing", "Beijing", "asia", "CNY", "renminbi (yuan)", "renminbi (yuan)", 1_425_700_000, 9_596_961, "kinesisk (mandarin)", "Chinese (Mandarin)", "+86", "Én officiel zone: CST (UTC+8).", "One official zone: CST (UTC+8).", 39.9042, 116.4074],
  ["jp", "Japan", "Japan", "Tokyo", "Tokyo", "asia", "JPY", "yen", "yen", 123_300_000, 377_975, "japansk", "Japanese", "+81", "JST (UTC+9).", "JST (UTC+9).", 35.6762, 139.6503],
  ["kr", "Sydkorea", "South Korea", "Seoul", "Seoul", "asia", "KRW", "sydkoreanske won", "South Korean won", 51_700_000, 100_210, "koreansk", "Korean", "+82", "KST (UTC+9).", "KST (UTC+9).", 37.5665, 126.978],
  ["kp", "Nordkorea", "North Korea", "Pyongyang", "Pyongyang", "asia", "KPW", "nordkoreanske won", "North Korean won", 26_200_000, 120_538, "koreansk", "Korean", "+850", "KST (UTC+9).", "KST (UTC+9).", 39.0392, 125.7625],
  ["id", "Indonesien", "Indonesia", "Jakarta", "Jakarta", "asia", "IDR", "rupiah", "rupiah", 281_600_000, 1_904_569, "indonesisk", "Indonesian", "+62", "Tre zoner: UTC+7 til UTC+9.", "Three zones: UTC+7 to UTC+9.", -6.2088, 106.8456],
  ["th", "Thailand", "Thailand", "Bangkok", "Bangkok", "asia", "THB", "baht", "baht", 71_800_000, 513_120, "thai", "Thai", "+66", "ICT (UTC+7).", "ICT (UTC+7).", 13.7563, 100.5018],
  ["vn", "Vietnam", "Vietnam", "Hanoi", "Hanoi", "asia", "VND", "dong", "dong", 100_400_000, 331_212, "vietnamesisk", "Vietnamese", "+84", "ICT (UTC+7).", "ICT (UTC+7).", 21.0278, 105.8342],
  ["ph", "Filippinerne", "Philippines", "Manila", "Manila", "asia", "PHP", "filippinske peso", "Philippine peso", 119_100_000, 300_000, "filippinsk, engelsk", "Filipino, English", "+63", "PHT (UTC+8).", "PHT (UTC+8).", 14.5995, 120.9842],
  ["pk", "Pakistan", "Pakistan", "Islamabad", "Islamabad", "asia", "PKR", "pakistanske rupee", "Pakistani rupee", 247_500_000, 881_913, "urdu, engelsk", "Urdu, English", "+92", "PKT (UTC+5).", "PKT (UTC+5).", 33.6844, 73.0479],
  ["bd", "Bangladesh", "Bangladesh", "Dhaka", "Dhaka", "asia", "BDT", "taka", "taka", 174_700_000, 148_460, "bengali", "Bengali", "+880", "BST (UTC+6).", "BST (UTC+6).", 23.8103, 90.4125],
  ["sg", "Singapore", "Singapore", "Singapore", "Singapore", "asia", "SGD", "singaporeanske dollar", "Singapore dollar", 6_040_000, 734, "engelsk, malay, kinesisk, tamil", "English, Malay, Chinese, Tamil", "+65", "SGT (UTC+8).", "SGT (UTC+8).", 1.3521, 103.8198],
  ["my", "Malaysia", "Malaysia", "Kuala Lumpur", "Kuala Lumpur", "asia", "MYR", "ringgit", "ringgit", 35_600_000, 330_803, "malay", "Malay", "+60", "MYT (UTC+8).", "MYT (UTC+8).", 3.139, 101.6869],
  ["mm", "Myanmar", "Myanmar", "Naypyidaw", "Naypyidaw", "asia", "MMK", "kyat", "kyat", 54_800_000, 676_578, "burmesisk", "Burmese", "+95", "MMT (UTC+6:30).", "MMT (UTC+6:30).", 19.7633, 96.0785],
  ["kh", "Cambodja", "Cambodia", "Phnom Penh", "Phnom Penh", "asia", "KHR", "riel", "riel", 17_400_000, 181_035, "khmer", "Khmer", "+855", "ICT (UTC+7).", "ICT (UTC+7).", 11.5564, 104.9282],
  ["la", "Laos", "Laos", "Vientiane", "Vientiane", "asia", "LAK", "kip", "kip", 7_700_000, 236_800, "lao", "Lao", "+856", "ICT (UTC+7).", "ICT (UTC+7).", 17.9757, 102.6331],
  ["np", "Nepal", "Nepal", "Kathmandu", "Kathmandu", "asia", "NPR", "nepalesiske rupee", "Nepalese rupee", 31_100_000, 147_181, "nepali", "Nepali", "+977", "NPT (UTC+5:45).", "NPT (UTC+5:45).", 27.7172, 85.324],
  ["lk", "Sri Lanka", "Sri Lanka", "Sri Jayawardenepura Kotte", "Sri Jayawardenepura Kotte", "asia", "LKR", "srilankanske rupee", "Sri Lankan rupee", 22_000_000, 65_610, "sinhala, tamil", "Sinhala, Tamil", "+94", "IST (UTC+5:30).", "IST (UTC+5:30).", 6.8941, 79.9025],
  ["af", "Afghanistan", "Afghanistan", "Kabul", "Kabul", "asia", "AFN", "afghani", "afghani", 43_400_000, 652_230, "dari, pashto", "Dari, Pashto", "+93", "AFT (UTC+4:30).", "AFT (UTC+4:30).", 34.5553, 69.2075],
  ["uz", "Usbekistan", "Uzbekistan", "Tasjkent", "Tashkent", "asia", "UZS", "som", "som", 36_400_000, 447_400, "usbekisk", "Uzbek", "+998", "UZT (UTC+5).", "UZT (UTC+5).", 41.2995, 69.2401],
  ["kz", "Kasakhstan", "Kazakhstan", "Astana", "Astana", "asia", "KZT", "tenge", "tenge", 20_300_000, 2_724_900, "kasakhisk, russisk", "Kazakh, Russian", "+7", "Almaty-tid (UTC+5); vestlig del UTC+5.", "Almaty time (UTC+5); west also UTC+5.", 51.1694, 71.4491],
  ["mn", "Mongoliet", "Mongolia", "Ulaanbaatar", "Ulaanbaatar", "asia", "MNT", "tögrög", "tögrög", 3_500_000, 1_564_116, "mongolsk", "Mongolian", "+976", "ULAT (UTC+8); vestlig del UTC+7.", "ULAT (UTC+8); west UTC+7.", 47.8864, 106.9057],

  // North America
  ["us", "USA", "United States", "Washington, D.C.", "Washington, D.C.", "north-america", "USD", "amerikanske dollar", "US dollar", 341_000_000, 9_833_517, "engelsk", "English", "+1", "Flere zoner fra UTC−10 til UTC−4 (ekskl. territorier).", "Several zones from UTC−10 to UTC−4 (excl. territories).", 38.9072, -77.0369],
  ["ca", "Canada", "Canada", "Ottawa", "Ottawa", "north-america", "CAD", "canadiske dollar", "Canadian dollar", 41_500_000, 9_984_670, "engelsk, fransk", "English, French", "+1", "Seks hovedzoner fra UTC−8 til UTC−3:30.", "Six main zones from UTC−8 to UTC−3:30.", 45.4215, -75.6972],
  ["mx", "Mexico", "Mexico", "Mexico City", "Mexico City", "north-america", "MXN", "mexicanske peso", "Mexican peso", 130_900_000, 1_964_375, "spansk", "Spanish", "+52", "Flere zoner, mest UTC−6.", "Several zones, mostly UTC−6.", 19.4326, -99.1332],
  ["cu", "Cuba", "Cuba", "Havana", "Havana", "north-america", "CUP", "cubanske peso", "Cuban peso", 11_000_000, 109_884, "spansk", "Spanish", "+53", "CST / CDT (UTC−5/−4).", "CST / CDT (UTC−5/−4).", 23.1136, -82.3666],
  ["gt", "Guatemala", "Guatemala", "Guatemala City", "Guatemala City", "north-america", "GTQ", "quetzal", "quetzal", 18_400_000, 108_889, "spansk", "Spanish", "+502", "CST (UTC−6).", "CST (UTC−6).", 14.6349, -90.5069],
  ["hn", "Honduras", "Honduras", "Tegucigalpa", "Tegucigalpa", "north-america", "HNL", "lempira", "lempira", 10_800_000, 112_492, "spansk", "Spanish", "+504", "CST (UTC−6).", "CST (UTC−6).", 14.0723, -87.1921],
  ["sv", "El Salvador", "El Salvador", "San Salvador", "San Salvador", "north-america", "USD", "amerikanske dollar", "US dollar", 6_400_000, 21_041, "spansk", "Spanish", "+503", "CST (UTC−6).", "CST (UTC−6).", 13.6929, -89.2182],
  ["ni", "Nicaragua", "Nicaragua", "Managua", "Managua", "north-america", "NIO", "córdoba", "córdoba", 7_100_000, 130_373, "spansk", "Spanish", "+505", "CST (UTC−6).", "CST (UTC−6).", 12.1364, -86.2514],
  ["cr", "Costa Rica", "Costa Rica", "San José", "San José", "north-america", "CRC", "colón", "colón", 5_300_000, 51_100, "spansk", "Spanish", "+506", "CST (UTC−6).", "CST (UTC−6).", 9.9281, -84.0907],
  ["pa", "Panama", "Panama", "Panama City", "Panama City", "north-america", "PAB", "balboa / USD", "balboa / USD", 4_500_000, 75_417, "spansk", "Spanish", "+507", "EST (UTC−5).", "EST (UTC−5).", 8.9824, -79.5199],
  ["jm", "Jamaica", "Jamaica", "Kingston", "Kingston", "north-america", "JMD", "jamaicanske dollar", "Jamaican dollar", 2_840_000, 10_991, "engelsk", "English", "+1", "EST (UTC−5).", "EST (UTC−5).", 17.9712, -76.7936],
  ["ht", "Haiti", "Haiti", "Port-au-Prince", "Port-au-Prince", "north-america", "HTG", "gourde", "gourde", 11_900_000, 27_750, "fransk, haitisk kreol", "French, Haitian Creole", "+509", "EST (UTC−5).", "EST (UTC−5).", 18.5944, -72.3074],
  ["do", "Den Dominikanske Republik", "Dominican Republic", "Santo Domingo", "Santo Domingo", "north-america", "DOP", "dominikanske peso", "Dominican peso", 11_400_000, 48_670, "spansk", "Spanish", "+1", "AST (UTC−4).", "AST (UTC−4).", 18.4861, -69.9312],
  ["tt", "Trinidad og Tobago", "Trinidad and Tobago", "Port of Spain", "Port of Spain", "north-america", "TTD", "trinidadiske dollar", "Trinidad and Tobago dollar", 1_540_000, 5_130, "engelsk", "English", "+1", "AST (UTC−4).", "AST (UTC−4).", 10.6549, -61.5019],

  // South America
  ["br", "Brasilien", "Brazil", "Brasília", "Brasília", "south-america", "BRL", "real", "real", 216_400_000, 8_515_767, "portugisisk", "Portuguese", "+55", "Flere zoner, mest UTC−3.", "Several zones, mostly UTC−3.", -15.7975, -47.8919],
  ["ar", "Argentina", "Argentina", "Buenos Aires", "Buenos Aires", "south-america", "ARS", "argentinske peso", "Argentine peso", 46_000_000, 2_780_400, "spansk", "Spanish", "+54", "ART (UTC−3).", "ART (UTC−3).", -34.6037, -58.3816],
  ["cl", "Chile", "Chile", "Santiago", "Santiago", "south-america", "CLP", "chilenske peso", "Chilean peso", 19_800_000, 756_102, "spansk", "Spanish", "+56", "CLT / CLST (UTC−4/−3); Påskeøen andet.", "CLT / CLST (UTC−4/−3); Easter Island differs.", -33.4489, -70.6693],
  ["co", "Colombia", "Colombia", "Bogotá", "Bogotá", "south-america", "COP", "colombianske peso", "Colombian peso", 52_900_000, 1_141_748, "spansk", "Spanish", "+57", "COT (UTC−5).", "COT (UTC−5).", 4.711, -74.0721],
  ["pe", "Peru", "Peru", "Lima", "Lima", "south-america", "PEN", "sol", "sol", 34_400_000, 1_285_216, "spansk, quechua, aymara", "Spanish, Quechua, Aymara", "+51", "PET (UTC−5).", "PET (UTC−5).", -12.0464, -77.0428],
  ["ve", "Venezuela", "Venezuela", "Caracas", "Caracas", "south-america", "VES", "bolívar", "bolívar", 29_300_000, 916_445, "spansk", "Spanish", "+58", "VET (UTC−4).", "VET (UTC−4).", 10.4806, -66.9036],
  ["ec", "Ecuador", "Ecuador", "Quito", "Quito", "south-america", "USD", "amerikanske dollar", "US dollar", 18_200_000, 283_561, "spansk", "Spanish", "+593", "ECT (UTC−5); Galápagos UTC−6.", "ECT (UTC−5); Galápagos UTC−6.", -0.1807, -78.4678],
  ["bo", "Bolivia", "Bolivia", "Sucre", "Sucre", "south-america", "BOB", "boliviano", "boliviano", 12_400_000, 1_098_581, "spansk, quechua, aymara", "Spanish, Quechua, Aymara", "+591", "BOT (UTC−4).", "BOT (UTC−4).", -19.0196, -65.2619],
  ["py", "Paraguay", "Paraguay", "Asunción", "Asunción", "south-america", "PYG", "guaraní", "guaraní", 6_900_000, 406_752, "spansk, guaraní", "Spanish, Guaraní", "+595", "PYT (UTC−4).", "PYT (UTC−4).", -25.2637, -57.5759],
  ["uy", "Uruguay", "Uruguay", "Montevideo", "Montevideo", "south-america", "UYU", "uruguayanske peso", "Uruguayan peso", 3_420_000, 176_215, "spansk", "Spanish", "+598", "UYT (UTC−3).", "UYT (UTC−3).", -34.9011, -56.1645],
  ["gy", "Guyana", "Guyana", "Georgetown", "Georgetown", "south-america", "GYD", "guyanske dollar", "Guyanese dollar", 830_000, 214_969, "engelsk", "English", "+592", "GYT (UTC−4).", "GYT (UTC−4).", 6.8013, -58.1551],
  ["sr", "Surinam", "Suriname", "Paramaribo", "Paramaribo", "south-america", "SRD", "surinamske dollar", "Surinamese dollar", 630_000, 163_820, "nederlandsk", "Dutch", "+597", "SRT (UTC−3).", "SRT (UTC−3).", 5.852, -55.2038],

  // Oceania
  ["au", "Australien", "Australia", "Canberra", "Canberra", "oceania", "AUD", "australske dollar", "Australian dollar", 26_800_000, 7_692_024, "engelsk", "English", "+61", "Flere zoner, inkl. halv-timers forskydninger.", "Several zones, including half-hour offsets.", -35.2809, 149.13],
  ["nz", "New Zealand", "New Zealand", "Wellington", "Wellington", "oceania", "NZD", "newzealandske dollar", "New Zealand dollar", 5_250_000, 268_021, "engelsk, maori", "English, Māori", "+64", "NZST / NZDT (UTC+12/+13).", "NZST / NZDT (UTC+12/+13).", -41.2865, 174.7762],
  ["pg", "Papua Ny Guinea", "Papua New Guinea", "Port Moresby", "Port Moresby", "oceania", "PGK", "kina", "kina", 10_500_000, 462_840, "engelsk, tok pisin, hiri motu", "English, Tok Pisin, Hiri Motu", "+675", "PGT (UTC+10).", "PGT (UTC+10).", -9.4438, 147.1803],
  ["fj", "Fiji", "Fiji", "Suva", "Suva", "oceania", "FJD", "fijianske dollar", "Fijian dollar", 940_000, 18_274, "engelsk, fijiansk, hindi", "English, Fijian, Hindi", "+679", "FJT (UTC+12).", "FJT (UTC+12).", -18.1416, 178.4419],
  ["sb", "Salomonøerne", "Solomon Islands", "Honiara", "Honiara", "oceania", "SBD", "salomoniske dollar", "Solomon Islands dollar", 750_000, 28_896, "engelsk", "English", "+677", "SBT (UTC+11).", "SBT (UTC+11).", -9.4456, 159.9729],
  ["vu", "Vanuatu", "Vanuatu", "Port Vila", "Port Vila", "oceania", "VUV", "vatu", "vatu", 340_000, 12_189, "bislama, engelsk, fransk", "Bislama, English, French", "+678", "VUT (UTC+11).", "VUT (UTC+11).", -17.7333, 168.3273],
  ["ws", "Samoa", "Samoa", "Apia", "Apia", "oceania", "WST", "samoanske tala", "Samoan tālā", 230_000, 2_831, "samoansk, engelsk", "Samoan, English", "+685", "WST (UTC+13).", "WST (UTC+13).", -13.8506, -171.7513],
  ["to", "Tonga", "Tonga", "Nukuʻalofa", "Nukuʻalofa", "oceania", "TOP", "paʻanga", "paʻanga", 110_000, 747, "tongansk, engelsk", "Tongan, English", "+676", "TOT (UTC+13).", "TOT (UTC+13).", -21.1393, -175.2049],
];

export const COUNTRIES: Country[] = [...ROWS, ...EXTRA_COUNTRY_ROWS].map(row);

export function flagEmoji(iso2: string): string {
  const code = iso2.trim().toUpperCase();
  if (code.length !== 2) return "";
  return String.fromCodePoint(
    ...[...code].map((c) => 127397 + c.charCodeAt(0)),
  );
}

export function formatPopulation(n: number, da: boolean): string {
  const loc = da ? "da-DK" : "en-US";
  return new Intl.NumberFormat(loc).format(n);
}

export function formatAreaKm2(n: number, da: boolean): string {
  const loc = da ? "da-DK" : "en-US";
  return `${new Intl.NumberFormat(loc).format(n)} km²`;
}

export function mapZoomForCountry(c: Country): number {
  if (c.areaKm2 >= 3_000_000) return 3;
  if (c.areaKm2 >= 1_000_000) return 4;
  if (c.areaKm2 >= 200_000) return 5;
  if (c.areaKm2 >= 50_000) return 6;
  if (c.areaKm2 >= 5_000) return 7;
  return 8;
}

export function regionLabel(id: RegionId, da: boolean): string {
  const found = REGIONS.find((r) => r.id === id);
  return da ? (found?.nameDa ?? id) : (found?.nameEn ?? id);
}

export function matchesCountry(c: Country, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    c.nameDa.toLowerCase().includes(q) ||
    c.nameEn.toLowerCase().includes(q) ||
    c.capitalDa.toLowerCase().includes(q) ||
    c.capitalEn.toLowerCase().includes(q) ||
    c.currency.toLowerCase().includes(q) ||
    c.currencyNameDa.toLowerCase().includes(q) ||
    c.currencyNameEn.toLowerCase().includes(q) ||
    c.languagesDa.toLowerCase().includes(q) ||
    c.languagesEn.toLowerCase().includes(q) ||
    c.callingCode.replace(/\s/g, "").includes(q.replace(/\s/g, "")) ||
    c.id.toLowerCase() === q
  );
}

/** Ranked country lookup for search Opslag. */
export function searchCountries(query: string, limit = 5): Country[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  if (q.length < 2) return [];

  const scored: { country: Country; score: number }[] = [];
  for (const c of COUNTRIES) {
    const nameDa = c.nameDa.toLowerCase();
    const nameEn = c.nameEn.toLowerCase();
    const capitalDa = c.capitalDa.toLowerCase();
    const capitalEn = c.capitalEn.toLowerCase();
    const currency = c.currency.toLowerCase();
    const id = c.id.toLowerCase();
    let score = -1;
    if (id === q) score = 100;
    else if (nameDa === q || nameEn === q) score = 98;
    else if (capitalDa === q || capitalEn === q) score = 92;
    else if (nameDa.startsWith(q) || nameEn.startsWith(q)) score = 85;
    else if (capitalDa.startsWith(q) || capitalEn.startsWith(q)) score = 78;
    else if (currency === q) score = 70;
    else if (c.callingCode.replace(/\s/g, "") === q.replace(/\s/g, "")) {
      score = 68;
    } else if (q.length >= 4 && (nameDa.includes(q) || nameEn.includes(q))) {
      score = 60;
    } else if (
      q.length >= 4 &&
      (capitalDa.includes(q) || capitalEn.includes(q))
    ) {
      score = 55;
    }
    if (score >= 0) scored.push({ country: c, score });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score || a.country.nameEn.localeCompare(b.country.nameEn),
  );
  return scored.slice(0, limit).map((s) => s.country);
}
