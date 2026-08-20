import Image from "next/image";
import { Star, MessageSquareQuote, CheckCircle2, Sparkles } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 sm:py-32 relative bg-surface overflow-hidden">
      {/* Subtle Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated border border-gold/20 shadow-gold-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-300 font-semibold">
              Prova Social & Credibilidade
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            A satisfação de quem exige o{" "}
            <span className="text-gold-gradient">melhor padrão</span>
          </h2>
          
          <p className="text-neutral-400 text-base sm:text-lg mt-4 leading-relaxed">
            Mais de 5.000 clientes confiam no nosso trabalho. Veja o que dizem homens que
            não abrem mão da pontualidade, excelência e estilo.
          </p>

          {/* Google Review Live Pill */}
          <div className="mt-6 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-surface-card border border-white/10 shadow-luxury-card">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-gold fill-gold" />
              ))}
            </div>
            <span className="text-xs text-neutral-200 font-medium">
              Nota <strong className="text-white font-bold">4.9 / 5.0</strong> no Google Reviews (+500 avaliações)
            </span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="relative p-8 rounded-3xl bg-surface-card border border-white/5 hover:border-gold/30 shadow-luxury-card hover:shadow-gold-sm transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-6 right-6 text-white/5 group-hover:text-gold/15 transition-colors">
                <MessageSquareQuote className="w-10 h-10" />
              </div>

              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>

                {/* Service Tag */}
                <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-gold bg-gold/10 px-2.5 py-1 rounded-md border border-gold/20 mb-4">
                  {t.service}
                </span>

                {/* Text Content */}
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-8 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>

              {/* Client Info with Avatar */}
              <div className="flex items-center gap-3.5 pt-6 border-t border-white/5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/30 shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-sm font-bold text-white">
                      {t.name}
                    </h3>
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                  </div>
                  <p className="text-xs text-neutral-400">
                    {t.role} • <span className="text-emerald-400">Cliente Verificado</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

