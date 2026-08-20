import { Scissors, Flame, Crown, Sparkles, ShieldCheck, Gem, Clock, Check, ArrowRight } from "lucide-react";
import { SERVICES, getServiceWhatsAppLink } from "@/lib/data";

const ICONS = {
  Scissors,
  Flame,
  Crown,
  Sparkles,
  ShieldCheck,
  Gem,
};

export default function Services() {
  return (
    <section id="servicos" className="py-24 sm:py-32 relative bg-background overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated border border-gold/20 shadow-gold-sm mb-4">
            <Scissors className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-300 font-semibold">
              Menu de Serviços
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Experiências pensadas para o seu{" "}
            <span className="text-gold-gradient">máximo estilo</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg mt-4 leading-relaxed">
            Escolha o serviço ideal para o seu momento. Todos os atendimentos incluem lavagem
            refrescante, finalização de alta qualidade e bebidas cortesia do nosso bar.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon] || Scissors;
            const isPopular = service.popular;

            return (
              <div
                key={service.id}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? "bg-gradient-to-b from-surface-elevated via-surface-card to-background border-2 border-gold/60 shadow-gold-md hover:shadow-gold-lg hover:-translate-y-2"
                    : "bg-surface-card border border-white/10 hover:border-gold/30 shadow-luxury-card hover:shadow-gold-sm hover:-translate-y-1.5"
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold-gradient text-black font-bold text-[11px] uppercase tracking-widest px-4 py-1 rounded-full shadow-gold-sm flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5 text-black" />
                    <span>Mais Escolhido</span>
                  </div>
                )}

                <div>
                  {/* Top Header: Icon + Category + Duration */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isPopular
                        ? "bg-gold text-black shadow-gold-sm"
                        : "bg-gold/10 border border-gold/30 text-gold"
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 bg-surface-elevated px-2.5 py-1 rounded-lg border border-white/5">
                        {service.category}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] text-neutral-400 bg-surface-elevated px-2.5 py-1 rounded-lg border border-white/5">
                        <Clock className="w-3 h-3 text-gold" />
                        <span>{service.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Service Title & Price */}
                  <div className="flex items-baseline justify-between gap-2 mb-3">
                    <h3 className="font-display text-xl font-bold text-white">
                      {service.name}
                    </h3>
                  </div>

                  <div className="mb-4">
                    <span className="font-display text-3xl font-extrabold text-gold-gradient">
                      {service.price}
                    </span>
                    <span className="text-neutral-400 text-xs ml-1.5">/ sessão</span>
                  </div>

                  {/* Description */}
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>

                  {/* Features / Inclusions */}
                  <div className="space-y-2.5 pt-4 border-t border-white/5 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                        <div className="w-4 h-4 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-gold" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Service Specific Booking Button */}
                <a
                  href={getServiceWhatsAppLink(service.name)}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full py-3.5 rounded-xl font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
                    isPopular
                      ? "bg-gold-gradient hover:bg-gold-gradient-hover text-black shadow-gold-sm hover:shadow-gold-md hover:scale-[1.02]"
                      : "bg-surface-elevated hover:bg-gold/15 text-neutral-200 hover:text-white border border-white/10 hover:border-gold/40 hover:scale-[1.02]"
                  }`}
                >
                  <span>Agendar Este Serviço</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom Combo Reassurance Note */}
        <div className="mt-14 text-center">
          <p className="text-xs text-neutral-400">
            Dúvidas sobre o melhor corte para seu formato de rosto?{" "}
            <a href={getServiceWhatsAppLink("Consultoria de Visagismo")} target="_blank" rel="noreferrer" className="text-gold underline hover:text-gold-light">
              Fale com um barbeiro especialista via WhatsApp
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}

