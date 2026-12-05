import { useEffect, useRef } from "react";

import { useReducedMotion } from "../hooks/useReducedMotion";
import { useTheme } from "../state/ThemeProvider";

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  driftPhase: number;
  opacity: number;
}

const FLAKE_COUNT = 60;

function createFlake(width: number, height: number): Flake {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    r: 1.5 + Math.random() * 3,
    speed: 0.5 + Math.random() * 1.2,
    drift: 0.3 + Math.random() * 0.5,
    driftPhase: Math.random() * Math.PI * 2,
    opacity: 0.3 + Math.random() * 0.5,
  };
}

export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const { christmasOn } = useTheme();

  useEffect(() => {
    if (reducedMotion || !christmasOn) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rawCtx = canvas.getContext("2d");
    if (!rawCtx) return;
    // Capture in a non-nullable typed variable so closures see the narrowed type
    const ctx: CanvasRenderingContext2D = rawCtx;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const flakes: Flake[] = Array.from({ length: FLAKE_COUNT }, () =>
      createFlake(width, height),
    );

    let rafId = 0;
    let frame = 0;

    const handleResize = (): void => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    function animate(): void {
      ctx.clearRect(0, 0, width, height);
      frame++;

      for (const flake of flakes) {
        flake.y += flake.speed;
        flake.x += Math.sin(flake.driftPhase + frame * 0.01) * flake.drift;

        if (flake.y > height + flake.r) {
          flake.y = -flake.r;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + flake.r) flake.x = -flake.r;
        if (flake.x < -flake.r) flake.x = width + flake.r;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 249, 250, ${flake.opacity})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [reducedMotion, christmasOn]);

  if (reducedMotion || !christmasOn) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
      style={{ opacity: 0.6 }}
    />
  );
}
