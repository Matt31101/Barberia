const env = import.meta.env ?? {};

function trimTrailingSlash(value) {
  return String(value || "").replace(/\/+$/, "");
}

/**
 * Datos de negocio centralizados.
 * Los valores marcados como placeholder se reemplazan antes de publicar
 * (ver docs/DECISIONES.md, D-10).
 */
export const siteConfig = {
  name: "MANCEBO",
  legalName: "MANCEBO Barbería",
  tagline: "Barbería de oficio en Pocitos",
  description:
    "Barbería de oficio en Pocitos desde 2014. Corte clásico, fade, barba y afeitado a navaja. Precios en pesos uruguayos y turnos sin seña.",
  url: trimTrailingSlash(env.VITE_SITE_URL || "https://mancebo.uy"),
  since: 2014,
  locale: "es-UY",
  currency: "UYU",
  whatsappNumber: "59899123456",
  phoneDisplay: "+598 99 123 456",
  email: "hola@mancebo.uy",
  instagram: "@mancebo.barberia",
  instagramUrl: "https://www.instagram.com/mancebo.barberia",
  address: {
    street: "Av. Brasil 2745",
    neighborhood: "Pocitos",
    city: "Montevideo",
    region: "Montevideo",
    country: "Uruguay",
    postalCode: "11300",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Av.+Brasil+2745,+Montevideo,+Uruguay",
  },
  hours: [
    { days: "Lunes a viernes", time: "10:00 – 20:00" },
    { days: "Sábado", time: "9:00 – 17:00" },
    { days: "Domingo", time: "Cerrado" },
  ],
  policies: {
    booking:
      "La solicitud de turno no es una reserva confirmada: coordinamos por WhatsApp o teléfono dentro del horario del local.",
    cancel:
      "Si no podés venir, avisanos con al menos 12 horas de anticipación para liberar el lugar.",
    payment: "Se paga en el local, al terminar. No pedimos seña ni datos de tarjeta.",
  },
  defaultWhatsAppMessage:
    "Hola MANCEBO, quería consultar por un turno. ¿Qué horarios tienen?",
};

export const navLinks = [
  { to: "/servicios", label: "Servicios" },
  { to: "/equipo", label: "Equipo" },
  { to: "/galeria", label: "Galería" },
  { to: "/contacto", label: "Contacto" },
];

export function whatsappLink(message = siteConfig.defaultWhatsAppMessage) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function fullAddress() {
  const { street, neighborhood, city, country } = siteConfig.address;
  return `${street}, ${neighborhood}, ${city}, ${country}`;
}
