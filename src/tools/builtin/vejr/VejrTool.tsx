"use client";

import { useState } from "react";
import { Field, KitInput, primaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";

type Place = { name: string; latitude: number; longitude: number };

export function VejrTool() {
  const { locale } = useLanguage();
  const da = locale === "da";
  const [query, setQuery] = useState(da ? "København" : "Copenhagen");
  const [place, setPlace] = useState<Place | null>(null);
  const [temp, setTemp] = useState<number | null>(null);
  const [wind, setWind] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookup() {
    setLoading(true);
    setError("");
    try {
      if (!navigator.onLine) throw new Error("offline");
      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=${da ? "da" : "en"}`,
      );
      if (!geo.ok) throw new Error("geo");
      const geoData = (await geo.json()) as {
        results?: { name: string; latitude: number; longitude: number }[];
      };
      const hit = geoData.results?.[0];
      if (!hit) throw new Error("place");
      const weather = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${hit.latitude}&longitude=${hit.longitude}&current=temperature_2m,wind_speed_10m`,
      );
      if (!weather.ok) throw new Error("weather");
      const weatherData = (await weather.json()) as {
        current?: { temperature_2m?: number; wind_speed_10m?: number };
      };
      setPlace(hit);
      setTemp(weatherData.current?.temperature_2m ?? null);
      setWind(weatherData.current?.wind_speed_10m ?? null);
    } catch {
      setPlace(null);
      setTemp(null);
      setError(
        da
          ? "Vejret kunne ikke hentes. Tjek bynavn og netforbindelse."
          : "Weather could not be fetched. Check the place name and your connection.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <p className="text-sm text-muted">
        {da
          ? "Aktuelle tal fra Open-Meteo. Det er ikke en officiel DMI-udsigt. Tjek DMI ved varsler."
          : "Current figures from Open-Meteo. This is not an official DMI forecast. Check DMI for warnings."}
      </p>
      <Field label={da ? "By eller sted" : "City or place"}>
        <KitInput
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </Field>
      <button
        type="button"
        className={primaryBtnClass}
        onClick={() => void lookup()}
        disabled={loading}
      >
        {loading ? (da ? "Henter…" : "Loading…") : da ? "Hent vejr" : "Get weather"}
      </button>
      {error ? <p className="text-sm text-foreground">{error}</p> : null}
      {place && temp !== null ? (
        <div className="rounded-[12px] border border-border bg-surface px-4 py-4">
          <p className="text-sm text-muted">{place.name}</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">{temp} °C</p>
          {wind !== null ? (
            <p className="mt-2 text-sm text-muted">
              {da ? "Vind" : "Wind"}: {wind} km/t
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
