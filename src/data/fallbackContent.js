import { assetUrl } from "../lib/assets.js";

export const CATEGORY_LABELS = {
  corte: "Corte",
  barba: "Barba",
  combo: "Corte y barba",
  nino: "Niños",
};

export const fallbackServices = [
  {
    id: "svc-corte-clasico",
    name: "Corte clásico",
    slug: "corte-clasico",
    description:
      "Tijera y máquina, lavado y peinado a mano. El corte de siempre, bien hecho.",
    duration_min: 45,
    price_uyu: 1200,
    category: "corte",
    active: true,
    featured: true,
    image_url: null,
    sort_order: 10,
  },
  {
    id: "svc-corte-barba",
    name: "Corte + barba",
    slug: "corte-barba",
    description:
      "El combo completo: corte, perfilado de barba y toalla caliente. Una hora y cuarto.",
    duration_min: 75,
    price_uyu: 1900,
    category: "combo",
    active: true,
    featured: true,
    image_url: null,
    sort_order: 20,
  },
  {
    id: "svc-fade",
    name: "Fade",
    slug: "fade",
    description:
      "Degradado a máquina, limpio y marcado. Terminación a navaja en cuello y patillas.",
    duration_min: 45,
    price_uyu: 1300,
    category: "corte",
    active: true,
    featured: true,
    image_url: null,
    sort_order: 30,
  },
  {
    id: "svc-perfilado-barba",
    name: "Perfilado de barba",
    slug: "perfilado-barba",
    description:
      "Contorno, largo y aceite. Incluye toalla caliente y bálsamo al final.",
    duration_min: 30,
    price_uyu: 800,
    category: "barba",
    active: true,
    featured: false,
    image_url: null,
    sort_order: 40,
  },
  {
    id: "svc-afeitado",
    name: "Afeitado a navaja",
    slug: "afeitado-navaja",
    description:
      "Navaja, espuma y bálsamo. El ritual completo, sin apuro y con toalla caliente.",
    duration_min: 40,
    price_uyu: 1100,
    category: "barba",
    active: true,
    featured: false,
    image_url: null,
    sort_order: 50,
  },
  {
    id: "svc-nino",
    name: "Corte para niños",
    slug: "corte-nino",
    description:
      "Hasta 12 años. Máquina, tijera y paciencia para la primera vez.",
    duration_min: 30,
    price_uyu: 900,
    category: "nino",
    active: true,
    featured: false,
    image_url: null,
    sort_order: 60,
  },
];

export const fallbackBarbers = [
  {
    id: "bar-rodrigo",
    name: "Rodrigo Silva",
    slug: "rodrigo-silva",
    specialty: "Clásicos y tijera",
    bio: "Abrió MANCEBO en 2014. Veinte años de oficio, pulso firme y ninguna prisa por terminar.",
    photo_url: assetUrl("/images/barber-1.jpg"),
    active: true,
    sort_order: 10,
  },
  {
    id: "bar-camila",
    name: "Camila Ferrari",
    slug: "camila-ferrari",
    specialty: "Fades, texturas y color",
    bio: "Precisión milimétrica. Si el degradado tiene que repetirse, se repite hasta que quede.",
    photo_url: assetUrl("/images/barber-2.jpg"),
    active: true,
    sort_order: 20,
  },
  {
    id: "bar-diego",
    name: "Diego Ache",
    slug: "diego-ache",
    specialty: "Barba y navaja",
    bio: "El pulso más tranquilo del local. La toalla caliente y el aceite de almendras son su firma.",
    photo_url: null,
    active: true,
    sort_order: 30,
  },
];

export const fallbackGallery = [
  {
    id: "gal-trabajo-degradado",
    src: assetUrl("/images/trabajo-degradado.jpg"),
    alt: "Degradado en V con la melena superior marcada y contorno limpio, visto de perfil.",
    caption: "Degradado en V, terminación limpia.",
    width: 404,
    height: 495,
  },
  {
    id: "gal-trabajo-rulos",
    src: assetUrl("/images/trabajo-rulos.jpg"),
    alt: "Corte con degradado medio y rulos marcados arriba, visto de perfil.",
    caption: "Degradado medio, rulos a mano.",
    width: 365,
    height: 547,
  },
  {
    id: "gal-trabajo-texturizado",
    src: assetUrl("/images/trabajo-texturizado.jpg"),
    alt: "Corte texturizado con volumen arriba y laterales bajos, frente al espejo del local.",
    caption: "Texturizado con volumen, frente al espejo.",
    width: 415,
    height: 739,
  },
  {
    id: "gal-local",
    src: assetUrl("/images/local.jpg"),
    alt: "Un cliente espera en un sillón de barbero mientras lee el diario.",
    caption: "La espera, con diario y café.",
    width: 900,
    height: 1350,
  },
  {
    id: "gal-interior",
    src: assetUrl("/images/hero.jpg"),
    alt: "Interior de la barbería con sillas antiguas, espejos y piso de damero.",
    caption: "El local antes de abrir.",
    width: 1600,
    height: 1067,
  },
];

export const fallbackTestimonials = [
  {
    id: "t-1",
    quote: "Vine por un corte y me quedé por la charla. Ya van seis años.",
    author: "Martín P.",
    detail: "Cliente desde 2019",
  },
  {
    id: "t-2",
    quote: "Siempre salgo como quería, sin explicar dos veces lo mismo.",
    author: "Andrés R.",
    detail: "Cliente desde 2021",
  },
  {
    id: "t-3",
    quote: "El único lugar donde me animo a cambiar el look.",
    author: "Sofía L.",
    detail: "Cliente desde 2022",
  },
];
