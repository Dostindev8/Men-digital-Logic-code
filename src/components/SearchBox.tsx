import { useRef } from "react";

import { cn } from "../lib/cn";

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function SearchBox({ value, onChange, className }: SearchBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={cn("relative flex items-center", className)}>
      <svg
        className="absolute left-3 w-4 h-4 text-cream-50/40 pointer-events-none"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
      </svg>

      <input
        ref={inputRef}
        type="search"
        inputMode="search"
        autoComplete="off"
        placeholder="Buscar en el menú…"
        aria-label="Buscar platillos"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full bg-ink-800/80 border border-ink-700 text-cream-50 placeholder:text-cream-50/40",
          "rounded-[var(--radius-btn)] pl-9 pr-9 py-2 text-sm",
          "focus:outline-none focus:border-gold-400 transition-colors min-h-11",
        )}
      />

      {value && (
        <button
          type="button"
          aria-label="Limpiar búsqueda"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          className="absolute right-2 p-1.5 text-cream-50/50 hover:text-cream-50 transition-colors rounded"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d="M1.293 1.293a1 1 0 011.414 0L7 5.586l4.293-4.293a1 1 0 111.414 1.414L8.414 7l4.293 4.293a1 1 0 01-1.414 1.414L7 8.414l-4.293 4.293a1 1 0 01-1.414-1.414L5.586 7 1.293 2.707a1 1 0 010-1.414z" />
          </svg>
        </button>
      )}
    </div>
  );
}
