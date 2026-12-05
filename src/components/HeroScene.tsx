import { useEffect, useRef } from "react";

import { useWebGLSupport } from "../hooks/useWebGLSupport";
import type { ChristmasScene } from "../lib/three/ChristmasScene";

interface HeroSceneProps {
  className?: string;
}

export function HeroScene({ className }: HeroSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ChristmasScene | null>(null);
  const webglOk = useWebGLSupport();

  useEffect(() => {
    if (!webglOk || !canvasRef.current) return;

    const canvas = canvasRef.current;
    let mounted = true;

    void (async () => {
      const { ChristmasScene: SceneClass } = await import("../lib/three/ChristmasScene");
      if (!mounted || !canvas) return;
      const scene = new SceneClass(canvas);
      sceneRef.current = scene;
      scene.start();
    })();

    const handleResize = (): void => {
      sceneRef.current?.resize();
    };
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      mounted = false;
      sceneRef.current?.stop();
      sceneRef.current?.dispose();
      sceneRef.current = null;
      window.removeEventListener("resize", handleResize);
    };
  }, [webglOk]);

  if (!webglOk) return null;

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
}
