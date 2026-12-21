import { useEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";
import {
  GeoIntelligenceLocationField,
  type GeoIntelligenceLocationSelection,
} from "@/components/site/GeoIntelligenceLocationField";

export function useNativePortfolioVisitorLocation(
  root: RefObject<HTMLDivElement | null>,
  id: string,
  variant: "dark" | "light" = "dark",
) {
  const { location } = useGeoLocation();
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const [selection, setSelection] = useState<GeoIntelligenceLocationSelection | null>();
  const current = selection === undefined && location
    ? { ...location, source: location.source === "gps" ? "ibge" as const : location.source }
    : selection;

  // The native form reads this when it builds a draft; changing GEO must not
  // remount its listeners, reset answers, or overwrite an edited review.
  const read = useRef<GeoIntelligenceLocationSelection | null>(null);
  read.current = current?.id ? current : null;
  useEffect(() => {
    setSlot(root.current?.querySelector<HTMLElement>("[data-visitor-location]") ?? null);
  }, [root]);

  const field = slot && createPortal(
    <GeoIntelligenceLocationField
      id={id}
      label="Sua cidade e UF (opcional)"
      variant={variant}
      city={current?.city ?? ""}
      state={current?.state ?? ""}
      municipalityIbgeId={current?.id ?? null}
      locationSource={current?.source ?? ""}
      onChange={setSelection}
    />,
    slot,
  );

  return { field, read };
}
