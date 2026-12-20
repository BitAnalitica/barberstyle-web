import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Header from "../components/Header";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import Reveal from "../components/Reveal";
import ParallaxImage from "../components/ParallaxImage";
import {
  ArrowIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  PinIcon,
  ScissorsIcon,
  WhatsAppIcon,
} from "../components/icons";
import { BUSINESS, HOURS, SITE_URL, WA_GENERAL, waLink } from "../lib/site";

const SERVICES = [
  {
    name: "Cortes de cabello",
    desc: "Cortes a tu medida, cuidando la forma y el acabado de cada detalle.",
    wa: "Hola, quiero consultar por un corte de cabello y agendar una cita en BARBER STYLE by Miguel Castro.",
  },
  {
    name: "Ondulaciones",
    desc: "Ondulaciones para dar movimiento, textura y un estilo diferente a tu cabello.",
    wa: "Hola, quiero consultar por ondulaciones y agendar una cita en BARBER STYLE by Miguel Castro.",
  },
  {
    name: "Color",
    desc: "Servicio de color para renovar tu look con un acabado prolijo.",
    wa: "Hola, quiero consultar por el servicio de color y agendar una cita en BARBER STYLE by Miguel Castro.",
  },
  {
    name: "Cortes para niños",
    desc: "Cortes para los más pequeños, con paciencia y un trato cercano.",
    wa: "Hola, quiero consultar por un corte para niño y agendar una cita en BARBER STYLE by Miguel Castro.",
  },
  {
    name: "Citas por WhatsApp",
    desc: "Escríbenos para consultar disponibilidad y coordinar tu cita de forma directa.",
    wa: "Hola, quiero consultar la disponibilidad y agendar una cita en BARBER STYLE by Miguel Castro.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  "@id": `${SITE_URL}/#barberia`,
  name: BUSINESS.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-corte-barberia.webp`,
  telephone: BUSINESS.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.district,
    addressRegion: BUSINESS.city,
    addressCountry: "PE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.lat,
    longitude: BUSINESS.lng,
  },
  hasMap: BUSINESS.mapsUrl,
  sameAs: [BUSINESS.instagram, BUSINESS.facebook],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "19:00",
    },
  ],
};

function WhatsAppButton({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "dark";
  className?: string;
}) {
  const styles =
    variant === "solid"
      ? "bg-copper text-obsidian hover:bg-copper-light"
      : variant === "dark"
        ? "bg-obsidian text-bone hover:bg-charcoal-2"
        : "border border-bone/30 text-bone hover:border-copper hover:text-copper";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 text-[0.95rem] font-semibold transition-colors ${styles} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="contenido" className="flex-1">
        {/* HERO */}
        <section id="inicio" aria-labelledby="hero-title" className="grain relative isolate overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-copper/10 blur-[120px]"
          />
          <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-[104px] sm:px-8 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-12 lg:pb-20 lg:pt-[120px]">
            <div className="lg:col-span-6 xl:col-span-6">
              <Reveal y={16}>
                <p className="eyebrow text-copper">Barbería · Santiago de Surco</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1
                  id="hero-title"
                  className="mt-6 font-display text-[3.35rem] leading-[0.95] tracking-[-0.02em] text-bone min-[390px]:text-[3.75rem] sm:text-7xl lg:text-[5.4rem] xl:text-[6.2rem]"
                >
                  Tu estilo,
                  <br />
                  <span className="italic text-copper sm:whitespace-nowrap">bien definido.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-warm/85 sm:text-lg">
                  En <strong className="font-semibold text-bone">BARBER STYLE by Miguel Castro</strong> encontrarás
                  cortes de cabello, ondulaciones, color y cortes para niños. Agenda tu cita por WhatsApp.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
                  <WhatsAppButton href={WA_GENERAL} className="w-full min-[420px]:w-auto">
                    Agendar por WhatsApp
                  </WhatsAppButton>
                  <a
                    href="#servicios"
                    className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full border border-bone/25 px-7 text-[0.95rem] font-semibold text-bone transition-colors hover:border-copper hover:text-copper min-[420px]:w-auto"
                  >
                    Ver servicios
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.32}>
                <div className="mt-10 grid grid-cols-1 gap-4 border-t border-bone/10 pt-6 text-sm sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                    <div>
                      <p className="sr-only">Dirección</p>
                      <p className="text-warm/90">
                        {BUSINESS.street}
                        <br />
                        {BUSINESS.district}, {BUSINESS.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                    <div>
                      <p className="sr-only">Horario</p>
                      <p className="text-warm/90">
                        Lun – Sáb: 10:00 a. m. – 9:00 p. m.
                        <br />
                        Dom: 10:00 a. m. – 7:00 p. m.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="relative lg:col-span-6">
              <Reveal delay={0.15} y={40} className="relative mx-auto max-w-[520px] lg:ml-auto lg:mr-0">
                <div
                  aria-hidden="true"
                  className="absolute -right-3 -top-3 h-full w-full rounded-[2px] border border-copper/50 sm:-right-5 sm:-top-5"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-charcoal">
                  <Image
                    src="/images/hero-corte-barberia.webp"
                    alt="Barbero realizando un corte de cabello preciso a un cliente en una barbería"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 520px, 46vw"
                    className="object-cover object-[62%_30%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian/70 to-transparent"
                  />
                </div>
                <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-[2px] border border-bone/10 bg-charcoal/95 px-4 py-3 shadow-2xl backdrop-blur sm:left-[-2rem] sm:px-5 sm:py-4">
                  <ScissorsIcon className="h-6 w-6 text-copper" />
                  <div className="leading-tight">
                    <p className="font-display text-base text-bone sm:text-lg">Citas por WhatsApp</p>
                    <p className="text-xs text-muted sm:text-sm">{BUSINESS.phoneDisplay}</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* service strip */}
          <div className="border-y border-bone/10 bg-charcoal/60">
            <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-warm/80 sm:gap-x-10 sm:text-xs lg:justify-between lg:px-12">
              {["Cortes de cabello", "Ondulaciones", "Color", "Cortes para niños"].map((s, i) => (
                <li key={s} className="flex items-center gap-6 sm:gap-10">
                  {i > 0 && <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-copper sm:inline-block" />}
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SERVICES */}
        <section id="servicios" aria-labelledby="servicios-title" className="relative bg-obsidian py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <Reveal>
                    <p className="eyebrow text-copper">Servicios</p>
                    <h2 id="servicios-title" className="mt-5 font-display text-4xl leading-[1.05] text-bone sm:text-5xl">
                      Lo que hacemos <span className="italic text-copper">por tu estilo</span>
                    </h2>
                    <p className="mt-5 max-w-sm leading-relaxed text-warm/80">
                      Elige el servicio que buscas y escríbenos por WhatsApp para coordinar tu cita.
                    </p>
                  </Reveal>
                  <Reveal delay={0.1} className="mt-8 hidden lg:block">
                    <ParallaxImage
                      src="/images/detalle-corte-tijeras.webp"
                      alt="Primer plano de unas tijeras cortando el cabello de un cliente en la barbería"
                      sizes="(max-width: 1024px) 0px, 30vw"
                      className="aspect-[3/2] rounded-[2px]"
                      amount={5}
                    />
                  </Reveal>
                </div>
              </div>

              <ol className="lg:col-span-8">
                {SERVICES.map((s, i) => (
                  <Reveal as="li" key={s.name} delay={i * 0.05} className="border-t border-bone/10 last:border-b">
                    <div className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-4 py-7 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-x-8 sm:py-9">
                      <span className="font-display text-2xl italic text-copper sm:text-3xl" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.7rem] leading-tight text-bone transition-colors group-hover:text-copper sm:text-[2.1rem]">
                          {s.name}
                        </h3>
                        <p className="mt-2 max-w-lg leading-relaxed text-warm/75">{s.desc}</p>
                      </div>
                      <a
                        href={waLink(s.wa)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Consultar por ${s.name.toLowerCase()} por WhatsApp`}
                        className="col-start-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-bone/20 px-5 text-sm font-semibold text-bone transition-colors hover:border-copper hover:bg-copper hover:text-obsidian sm:col-start-3"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Consultar
                      </a>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* STYLE / GALLERY */}
        <section id="estilo" aria-labelledby="estilo-title" className="bg-warm py-20 text-obsidian sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <Reveal>
                <p className="eyebrow text-[#7a4a1c]">Estilo</p>
                <h2 id="estilo-title" className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
                  El detalle está en <span className="italic">cada corte</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-sm leading-relaxed text-obsidian/80">
                  Un espacio de barbería pensado para dedicarte tiempo y cuidar tu imagen, desde el corte hasta el
                  acabado.
                </p>
              </Reveal>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12 lg:gap-6">
              <Reveal className="col-span-2 lg:col-span-5">
                <ParallaxImage
                  src="/images/corte-barba-estilo.webp"
                  alt="Barbero dando forma al corte de cabello de un cliente con barba"
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="aspect-[4/5] rounded-[2px] lg:aspect-[4/5.4]"
                  imgClassName="object-[50%_35%]"
                />
                <p className="mt-3 text-sm text-obsidian/75">Cortes y acabado</p>
              </Reveal>
              <div className="col-span-2 grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-7 lg:grid-cols-7 lg:gap-6">
                <Reveal delay={0.08} className="lg:col-span-4 lg:pt-16">
                  <ParallaxImage
                    src="/images/acabado-laca.webp"
                    alt="Barbero aplicando laca para fijar el peinado de un cliente"
                    sizes="(max-width: 1024px) 46vw, 24vw"
                    className="aspect-[3/4] rounded-[2px]"
                    imgClassName="object-[60%_40%]"
                  />
                  <p className="mt-3 text-sm text-obsidian/75">Peinado y fijación</p>
                </Reveal>
                <Reveal delay={0.16} className="lg:col-span-3">
                  <ParallaxImage
                    src="/images/sillon-barberia.webp"
                    alt="Sillón de barbería de cuero negro frente a un espejo con luces"
                    sizes="(max-width: 1024px) 46vw, 18vw"
                    className="aspect-[3/4] rounded-[2px]"
                  />
                  <p className="mt-3 text-sm text-obsidian/75">Ambiente de barbería</p>
                </Reveal>
                <Reveal delay={0.1} className="col-span-2 lg:col-span-7">
                  <ParallaxImage
                    src="/images/corte-ninos.webp"
                    alt="Barbero cortando el cabello de un niño sentado en el sillón"
                    sizes="(max-width: 1024px) 92vw, 42vw"
                    className="aspect-[16/9] rounded-[2px] lg:aspect-[21/9]"
                    imgClassName="object-[50%_40%]"
                    amount={4}
                  />
                  <p className="mt-3 text-sm text-obsidian/75">Cortes para niños</p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* APPOINTMENTS */}
        <section aria-labelledby="citas-title" className="relative isolate overflow-hidden bg-charcoal">
          <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-2">
            <ParallaxImage
              src="/images/detalle-corte-tijeras.webp"
              alt="Manos de un barbero perfilando el corte con tijeras"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[16/10] lg:aspect-auto lg:min-h-[520px]"
              amount={5}
            />
            <div className="flex items-center px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
              <Reveal>
                <p className="eyebrow text-copper">Citas por WhatsApp</p>
                <h2 id="citas-title" className="mt-5 font-display text-4xl leading-[1.05] text-bone sm:text-5xl">
                  Agenda tu cita <span className="italic text-copper">en un mensaje</span>
                </h2>
                <ol className="mt-8 space-y-5">
                  {[
                    "Escríbenos por WhatsApp con el servicio que deseas.",
                    "Consulta la disponibilidad de horarios.",
                    "Confirma tu cita y visítanos en Jr. Loma Umbrosa 378.",
                  ].map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-copper/60 font-display text-sm text-copper">
                        {i + 1}
                      </span>
                      <span className="pt-1.5 leading-relaxed text-warm/85">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-9">
                  <WhatsAppButton href={WA_GENERAL}>Escribir por WhatsApp</WhatsAppButton>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* HOURS + LOCATION */}
        <section id="horarios" aria-labelledby="horarios-title" className="bg-obsidian py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-copper">Horarios y ubicación</p>
                <h2 id="horarios-title" className="mt-5 font-display text-4xl leading-[1.05] text-bone sm:text-5xl">
                  Te esperamos <span className="italic text-copper">en Surco</span>
                </h2>
              </Reveal>

              <Reveal delay={0.08} className="mt-10">
                <h3 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-warm/80">
                  <ClockIcon className="h-5 w-5 text-copper" />
                  Horario de atención
                </h3>
                <dl className="mt-4 divide-y divide-bone/10 border-y border-bone/10">
                  {HOURS.map((h) => (
                    <div key={h.days} className="flex items-center justify-between gap-4 py-4">
                      <dt className="text-bone">{h.days}</dt>
                      <dd className="text-right font-medium text-copper">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={0.14} className="mt-10" >
                <div id="ubicacion" className="scroll-mt-28">
                  <h3 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-warm/80">
                    <PinIcon className="h-5 w-5 text-copper" />
                    Dirección
                  </h3>
                  <address className="mt-4 not-italic leading-relaxed text-bone">
                    {BUSINESS.street}
                    <br />
                    {BUSINESS.district}, {BUSINESS.city}, {BUSINESS.country}
                  </address>
                  <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row">
                    <a
                      href={BUSINESS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-bone/25 px-6 text-sm font-semibold text-bone transition-colors hover:border-copper hover:text-copper"
                    >
                      Cómo llegar
                      <ArrowIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={`tel:${BUSINESS.phoneE164}`}
                      className="inline-flex min-h-12 items-center justify-center rounded-full border border-bone/25 px-6 text-sm font-semibold text-bone transition-colors hover:border-copper hover:text-copper"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                  <div className="mt-8 flex items-center gap-3">
                    <span className="text-sm text-muted">Síguenos</span>
                    <a
                      href={BUSINESS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram de BARBER STYLE"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-warm transition-colors hover:border-copper hover:text-copper"
                    >
                      <InstagramIcon className="h-5 w-5" />
                    </a>
                    <a
                      href={BUSINESS.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook de BARBER STYLE"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-warm transition-colors hover:border-copper hover:text-copper"
                    >
                      <FacebookIcon className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[2px] border border-bone/10 bg-charcoal">
                <iframe
                  title="Mapa de ubicación de BARBER STYLE by Miguel Castro en Jr. Loma Umbrosa 378, Santiago de Surco"
                  src={BUSINESS.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[360px] w-full grayscale-[35%] sm:h-[440px] lg:h-[560px]"
                  style={{ border: 0 }}
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* FINAL CTA */}
        <section aria-labelledby="cta-title" className="bg-copper text-obsidian">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12 lg:py-20">
            <Reveal>
              <h2 id="cta-title" className="font-display text-4xl leading-[1.05] sm:text-5xl">
                ¿Listo para tu próximo corte?
              </h2>
              <p className="mt-3 max-w-lg text-lg text-obsidian/85">
                Escríbenos por WhatsApp y coordina tu cita en BARBER STYLE by Miguel Castro.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <WhatsAppButton href={WA_GENERAL} variant="dark" className="w-full md:w-auto">
                Agendar por WhatsApp
              </WhatsAppButton>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-obsidian pb-28 pt-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 border-b border-bone/10 pb-10 md:grid-cols-3">
            <div>
              <p className="font-display text-2xl tracking-[0.12em] text-bone">
                BARBER <span className="text-copper">STYLE</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted">by Miguel Castro</p>
              <p className="mt-5 text-sm leading-relaxed text-warm/75">
                Barbería en {BUSINESS.district}, {BUSINESS.city}.
              </p>
            </div>
            <div className="text-sm leading-relaxed text-warm/80">
              <p className="font-semibold text-bone">Contacto</p>
              <p className="mt-3">
                {BUSINESS.street}
                <br />
                {BUSINESS.district}, {BUSINESS.city}
              </p>
              <p className="mt-2">
                <a
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-copper hover:underline"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp {BUSINESS.phoneDisplay}
                </a>
              </p>
            </div>
            <div className="text-sm leading-relaxed text-warm/80">
              <p className="font-semibold text-bone">Horario</p>
              {HOURS.map((h) => (
                <p key={h.days} className="mt-2">
                  {h.days}: {h.time}
                </p>
              ))}
              <div className="mt-3 flex gap-2">
                <a
                  href={BUSINESS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de BARBER STYLE"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-warm transition-colors hover:border-copper hover:text-copper"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={BUSINESS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook de BARBER STYLE"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-warm transition-colors hover:border-copper hover:text-copper"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              Diseñado por{" "}
              <a
                href="https://bitanalitica.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-warm underline-offset-4 hover:text-copper hover:underline"
              >
                Bitanalitica.com
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-x-6">
              <Link href="/creditos" className="inline-flex min-h-11 items-center hover:text-copper">
                Créditos de fotos
              </Link>
              <p className="inline-flex min-h-11 items-center">Sitio de demostración</p>
            </div>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
