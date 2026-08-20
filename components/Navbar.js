"use client";

import { useState, useEffect } from "react";
import { Scissors, Menu, X, Calendar, Phone, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, WHATSAPP_LINK } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-2xl shadow-black/80"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#inicio"
            className="group flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-white"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-light via-gold to-gold-dark p-[1px] shadow-gold-sm transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-background rounded-[11px] flex items-center justify-center">
                <Scissors className="w-5 h-5 text-gold group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="leading-tight text-lg md:text-xl">
                BARBEARIA <span className="text-gold-gradient font-black">PRIME</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-400 font-sans font-medium">
                Estilo & Tradição
              </span>
            </div>
          </a>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-surface-elevated/70 border border-white/5 px-4 py-1.5 rounded-full backdrop-blur-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-neutral-300 hover:text-white px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Status & CTA */}
          <div className="hidden sm:flex items-center gap-4">
            {/* Live Status Pill */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-card border border-white/5 text-xs text-neutral-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Aberto hoje até 20h</span>
            </div>

            {/* Premium CTA Button */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-xs text-black bg-gold-gradient shadow-gold-sm hover:shadow-gold-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] overflow-hidden"
            >
              <Calendar className="w-4 h-4 text-black transition-transform group-hover:-rotate-12 duration-200" />
              <span className="font-semibold tracking-wide uppercase">Agendar VIP</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-xl bg-surface-elevated border border-white/10 text-neutral-200 hover:text-white transition-colors"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer / Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed top-20 right-4 left-4 bg-surface-elevated/95 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-2xl transition-all">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2 text-xs text-neutral-300">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Atendimento presencial e online</span>
              </div>
              <span className="text-[11px] text-gold font-medium">Barbearia Prime</span>
            </div>

            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-neutral-200 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-500" />
                </a>
              ))}
            </nav>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full py-3.5 rounded-xl bg-gold-gradient text-black font-semibold text-center text-sm shadow-gold-sm flex items-center justify-center gap-2 uppercase tracking-wide"
              >
                <Calendar className="w-4 h-4 text-black" />
                <span>Agendar pelo WhatsApp</span>
              </a>

              <p className="text-center text-xs text-neutral-500">
                Horário: Seg a Sáb das 09h às 20h
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

