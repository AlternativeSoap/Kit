"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { ToolPrefill } from "@/tools/prefill";
import type { BuiltinToolId } from "@/tools/types";
import { MATH_SUITE_IDS } from "./matematik/catalog";
import { SIMPLE_TOOL_IDS } from "./simple/defs";

type PrefillProps = { prefill?: ToolPrefill };
type EnhederProps = {
  prefill?: ToolPrefill;
  forcedCategory?: import("./enheder/calc").UnitCategory;
};
type SuiteProps = { prefill?: ToolPrefill; initial?: string };
type IdProps = { id: string; prefill?: ToolPrefill };

function ToolLoading() {
  return (
    <div className="mx-auto max-w-xl py-10 text-sm text-muted" aria-live="polite">
      …
    </div>
  );
}

function lazyPrefill(
  loader: () => Promise<{ default: ComponentType<PrefillProps> }>,
) {
  return dynamic(loader, { loading: ToolLoading });
}

function lazyPlain(loader: () => Promise<{ default: ComponentType }>) {
  return dynamic(loader, { loading: ToolLoading });
}

const LonTool = lazyPrefill(() =>
  import("./lon/LonTool").then((m) => ({ default: m.LonTool })),
);
const LadmeterTool = lazyPrefill(() =>
  import("./ladmeter/LadmeterTool").then((m) => ({ default: m.LadmeterTool })),
);
const PasswordTool = lazyPrefill(() =>
  import("./password/PasswordTool").then((m) => ({ default: m.PasswordTool })),
);
const EnhederTool = dynamic(
  () => import("./enheder/EnhederTool").then((m) => ({ default: m.EnhederTool })),
  { loading: ToolLoading },
) as ComponentType<EnhederProps>;
const DatoTool = lazyPrefill(() =>
  import("./dato/DatoTool").then((m) => ({ default: m.DatoTool })),
);
const BarselTool = lazyPrefill(() =>
  import("./barsel/BarselTool").then((m) => ({ default: m.BarselTool })),
);
const QrTool = lazyPrefill(() =>
  import("./qr/QrTool").then((m) => ({ default: m.QrTool })),
);
const JsonTool = lazyPrefill(() =>
  import("./json/JsonTool").then((m) => ({ default: m.JsonTool })),
);
const TextTool = lazyPrefill(() =>
  import("./text/TextTool").then((m) => ({ default: m.TextTool })),
);
const ColorTool = lazyPrefill(() =>
  import("./color/ColorTool").then((m) => ({ default: m.ColorTool })),
);
const UuidTool = lazyPrefill(() =>
  import("./uuid/UuidTool").then((m) => ({ default: m.UuidTool })),
);
const TimestampTool = lazyPrefill(() =>
  import("./timestamp/TimestampTool").then((m) => ({ default: m.TimestampTool })),
);
const KilometerpengeTool = lazyPrefill(() =>
  import("./kilometerpenge/KilometerpengeTool").then((m) => ({
    default: m.KilometerpengeTool,
  })),
);
const BraendstofTool = lazyPrefill(() =>
  import("./braendstof/BraendstofTool").then((m) => ({
    default: m.BraendstofTool,
  })),
);
const FeriepengeTool = lazyPrefill(() =>
  import("./feriepenge/FeriepengeTool").then((m) => ({
    default: m.FeriepengeTool,
  })),
);
const EncodeTool = lazyPrefill(() =>
  import("./encode/EncodeTool").then((m) => ({ default: m.EncodeTool })),
);
const HashTool = lazyPrefill(() =>
  import("./hash/HashTool").then((m) => ({ default: m.HashTool })),
);
const DiffTool = lazyPrefill(() =>
  import("./diff/DiffTool").then((m) => ({ default: m.DiffTool })),
);
const TerminTool = lazyPrefill(() =>
  import("./termin/TerminTool").then((m) => ({ default: m.TerminTool })),
);
const AvanceTool = lazyPrefill(() =>
  import("./avance/AvanceTool").then((m) => ({ default: m.AvanceTool })),
);
const JwtTool = lazyPrefill(() =>
  import("./jwt/JwtTool").then((m) => ({ default: m.JwtTool })),
);
const CronTool = lazyPrefill(() =>
  import("./cron/CronTool").then((m) => ({ default: m.CronTool })),
);
const CidrTool = lazyPrefill(() =>
  import("./cidr/CidrTool").then((m) => ({ default: m.CidrTool })),
);
const AlderTool = lazyPrefill(() =>
  import("./alder/AlderTool").then((m) => ({ default: m.AlderTool })),
);
const TipTool = lazyPrefill(() =>
  import("./tip/TipTool").then((m) => ({ default: m.TipTool })),
);
const InflationTool = lazyPrefill(() =>
  import("./inflation/InflationTool").then((m) => ({
    default: m.InflationTool,
  })),
);
const EnhedsprisTool = lazyPrefill(() =>
  import("./enhedspris/EnhedsprisTool").then((m) => ({
    default: m.EnhedsprisTool,
  })),
);
const UgenummerTool = lazyPrefill(() =>
  import("./ugenummer/UgenummerTool").then((m) => ({
    default: m.UgenummerTool,
  })),
);
const SlugTool = lazyPrefill(() =>
  import("./slug/SlugTool").then((m) => ({ default: m.SlugTool })),
);
const BreakevenTool = lazyPrefill(() =>
  import("./breakeven/BreakevenTool").then((m) => ({
    default: m.BreakevenTool,
  })),
);
const ContrastTool = lazyPrefill(() =>
  import("./contrast/ContrastTool").then((m) => ({ default: m.ContrastTool })),
);
const VideoCompressTool = lazyPlain(() =>
  import("./media/VideoCompressTool").then((m) => ({
    default: m.VideoCompressTool,
  })),
);
const RegexTool = lazyPrefill(() =>
  import("./regex/RegexTool").then((m) => ({ default: m.RegexTool })),
);
const MyIpTool = lazyPlain(() =>
  import("./myip/MyIpTool").then((m) => ({ default: m.MyIpTool })),
);
const MarkdownTool = lazyPrefill(() =>
  import("./markdown/MarkdownTool").then((m) => ({ default: m.MarkdownTool })),
);
const WorldClockTool = lazyPlain(() =>
  import("./worldclock/WorldClockTool").then((m) => ({
    default: m.WorldClockTool,
  })),
);
const PdfTool = lazyPlain(() =>
  import("./pdf/PdfTool").then((m) => ({ default: m.PdfTool })),
);
const SpeedTool = lazyPlain(() =>
  import("./speed/SpeedTool").then((m) => ({ default: m.SpeedTool })),
);
const ValutaTool = lazyPlain(() =>
  import("./valuta/ValutaTool").then((m) => ({ default: m.ValutaTool })),
);
const VejrTool = lazyPlain(() =>
  import("./vejr/VejrTool").then((m) => ({ default: m.VejrTool })),
);
const IndkobTool = lazyPlain(() =>
  import("./lists/LocalListTool").then((m) => ({ default: m.IndkobTool })),
);
const TodoTool = lazyPlain(() =>
  import("./lists/LocalListTool").then((m) => ({ default: m.TodoTool })),
);
const NoterTool = lazyPlain(() =>
  import("./lists/LocalListTool").then((m) => ({ default: m.NoterTool })),
);
const QrScanTool = lazyPlain(() =>
  import("./qrscan/QrScanTool").then((m) => ({ default: m.QrScanTool })),
);
const PaamindelserTool = lazyPlain(() =>
  import("./paamindelser/PaamindelserTool").then((m) => ({
    default: m.PaamindelserTool,
  })),
);
const PaletteTool = lazyPrefill(() =>
  import("./palette/PaletteTool").then((m) => ({ default: m.PaletteTool })),
);
const ImgBase64Tool = lazyPlain(() =>
  import("./imgbase64/ImgBase64Tool").then((m) => ({
    default: m.ImgBase64Tool,
  })),
);
const CodeShotTool = lazyPrefill(() =>
  import("./codeshot/CodeShotTool").then((m) => ({ default: m.CodeShotTool })),
);
const UaTool = lazyPlain(() =>
  import("./ua/UaTool").then((m) => ({ default: m.UaTool })),
);
const MimeTool = lazyPlain(() =>
  import("./mime/MimeTool").then((m) => ({ default: m.MimeTool })),
);
const SpinWheelTool = lazyPlain(() =>
  import("./spinwheel/SpinWheelTool").then((m) => ({
    default: m.SpinWheelTool,
  })),
);
const DiceTool = lazyPrefill(() =>
  import("./dice/DiceTool").then((m) => ({ default: m.DiceTool })),
);
const CoinFlipTool = lazyPlain(() =>
  import("./coinflip/CoinFlipTool").then((m) => ({ default: m.CoinFlipTool })),
);
const SnakeTool = lazyPlain(() =>
  import("./snake/SnakeTool").then((m) => ({ default: m.SnakeTool })),
);
const RunAvoidTool = lazyPlain(() =>
  import("./runavoid/RunAvoidTool").then((m) => ({
    default: m.RunAvoidTool,
  })),
);
const DopaminTool = lazyPlain(() =>
  import("./dopamin/DopaminTool").then((m) => ({ default: m.DopaminTool })),
);
const PuzzlesTool = dynamic(
  () => import("./puzzles/PuzzlesTool").then((m) => ({ default: m.PuzzlesTool })),
  { loading: ToolLoading },
) as ComponentType<{ initial?: string }>;
const ArcadeTool = dynamic(
  () => import("./arcade/ArcadeTool").then((m) => ({ default: m.ArcadeTool })),
  { loading: ToolLoading },
) as ComponentType<{ initial?: string }>;
const BoxfitTool = lazyPlain(() =>
  import("./boxfit/BoxfitTool").then((m) => ({ default: m.BoxfitTool })),
);
const CurrencyApproxTool = lazyPrefill(() =>
  import("./currencyapprox/CurrencyApproxTool").then((m) => ({
    default: m.CurrencyApproxTool,
  })),
);
const PeriodesystemTool = lazyPrefill(() =>
  import("./periodesystem/PeriodesystemTool").then((m) => ({
    default: m.PeriodesystemTool,
  })),
);
const MetronomeTool = lazyPlain(() =>
  import("./metronome/MetronomeTool").then((m) => ({
    default: m.MetronomeTool,
  })),
);
const OcrTool = lazyPlain(() =>
  import("./ocr/OcrTool").then((m) => ({ default: m.OcrTool })),
);
const MolekyleTool = lazyPlain(() =>
  import("./molekyle/MolekyleTool").then((m) => ({
    default: m.MolekyleTool,
  })),
);
const SolsystemTool = lazyPlain(() =>
  import("./solsystem/SolsystemTool").then((m) => ({
    default: m.SolsystemTool,
  })),
);
const AnatomiTool = lazyPlain(() =>
  import("./anatomi/AnatomiTool").then((m) => ({
    default: m.AnatomiTool,
  })),
);
const FarvelabTool = lazyPlain(() =>
  import("./farvelab/FarvelabTool").then((m) => ({
    default: m.FarvelabTool,
  })),
);
const SynthTool = lazyPlain(() =>
  import("./synth/SynthTool").then((m) => ({
    default: m.SynthTool,
  })),
);
const TidslinjeTool = lazyPlain(() =>
  import("./tidslinje/TidslinjeTool").then((m) => ({
    default: m.TidslinjeTool,
  })),
);
const SprogtraeTool = lazyPlain(() =>
  import("./sprogtrae/SprogtraeTool").then((m) => ({
    default: m.SprogtraeTool,
  })),
);
const KredslobTool = lazyPlain(() =>
  import("./kredslob/KredslobTool").then((m) => ({
    default: m.KredslobTool,
  })),
);
const RegexlabTool = lazyPlain(() =>
  import("./regexlab/RegexlabTool").then((m) => ({
    default: m.RegexlabTool,
  })),
);
const PartiklerTool = lazyPlain(() =>
  import("./partikler/PartiklerTool").then((m) => ({
    default: m.PartiklerTool,
  })),
);
const BoligokonomiTool = lazyPlain(() =>
  import("./boligokonomi/BoligokonomiTool").then((m) => ({
    default: m.BoligokonomiTool,
  })),
);
const KlimaTool = lazyPlain(() =>
  import("./klima/KlimaTool").then((m) => ({
    default: m.KlimaTool,
  })),
);
const PostnrTool = lazyPrefill(() =>
  import("./postnr/PostnrTool").then((m) => ({
    default: m.PostnrTool,
  })),
);
const UnnrTool = lazyPrefill(() =>
  import("./unnr/UnnrTool").then((m) => ({
    default: m.UnnrTool,
  })),
);
const HavekalenderTool = lazyPlain(() =>
  import("./havekalender/HavekalenderTool").then((m) => ({
    default: m.HavekalenderTool,
  })),
);
const TypografiTool = lazyPlain(() =>
  import("./typografi/TypografiTool").then((m) => ({
    default: m.TypografiTool,
  })),
);
const OpfindelserTool = lazyPlain(() =>
  import("./opfindelser/OpfindelserTool").then((m) => ({
    default: m.OpfindelserTool,
  })),
);
const StjernekortTool = lazyPlain(() =>
  import("./stjernekort/StjernekortTool").then((m) => ({
    default: m.StjernekortTool,
  })),
);
const TektonikTool = lazyPlain(() =>
  import("./tektonik/TektonikTool").then((m) => ({
    default: m.TektonikTool,
  })),
);
const BiomerTool = lazyPlain(() =>
  import("./biomer/BiomerTool").then((m) => ({
    default: m.BiomerTool,
  })),
);
const VerdensatlasTool = lazyPrefill(() =>
  import("./verdensatlas/VerdensatlasTool").then((m) => ({
    default: m.VerdensatlasTool,
  })),
);
const ErnaringTool = lazyPlain(() =>
  import("./ernaring/ErnaringTool").then((m) => ({
    default: m.ErnaringTool,
  })),
);
const SmagshjulTool = lazyPlain(() =>
  import("./smagshjul/SmagshjulTool").then((m) => ({
    default: m.SmagshjulTool,
  })),
);
const KokkenkemiTool = lazyPlain(() =>
  import("./kokkenkemi/KokkenkemiTool").then((m) => ({
    default: m.KokkenkemiTool,
  })),
);
const AkkorderTool = lazyPlain(() =>
  import("./akkorder/AkkorderTool").then((m) => ({
    default: m.AkkorderTool,
  })),
);
const ModularTool = lazyPlain(() =>
  import("./modular/ModularTool").then((m) => ({
    default: m.ModularTool,
  })),
);
const SqlplayTool = lazyPlain(() =>
  import("./sqlplay/SqlplayTool").then((m) => ({
    default: m.SqlplayTool,
  })),
);
const CsslabTool = lazyPlain(() =>
  import("./csslab/CsslabTool").then((m) => ({
    default: m.CsslabTool,
  })),
);
const DkinfraTool = lazyPlain(() =>
  import("./dkinfra/DkinfraTool").then((m) => ({
    default: m.DkinfraTool,
  })),
);
const FerieplanTool = lazyPlain(() =>
  import("./ferieplan/FerieplanTool").then((m) => ({
    default: m.FerieplanTool,
  })),
);
const AffaldTool = lazyPrefill(() =>
  import("./affald/AffaldTool").then((m) => ({
    default: m.AffaldTool,
  })),
);
const SkriftatlasTool = lazyPlain(() =>
  import("./skriftatlas/SkriftatlasTool").then((m) => ({
    default: m.SkriftatlasTool,
  })),
);
const OptikTool = lazyPlain(() =>
  import("./optik/OptikTool").then((m) => ({
    default: m.OptikTool,
  })),
);
const SkakTool = lazyPlain(() =>
  import("./skak/SkakTool").then((m) => ({
    default: m.SkakTool,
  })),
);
const DocToPdfTool = lazyPlain(() =>
  import("./doctopdf/DocToPdfTool").then((m) => ({ default: m.DocToPdfTool })),
);
const MemeTool = lazyPlain(() =>
  import("./meme/MemeTool").then((m) => ({ default: m.MemeTool })),
);
const AtreglerTool = lazyPlain(() =>
  import("./atregler/AtreglerTool").then((m) => ({ default: m.AtreglerTool })),
);
const OverenskomstTool = lazyPlain(() =>
  import("./overenskomst/OverenskomstTool").then((m) => ({
    default: m.OverenskomstTool,
  })),
);
const GifMakerTool = lazyPlain(() =>
  import("./gifmaker/GifMakerTool").then((m) => ({ default: m.GifMakerTool })),
);
const CsvExcelTool = lazyPrefill(() =>
  import("./csvexcel/CsvExcelTool").then((m) => ({ default: m.CsvExcelTool })),
);
const PdfCleanTool = lazyPrefill(() =>
  import("./pdfclean/PdfCleanTool").then((m) => ({ default: m.PdfCleanTool })),
);
const SkrivTool = lazyPlain(() =>
  import("./skriv/SkrivTool").then((m) => ({ default: m.SkrivTool })),
);
const ArkTool = lazyPlain(() =>
  import("./ark/ArkTool").then((m) => ({ default: m.ArkTool })),
);
const DiasTool = lazyPlain(() =>
  import("./dias/DiasTool").then((m) => ({ default: m.DiasTool })),
);
const IcsTool = lazyPlain(() =>
  import("./ics/IcsTool").then((m) => ({ default: m.IcsTool })),
);
const FakturaTool = lazyPlain(() =>
  import("./faktura/FakturaTool").then((m) => ({ default: m.FakturaTool })),
);
const UnderskriftTool = lazyPlain(() =>
  import("./underskrift/UnderskriftTool").then((m) => ({
    default: m.UnderskriftTool,
  })),
);
const HelligdageTool = lazyPrefill(() =>
  import("./helligdage/HelligdageTool").then((m) => ({
    default: m.HelligdageTool,
  })),
);
const PakkelisteTool = lazyPlain(() =>
  import("./pakkeliste/PakkelisteTool").then((m) => ({
    default: m.PakkelisteTool,
  })),
);
const LejevsobTool = lazyPlain(() =>
  import("./lejevsob/LejevsobTool").then((m) => ({ default: m.LejevsobTool })),
);
const BarcodeTool = lazyPrefill(() =>
  import("./barcode/BarcodeTool").then((m) => ({ default: m.BarcodeTool })),
);
const XmlFormatTool = lazyPrefill(() =>
  import("./xmlformat/XmlFormatTool").then((m) => ({ default: m.XmlFormatTool })),
);
const YamlJsonTool = lazyPrefill(() =>
  import("./yamljson/YamlJsonTool").then((m) => ({ default: m.YamlJsonTool })),
);
const VcardTool = lazyPrefill(() =>
  import("./vcard/VcardTool").then((m) => ({ default: m.VcardTool })),
);
const MalingTool = lazyPrefill(() =>
  import("./maling/MalingTool").then((m) => ({ default: m.MalingTool })),
);
const GaeldTool = lazyPrefill(() =>
  import("./gaeld/GaeldTool").then((m) => ({ default: m.GaeldTool })),
);
const AeglosningTool = lazyPrefill(() =>
  import("./aeglosning/AeglosningTool").then((m) => ({
    default: m.AeglosningTool,
  })),
);
const ModeomkostningTool = lazyPrefill(() =>
  import("./modeomkostning/ModeomkostningTool").then((m) => ({
    default: m.ModeomkostningTool,
  })),
);
const TestdataTool = lazyPrefill(() =>
  import("./testdata/TestdataTool").then((m) => ({ default: m.TestdataTool })),
);
const BeslutningTool = lazyPrefill(() =>
  import("./beslutning/BeslutningTool").then((m) => ({
    default: m.BeslutningTool,
  })),
);
const IsbnTool = lazyPrefill(() =>
  import("./isbn/IsbnTool").then((m) => ({ default: m.IsbnTool })),
);
const BudgetTool = lazyPrefill(() =>
  import("./budget/BudgetTool").then((m) => ({ default: m.BudgetTool })),
);
const FliserTool = lazyPrefill(() =>
  import("./fliser/FliserTool").then((m) => ({ default: m.FliserTool })),
);
const ModstandTool = lazyPrefill(() =>
  import("./modstand/ModstandTool").then((m) => ({ default: m.ModstandTool })),
);
const PdfMergeTool = lazyPrefill(() =>
  import("./pdfmerge/PdfMergeTool").then((m) => ({ default: m.PdfMergeTool })),
);
const PdfSplitTool = lazyPrefill(() =>
  import("./pdfsplit/PdfSplitTool").then((m) => ({ default: m.PdfSplitTool })),
);
const HtmlFormatTool = lazyPrefill(() =>
  import("./htmlformat/HtmlFormatTool").then((m) => ({
    default: m.HtmlFormatTool,
  })),
);
const SqlFormatTool = lazyPrefill(() =>
  import("./sqlformat/SqlFormatTool").then((m) => ({ default: m.SqlFormatTool })),
);
const BetonTool = lazyPrefill(() =>
  import("./beton/BetonTool").then((m) => ({ default: m.BetonTool })),
);
const GardinTool = lazyPrefill(() =>
  import("./gardin/GardinTool").then((m) => ({ default: m.GardinTool })),
);
const FlyttekasserTool = lazyPrefill(() =>
  import("./flyttekasser/FlyttekasserTool").then((m) => ({
    default: m.FlyttekasserTool,
  })),
);
const RaadighedTool = lazyPrefill(() =>
  import("./raadighed/RaadighedTool").then((m) => ({ default: m.RaadighedTool })),
);
const SecretsantaTool = lazyPrefill(() =>
  import("./secretsanta/SecretsantaTool").then((m) => ({
    default: m.SecretsantaTool,
  })),
);
const HoldlodTool = lazyPrefill(() =>
  import("./holdlod/HoldlodTool").then((m) => ({ default: m.HoldlodTool })),
);
const BlodtypeTool = lazyPrefill(() =>
  import("./blodtype/BlodtypeTool").then((m) => ({ default: m.BlodtypeTool })),
);
const LejeforhojelseTool = lazyPrefill(() =>
  import("./lejeforhojelse/LejeforhojelseTool").then((m) => ({
    default: m.LejeforhojelseTool,
  })),
);
const FeriedageTool = lazyPrefill(() =>
  import("./feriedage/FeriedageTool").then((m) => ({ default: m.FeriedageTool })),
);
const AbcTool = lazyPrefill(() =>
  import("./abc/AbcTool").then((m) => ({ default: m.AbcTool })),
);
const EoqTool = lazyPrefill(() =>
  import("./eoq/EoqTool").then((m) => ({ default: m.EoqTool })),
);
const GenbestilTool = lazyPrefill(() =>
  import("./genbestil/GenbestilTool").then((m) => ({ default: m.GenbestilTool })),
);
const SikkerhedslagerTool = lazyPrefill(() =>
  import("./sikkerhedslager/SikkerhedslagerTool").then((m) => ({
    default: m.SikkerhedslagerTool,
  })),
);
const MinmaxTool = lazyPrefill(() =>
  import("./minmax/MinmaxTool").then((m) => ({ default: m.MinmaxTool })),
);
const PeriodiskTool = lazyPrefill(() =>
  import("./periodisk/PeriodiskTool").then((m) => ({ default: m.PeriodiskTool })),
);
const OeeTool = lazyPrefill(() =>
  import("./oee/OeeTool").then((m) => ({ default: m.OeeTool })),
);
const SmedTool = lazyPrefill(() =>
  import("./smed/SmedTool").then((m) => ({ default: m.SmedTool })),
);
const AmobegreberTool = lazyPlain(() =>
  import("./amobegreber/AmobegreberTool").then((m) => ({
    default: m.AmobegreberTool,
  })),
);
const RisikovurderingTool = lazyPlain(() =>
  import("./risikovurdering/RisikovurderingTool").then((m) => ({
    default: m.RisikovurderingTool,
  })),
);
const ApvTool = lazyPlain(() =>
  import("./apv/ApvTool").then((m) => ({ default: m.ApvTool })),
);
const AmrquizTool = lazyPlain(() =>
  import("./amrquiz/AmrquizTool").then((m) => ({ default: m.AmrquizTool })),
);
const NaervedTool = lazyPlain(() =>
  import("./naerved/NaervedTool").then((m) => ({ default: m.NaervedTool })),
);
const SikkerhedsrundeTool = lazyPlain(() =>
  import("./sikkerhedsrunde/SikkerhedsrundeTool").then((m) => ({
    default: m.SikkerhedsrundeTool,
  })),
);
const AmodroftelseTool = lazyPlain(() =>
  import("./amodroftelse/AmodroftelseTool").then((m) => ({
    default: m.AmodroftelseTool,
  })),
);
const LoeftTool = lazyPlain(() =>
  import("./loeft/LoeftTool").then((m) => ({ default: m.LoeftTool })),
);
const HealthSuiteTool = dynamic(
  () =>
    import("./HealthSuiteTool").then((m) => ({ default: m.HealthSuiteTool })),
  { loading: ToolLoading },
) as ComponentType<SuiteProps>;
const TimeSuiteTool = dynamic(
  () => import("./TimeSuiteTool").then((m) => ({ default: m.TimeSuiteTool })),
  { loading: ToolLoading },
) as ComponentType<SuiteProps>;
const ImageSuiteTool = dynamic(
  () =>
    import("./ImageSuiteTool").then((m) => ({ default: m.ImageSuiteTool })),
  { loading: ToolLoading },
) as ComponentType<{ initial?: string }>;
const GrowthSuiteTool = dynamic(
  () =>
    import("./GrowthSuiteTool").then((m) => ({ default: m.GrowthSuiteTool })),
  { loading: ToolLoading },
) as ComponentType<SuiteProps>;
const LanSuiteTool = dynamic(
  () => import("./LanSuiteTool").then((m) => ({ default: m.LanSuiteTool })),
  { loading: ToolLoading },
) as ComponentType<SuiteProps>;
const MomsSuiteTool = dynamic(
  () => import("./MomsSuiteTool").then((m) => ({ default: m.MomsSuiteTool })),
  { loading: ToolLoading },
) as ComponentType<SuiteProps>;
const AspectSuiteTool = dynamic(
  () =>
    import("./AspectSuiteTool").then((m) => ({ default: m.AspectSuiteTool })),
  { loading: ToolLoading },
) as ComponentType<SuiteProps>;
const SimpleTool = dynamic(
  () => import("./simple/SimpleTool").then((m) => ({ default: m.SimpleTool })),
  { loading: ToolLoading },
) as ComponentType<IdProps>;
const MathSuiteTool = dynamic(
  () =>
    import("./matematik/MathSuiteTool").then((m) => ({
      default: m.MathSuiteTool,
    })),
  // Client-only: avoids hydration mismatch with locale text and Cursor
  // browser tooling that injects data-cursor-ref into the live DOM.
  { loading: ToolLoading, ssr: false },
) as ComponentType<SuiteProps>;

