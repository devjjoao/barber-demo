import { Scissors, Calendar, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/data";

export default function CTAFinal() {
  return (
    <section id="contato" className="py-24 sm:py-32 relative bg-surface overflow-hidden">
      {/* Background Decorative Mesh & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(212,175,55,0.18),rgba(255,255,255,0))]" />
      
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Luxury Frame Card */}
        <div className="relative rounded-3xl p-8 sm:p-14 lg:p-16 bg-gradient-to-b from-surface-elevated/90 via-surface-card/95 to-background border border-gold/40 shadow-2xl shadow-gold/10 text-center overflow-hidden">
          
          {/* Top Corner Accents */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-gold/30 shadow-gold-sm mb-6">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-200 font-semibold">
              Agendamento Exclusivo
            </span>
          </div>

          {/* Title */}
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight max-w-3xl mx-auto mb-6">
            Pronto para transformar sua imagem e{" "}
            <span className="text-gold-gradient block sm:inline">
              elevar sua confiança?
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-neutral-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Garanta seu horário na Barbearia Prime em menos de 1 minuto. Sem filas, com pontualidade britânica e atendimento premium.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full font-bold text-base text-black bg-gold-gradient shadow-gold-md hover:shadow-gold-lg transition-all duration-300 hover:scale-[1.04] active:scale-[0.98] w-full sm:w-auto"
            >
              <Calendar className="w-5 h-5 text-black group-hover:rotate-12 transition-transform duration-300" />
              <span className="tracking-wide uppercase font-extrabold">Agendar pelo WhatsApp Agora</span>
              <ArrowRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Reassurance Micro-items */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-neutral-300 border-t border-white/10 pt-8">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
              <span>Confirmação Imediata</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
              <span>Chopp Artesanal ou Café Cortesia</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
              <span>Estacionamento Gratuito</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

