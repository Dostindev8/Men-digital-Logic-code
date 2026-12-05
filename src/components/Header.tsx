import { useTheme } from "../state/ThemeProvider";
import { useCart } from "../state/CartProvider";
import { SearchBox } from "./SearchBox";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const { christmasOn, toggleChristmas } = useTheme();
  const { itemCount, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full bg-ink-950/90 backdrop-blur-md border-b border-ink-700/60">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-3">
        {/* Logo */}
        <a href="#contenido" aria-label="Buen Sabor — inicio" className="shrink-0 flex items-center gap-2 mr-2">
          <img
            src="/assets/brand/logo-buen-sabor.webp"
            alt="Buen Sabor"
            width={36}
            height={36}
            className="object-contain rounded-full"
            loading="eager"
          />
          <span className="font-display font-bold text-cream-50 text-base hidden sm:block leading-none">
            Buen Sabor
          </span>
        </a>

        {/* Search */}
        <div className="flex-1 min-w-0">
          <SearchBox
            value={searchQuery}
            onChange={onSearchChange}
            className="max-w-sm"
          />
        </div>

        {/* Christmas toggle */}
        <button
          type="button"
          aria-pressed={christmasOn}
          aria-label={christmasOn ? "Desactivar modo navideño" : "Activar modo navideño"}
          onClick={toggleChristmas}
          className="shrink-0 p-2.5 rounded-lg text-xl transition-all hover:bg-ink-700 min-h-11 min-w-11 flex items-center justify-center"
          title={christmasOn ? "Modo navideño activo" : "Activar Navidad"}
        >
          {christmasOn ? "🎄" : "🌟"}
        </button>

        {/* Cart button */}
        <button
          type="button"
          id="cart-button"
          onClick={openCart}
          aria-label={`Carrito de compras${itemCount > 0 ? `, ${itemCount} ${itemCount === 1 ? "artículo" : "artículos"}` : ", vacío"}`}
          className="relative shrink-0 p-2.5 rounded-lg text-cream-50 hover:bg-ink-700 transition-colors min-h-11 min-w-11 flex items-center justify-center"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>

          {itemCount > 0 && (
            <span
              className="absolute -top-1 -right-1 min-w-5 h-5 bg-gold-400 text-ink-950 text-xs font-bold rounded-full flex items-center justify-center px-1"
              aria-hidden="true"
            >
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
