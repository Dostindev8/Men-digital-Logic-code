const ITEMS = [
  { icon: "🍽️", label: "Comida Casera" },
  { icon: "★", label: "Calidad Garantizada" },
  { icon: "⚡", label: "Servicio Rápido" },
  { icon: "♥", label: "Hecho con Amor" },
] as const;

export function TrustBar() {
  return (
    <ul
      className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
      aria-label="Promesas de Buen Sabor"
    >
      {ITEMS.map((item) => (
        <li
          key={item.label}
          className="flex items-center gap-3 rounded-[var(--radius-20)] bg-white px-4 py-3.5 shadow-[var(--shadow-sm)] border border-cream-200"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900/5 text-navy-900 text-lg"
            aria-hidden="true"
          >
            {item.icon}
          </span>
          <span className="text-sm font-semibold text-navy-900 leading-snug">
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
