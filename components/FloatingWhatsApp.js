"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/data";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show when scrolled past 250px
      setVisible(window.scrollY > 250);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip on Desktop */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        className="hidden md:flex items-center gap-2 bg-surface-elevated/95 border border-gold/30 px-3.5 py-2 rounded-full shadow-2xl backdrop-blur-md text-xs text-neutral-200 hover:text-white transition-all hover:scale-105"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        <span className="font-medium">Agendar Horário Online</span>
      </a>

      {/* Floating Glowing Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="relative group w-14 h-14 rounded-full bg-gold-gradient p-[1px] shadow-gold-md hover:shadow-gold-lg transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
      >
        <div className="w-full h-full rounded-full bg-surface-elevated group-hover:bg-gold-gradient transition-colors flex items-center justify-center">
          <MessageCircle className="w-6 h-6 text-gold group-hover:text-black transition-colors" />
        </div>

        {/* Pulse Ring */}
        <span className="absolute -inset-1 rounded-full bg-gold/30 animate-pulse pointer-events-none" />
      </a>
    </div>
  );
}
