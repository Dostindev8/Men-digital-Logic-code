import { motion } from "motion/react";

import { BUSINESS } from "../config";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useTheme } from "../state/ThemeProvider";
import { HeroScene } from "./HeroScene";

const FLOAT_ITEMS = [
  { src: "/assets/food/tamales.webp", alt: "Pasteles en hoja", style: { top: "12%", left: "5%", width: 90, rotate: -8 } },
  { src: "/assets/food/picadera.webp", alt: "Picadera criolla", style: { top: "55%", left: "2%", width: 80, rotate: 10 } },
  { src: "/assets/food/cafe-croissant.webp", alt: "Café y croissant", style: { top: "15%", right: "4%", width: 85, rotate: 7 } },
  { src: "/assets/food/postres-bebidas.webp", alt: "Postres y bebidas", style: { top: "60%", right: "2%", width: 78, rotate: -6 } },
];

export function Hero() {
  const { christmasOn } = useTheme();
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Bienvenida"
      className="relative overflow-hidden min-h-[70dvh] flex flex-col items-center justify-center text-center px-4 py-20"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, #142030 0%, #0b0b0e 70%)",
        }}
        aria-hidden="true"
      />

      {/* Bokeh accents */}
      <div
        className="bokeh bokeh-gold absolute w-96 h-96 -top-20 -left-20 z-0"
        aria-hidden="true"
      />
      <div
        className="bokeh bokeh-pine absolute w-80 h-80 bottom-0 right-0 z-0"
        aria-hidden="true"
      />
      {christmasOn && (
        <div
          className="bokeh bokeh-berry absolute w-64 h-64 top-1/3 right-1/4 z-0"
          aria-hidden="true"
        />
      )}

      {/* Three.js canvas */}
      <div className="absolute inset-0 z-[1]" aria-hidden="true">
        <HeroScene className="w-full h-full" />
      </div>

      {/* CSS fallback floating items (always rendered for accessibility, hidden when WebGL active) */}
      {christmasOn && (
        <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
          {FLOAT_ITEMS.map((item, i) => (
            <motion.img
              key={item.alt}
              src={item.src}
              alt=""
              width={item.style.width}
              height={item.style.width}
              loading="lazy"
              style={{
                position: "absolute",
                width: item.style.width,
                height: item.style.width,
                objectFit: "cover",
                borderRadius: "50%",
                opacity: 0.65,
                top: item.style.top,
                left: "left" in item.style ? item.style.left : undefined,
                right: "right" in item.style ? item.style.right : undefined,
                rotate: `${item.style.rotate}deg`,
              }}
              animate={
                reducedMotion
                  ? {}
                  : {
                      y: [0, -12, 0],
                      rotate: [item.style.rotate, item.style.rotate + 3, item.style.rotate],
                    }
              }
              transition={{
                duration: 3 + i * 0.7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              }}
            />
          ))}
        </div>
      )}

      {/* Text content */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.p
          className="text-gold-400 font-script text-xl mb-2 tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {christmasOn ? "✨ Menú Navideño Especial ✨" : "Menú Digital"}
        </motion.p>

        <motion.h1
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-cream-50 leading-tight mb-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          {BUSINESS.shortName}
        </motion.h1>

        <motion.p
          className="text-cream-50/70 text-lg sm:text-xl max-w-md mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Sabor dominicano auténtico en cada plato.
          {christmasOn && " Esta Navidad, celebra con nosotros."}
        </motion.p>

        <motion.a
          href="#especiales-navidenos"
          className="btn-gold inline-flex"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.65 }}
        >
          {christmasOn ? "🎄 Ver Especiales" : "Ver Menú"}
        </motion.a>
      </div>
    </section>
  );
}