export function BuiltinToolView({
  id,
  prefill,
}: {
  id: BuiltinToolId;
  prefill?: ToolPrefill;
}) {
  if (
    id === "matematik" ||
    id === "formelsamling" ||
    MATH_SUITE_IDS.has(id) ||
    id === "percentagechange" ||
    id === "percentageof"
  ) {
    const initial =
      id === "matematik"
        ? "lommeregner"
        : id === "percentagechange" || id === "percentageof"
          ? "procent"
          : id;
    const suitePrefill =
      id === "percentagechange" || id === "percentageof"
        ? {
            ...prefill,
            mode:
              id === "percentagechange"
                ? "change"
                : id === "percentageof"
                  ? "of"
                  : (prefill?.mode ?? "of"),
          }
        : prefill;
    return <MathSuiteTool prefill={suitePrefill} initial={initial} />;
  }

  switch (id) {
    case "lon":
      return <LonTool prefill={prefill} />;
    case "ladmeter":
      return <LadmeterTool prefill={prefill} />;
    case "countdown":
    case "stopur":
    case "pomodoro":
    case "arbejdstid":
    case "timeseddel":
    case "countdownhours":
    case "hoursminutes":
    case "workhours":
      return (
        <TimeSuiteTool
          prefill={prefill}
          initial={
            id === "stopur"
              ? "stopur"
              : id === "pomodoro"
                ? "pomodoro"
                : id === "arbejdstid" || id === "workhours"
                  ? "arbejdstid"
                  : id === "hoursminutes"
                    ? "hoursminutes"
                    : id === "timeseddel"
                      ? "timeseddel"
                      : "countdown"
          }
        />
      );
    case "moms":
    case "vatmargin":
      return (
        <MomsSuiteTool
          prefill={prefill}
          initial={id === "vatmargin" ? "vatmargin" : "moms"}
        />
      );
    case "password":
    case "passwordphrase":
    case "passwordstrength":
      return (
        <PasswordTool
          prefill={{
            ...prefill,
            mode:
              id === "passwordphrase"
                ? "phrase"
                : id === "passwordstrength"
                  ? "strength"
                  : (prefill?.mode ?? "generate"),
          }}
        />
      );
    case "enheder":
      return <EnhederTool prefill={prefill} />;
    case "dato":
      return <DatoTool prefill={prefill} />;
    case "barsel":
      return <BarselTool prefill={prefill} />;
    case "valuta":
      return <ValutaTool />;
    case "vejr":
      return <VejrTool />;
    case "indkob":
      return <IndkobTool />;
    case "todo":
      return <TodoTool />;
    case "noter":
      return <NoterTool />;
    case "qrscan":
      return <QrScanTool />;
    case "paamindelser":
      return <PaamindelserTool />;
    case "qr":
    case "wifiqr":
      return (
        <QrTool
          prefill={{
            ...prefill,
            mode: id === "wifiqr" ? "wifi" : (prefill?.mode ?? "text"),
          }}
        />
      );
    case "json":
    case "jsonminify":
      return (
        <JsonTool
          prefill={{
            ...prefill,
            ...(id === "jsonminify" ? { mode: "minify" } : null),
          }}
        />
      );
    case "text":
      return <TextTool prefill={prefill} />;
    case "color":
    case "colorhexrgb":
      return <ColorTool prefill={prefill} />;
    case "uuid":
      return <UuidTool prefill={prefill} />;
    case "timestamp":
      return <TimestampTool prefill={prefill} />;
    case "kilometerpenge":
      return <KilometerpengeTool prefill={prefill} />;
    case "braendstof":
    case "fuelcost":
      return <BraendstofTool prefill={prefill} />;
    case "feriepenge":
      return <FeriepengeTool prefill={prefill} />;
    case "encode":
      return <EncodeTool prefill={prefill} />;
    case "lan":
    case "loanextra":
      return (
        <LanSuiteTool
          prefill={prefill}
          initial={id === "loanextra" ? "loanextra" : "payment"}
        />
      );
    case "hash":
      return <HashTool prefill={prefill} />;
    case "diff":
      return <DiffTool prefill={prefill} />;
    case "termin":
      return <TerminTool prefill={prefill} />;
    case "avance":
      return <AvanceTool prefill={prefill} />;
    case "jwt":
    case "jwtpayload":
      return <JwtTool prefill={prefill} />;
    case "cron":
      return <CronTool prefill={prefill} />;
    case "cidr":
      return <CidrTool prefill={prefill} />;
    case "alder":
    case "ageondate":
      return <AlderTool prefill={prefill} />;
    case "bmi":
    case "idealweight":
    case "bodyfat":
    case "calorie":
    case "water":
    case "pace":
      return (
        <HealthSuiteTool
          prefill={prefill}
          initial={
            id === "idealweight"
              ? "idealweight"
              : id === "bodyfat"
                ? "bodyfat"
                : id === "calorie"
                  ? "calorie"
                  : id === "water"
                    ? "water"
                    : id === "pace"
                      ? "pace"
                      : "bmi"
          }
        />
      );
    case "tip":
    case "tiponbill":
      return <TipTool prefill={prefill} />;
    case "opsparing":
    case "compound":
    case "ruleof72":
    case "cagr":
      return (
        <GrowthSuiteTool
          prefill={prefill}
          initial={
            id === "compound"
              ? "compound"
              : id === "ruleof72"
                ? "ruleof72"
                : id === "cagr"
                  ? "cagr"
                  : "opsparing"
          }
        />
      );
    case "inflation":
      return <InflationTool prefill={prefill} />;
    case "enhedspris":
      return <EnhedsprisTool prefill={prefill} />;
    case "unitpricebulk":
      return <SimpleTool id="unitpricebulk" prefill={prefill} />;
    case "ugenummer":
      return <UgenummerTool prefill={prefill} />;
    case "aspect":
    case "aspectfit":
      return (
        <AspectSuiteTool
          prefill={prefill}
          initial={id === "aspectfit" ? "aspectfit" : "aspect"}
        />
      );
    case "slug":
      return <SlugTool prefill={prefill} />;
    case "breakeven":
      return <BreakevenTool prefill={prefill} />;
    case "contrast":
      return <ContrastTool prefill={prefill} />;
    case "crop":
    case "resize":
    case "imgcompress":
    case "imgconvert":
    case "imagerotate":
    case "annotate":
    case "exifstrip":
    case "bgremove":
    case "bgblur":
      return (
        <ImageSuiteTool
          initial={
            id === "crop"
              ? "crop"
              : id === "resize"
                ? "resize"
                : id === "imgconvert"
                  ? "convert"
                  : id === "imagerotate"
                    ? "rotate"
                    : id === "annotate"
                      ? "annotate"
                      : id === "exifstrip"
                        ? "exifstrip"
                        : id === "bgremove"
                          ? "bgremove"
                          : id === "bgblur"
                            ? "bgblur"
                            : "compress"
          }
        />
      );
    case "vidcompress":
      return <VideoCompressTool />;
    case "regex":
      return <RegexTool prefill={prefill} />;
    case "myip":
      return <MyIpTool />;
    case "markdown":
      return <MarkdownTool prefill={prefill} />;
    case "worldclock":
    case "timezonemeet":
      return <WorldClockTool />;
    case "pdf":
      return <PdfTool />;
    case "speedtest":
      return <SpeedTool />;
    case "palette":
      return <PaletteTool prefill={prefill} />;
    case "imgbase64":
      return <ImgBase64Tool />;
    case "codeshot":
      return <CodeShotTool prefill={prefill} />;
    case "ua":
      return <UaTool />;
    case "mime":
      return <MimeTool />;
    case "spinwheel":
      return <SpinWheelTool />;
    case "dice":
      return <DiceTool prefill={prefill} />;
    case "coinflip":
      return <CoinFlipTool />;
    case "snake":
      return <SnakeTool />;
    case "runavoid":
      return <RunAvoidTool />;
    case "dopamin":
      return <DopaminTool />;
    case "puzzles":
      return <PuzzlesTool />;
    case "arcade":
      return <ArcadeTool />;
    case "boxfit":
      return <BoxfitTool />;
    case "currencyapprox":
      return <CurrencyApproxTool prefill={prefill} />;
    case "periodesystem":
      return <PeriodesystemTool prefill={prefill} />;
    case "metronome":
      return <MetronomeTool />;
    case "ocr":
      return <OcrTool />;
    case "molekyle":
      return <MolekyleTool />;
    case "solsystem":
      return <SolsystemTool />;
    case "anatomi":
      return <AnatomiTool />;
    case "farvelab":
      return <FarvelabTool />;
    case "synth":
      return <SynthTool />;
    case "tidslinje":
      return <TidslinjeTool />;
    case "sprogtrae":
      return <SprogtraeTool />;
    case "kredslob":
      return <KredslobTool />;
    case "regexlab":
      return <RegexlabTool />;
    case "partikler":
      return <PartiklerTool />;
    case "boligokonomi":
      return <BoligokonomiTool />;
    case "klima":
      return <KlimaTool />;
    case "postnr":
      return <PostnrTool prefill={prefill} />;
    case "unnr":
      return <UnnrTool prefill={prefill} />;
    case "havekalender":
      return <HavekalenderTool />;
    case "typografi":
      return <TypografiTool />;
    case "opfindelser":
      return <OpfindelserTool />;
    case "stjernekort":
      return <StjernekortTool />;
    case "tektonik":
      return <TektonikTool />;
    case "biomer":
      return <BiomerTool />;
    case "verdensatlas":
      return <VerdensatlasTool prefill={prefill} />;
    case "ernaring":
      return <ErnaringTool />;
    case "smagshjul":
      return <SmagshjulTool />;
    case "kokkenkemi":
      return <KokkenkemiTool />;
    case "akkorder":
      return <AkkorderTool />;
    case "modular":
      return <ModularTool />;
    case "sqlplay":
      return <SqlplayTool />;
    case "csslab":
      return <CsslabTool />;
    case "dkinfra":
      return <DkinfraTool />;
    case "ferieplan":
      return <FerieplanTool />;
    case "affald":
      return <AffaldTool prefill={prefill} />;
    case "skriftatlas":
      return <SkriftatlasTool />;
    case "optik":
      return <OptikTool />;
    case "skak":
      return <SkakTool />;
    case "wordcount":
      return <TextTool prefill={prefill} />;
    case "doctopdf":
      return <DocToPdfTool />;
    case "meme":
      return <MemeTool />;
    case "gifmaker":
      return <GifMakerTool />;
    case "csvexcel":
      return <CsvExcelTool prefill={prefill} />;
    case "pdfclean":
      return <PdfCleanTool prefill={prefill} />;
    case "skriv":
      return <SkrivTool />;
    case "ark":
      return <ArkTool />;
    case "dias":
      return <DiasTool />;
    case "ics":
      return <IcsTool />;
    case "faktura":
      return <FakturaTool />;
    case "underskrift":
      return <UnderskriftTool />;
    case "helligdage":
      return <HelligdageTool prefill={prefill} />;
    case "pakkeliste":
    case "checklistscore":
      return <PakkelisteTool />;
    case "lejevsob":
      return <LejevsobTool />;
    case "barcode":
      return <BarcodeTool prefill={prefill} />;
    case "xmlformat":
      return <XmlFormatTool prefill={prefill} />;
    case "yamljson":
      return <YamlJsonTool prefill={prefill} />;
    case "vcard":
      return <VcardTool prefill={prefill} />;
    case "maling":
      return <MalingTool prefill={prefill} />;
    case "gaeld":
      return <GaeldTool prefill={prefill} />;
    case "aeglosning":
      return <AeglosningTool prefill={prefill} />;
    case "modeomkostning":
      return <ModeomkostningTool prefill={prefill} />;
    case "testdata":
      return <TestdataTool prefill={prefill} />;
    case "beslutning":
      return <BeslutningTool prefill={prefill} />;
    case "isbn":
      return <IsbnTool prefill={prefill} />;
    case "budget":
      return <BudgetTool />;
    case "fliser":
      return <FliserTool prefill={prefill} />;
    case "modstand":
      return <ModstandTool prefill={prefill} />;
    case "pdfmerge":
      return <PdfMergeTool prefill={prefill} />;
    case "pdfsplit":
      return <PdfSplitTool prefill={prefill} />;
    case "htmlformat":
      return <HtmlFormatTool prefill={prefill} />;
    case "sqlformat":
      return <SqlFormatTool prefill={prefill} />;
    case "beton":
      return <BetonTool prefill={prefill} />;
    case "gardin":
      return <GardinTool prefill={prefill} />;
    case "flyttekasser":
      return <FlyttekasserTool prefill={prefill} />;
    case "raadighed":
      return <RaadighedTool prefill={prefill} />;
    case "secretsanta":
      return <SecretsantaTool prefill={prefill} />;
    case "holdlod":
      return <HoldlodTool prefill={prefill} />;
    case "blodtype":
      return <BlodtypeTool prefill={prefill} />;
    case "lejeforhojelse":
      return <LejeforhojelseTool prefill={prefill} />;
    case "feriedage":
      return <FeriedageTool prefill={prefill} />;
    case "abc":
      return <AbcTool prefill={prefill} />;
    case "eoq":
      return <EoqTool prefill={prefill} />;
    case "genbestil":
      return <GenbestilTool prefill={prefill} />;
    case "sikkerhedslager":
      return <SikkerhedslagerTool prefill={prefill} />;
    case "minmax":
      return <MinmaxTool prefill={prefill} />;
    case "periodisk":
      return <PeriodiskTool prefill={prefill} />;
    case "oee":
      return <OeeTool prefill={prefill} />;
    case "smed":
      return <SmedTool prefill={prefill} />;
    case "amobegreber":
      return <AmobegreberTool />;
    case "risikovurdering":
      return <RisikovurderingTool />;
    case "apv":
      return <ApvTool />;
    case "amrquiz":
      return <AmrquizTool />;
    case "naerved":
      return <NaervedTool />;
    case "sikkerhedsrunde":
      return <SikkerhedsrundeTool />;
    case "amodroftelse":
      return <AmodroftelseTool />;
    case "loeft":
      return <LoeftTool />;
    case "atregler":
      return <AtreglerTool />;
    case "overenskomst":
      return <OverenskomstTool />;
    // Overlaps: route weaker duplicates into stronger tools.
    case "csvjson":
      return <CsvExcelTool prefill={prefill} />;
    case "datasize":
      return <EnhederTool forcedCategory="data" prefill={prefill} />;
    case "temperature":
      return <EnhederTool forcedCategory="temperature" prefill={prefill} />;
    case "speedconvert":
      return <EnhederTool forcedCategory="speed" prefill={prefill} />;
    case "lengthconvert":
      return <EnhederTool forcedCategory="length" prefill={prefill} />;
    case "weightconvert":
      return <EnhederTool forcedCategory="weight" prefill={prefill} />;
    case "tippercent":
    case "invoicesplit":
      return <TipTool prefill={prefill} />;
    case "adddays":
      return <DatoTool prefill={prefill} />;
    case "businessdays":
      return <DatoTool prefill={{ ...prefill, business: "1" }} />;
    case "cases":
    case "wordfreq":
    case "readingtime":
    case "findreplace":
    case "sortlines":
    case "dedupe":
    case "textreverse":
    case "textstats":
    case "linecounter":
    case "listnumber":
      return <TextTool prefill={prefill} />;
    default:
      if ((SIMPLE_TOOL_IDS as readonly string[]).includes(id)) {
        return <SimpleTool id={id} prefill={prefill} />;
      }
      return null;
  }
}
