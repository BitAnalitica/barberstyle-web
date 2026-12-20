"use client";

import { useEffect, useState } from "react";
import { BUSINESS, WA_GENERAL } from "../lib/site";
import { WhatsAppIcon } from "./icons";

const NAV = [
  { href: "#servicios", label: "Servicios" },
  { href: "#estilo", label: "Estilo" },
  { href: "#horarios", label: "Horarios" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-button")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-bone/10 bg-obsidian/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-[80px] lg:px-12">
        <a href="#inicio" className="group flex min-h-11 flex-col justify-center leading-none">
          <span className="font-display text-[1.2rem] font-semibold tracking-[0.14em] text-bone lg:text-[1.35rem]">
            BARBER <span className="text-copper">STYLE</span>
          </span>
          <span className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-muted">
            by Miguel Castro
          </span>
          <span className="sr-only">, ir al inicio</span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-sm font-medium tracking-wide text-warm/90 transition-colors hover:text-copper"
            >
              {item.label}
            </a>
          ))}
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-copper px-5 text-sm font-semibold text-obsidian transition-colors hover:bg-copper-light"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar cita
          </a>
        </nav>

        <button
          id="menu-button"
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`absolute left-0 top-[7px] h-px w-5 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute left-0 top-[14px] h-px w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-68px)] overflow-y-auto border-t border-bone/10 bg-obsidian/95 px-5 pb-10 pt-6 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Menú móvil">
          <ul className="flex flex-col">
            {NAV.map((item, i) => (
              <li key={item.href} className="border-b border-bone/10">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-16 items-center justify-between font-display text-3xl text-bone"
                >
                  {item.label}
                  <span className="font-sans text-xs tracking-[0.3em] text-copper">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={WA_GENERAL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-copper px-6 text-base font-semibold text-obsidian"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Agendar por WhatsApp
        </a>
        <p className="mt-5 text-center text-sm text-muted">{BUSINESS.phoneDisplay}</p>
      </div>
    </header>
  );
}
