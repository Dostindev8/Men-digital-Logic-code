import { motion } from "motion/react";

import { useReducedMotion } from "../hooks/useReducedMotion";

const STEPS = [
  {
    emoji: "📱",
    title: "Escanea",
    description: "Escanea el código QR de tu mesa con el celular.",
  },
  {
    emoji: "🍽️",
    title: "Elige",
    description: "Explora el menú y agrega tus platos favoritos al carrito.",
  },
  {
    emoji: "💬",
    title: "Ordena",
    description: "Envía tu pedido por WhatsApp con un toque.",
  },
];

export function HowItWorks() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="how-heading"
      className="py-14 px-4 bg-ink-900/40"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2
          id="how-heading"
          className="font-display text-3xl font-bold text-cream-50 mb-2"
        >
          ¿Cómo funciona?
        </h2>
        <p className="text-cream-50/50 mb-10 text-sm">
          Pide en 3 pasos simples, sin apps, sin esperas.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              className="flex flex-col items-center gap-3"
              initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              {/* Step number circle */}
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-gold-700/20 border border-gold-700/40 flex items-center justify-center text-3xl">
                  {step.emoji}
                </div>
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gold-400 text-ink-950 text-xs font-bold rounded-full flex items-center justify-center"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-cream-50">
                {step.title}
              </h3>
              <p className="text-cream-50/60 text-sm max-w-[200px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
