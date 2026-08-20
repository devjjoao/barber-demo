import Image from "next/image";
import { Star, ShieldCheck, Users, Crown, ArrowRight, Scissors, Sparkles, CheckCircle2 } from "lucide-react";
import { WHATSAPP_LINK, STATS } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-12 overflow-hidden bg-background"
    >
      {/* Background Image with Luxury Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=85"
          alt="Interior da Barbearia Prime"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30 scale-105 transition-transform duration-1000"
        />
        {/* Multi-layered Gradients for Deep Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/50" />
        <div className="absolute inset-0 bg-radial-luxury" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Top Luxury Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-elevated/90 border border-gold/30 shadow-gold-sm mb-6 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-gold animate-pulse" />
              <span className="text-xs uppercase tracking-[0.25em] text-neutral-200 font-semibold">
                Barbearia de Alto Padrão
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span className="text-xs text-gold font-medium">Experiência VIP</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              A arte do corte & estilo para homens de{" "}
              <span className="text-gold-gradient block sm:inline">
                alto padrão.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-neutral-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mb-8">
              Mais do que um corte de cabelo ou barba, um momento de renovação e confiança.
              Descubra o visagismo masculino personalizado em um ambiente exclusivo com atendimento impecável.
            </p>

            {/* CTA Button Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-sm text-black bg-gold-gradient shadow-gold-md hover:shadow-gold-lg transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
              >
                <Scissors className="w-4 h-4 text-black group-hover:rotate-45 transition-transform duration-300" />
                <span className="tracking-wide uppercase font-bold">Agendar Horário VIP</span>
                <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-medium text-sm text-neutral-200 bg-surface-elevated/80 hover:bg-surface-elevated border border-white/10 hover:border-gold/40 hover:text-white transition-all duration-300 backdrop-blur-md"
              >
                <span>Conhecer Serviços & Preços</span>
              </a>
            </div>

            {/* Mini Trust Guarantee */}
            <div className="flex items-center gap-6 pt-2 text-xs text-neutral-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold" />
                <span>Sem tempo de espera</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold" />
                <span>Chopp ou Café Cortesia</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-gold" />
                <span>Estacionamento Grátis</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Frame with Floating Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Visual Hero Showcase Card */}
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-black/90 group">
              <Image
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=85"
                alt="Mestre Barbeiro em atendimento"
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-gold text-xs uppercase tracking-[0.2em] font-semibold mb-1">
                  Experiência Exclusiva
                </p>
                <h3 className="font-display text-xl text-white font-bold">
                  Precisão, Toalha Quente & Visagismo
                </h3>
              </div>
            </div>

            {/* Floating Card 1: 4.9 Stars Rating */}
            <div className="absolute -top-4 -right-2 sm:-right-4 bg-surface-elevated/90 backdrop-blur-xl border border-gold/30 p-4 rounded-2xl shadow-gold-sm animate-float-slow hidden sm:flex flex-col gap-2 max-w-[210px]">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-gold fill-gold" />
                ))}
                <span className="text-xs font-bold text-white ml-1">4.9</span>
              </div>
              <p className="text-[11px] font-medium text-neutral-300 leading-tight">
                ⭐ <strong className="text-white">4.9 de avaliação</strong> no Google (+500 reviews)
              </p>
            </div>

            {/* Floating Card 2: +500 Clientes Satisfeitos */}
            <div className="absolute -bottom-6 -left-2 sm:-left-6 bg-surface-elevated/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl animate-float-delayed flex items-center gap-3 max-w-[220px]">
              <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-gold" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white leading-tight">+500 Clientes</span>
                <span className="text-[11px] text-neutral-400">Satisfeitos todo mês</span>
              </div>
            </div>

            {/* Floating Badge 3: Atendimento Premium */}
            <div className="absolute top-1/2 -right-4 sm:-right-8 -translate-y-1/2 bg-surface-card/90 backdrop-blur-xl border border-white/10 px-3.5 py-2.5 rounded-full shadow-lg hidden md:flex items-center gap-2">
              <Crown className="w-4 h-4 text-gold" />
              <span className="text-xs font-semibold text-neutral-200">Atendimento Premium</span>
            </div>

          </div>

        </div>
      </div>

      {/* Bottom Metrics Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-surface-card/80 border border-white/10 backdrop-blur-xl shadow-luxury-card">
          {STATS.map((stat, i) => (
            <div key={i} className="flex flex-col text-center sm:text-left px-2 sm:px-4 border-r last:border-r-0 border-white/5">
              <span className="font-display text-2xl sm:text-3xl font-bold text-gold-gradient">
                {stat.value}
              </span>
              <span className="text-sm font-semibold text-neutral-200 mt-0.5">
                {stat.label}
              </span>
              <span className="text-[11px] text-neutral-400 hidden sm:block mt-0.5">
                {stat.highlight}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

