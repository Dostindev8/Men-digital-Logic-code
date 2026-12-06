import { useState } from "react";

import { BRAND_LOGO, BUSINESS } from "../config";
import { parseMesaParam } from "../lib/format";
import { cn } from "../lib/cn";
import { useCart } from "../state/CartProvider";
import { useTheme } from "../state/ThemeProvider";
import { SearchBox } from "./SearchBox";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#menu", label: "Menú" },
  { href: "#especiales-navidenos", label: "Especiales" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
] as const;

function getMesaBadge(): number | null {
  if (typeof window === "undefined") return null;
  return parseMesaParam(new URLSearchParams(window.location.search).get("mesa"));
}

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const { christmasOn, toggleChristmas } = useTheme();
  const { itemCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const mesa = getMesaBadge();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-cream-200 shadow-[var(--shadow-sm)]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-3">
        <a
          href="#inicio"
          aria-label={`${BUSINESS.name} — inicio`}
          className="shrink-0 flex items-center gap-2 mr-1"
        >
          <img
            src={BRAND_LOGO}
            alt=""
            width={40}
            height={40}
            className="object-contain w-10 h-10"
            loading="eager"
          />
          <span className="font-display font-bold text-navy-900 text-base hidden sm:block leading-none">
            {BUSINESS.shortName}
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm font-medium text-ink-muted hover:text-navy-900 rounded-full hover:bg-cream-100 transition-colors min-h-11 inline-flex items-center"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex-1 min-w-0 max-w-md ml-auto">
          <SearchBox value={searchQuery} onChange={onSearchChange} />
        </div>

        {mesa != null && (
          <span className="hidden sm:inline-flex text-xs font-semibold text-navy-900 bg-gold-500/20 border border-gold-500/40 rounded-full px-2.5 py-1">
            Mesa {mesa}
          </span>
        )}

        <button
          type="button"
          aria-pressed={christmasOn}
          aria-label={christmasOn ? "Desactivar modo navideño" : "Activar modo navideño"}
          onClick={toggleChristmas}
          className="shrink-0 p-2.5 rounded-full text-lg transition-all hover:bg-cream-100 min-h-11 min-w-11 flex items-center justify-center text-navy-900"
          title={christmasOn ? "Modo navideño activo" : "Activar Navidad"}
        >
          {christmasOn ? "🎄" : "🌟"}
        </button>

        <button
          type="button"
          id="cart-button"
          onClick={openCart}
          aria-label={`Carrito de compras${itemCount > 0 ? `, ${itemCount} ${itemCount === 1 ? "artículo" : "artículos"}` : ", vacío"}${mesa != null ? `, Mesa ${mesa}` : ""}`}
          className="relative shrink-0 p-2.5 rounded-full text-navy-900 hover:bg-cream-100 transition-colors min-h-11 min-w-11 flex items-center justify-center"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {itemCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 bg-gold-500 text-navy-900 text-xs font-bold rounded-full flex items-center justify-center px-1" aria-hidden="true">
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </button>

        <button
          type="button"
          className="lg:hidden p-2.5 rounded-full hover:bg-cream-100 min-h-11 min-w-11 text-navy-900"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "lg:hidden border-t border-cream-200 bg-white overflow-hidden transition-[max-height] duration-300",
          menuOpen ? "max-h-64" : "max-h-0",
        )}
      >
        <nav className="flex flex-col px-4 py-2" aria-label="Móvil">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-sm font-medium text-navy-900 border-b border-cream-100 min-h-11"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
