import { useEffect, useState } from "react";

/** Opt in per scene. CSS owns the timeline; scrolling never re-renders React. */
export function useAdaptiveScrollMotion() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (!window.CSS?.supports("animation-timeline: view()")) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const data = matchMedia("(prefers-reduced-data: reduce)");
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: EventTarget & { saveData?: boolean };
    };
    function update() {
      setEnabled(motion.matches && !data.matches && !device.connection?.saveData &&
        (device.deviceMemory ?? 8) > 2 && (device.hardwareConcurrency || 4) > 2);
    }
    update();
    motion.addEventListener("change", update);
    data.addEventListener("change", update);
    device.connection?.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      data.removeEventListener("change", update);
      device.connection?.removeEventListener("change", update);
    };
  }, []);
  return enabled;
}
