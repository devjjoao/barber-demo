"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, Sparkles, MessageCircle } from "lucide-react";
import { FAQ_ITEMS, WHATSAPP_LINK } from "@/lib/data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 relative bg-background overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated border border-gold/20 shadow-gold-sm mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-300 font-semibold">
              Tire suas dúvidas
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Perguntas <span className="text-gold-gradient">frequentes</span>
          </h2>
          
          <p className="text-neutral-400 text-base sm:text-lg mt-3">
            Tudo o que você precisa saber sobre o atendimento e a experiência na Barbearia Prime.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-surface-elevated border-gold/40 shadow-gold-sm"
                    : "bg-surface-card border-white/5 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className={`font-display text-base sm:text-lg font-semibold transition-colors ${
                    isOpen ? "text-gold-light" : "text-white"
                  }`}>
                    {item.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? "bg-gold text-black rotate-180" : "bg-surface-elevated text-neutral-400"
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-neutral-300 text-sm sm:text-base leading-relaxed border-t border-white/5">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions */}
        <div className="mt-12 p-6 rounded-2xl bg-surface-card border border-white/5 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h3 className="font-display text-base font-bold text-white">
              Ainda tem alguma dúvida específica?
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Nossa equipe está disponível online para te atender agora.
            </p>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-black font-semibold text-xs uppercase tracking-wider shadow-gold-sm hover:scale-105 transition-transform shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
