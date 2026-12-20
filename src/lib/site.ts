export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://barberstyle-web.vercel.app"
).replace(/\/$/, "");

export const BUSINESS = {
  name: "BARBER STYLE by Miguel Castro",
  shortName: "BARBER STYLE",
  phoneDisplay: "+51 940 403 206",
  phoneE164: "+51940403206",
  whatsapp: "51940403206",
  street: "Jr. Loma Umbrosa 378",
  district: "Santiago de Surco",
  city: "Lima",
  country: "Perú",
  lat: -12.1396486,
  lng: -76.9888551,
  mapsUrl:
    "https://www.google.com/maps/place/BARBER+STYLE+by+Miguel+Castro/@-12.1396486,-76.9888551,17z/data=!3m1!4b1!4m6!3m5!1s0x9105b917cc16d51d:0xe7cc5b06c2bdf0ec!8m2!3d-12.1396486!4d-76.9888551!16s%2Fg%2F11gmg3cms9?authuser=0&hl=es-419&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  mapEmbed:
    "https://maps.google.com/maps?q=-12.1396486,-76.9888551&z=16&hl=es&output=embed",
  instagram: "https://www.instagram.com/labarberstyle.pe/",
  facebook: "https://www.facebook.com/labarberstyle",
} as const;

export const HOURS = [
  { days: "Lunes a sábado", time: "10:00 a. m. – 9:00 p. m." },
  { days: "Domingos", time: "10:00 a. m. – 7:00 p. m." },
] as const;

export function waLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA_GENERAL = waLink(
  "Hola, quiero agendar una cita en BARBER STYLE by Miguel Castro."
);
