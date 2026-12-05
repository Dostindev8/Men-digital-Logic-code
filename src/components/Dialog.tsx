import {
  useCallback,
  useEffect,
  useId,
  useRef,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "../lib/cn";

const FOCUSABLE_SELECTORS = [
  "button:not([disabled])",
  "[href]",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS));
}

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  /** aria-label if no visible title */
  ariaLabel?: string;
  children: React.ReactNode;
  className?: string;
  /** "center" (default) | "bottom" for bottom sheet */
  placement?: "center" | "bottom";
}

export function Dialog({
  isOpen,
  onClose,
  title,
  ariaLabel,
  children,
  className,
  placement = "center",
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  // Focus trap
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = getFocusable(panel);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    },
    [onClose],
  );

  // Auto-focus first focusable element when opened
  useEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    if (!panel) return;
    const focusable = getFocusable(panel);
    focusable[0]?.focus();
  }, [isOpen]);

  // Scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const isBottom = placement === "bottom";

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex"
          style={isBottom ? { alignItems: "flex-end" } : { alignItems: "center", justifyContent: "center" }}
        >
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            aria-label={!title ? ariaLabel : undefined}
            onKeyDown={handleKeyDown}
            tabIndex={-1}
            className={cn(
              "relative z-10 w-full bg-ink-800 outline-none",
              isBottom
                ? "rounded-t-[var(--radius-sheet)] max-h-[90dvh] overflow-y-auto scrollbar-thin"
                : "max-w-lg mx-4 rounded-[var(--radius-sheet)] overflow-hidden",
              className,
            )}
            initial={isBottom ? { y: "100%" } : { opacity: 0, scale: 0.95 }}
            animate={isBottom ? { y: 0 } : { opacity: 1, scale: 1 }}
            exit={isBottom ? { y: "100%" } : { opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 30, stiffness: 350 }}
          >
            {title && (
              <div className="flex items-center justify-between px-5 py-4 border-b border-ink-700">
                <h2
                  id={titleId}
                  className="text-lg font-bold text-cream-50 font-display"
                >
                  {title}
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-lg text-cream-50/60 hover:text-cream-50 hover:bg-ink-700 transition-colors min-h-11 min-w-11 flex items-center justify-center"
                  aria-label="Cerrar"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
                  </svg>
                </button>
              </div>
            )}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
