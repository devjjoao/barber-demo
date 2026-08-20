import Image from "next/image";
import { Camera, Instagram, ArrowUpRight, Sparkles } from "lucide-react";
import { GALLERY_IMAGES, CONTACT_INFO } from "@/lib/data";

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 sm:py-32 relative bg-background overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-elevated border border-gold/20 shadow-gold-sm mb-4">
              <Camera className="w-3.5 h-3.5 text-gold" />
              <span className="text-xs uppercase tracking-[0.25em] text-neutral-300 font-semibold">
                Portfólio Exclusivo
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Galeria de cortes e{" "}
              <span className="text-gold-gradient">transformações</span>
            </h2>
            <p className="text-neutral-400 text-base sm:text-lg mt-3">
              Confira alguns dos trabalhos realizados diariamente por nossos mestres barbeiros.
            </p>
          </div>

          {/* Instagram Button */}
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-surface-card hover:bg-surface-elevated border border-white/10 hover:border-gold/40 text-neutral-200 hover:text-white transition-all duration-300 shadow-luxury-card text-xs font-semibold uppercase tracking-wider self-start md:self-end group"
          >
            <Instagram className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
            <span>Siga {CONTACT_INFO.instagram}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, i) => {
            const isLarge = i === 0 || i === 3;
            return (
              <div
                key={i}
                className={`relative rounded-3xl overflow-hidden group border border-white/10 shadow-luxury-card ${
                  isLarge ? "sm:row-span-1 lg:h-[400px]" : "h-[340px] lg:h-[400px]"
                }`}
              >
                <Image
                  src={img.url}
                  alt={img.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between">
                  <div className="self-end">
                    <span className="w-9 h-9 rounded-full bg-surface-elevated/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-y-0 translate-y-2">
                      <Sparkles className="w-4 h-4 text-gold" />
                    </span>
                  </div>

                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-1 block">
                      Barbearia Prime
                    </span>
                    <h3 className="font-display text-xl font-bold text-white mb-1">
                      {img.title}
                    </h3>
                    <p className="text-neutral-400 text-xs line-clamp-1">
                      {img.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

