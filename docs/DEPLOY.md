# Despliegue — Menú Digital Buen Sabor

## GitHub

Repositorio: https://github.com/Dostindev8/Men-digital-Logic-code.git

```bash
git add .
git commit -m "feat: menú digital navideño Buen Sabor"
git remote add origin https://github.com/Dostindev8/Men-digital-Logic-code.git
git branch -M main
git push -u origin main
```

## Vercel

1. Importar el repo en Vercel.
2. Framework: **Vite** (auto).
3. Build: `npm run build`
4. Output: `dist`
5. **Sin variables de entorno.**

Tras el deploy:

- Probar `https://TU-URL/?mesa=1`
- Generar QR desde la sección “Escanea y ordena”
- Probar el FAB de WhatsApp en iOS y Android

## Headers

`vercel.json` ya incluye `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy`.

> CSP no está activada a propósito (estilos inline de motion). Mejora futura.

## Instagram del proveedor

https://www.instagram.com/logicodespot/
