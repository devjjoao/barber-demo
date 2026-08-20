import Image from "next/image";
import { Sparkles, Shield, Coffee, Scissors, Award, ArrowRight } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/data";

export default function About() {
  const HIGHLIGHTS = [
    {
      icon: Coffee,
      title: "Lounge Bar & Café Gourmet",
      desc: "Chopp artesanal gelado ou expresso especial de boas-vindas.",
    },
    {
      icon: Shield,
      title: "Biossegurança Total",
      desc: "Navalhetes 100% descartáveis e materiais esterilizados em autoclave.",
    },
    {
      icon: Scissors,
      title: "Visagismo Personalizado",
      desc: "Análise da estrutura facial para valorizar sua imagem profissional e pessoal.",
    },
    {
      icon: Award,
      title: "Mestres Premiados",
      desc: "Profissionais com aperfeiçoamento contínuo nas maiores academias do país.",
    },
  ];

  return (
    <section id="sobre" className="py-24 sm:py-32 relative bg-surface overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Composition with Badges */}
          <div className="lg:col-span-6 relative">
            
            {/* Main Image Frame */}
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/5] max-w-md mx-auto group">
              <Image
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=900&q=85"
                alt="Ambiente exclusivo da Barbearia Prime"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-surface-card/95 border border-gold/40 p-5 rounded-2xl shadow-gold-sm backdrop-blur-xl max-w-[240px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gold-gradient text-black font-bold flex items-center justify-center font-display text-lg">
                  8+
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm">Anos de História</h4>
                  <p className="text-[11px] text-neutral-400">Elevando o padrão</p>
                </div>
              </div>
              <p className="text-[11px] text-neutral-300 border-t border-white/5 pt-2">
                Referência consolidada em cortes de alta precisão e barboterapia.
              </p>
            </div>

            {/* Secondary Floating Guarantee */}
            <div className="absolute -top-4 -left-2 sm:left-4 bg-surface-elevated/90 border border-white/10 px-4 py-2.5 rounded-full shadow-lg backdrop-blur-md hidden sm:flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-xs font-semibold text-neutral-200">Tradição & Visagismo</span>
            </div>

          </div>

          {/* Right Column: Narrative & Highlights */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated border border-gold/20 shadow-gold-sm mb-4">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="text-xs uppercase tracking-[0.25em] text-neutral-300 font-semibold">
                Nossa Essência
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              O ponto de encontro entre a{" "}
              <span className="text-gold-gradient">tradição clássica</span> e o estilo contemporâneo.
            </h2>

            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed mb-6">
              Fundada com o propósito de redefinir o cuidado masculino, a Barbearia Prime
              oferece um santuário de tranquilidade e sofisticação. Aqui, seu corte de cabelo
              e alinhamento de barba não são meras tarefas rotineiras — são uma declaração de identidade.
            </p>

            {/* 4 Pillars Checklist Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-surface-card border border-white/5 hover:border-gold/20 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-gold/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-gold" />
                      </div>
                      <h3 className="font-display font-semibold text-white text-sm">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-neutral-400 text-xs leading-relaxed pl-9">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* WhatsApp Booking CTA */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-xs text-black bg-gold-gradient shadow-gold-sm hover:shadow-gold-md transition-all duration-300 hover:scale-[1.03] uppercase tracking-wider"
            >
              <span>Agendar Minha Experiência VIP</span>
              <ArrowRight className="w-4 h-4" />
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}

