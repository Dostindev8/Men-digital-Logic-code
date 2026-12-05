import { useMemo } from "react";

interface NavigatorExtended extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;

  // prefers-reduced-motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  // Save-data
  const nav = navigator as NavigatorExtended;
  if (nav.connection?.saveData === true) return false;

  // Low-memory devices (<=2 GB)
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return false;

  // Low-CPU devices (<=2 logical processors)
  if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 2) return false;

  // Check for WebGL support
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl2") ?? canvas.getContext("webgl") ?? canvas.getContext("experimental-webgl");
    return ctx !== null;
  } catch {
    return false;
  }
}

export function useWebGLSupport(): boolean {
  // Stable value – device capabilities don't change mid-session.
  return useMemo(() => checkWebGLSupport(), []);
}
