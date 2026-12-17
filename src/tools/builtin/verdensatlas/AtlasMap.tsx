"use client";

import { useEffect, useRef } from "react";
import {
  COUNTRIES,
  mapZoomForCountry,
  type Country,
} from "./countries";

type Props = {
  countries: Country[];
  selectedId: string;
  onSelect: (id: string) => void;
  da: boolean;
};

export function AtlasMap({ countries, selectedId, onSelect, da }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<{
    map: import("leaflet").Map;
    layer: import("leaflet").LayerGroup;
    L: typeof import("leaflet");
  } | null>(null);
  const propsRef = useRef({ countries, selectedId, onSelect, da });
  propsRef.current = { countries, selectedId, onSelect, da };
  const lastFocusRef = useRef<string | null>(null);

  function paint() {
    const ctx = mapRef.current;
    if (!ctx) return;
    const { map, layer, L } = ctx;
    const {
      countries: filtered,
      selectedId: sel,
      onSelect: pick,
      da: isDa,
    } = propsRef.current;

    layer.clearLayers();
    const visible = new Set(filtered.map((c) => c.id));

    for (const c of COUNTRIES) {
      const active = c.id === sel;
      const inFilter = visible.has(c.id);
      const marker = L.circleMarker([c.lat, c.lon], {
        radius: active ? 9 : 5,
        color: active ? "#1e3a5f" : "#2f5f8a",
        weight: active ? 2.5 : 1.25,
        fillColor: active ? "#3d8bfd" : "#6ba3d4",
        fillOpacity: !inFilter ? 0.12 : active ? 1 : 0.78,
        opacity: !inFilter ? 0.25 : 1,
        className: "atlas-country-dot",
      });
      marker.bindTooltip(isDa ? c.nameDa : c.nameEn, {
        sticky: true,
        direction: "top",
        opacity: 0.95,
      });
      marker.on("click", () => pick(c.id));
      marker.addTo(layer);
    }

    if (lastFocusRef.current !== sel) {
      const target = COUNTRIES.find((c) => c.id === sel);
      if (target) {
        map.flyTo([target.lat, target.lon], mapZoomForCountry(target), {
          duration: 0.65,
        });
        lastFocusRef.current = sel;
      }
    }
  }

  useEffect(() => {
    let cancelled = false;
    const el = containerRef.current;
    if (!el) return;

    let wheelBlock: ((e: WheelEvent) => void) | null = null;

    (async () => {
      const L = await import("leaflet");
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !containerRef.current) return;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;

      const map = L.map(containerRef.current, {
        scrollWheelZoom: true,
        worldCopyJump: true,
        minZoom: 1,
        maxZoom: 10,
        zoomControl: true,
        attributionControl: true,
      }).setView([20, 10], 2);

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
        {
          maxZoom: 18,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        },
      ).addTo(map);

      const container = map.getContainer();
      wheelBlock = (e: WheelEvent) => {
        e.preventDefault();
      };
      container.addEventListener("wheel", wheelBlock, { passive: false });

      const layer = L.layerGroup().addTo(map);
      mapRef.current = { map, layer, L };

      requestAnimationFrame(() => {
        map.invalidateSize();
        paint();
      });
    })();

    return () => {
      cancelled = true;
      if (wheelBlock && mapRef.current) {
        mapRef.current.map
          .getContainer()
          .removeEventListener("wheel", wheelBlock);
      }
      mapRef.current?.map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    paint();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countries, selectedId, da]);

  return (
    <div className="overflow-hidden rounded-[12px] border border-border shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      <div
        ref={containerRef}
        className="kit-map-frame-tall atlas-map-frame"
        role="img"
        aria-label={da ? "Verdenskort" : "World map"}
      />
      <p className="border-t border-border bg-surface px-3 py-1.5 text-[11px] leading-snug text-muted">
        {da
          ? "Kort: OpenStreetMap / CARTO. Tryk på et punkt for at åbne landet. Zoom med knapper eller hjul."
          : "Map: OpenStreetMap / CARTO. Tap a point to open a country. Zoom with controls or the wheel."}
      </p>
    </div>
  );
}
