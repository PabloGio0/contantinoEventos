// src/utils/data.ts
// Contenido del sitio: servicios, paquetes y preguntas frecuentes.

// Interfaz para servicios
export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  heroDescription: string;
  longDescription?: string;
  icon: string;
  /** false = no se publica todavía (queda listo para una versión futura) */
  enabled?: boolean;
  features: string[];
  benefits: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

// Interfaz para paquetes
export interface Package {
  slug: string;
  name: string;
  type: "basic" | "standard" | "premium" | "conference" | "rental" | "custom";
  description: string;
  capacity: string;
  price: string;
  priceNote?: string;
  icon: string;
  featured?: boolean;
  venue?: string;
  highlights: string[];
  technicalDetails?: string[];
  includes: string[];
  upsells?: {
    name: string;
    price: string;
    description?: string;
  }[];
}

export const services: Service[] = [
  {
    slug: "audio-iluminacion",
    title: "Audio e Iluminación Profesional",
    shortDescription: "Sonido potente e iluminación profesional para transformar tu evento.",
    heroDescription: "Sistemas de sonido de alta fidelidad e iluminación arquitectónica diseñados para crear experiencias impactantes.",
    longDescription: "Equipo propio de audio line array, subwoofers, microfonía inalámbrica e iluminación robótica (cabezas móviles wash y beam, parleds, pixel strobe, láser y luces COB para escenario), con control DMX profesional. Escalamos el sistema según el espacio: desde reuniones de 20 personas hasta eventos de 500 a 600 asistentes.",
    icon: "🔊",
    features: [
      "Sistemas line array y subwoofers profesionales",
      "Equipo para eventos de 20 a 600 personas",
      "Microfonía inalámbrica para ponentes y anfitriones",
      "Cabezas móviles wash y beam, parleds y pixel strobe",
      "Luces COB para iluminar personas en escenario",
      "Control DMX, láser y máquina de humo"
    ],
    benefits: [
      "Sonido claro y potente en todo el espacio",
      "Efectos de iluminación sincronizados con la música",
      "Técnicos especializados durante todo el evento"
    ],
    seo: {
      title: "Audio e Iluminación Profesional para Eventos en CDMX",
      description: "Renta de equipo de sonido profesional e iluminación para eventos. Equipo propio para eventos de 20 a 600 personas. ¡Cotiza aquí!",
      keywords: ["audio profesional", "iluminación para eventos", "renta de sonido"]
    }
  },
  {
    slug: "pantalla-led",
    title: "Pantalla LED",
    shortDescription: "Pantalla LED pitch 3.9 para video, presentaciones y transmisión en tu evento.",
    heroDescription: "Imagen brillante y nítida incluso con luz de día: ideal para conferencias, bodas, XV años y escenarios.",
    longDescription: "Pantalla LED modular pitch 3.9 de 3 × 2 m (configurable según el espacio), con procesador de video y operador técnico. Úsala sola o intégrala con audio e iluminación en cualquiera de nuestros paquetes.",
    icon: "🖥️",
    features: [
      "Pantalla LED pitch 3.9 de 3 × 2 m",
      "Alto brillo, visible en interiores y exteriores",
      "Presentaciones, videos, fotos y logotipos",
      "Operador técnico durante el evento",
      "Montaje y desmontaje incluidos"
    ],
    benefits: [
      "Tus ponentes y momentos clave se ven desde cualquier lugar",
      "Más impacto que un proyector, sin problemas de luz",
      "Se puede rentar sola o dentro de un paquete"
    ],
    seo: {
      title: "Renta de Pantalla LED para Eventos en CDMX",
      description: "Renta de pantalla LED pitch 3.9 de 3 × 2 m para conferencias, bodas y eventos en CDMX. Incluye operador, montaje y desmontaje.",
      keywords: ["renta de pantalla LED CDMX", "pantalla LED para eventos", "pantalla LED conferencias", "pantalla pitch 3.9"]
    }
  },
  {
    slug: "dj-profesional",
    title: "DJ Profesional",
    shortDescription: "Ambientación musical personalizada y mezcla en vivo.",
    heroDescription: "Creamos la atmósfera perfecta con selección musical estratégica.",
    icon: "🎧",
    features: [
      "DJ con experiencia en eventos sociales",
      "Biblioteca musical extensa",
      "Mezcla en vivo profesional",
      "Coordinación previa de playlist"
    ],
    benefits: [
      "Música adaptada a tu público",
      "Transiciones perfectas toda la noche",
      "Ambiente dinámico y elegante"
    ],
    seo: {
      title: "DJ Profesional para Bodas, XV Años y Eventos en CDMX",
      description: "DJ con más de 10 años de experiencia en eventos sociales en CDMX. Mezcla en vivo, playlist personalizada y equipo profesional incluido.",
      keywords: ["dj profesional CDMX", "dj para boda", "dj para XV años", "música para eventos CDMX"]
    }
  },
  {
    slug: "mobiliario",
    title: "Mobiliario y Montaje",
    shortDescription: "Mesas, sillas y montaje profesional.",
    heroDescription: "Organización estratégica del espacio con mobiliario funcional y elegante.",
    icon: "🪑",
    features: [
      "Sillas acojinadas plegables",
      "Sillas Tiffany",
      "Mesas redondas y tablones",
      "Barra de bebidas",
      "Vajilla 3 tiempos para 100 personas",
      "Mantelería profesional",
      "Chafers para buffet"
    ],
    benefits: [
      "Presentación impecable",
      "Optimización del espacio",
      "Coordinación eficiente"
    ],
    seo: {
      title: "Renta de Mobiliario para Eventos en CDMX",
      description: "Renta de mesas, sillas, vajilla y mantelería para eventos en CDMX. Montaje profesional incluido.",
      keywords: ["renta de mobiliario", "sillas para eventos", "mesas para eventos CDMX"]
    }
  },
  {
    slug: "personal-coordinacion",
    title: "Personal y Coordinación",
    shortDescription: "Meseros capacitados y logística integral.",
    heroDescription: "Atención profesional para garantizar que todo fluya correctamente.",
    icon: "👥",
    features: [
      "Meseros uniformados",
      "Coordinación logística",
      "Supervisión técnica",
      "Personal de apoyo"
    ],
    benefits: [
      "Servicio atento y profesional",
      "Organización sin estrés",
      "Flujo eficiente del evento"
    ],
    seo: {
      title: "Meseros y Personal para Eventos en CDMX",
      description: "Contrata meseros profesionales y personal para tu evento en CDMX. Staff capacitado y uniformado.",
      keywords: ["meseros para eventos", "staff para bodas", "personal para eventos CDMX"]
    }
  },
  // Personajes en alianza con DCORA_SHOW.
  // Oculto en la primera versión: cambia `enabled` a true para publicarlo.
  {
    slug: "personajes-botargas",
    enabled: false,
    title: "Personajes y Botargas",
    shortDescription: "Personajes y botargas para animar fiestas infantiles y eventos temáticos.",
    heroDescription: "Personajes caracterizados que llenan de emoción a niños y adultos.",
    icon: "🎭",
    features: [
      "Personajes y botargas de calidad",
      "Animación y convivencia con invitados",
      "Ideal para fiestas infantiles y eventos temáticos"
    ],
    benefits: [
      "Momentos y fotos inolvidables",
      "Se integra con audio, iluminación y DJ",
      "Un solo proveedor para todo tu evento"
    ],
    seo: {
      title: "Personajes y Botargas para Fiestas en CDMX",
      description: "Personajes y botargas para fiestas infantiles y eventos temáticos en CDMX.",
      keywords: ["botargas CDMX", "personajes para fiestas", "show infantil CDMX"]
    }
  }
];

