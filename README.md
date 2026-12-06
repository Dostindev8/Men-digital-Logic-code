# Menú Digital Navideño — Buen Sabor Restaurante

Demo comercial de **menú digital interactivo** (React 19 + Vite 8 + TypeScript + Tailwind 4 + Motion) para restaurantes. Incluye intro con partículas y precarga real, hero light alineado a mockups, carrito, ruta `/qr` imprimible y pedido vía WhatsApp (modo demo).

> Creado por **[Logic Code Spot](https://www.logicodespot.com/)** · Instagram [`@logicodespot`](https://www.instagram.com/logicodespot/).

## Demo rápida

```bash
npm ci
npm run dev
```

Abre `http://localhost:5173/?mesa=5&intro=0`  
QR imprimible: `http://localhost:5173/qr?mesa=5`

## Variables de entorno

Copia `.env.example` → `.env` (opcional en local):

| Variable | Descripción |
|----------|-------------|
| `VITE_SITE_URL` | URL pública `https://…` (QR imprimible / deep links) |
| `VITE_WHATSAPP_NUMBER` | Solo dígitos con código de país (default `18494737963`) |

## Scripts

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Typecheck + build de producción |
| `npm run preview` | Sirve `dist/` |
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint |
| `npm run test` | Vitest |
| `npm run e2e` | Playwright |
| `npm run assets` | Optimiza WebP + `og.png` |

## Configuración (`src/config.ts`)

- `DEMO_MODE = true` → WhatsApp envía **solo** el mensaje de oferta (sin productos).
- `MAX_CART_QTY = 99` · mesa `?mesa=` validada 1–99.
- Tokens de diseño: navy `#0B1F4B`, gold `#F5B700`, surface `#F7F8FC`.

## Despliegue (Vercel)

1. Conectar el repo GitHub `Dostindev8/Men-digital-Logic-code`.
2. Framework: Vite · Output: `dist` · Build: `npm run build`.
3. Env (prod): `VITE_SITE_URL=https://<tu-dominio>` · opcional `VITE_WHATSAPP_NUMBER`.
4. Headers CSP/HSTS ya en `vercel.json`.

CLI:

```bash
npx vercel --prod
```

## Licencia

Demo comercial de Logic Code Spot. Consultar antes de reutilizar la marca del cliente.
