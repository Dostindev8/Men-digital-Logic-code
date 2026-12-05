import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Styles
import "./styles/global.css";

// Providers & App
import { CartProvider } from "./state/CartProvider";
import { ThemeProvider } from "./state/ThemeProvider";
import { App } from "./App";

const container = document.getElementById("root");
if (!container) throw new Error("No #root element found");

createRoot(container).render(
  <StrictMode>
    <ThemeProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </ThemeProvider>
  </StrictMode>,
);
