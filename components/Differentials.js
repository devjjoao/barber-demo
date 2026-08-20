import { Crown, Award, Wind, Sparkles, CalendarCheck, Star, CheckCircle2 } from "lucide-react";
import { DIFFERENTIALS } from "@/lib/data";

const ICONS = {
  Crown,
  Award,
  Wind,
  Sparkles,
  CalendarCheck,
  Star,
};

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-24 sm:py-32 relative bg-surface overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated border border-gold/20 shadow-gold-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-300 font-semibold">
              Por que nos escolher
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Diferenciais que definem a nossa{" "}
            <span className="text-gold-gradient">excelência</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg mt-4 leading-relaxed">
            Cada detalhe da Barbearia Prime foi meticulosamente desenhado para proporcionar
            uma experiência única de relaxamento, estilo e respeito ao seu tempo.
          </p>
        </div>

        {/* 6 Differentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DIFFERENTIALS.map((item, index) => {
            const Icon = ICONS[item.icon] || Crown;
            return (
              <div
                key={index}
                className="group relative p-8 rounded-3xl bg-surface-card border border-white/5 hover:border-gold/30 shadow-luxury-card hover:shadow-gold-md transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Subtle Hover Gradient Background */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Icon Frame */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold/20 via-gold/10 to-transparent border border-gold/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-gold-sm transition-all duration-300">
                    <Icon className="w-7 h-7 text-gold transition-transform duration-300" />
                  </div>

                  {/* Title & Checkmark */}
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-gold-light transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom subtle gold accent line */}
                <div className="w-12 h-[2px] bg-white/10 group-hover:bg-gold-gradient group-hover:w-full transition-all duration-500 mt-6 rounded-full" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
