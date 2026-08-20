import { Scissors, MapPin, Phone, Instagram, Clock, MessageCircle, ArrowUp, Mail, ExternalLink } from "lucide-react";
import { CONTACT_INFO, NAV_LINKS, WHATSAPP_LINK } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-white/10 pt-20 pb-12 relative overflow-hidden">
      {/* Background Subtle Radial Lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gold/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/5">
          
          {/* Column 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a href="#inicio" className="group flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-white mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-light via-gold to-gold-dark p-[1px] shadow-gold-sm">
                <div className="w-full h-full bg-background rounded-[11px] flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-gold group-hover:rotate-12 transition-transform duration-300" />
                </div>
              </div>
              <span className="leading-tight">
                BARBEARIA <span className="text-gold-gradient font-black">PRIME</span>
              </span>
            </a>

            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              A experiência definitiva em cuidados masculinos. Cortes de alta precisão, barboterapia relaxante e visagismo personalizado para homens que valorizam o seu tempo e estilo.
            </p>

            {/* Social Channels */}
            <div className="flex items-center gap-3">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram da Barbearia Prime"
                className="w-10 h-10 rounded-xl bg-surface-elevated border border-white/10 flex items-center justify-center text-neutral-300 hover:text-gold hover:border-gold/40 hover:scale-105 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp da Barbearia Prime"
                className="w-10 h-10 rounded-xl bg-surface-elevated border border-white/10 flex items-center justify-center text-neutral-300 hover:text-gold hover:border-gold/40 hover:scale-105 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\D/g, "")}`}
                aria-label="Ligar para Barbearia Prime"
                className="w-10 h-10 rounded-xl bg-surface-elevated border border-white/10 flex items-center justify-center text-neutral-300 hover:text-gold hover:border-gold/40 hover:scale-105 transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-gold transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-gold/40 text-xs">›</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Location (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              Localização & Contato
            </h3>
            <div className="space-y-3.5 text-sm text-neutral-400">
              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 hover:text-neutral-200 transition-colors group"
              >
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-neutral-200 font-medium">{CONTACT_INFO.address}</p>
                  <p className="text-xs text-neutral-500">{CONTACT_INFO.city} (Estacionamento Grátis)</p>
                </div>
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-gold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold shrink-0" />
                <span>{CONTACT_INFO.whatsapp}</span>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Column 4: Opening Hours (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              Horário de Atendimento
            </h3>
            <div className="space-y-3 text-sm text-neutral-400 bg-surface-card p-4 rounded-2xl border border-white/5">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-neutral-200 font-medium">{CONTACT_INFO.schedule.weekdays}</p>
                  <p className="text-neutral-300">{CONTACT_INFO.schedule.saturday}</p>
                  <p className="text-xs text-neutral-500 mt-1">{CONTACT_INFO.schedule.sunday}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Agendamentos Abertos
                </span>
                <a href="#inicio" className="text-gold text-xs hover:underline inline-flex items-center gap-1">
                  Topo <ArrowUp className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            &copy; {currentYear} Barbearia Prime. Todos os direitos reservados.
          </p>

          <p className="text-neutral-500">
            Desenvolvido com excelência & tecnologia de alto padrão.
          </p>
        </div>

      </div>
    </footer>
  );
}

