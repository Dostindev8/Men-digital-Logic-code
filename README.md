# Menú Digital Navideño — Buen Sabor Restaurante

Demo comercial de **menú digital interactivo** (React + Vite + TypeScript + Tailwind 4) para restaurantes. Incluye intro festiva, hero 3D opcional, carrito, QR de mesa y pedido vía WhatsApp.

> Creado por **[Logic Code Spot](https://www.instagram.com/logicodespot/)** (`@logicodespot`).

## Demo rápida

```bash
npm ci
npm run dev
```

Abre `http://localhost:5173/?mesa=5&intro=0`

## Scripts

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Typecheck + build de producción |
| `npm run preview` | Sirve `dist/` |
| `npm run typecheck` | TypeScript estricto |
| `npm run lint` | ESLint |
| `npm run test` | Vitest (unitarias) |
| `npm run e2e` | Playwright (humo 375 / 1280) |
| `npm run split-collage` | Divide el collage 2×2 en 4 PNGs |
| `npm run assets` | Optimiza WebP + genera `og.png` |

## Configuración clave (`src/config.ts`)

- `DEMO_MODE = true` → WhatsApp envía **solo** el mensaje de oferta (sin productos).
- `DEMO_WHATSAPP_MESSAGE` → texto editable del demo.
- `WHATSAPP_NUMBER` / `WHATSAPP_DISPLAY`
- `TAX_RATE` (0.18), `SERVICE_RATE` (0.10), `PRICES_INCLUDE_TAX`
- `PROVIDER.instagram` → https://www.instagram.com/logicodespot/

Para pedidos reales: `DEMO_MODE = false` (el builder de mensaje ya está testeado).

## Assets

- Logo: `public/assets/brand/logo-buen-sabor.png`
- Comida collage: `public/assets/food/*.webp`
- Platos mockup: `public/assets/dishes/*.webp` (placeholders hasta fotos reales)
- Referencias de diseño: `docs/reference/`

Los precios fuera de pechuga/pasta/hamburguesa/pizza son **demostrativos**.

## Despliegue

Ver `docs/DEPLOY.md` (Vercel · Framework Vite · output `dist` · sin env vars).

## Licencia

Demo comercial de Logic Code Spot. Consultar antes de reutilizar la marca del cliente.
