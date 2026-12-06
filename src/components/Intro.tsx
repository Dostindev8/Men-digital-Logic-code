import { useCallback, useEffect, useRef, useState } from "react";

import {
  BRAND_LOGO,
  BRAND_LOGO_FALLBACK,
  INTRO_MAX_MS,
  INTRO_MIN_MS,
} from "../config";
import { INTRO_PRELOAD_IMAGES } from "../data/menu";
import { useReducedMotion } from "../hooks/useReducedMotion";

const SESSION_KEY = "buen-sabor-intro-seen";
const MAX_PARTICLES = 40;

function shouldSkip(): boolean {
  if (typeof window === "undefined") return true;
  if (new URLSearchParams(window.location.search).get("intro") === "0") return true;
  try {
    if (sessionStorage.getItem(SESSION_KEY) === "1") return true;
  } catch {
    // ignore
  }
  return false;
}

function preloadAsset(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

async function preloadCritical(onProgress: (pct: number) => void): Promise<void> {
  const assets = [
    BRAND_LOGO,
    BRAND_LOGO_FALLBACK,
    "/assets/food/hero-plate.webp",
    ...INTRO_PRELOAD_IMAGES,
  ];
  const unique = [...new Set(assets)];
  let done = 0;
  await Promise.all(
    unique.map(async (src) => {
      await preloadAsset(src);
      done += 1;
      onProgress(Math.round((done / unique.length) * 100));
    }),
  );
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  gold: boolean;
  a: number;
}

function IntroParticles({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = (): void => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = Array.from({ length: MAX_PARTICLES }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.35,
      gold: Math.random() > 0.45,
      a: 0.25 + Math.random() * 0.45,
    }));

    const tick = (): void => {
      if (!running) return;
      if (document.hidden) {
        raf = requestAnimationFrame(tick);
        return;
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) p.y = window.innerHeight + 8;
        if (p.x < -8) p.x = window.innerWidth + 8;
        if (p.x > window.innerWidth + 8) p.x = -8;
        ctx.beginPath();
        ctx.fillStyle = p.gold
          ? `rgba(245, 183, 0, ${p.a})`
          : `rgba(11, 31, 75, ${p.a * 0.7})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const onVis = (): void => {
      /* pause handled via document.hidden in tick */
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}

interface IntroProps {
  onDone: () => void;
}

export function Intro({ onDone }: IntroProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldSkip());
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logoSrc, setLogoSrc] = useState(BRAND_LOGO);
  const finishedRef = useRef(false);
  const minReadyRef = useRef(false);
  const assetsReadyRef = useRef(false);

  const finish = useCallback((): void => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setExiting(true);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
    window.setTimeout(() => {
      setVisible(false);
      onDone();
    }, reducedMotion ? 120 : 400);
  }, [onDone, reducedMotion]);

  const tryFinish = useCallback((): void => {
    if (minReadyRef.current && assetsReadyRef.current) finish();
  }, [finish]);

  useEffect(() => {
    if (!visible) {
      onDone();
      return;
    }

    const minTimer = window.setTimeout(() => {
      minReadyRef.current = true;
      tryFinish();
    }, INTRO_MIN_MS);

    const maxTimer = window.setTimeout(() => {
      assetsReadyRef.current = true;
      minReadyRef.current = true;
      setProgress(100);
      finish();
    }, INTRO_MAX_MS);

    void preloadCritical((pct) => {
      setProgress(pct);
      if (pct >= 100) {
        assetsReadyRef.current = true;
        tryFinish();
      }
    }).then(() => {
      assetsReadyRef.current = true;
      setProgress(100);
      tryFinish();
    });

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  const words = ["Bienvenido", "a", "Buen", "Sabor"];

  return (
    <div
      role="region"
      aria-label="Pantalla de bienvenida"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white overflow-hidden transition-[opacity,clip-path] duration-400 ${
        exiting ? "opacity-0" : "opacity-100"
      }`}
      style={{
        pointerEvents: "all",
        clipPath: exiting ? "inset(0 0 100% 0)" : "inset(0 0 0 0)",
      }}
    >
      {!reducedMotion && <IntroParticles active={!exiting} />}

      <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-lg">
        <div
          className="relative mb-8"
          style={{
            animation: reducedMotion
              ? "none"
              : "intro-logo-pop 1.1s cubic-bezier(0.22,1,0.36,1) both",
          }}
        >
          <img
            src={logoSrc}
            alt=""
            width={168}
            height={168}
            className="object-contain w-40 h-40 sm:w-44 sm:h-44 drop-shadow-[0_12px_40px_rgba(245,183,0,0.28)]"
            onError={() => setLogoSrc(BRAND_LOGO_FALLBACK)}
          />
          {!reducedMotion && (
            <span
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
              aria-hidden="true"
            >
              <span className="absolute -inset-y-4 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-gold-300/50 to-transparent animate-[intro-shine_1.6s_ease_0.4s_both]" />
            </span>
          )}
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 mb-3 flex flex-wrap justify-center gap-x-2">
          {words.map((word, i) => (
            <span
              key={word}
              style={{
                animation: reducedMotion
                  ? "none"
                  : `intro-word 0.5s ease ${0.55 + i * 0.06}s both`,
              }}
            >
              {word}
            </span>
          ))}
        </h2>

        <p
          className="font-display italic text-lg sm:text-xl text-gold-500 mb-10"
          style={{
            animation: reducedMotion
              ? "none"
              : "intro-word 0.5s ease 0.85s both",
          }}
        >
          Sabor dominicano auténtico en cada plato
        </p>

        {/* Chef-hat fill loading */}
        <div className="w-full max-w-xs space-y-3" aria-live="polite">
          <p className="sr-only">Preparando tu menú… {progress}%</p>
          <p className="text-sm text-ink-muted" aria-hidden="true">
            Preparando tu menú…
          </p>
          <div className="relative mx-auto w-16 h-16">
            <img
              src={logoSrc}
              alt=""
              className="absolute inset-0 w-full h-full object-contain opacity-25"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: `inset(${100 - progress}% 0 0 0)`,
              }}
            >
              <img
                src={logoSrc}
                alt=""
                className="w-full h-full object-contain [filter:sepia(1)_saturate(4)_hue-rotate(5deg)]"
                aria-hidden="true"
              />
            </div>
          </div>
          <div
            className="h-1.5 rounded-full bg-navy-900/10 overflow-hidden"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label="Carga del menú"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-navy-900 to-gold-500 transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs font-medium text-navy-900 tabular-nums">{progress}%</p>
        </div>

        <button
          type="button"
          onClick={finish}
          className="mt-10 text-ink-muted text-sm underline underline-offset-4 hover:text-navy-900 transition-colors min-h-11 px-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-500"
        >
          Saltar intro
        </button>
      </div>

      <style>{`
        @keyframes intro-logo-pop {
          from { opacity: 0; transform: scale(0.92); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes intro-word {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes intro-shine {
          from { transform: translateX(-120%) rotate(12deg); opacity: 0; }
          30% { opacity: 1; }
          to { transform: translateX(220%) rotate(12deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
