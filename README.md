# Constantino Eventos & Producciones — sitio web

Sitio estático hecho con Astro 4 y Tailwind. Se publica en Cloudflare Pages.

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Teléfono/WhatsApp, correo, dominio, redes | `src/config/site.ts` |
| Mostrar u ocultar precios (`PRICE_MODE`) | `src/config/site.ts` |
| Servicios, paquetes, extras y preguntas frecuentes | `src/utils/data.ts` |
| Fotos y videos de la galería | `public/media/galeria/` + lista en `src/components/sections/Galery.astro` |
| Video de portada | `src/assets/videos/hero-720.mp4` |

- **Precios:** `"ocultar"` (actual) no muestra ninguno, `"desde"` muestra "Desde $X" y `"completo"` muestra paquetes y extras.
- **Personajes (DCORA_SHOW):** ya están en `data.ts` con `enabled: false`. Cambia a `true` para publicarlos.
- **Dominio propio:** cuando lo compres, cambia la URL en `src/config/site.ts`, `astro.config.mjs` y `public/robots.txt`.

## Comandos

```sh
npm install        # instalar dependencias
npm run dev        # ver el sitio en http://localhost:4321
npm run build      # revisar y generar la versión final en ./dist
npm run preview    # ver la versión final localmente
```

## Publicar en Cloudflare Pages

1. Sube los cambios a GitHub (`git add -A`, `git commit`, `git push`).
2. En el panel de Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** y elige `PabloGio0/contantinoEventos`.
3. Configuración de compilación:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variable de entorno: `NODE_VERSION` = `20`
4. Nombre del proyecto: `constantino-eventos` (así queda `constantino-eventos.pages.dev`). Si ese nombre está ocupado, usa otro y actualiza la URL en los tres archivos de arriba.
5. Cada `git push` vuelve a publicar el sitio solo.

> Cloudflare Pages no acepta archivos de más de 25 MB. Antes de subir videos nuevos, comprímelos a 720p (H.264).

## Medios

Los videos se pasaron a H.264 720p porque varios estaban en HEVC, que no se reproduce en Chrome/Firefox de muchos equipos. Las fotos se redujeron a 1600 px máximo.

Los originales siguen en `public/galery/` y `src/assets/videos/hero.mp4`, pero **no se publican** (lo evita `integrations/skip-originals.mjs`). Puedes moverlos a otra carpeta fuera del proyecto cuando quieras.
