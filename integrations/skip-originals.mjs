// Evita que los videos/fotos ORIGINALES (sin comprimir) de public/galery
// se publiquen. Cloudflare Pages rechaza archivos de más de 25 MB.
// Las versiones optimizadas que usa el sitio viven en public/media/galeria.
import { rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

export default function skipOriginals() {
  return {
    name: "skip-originals",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        await rm(new URL("galery/", dir), { recursive: true, force: true });
        await rm(new URL("_originales/", dir), { recursive: true, force: true });
        console.log("[skip-originals] originales excluidos de", fileURLToPath(dir));
      },
    },
  };
}