/** Servicios publicados (los que tienen enabled: false no se muestran ni generan página). */
export const activeServices = services.filter((s) => s.enabled !== false);

export const packages: Package[] = [
  {
    slug: "paquete-standard",
    name: "Paquete Standard",
    type: "basic",
    description: "Sonido profesional, iluminación ambiental y DJ en vivo. Ideal para eventos de 30 a 50 personas.",
    capacity: "30 - 50 personas",
    price: "$8,500",
    icon: "🎵",

    highlights: [
      "2 bocinas EV ZLX G2 + 2 subwoofers FBT",
      "6 parleds de iluminación ambiental",
      "DJ profesional en vivo",
      "Cabina sencilla",
      "1 micrófono inalámbrico",
      "Operador técnico incluido"
    ],

    technicalDetails: [
      "2 EV ZLX G2 (bocinas activas)",
      "2 Subwoofers FBT",
      "6 Parleds RGB",
      "Cabina sencilla"
    ],

    includes: [
      "DJ profesional en vivo",
      "Operador técnico durante el evento",
      "Montaje y desmontaje",
      "Asesoría previa de playlist"
    ],

    upsells: [
      { name: "Karaoke", price: "+$500", description: "Pantalla o proyector + micrófono adicional" },
      { name: "2 cabezas móviles BEAM 7R", price: "+$1,200" },
      { name: "Pista de baile LED 3x3", price: "+$2,500" },
      { name: "2do micrófono inalámbrico", price: "+$400" }
    ]
  },
  {
    slug: "paquete-plus",
    name: "Paquete Plus",
    type: "standard",
    description: "Line array Elipsis, iluminación de pista con BEAM 7R y pixel strobe, cabina iluminada y DJ profesional. El favorito para XV años y eventos de 50 a 80 personas.",
    capacity: "50 - 80 personas",
    price: "$12,500",
    icon: "🌟",
    featured: true,

    highlights: [
      "Line array Elipsis (4 VA-206 + 2 VAB-118A)",
      "4 cabezas móviles BEAM 7R",
      "4 pixel strobe 1048",
      "6 parleds arquitectónicos",
      "Cabina iluminada personalizada",
      "DJ profesional en vivo",
      "2 micrófonos inalámbricos"
    ],

    technicalDetails: [
      "4 Elipsis VA-206",
      "2 Elipsis VAB-118A (subwoofers)",
      "4 Cabezas móviles BEAM 7R",
      "4 Pixel Strobe 1048",
      "6 Parleds RGB",
      "Cabina iluminada personalizada"
    ],

    includes: [
      "DJ profesional en vivo",
      "Operador técnico durante el evento",
      "Técnico de iluminación",
      "Montaje y desmontaje",
      "Asesoría previa de playlist y escenas de luz"
    ],

    upsells: [
      { name: "Rayos láser 3W", price: "+$1,500", description: "2 láseres, espectacular en exteriores" },
      { name: "Karaoke", price: "+$500", description: "Pantalla + micrófono adicional" },
      { name: "Máquina de humo", price: "+$600" },
      { name: "Pista de baile LED 4x4", price: "+$3,500" }
    ]
  },
  {
    slug: "paquete-premium",
    name: "Paquete Premium",
    type: "premium",
    description: "Show completo con line array, láseres, máquina de humo, iluminación arquitectónica e iluminación de pista. DJ y técnico de iluminación dedicado. Para eventos de 80 a 150+ personas.",
    capacity: "80 - 150+ personas",
    price: "$18,500",
    icon: "✨",

    highlights: [
      "Line array Elipsis profesional",
      "4 BEAM 7R + 4 pixel strobe + 6 parleds",
      "2 rayos láser 3W",
      "Iluminación arquitectónica del venue",
      "Máquina de humo + control DMX Chamsys",
      "Cabina iluminada personalizada premium",
      "DJ profesional en vivo",
      "3 micrófonos inalámbricos"
    ],

    technicalDetails: [
      "4 Elipsis VA-206 + 2 Elipsis VAB-118A",
      "4 Cabezas móviles BEAM 7R",
      "4 Pixel Strobe 1048",
      "6 Parleds (pista) + parleds arquitectónicos",
      "2 Rayos láser 3W",
      "Máquina de humo",
      "Control DMX Chamsys",
      "Cabina iluminada personalizada premium"
    ],

    includes: [
      "DJ profesional en vivo",
      "Operador técnico durante el evento",
      "Técnico de iluminación dedicado",
      "Montaje y desmontaje",
      "Asesoría previa de playlist y diseño de escenas de luz",
      "Prueba de equipo previa al evento"
    ],

    upsells: [
      { name: "Pista de baile LED 5x5", price: "+$4,500" },
      { name: "Karaoke premium", price: "+$500", description: "Pantalla + micrófono adicional" },
      { name: "Pantalla LED 3 × 2 m (pitch 3.9)", price: "+$6,000" },
      { name: "Micrófono inalámbrico adicional", price: "+$400" }
    ]
  },
  {
    slug: "paquete-conferencias",
    name: "Paquete Conferencias",
    type: "conference",
    description: "Producción técnica profesional para conferencias, presentaciones y eventos corporativos hasta 150 personas.",
    capacity: "Hasta 150 personas",
    price: "$18,900",
    icon: "🎤",

    highlights: [
      "Sistema de audio claro y profesional",
      "2 micrófonos inalámbricos",
      "1 micrófono alámbrico",
      "2 proyectores HD",
      "Iluminación para escenario",
      "Técnico especializado durante el evento"
    ],

    technicalDetails: [
      "Sistema Line Array Elipsis",
      "Driverack PA2",
      "Monitores de escenario",
      "Iluminación frontal tipo wash",
      "Control DMX"
    ],

    includes: [
      "Montaje técnico completo",
      "Prueba de sonido previa",
      "Soporte técnico en ponencias"
    ],

    upsells: [
      { name: "Hora adicional", price: "+$1,500" },
      { name: "Pantalla LED 3 × 2 m (pitch 3.9)", price: "+$6,000" },
      { name: "Grabación del evento", price: "Cotización especial" }
    ]
  },
  {
    slug: "renta-pantalla-led",
    name: "Renta de Pantalla LED",
    type: "rental",
    description: "Solo la pantalla: LED pitch 3.9 de 3 × 2 m con operador, montaje y desmontaje. Ideal si ya tienes audio o solo necesitas proyectar.",
    capacity: "Eventos de cualquier tamaño",
    price: "$6,000",
    icon: "🖥️",

    highlights: [
      "Pantalla LED pitch 3.9 de 3 × 2 m",
      "Procesador de video y cableado",
      "Operador técnico durante el evento",
      "Renta por evento de 5 a 6 horas"
    ],

    technicalDetails: [
      "Pitch 3.9 mm",
      "Medida 3 × 2 m (6 m²)",
      "Entrada HDMI desde laptop o switcher",
      "Estructura para piso o truss"
    ],

    includes: [
      "Traslado, montaje y desmontaje",
      "Prueba de contenido previa al evento",
      "Operador técnico",
      "Asesoría sobre formato de videos y presentaciones"
    ],

    upsells: [
      { name: "Hora adicional", price: "Cotización especial" },
      { name: "Audio y microfonía", price: "Cotización especial" },
      { name: "Iluminación de escenario", price: "Cotización especial" }
    ]
  },
  {
    slug: "paquete-personalizado",
    name: "Arma tu paquete",
    type: "custom",
    description: "Diseña tu evento a la medida seleccionando exactamente lo que necesitas.",
    capacity: "La que necesites",
    price: "Personalizado",
    priceNote: "Cotización a la medida",
    icon: "⚙️",

    highlights: [
      "Selecciona solo lo que necesitas",
      "Audio, iluminación o pantalla LED por separado",
      "DJ profesional disponible",
      "Karaoke y pista opcional"
    ],

    includes: [
      "Asesoría personalizada",
      "Cotización detallada sin compromiso",
      "Flexibilidad total en equipo y personal"
    ]
  }
];

