import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./styles/global.css";

import { CartProvider } from "./state/CartProvider";
import { ThemeProvider } from "./state/ThemeProvider";
import { App } from "./App";
import { QrPage } from "./pages/QrPage";

const container = document.getElementById("root");
if (!container) throw new Error("No #root element found");

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const isQr = path === "/qr";

createRoot(container).render(
  <StrictMode>
    <ThemeProvider>
      {isQr ? (
        <QrPage />
      ) : (
        <CartProvider>
          <App />
        </CartProvider>
      )}
    </ThemeProvider>
  </StrictMode>,
);
