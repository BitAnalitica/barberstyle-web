"use client";

import { useEffect, useState } from "react";
import { WA_GENERAL } from "../lib/site";
import { WhatsAppIcon } from "./icons";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0.05 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={WA_GENERAL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a BARBER STYLE by Miguel Castro"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-4 z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-copper pl-4 pr-5 font-semibold text-obsidian shadow-[0_12px_40px_-10px_rgba(201,138,75,0.7)] transition-all duration-500 hover:bg-copper-light sm:bottom-7 sm:right-7 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="text-sm">WhatsApp</span>
    </a>
  );
}
