import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CREDITS } from "../../lib/credits";

export const metadata: Metadata = {
  title: "Créditos de fotos",
  description: "Créditos de las fotografías utilizadas en el sitio de demostración de BARBER STYLE by Miguel Castro.",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

export default function CreditosPage() {
  return (
    <main id="contenido" className="flex-1 bg-obsidian">
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-copper hover:underline"
        >
          ← Volver al inicio
        </Link>
        <p className="eyebrow mt-8 text-copper">BARBER STYLE by Miguel Castro</p>
        <h1 className="mt-5 font-display text-4xl text-bone sm:text-5xl">Créditos de fotos</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-warm/80">
          Las fotografías de este sitio de demostración provienen de Pexels y se usan bajo la{" "}
          <a
            href="https://www.pexels.com/license/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-copper underline underline-offset-4"
          >
            licencia de Pexels
          </a>
          . Son imágenes referenciales y no corresponden al local.
        </p>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CREDITS.map((c) => (
            <li key={c.url} className="overflow-hidden rounded-[2px] border border-bone/10 bg-charcoal">
              <div className="relative aspect-[4/3]">
                <Image src={c.file} alt={`${c.title}, foto de ${c.author} en Pexels`} fill sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="font-display text-lg leading-snug text-bone">{c.title}</p>
                <p className="mt-1 text-sm text-warm/75">Foto: {c.author} · Pexels</p>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-copper underline-offset-4 hover:underline"
                >
                  Ver foto original
                </a>
              </div>
            </li>
          ))}
        </ul>

        <footer className="mt-16 flex flex-col gap-2 border-t border-bone/10 pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            Diseñado por{" "}
            <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-warm hover:text-copper">
              Bitanalitica.com
            </a>
          </p>
          <p>Sitio de demostración</p>
        </footer>
      </div>
    </main>
  );
}
