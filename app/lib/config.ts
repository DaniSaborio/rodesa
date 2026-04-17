// Configuración Central de Rodesa
// Edita este archivo para cambiar la información del negocio en todo el sitio

export const siteConfig = {
  // Información del negocio
  business: {
    name: "Rodesa",
    slogan: "Tu mueble merece lo mejor",
    description: "Tapicería profesional con años de experiencia transformando muebles",
    longDescription: "Servicios profesionales de tapizado de muebles y asientos de motos. Transformamos tus muebles con calidad y estilo.",
  },

  // Ubicación
  location: {
    address: "San Martín de Venecia",
    city: "San Carlos",
    province: "Alajuela",
    country: "Costa Rica",
    googleMapsQuery: "San+Martin+de+Venecia+Alajuela+San+Carlos",
  },

  // Contacto
  contact: {
    phone: "+506 XXXXXXXX", // Reemplaza con tu número
    whatsapp: "+50687654321", // Reemplaza con tu número de WhatsApp
    email: "rodesa@email.com", // Reemplaza con tu email
  },

  // Colores
  colors: {
    primary: "#d97706", // Amber 600
    primaryDark: "#b45309", // Amber 700
    secondary: "#6b7280", // Gray 500
  },

  // Servicios (edita si necesitas cambiar o agregar)
  services: [
    {
      icon: "🪑",
      title: "Tapizado de Muebles",
      description: "Sillones, sillas, bancos y sofás. Transformamos tus muebles del hogar con diseños actuales y materiales de calidad.",
      items: ["Sillones", "Sillas", "Bancos", "Sofás"],
    },
    {
      icon: "🏍️",
      title: "Asientos de Motos",
      description: "Tapizado profesional de asientos para motos y vehículos con acabados duraderos y cómodos.",
      items: ["Motos", "Vehículos", "Asientos", "Personalizados"],
    },
    {
      icon: "✨",
      title: "Diseño Personalizado",
      description: "Elige tus colores y materiales. Nos adaptamos a tus preferencias y presupuesto.",
      items: ["Consulta gratuita", "Presupuesto sin compromiso", "Variedad de telas"],
    },
  ],

  // SEO
  seo: {
    title: "Rodesa - Tapicería en San Carlos, Costa Rica",
    description: "Servicios profesionales de tapizado de muebles y asientos de motos. Ubicados en San Martín de Venecia, Alajuela.",
    keywords: "tapicería, tapizado, muebles, sillones, sillas, bancos, asientos de moto, San Carlos, Alajuela, Costa Rica",
  },

  // Redes sociales (agrega cuando tengas)
  social: {
    facebook: "", // https://facebook.com/...
    instagram: "", // https://instagram.com/...
    tiktok: "", // https://tiktok.com/...
  },

  // URLs
  urls: {
    website: "https://rodesa.cr",
    mapsUrl: "https://maps.google.com",
  },
};
