// src/config/site.ts
// ─────────────────────────────────────────────────────────────
// Datos del negocio en UN solo lugar. Si cambia el teléfono,
// el correo o el dominio, solo se edita este archivo.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Constantino Eventos & Producciones",
  shortName: "Constantino Eventos",

  // Dominio público. Mientras no se compre uno propio, se usa el
  // subdominio gratuito de Cloudflare Pages. Debe coincidir con
  // `site` en astro.config.mjs.
  url: "https://constantino-eventos.pages.dev",

  // ⚠️ PENDIENTE: reemplazar por la línea exclusiva para eventos.
  // Formato internacional sin espacios ni "+": 52 + 10 dígitos.
  whatsapp: "525581657250",
  phoneDisplay: "55 8165 7250",

  email: "eventosconstantino@gmail.com",
  area: "CDMX y Área Metropolitana",
  capacityRange: "20 a 600 personas",

  // Sin redes sociales por ahora. Cuando existan, agrega las URL
  // aquí y aparecerán en el footer y en los datos para Google.
  social: [] as { name: string; url: string }[],
};

// Cómo se muestran los precios en el sitio:
//  "ocultar"  → no se muestra ningún precio; todo invita a cotizar por WhatsApp
//  "desde"    → se muestra "Desde $X" (precio base de cada paquete)
//  "completo" → precio de cada paquete y de cada extra
export type PriceMode = "ocultar" | "desde" | "completo";
export const PRICE_MODE: PriceMode = "ocultar";

export const QUOTE_LABEL = "Cotiza por WhatsApp";

export function waLink(message = "Hola, quiero cotizar un evento") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Texto de precio de un paquete según PRICE_MODE. */
export function packagePrice(price: string): { main: string; note?: string } {
  const isNumeric = price.trim().startsWith("$");
  if (PRICE_MODE === "ocultar" || !isNumeric) {
    return { main: isNumeric ? "A cotizar" : price };
  }
  if (PRICE_MODE === "desde") return { main: price, note: "desde" };
  return { main: price };
}

/** Precio de un extra (upsell); null si no debe mostrarse. */
export function upsellPrice(price: string): string | null {
  if (PRICE_MODE === "completo") return price;
  return null;
}
