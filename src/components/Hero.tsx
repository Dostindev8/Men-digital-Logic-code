import { useCallback, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

import { BRAND_LOGO, BUSINESS } from "../config";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useTheme } from "../state/ThemeProvider";
import { HeroScene } from "./HeroScene";
import { TrustBar } from "./TrustBar";

export function Hero() {
  const { christmasOn } = useTheme();
  const reducedMotion = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const plateRef = useRef<HTMLDivElement>(null);

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 180, damping: 18 });
  const springY = useSpring(rotY, { stiffness: 180, damping: 18 });

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>): void => {
      if (!finePointer || reducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rotY.set(x * 6);
      rotX.set(-y * 6);
    },
    [finePointer, reducedMotion, rotX, rotY],
  );

  const onLeave = useCallback((): void => {
    rotX.set(0);
    rotY.set(0);
  }, [rotX, rotY]);

  return (
    <section
      id="inicio"
      aria-label="Bienvenida"
      className="relative overflow-hidden bg-surface"
    >
      {/* Soft atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 70% 40%, rgba(245,183,0,0.12), transparent 60%), radial-gradient(ellipse 50% 40% at 15% 80%, rgba(46,125,50,0.08), transparent 55%)",
        }}
      />

      {/* Keep existing Three.js snow/scene behind (lazy WebGL) */}
      <div className="absolute inset-0 z-[1] opacity-40 pointer-events-none" aria-hidden="true">
        <HeroScene className="w-full h-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-10 pb-8 sm:pt-14 sm:pb-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Copy */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {christmasOn && (
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 text-navy-900 text-xs font-semibold px-3 py-1.5 mb-4 shadow-[var(--shadow-gold-sm)]"
              >
                <span aria-hidden="true">★</span> Menú Navideño Especial
              </motion.span>
            )}

            <motion.p
              className="text-ink-muted text-sm font-medium tracking-wide mb-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Bienvenido a
            </motion.p>

            <motion.h2
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-900 leading-[1.1] mb-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
            >
              {BUSINESS.shortName}
            </motion.h2>

            <motion.p
              className="font-display italic text-lg sm:text-xl text-ink-muted max-w-md mx-auto lg:mx-0 mb-8"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
            >
              Sabor dominicano auténtico en cada plato.
              {christmasOn && (
                <>
                  {" "}
                  Esta <span className="text-berry font-semibold not-italic">Navidad</span>,
                  celebra con nosotros.
                </>
              )}
            </motion.p>

            <motion.a
              href="#menu"
              className="btn-gold inline-flex"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.38 }}
            >
              <span aria-hidden="true">🍴</span>
              Ver Menú
              <span aria-hidden="true">›</span>
            </motion.a>
          </div>

          {/* Plate with Christmas badge */}
          <div className="relative order-1 lg:order-2 flex justify-center">
            <motion.div
              ref={plateRef}
              className="relative w-full max-w-md aspect-square"
              style={{
                rotateX: springX,
                rotateY: springY,
                transformStyle: "preserve-3d",
                perspective: 800,
              }}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
            >
              <img
                src="/assets/food/hero-plate.webp"
                alt="Plato criollo de Buen Sabor: moro, pollo y tostones"
                width={640}
                height={640}
                fetchPriority="high"
                className="w-full h-full object-cover rounded-[var(--radius-28)] shadow-[var(--shadow-md)] border border-white/80"
              />

              {christmasOn && (
                <div
                  className="absolute -bottom-3 -left-2 sm:bottom-4 sm:-left-4 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-navy-900 text-center flex flex-col items-center justify-center shadow-[var(--shadow-md)] border-4 border-gold-500"
                  aria-hidden="true"
                >
                  <span className="text-lg">🎄</span>
                  <span className="font-display text-gold-400 text-xs leading-tight px-2">
                    Especiales
                    <br />
                    Navideños
                  </span>
                </div>
              )}

              <img
                src={BRAND_LOGO}
                alt=""
                className="absolute top-3 right-3 w-14 h-14 object-contain drop-shadow-md"
                aria-hidden="true"
              />
            </motion.div>
          </div>
        </div>

        <div className="mt-12 sm:mt-14">
          <TrustBar />
        </div>
      </div>
    </section>
  );
}