export const faqs = [
  {
    question: "¿Con cuánta anticipación debo reservar?",
    answer: "Recomendamos reservar con al menos 1 a 3 meses de anticipación, ya que trabajamos con fechas limitadas cada mes."
  },
  {
    question: "¿El equipo de audio e iluminación es propio?",
    answer: "Sí. Todo el equipo es propio, lo que garantiza calidad, mantenimiento y control total el día de tu evento."
  },
  {
    question: "¿Los paquetes incluyen DJ?",
    answer: "Los paquetes Standard, Plus y Premium incluyen DJ profesional con mezcla en vivo y coordinación previa de playlist. En conferencias y renta de pantalla se cotiza aparte si lo necesitas."
  },
  {
    question: "¿Puedo armar mi paquete personalizado?",
    answer: "¡Claro! Contamos con la opción 'Arma tu paquete' donde puedes seleccionar exactamente lo que necesitas."
  },
  {
    question: "¿El karaoke tiene costo adicional?",
    answer: "Sí, el karaoke es un extra que incluye pantalla, micrófono y selección de canciones. Pídelo al cotizar."
  },
  {
    question: "¿Para cuántas personas tienen equipo?",
    answer: "Contamos con el equipo necesario para cubrir eventos desde 20 hasta 500 o 600 personas: audio line array, iluminación, pantalla LED y microfonía."
  },
  {
    question: "¿En qué zonas trabajan?",
    answer: "Operamos principalmente en CDMX y área metropolitana, con posibilidad de desplazamiento a otros estados."
  }
];