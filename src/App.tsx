import { useEffect, useRef, useState } from "react";

import { BUSINESS, PROVIDER, WHATSAPP_NUMBER } from "./config";
import { CATEGORY_ORDER, MENU_ITEMS, filterMenuItems } from "./data/menu";
import type { Category, MenuItem } from "./data/menu";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { useTheme } from "./state/ThemeProvider";

import { CartDrawer } from "./components/CartDrawer";
import { CategoryBar } from "./components/CategoryBar";
import { ChatDemoSheet } from "./components/ChatDemoSheet";
import { CheckoutForm } from "./components/CheckoutForm";
import { ContactCTA } from "./components/ContactCTA";
import { Countdown } from "./components/Countdown";
import { DeliveryBanner } from "./components/DeliveryBanner";
import { DemoRibbon } from "./components/DemoRibbon";
import { Footer } from "./components/Footer";
import { Garland } from "./components/Garland";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Intro } from "./components/Intro";
import { ItemDetailSheet } from "./components/ItemDetailSheet";
import { MenuCard } from "./components/MenuCard";
import { MenuSection } from "./components/MenuSection";
import { ScanAndOrder } from "./components/ScanAndOrder";
import { SkipLink } from "./components/SkipLink";
import { SnowCanvas } from "./components/SnowCanvas";
import { Specials } from "./components/Specials";
import { WhatsAppFab } from "./components/WhatsAppFab";

export function App() {
  const { christmasOn } = useTheme();
  const mainH1Ref = useRef<HTMLHeadingElement>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [chatDemoOpen, setChatDemoOpen] = useState(false);

  const debouncedQuery = useDebouncedValue(searchQuery);
  const activeCategory = useScrollSpy(CATEGORY_ORDER);

  const isSearching = debouncedQuery.trim().length > 0;
  const filteredItems = isSearching ? filterMenuItems(debouncedQuery) : null;

  // Inject JSON-LD schema via textContent (safe, no dangerouslySetInnerHTML)
  useEffect(() => {
    const ld = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: BUSINESS.name,
      description: "Menú digital navideño — sabor dominicano auténtico",
      telephone: `+${WHATSAPP_NUMBER}`,
      sameAs: [PROVIDER.instagram],
      servesCuisine: "Dominican",
      priceRange: "$$",
      hasMenu: {
        "@type": "Menu",
        name: "Menú Digital Buen Sabor",
      },
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const handleIntroDone = (): void => {
    setTimeout(() => mainH1Ref.current?.focus(), 50);
  };

  return (
    <>
      <SkipLink />
      <DemoRibbon />

      {/* Intro overlay */}
      <Intro onDone={handleIntroDone} />

      {/* Background snow */}
      <SnowCanvas />

      {/* Sticky header */}
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Christmas garland */}
      <Garland christmasOn={christmasOn} />

      {/* Main content */}
      <main id="contenido" tabIndex={-1} style={{ outline: "none" }}>
        {/* Visually hidden h1 for screen readers / skip-link target */}
        <h1
          ref={mainH1Ref}
          className="sr-only"
          tabIndex={-1}
        >
          {BUSINESS.name} — Menú Digital
        </h1>

        <Hero />
        <Countdown />
        <Specials onOpenDetail={setSelectedItem} />

        {/* Category navigation bar — hidden during search */}
        {!isSearching && (
          <CategoryBar activeCategory={activeCategory} />
        )}

        {/* Menu content */}
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-14">
          {filteredItems !== null ? (
            /* ── Search results ── */
            <section aria-label={`Resultados de búsqueda para "${debouncedQuery}"`}>
              <h2 className="font-display text-xl font-bold text-navy-900 mb-5">
                {filteredItems.length > 0
                  ? `${filteredItems.length} resultado${filteredItems.length === 1 ? "" : "s"} para "${debouncedQuery}"`
                  : `Sin resultados para "${debouncedQuery}"`}
              </h2>

              {filteredItems.length > 0 ? (
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredItems.map((item) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      onOpenDetail={setSelectedItem}
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-4 rounded-[var(--radius-20)] bg-white border border-cream-200 p-8 text-center shadow-[var(--shadow-sm)]">
                  <p className="text-4xl" aria-hidden="true">🍽️</p>
                  <p className="text-ink-muted text-sm">
                    No encontramos platos… Intenta con &ldquo;pechuga&rdquo;, &ldquo;café&rdquo; o &ldquo;postres&rdquo;.
                  </p>
                  <button
                    type="button"
                    className="btn-gold min-h-11 px-6"
                    onClick={() => setSearchQuery("")}
                  >
                    Limpiar búsqueda
                  </button>
                </div>
              )}
            </section>
          ) : (
            /* ── Full menu by category ── */
            CATEGORY_ORDER.map((cat: Category) => {
              const items = MENU_ITEMS.filter((item) => item.category === cat);
              return (
                <MenuSection
                  key={cat}
                  category={cat}
                  items={items}
                  onOpenDetail={setSelectedItem}
                />
              );
            })
          )}
        </div>

        <div className="max-w-6xl mx-auto px-4 pb-6">
          <p className="flex items-center justify-center gap-3 rounded-full bg-gold-500 text-navy-900 font-display text-2xl min-h-14 shadow-[var(--shadow-gold)]">
            <span aria-hidden="true">🍴</span>
            ¡Buen Provecho!
            <span aria-hidden="true">🥄</span>
          </p>
        </div>

        <DeliveryBanner />

        <section id="nosotros" className="max-w-6xl mx-auto px-4 pb-4" aria-label="Cómo funciona">
          <HowItWorks />
        </section>

        <ScanAndOrder />
        <ContactCTA onOpenDemo={() => setChatDemoOpen(true)} />
        <Footer />
      </main>

      {/* Global overlays & drawers */}
      <CartDrawer onCheckout={() => setCheckoutOpen(true)} />

      <ItemDetailSheet
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      <CheckoutForm
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onDemoSubmit={() => {
          setCheckoutOpen(false);
          setChatDemoOpen(true);
        }}
      />

      <ChatDemoSheet
        isOpen={chatDemoOpen}
        onClose={() => setChatDemoOpen(false)}
      />

      <WhatsAppFab />
    </>
  );
}
