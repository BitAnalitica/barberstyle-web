import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { BUSINESS, SITE_URL } from "../lib/site";
import MotionProvider from "../components/MotionProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const title = "BARBER STYLE by Miguel Castro | Barbería en Santiago de Surco";
const description =
  "Barbería en Santiago de Surco, Lima: cortes de cabello, ondulaciones, color y cortes para niños. Agenda tu cita por WhatsApp al +51 940 403 206.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | BARBER STYLE by Miguel Castro",
  },
  description,
  applicationName: BUSINESS.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#111214",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-PE" className={`${playfair.variable} ${dmSans.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <noscript>
          <style>{'[style*="opacity:0"]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <a
          href="#contenido"
          className="sr-only z-[60] rounded-md bg-copper px-4 py-3 font-semibold text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
