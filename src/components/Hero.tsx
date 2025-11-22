import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1661099548731-fc8f74fc9dd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzbWFydCUyMGhvbWUlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjM2ODM4MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury Smart Home Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/50 to-white/80" />
      </div>
      
      <div className="relative h-full flex items-center justify-center px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="backdrop-blur-sm bg-white/40 rounded-3xl p-12 shadow-lg border border-white/60">
            <h1 className="mb-6 text-[var(--color-graphite)]">
              Smart-Home-Lösungen für Ihr Zuhause und Ihr Unternehmen
            </h1>
            <p className="mb-10 max-w-3xl mx-auto">
              Von Privathaushalten bis zu großen Konzernen – wir automatisieren Komfort, Sicherheit und Energieeffizienz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-[var(--color-champagne-gold)] text-[var(--color-graphite)] rounded-full hover:bg-[#d0bb91] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                Beratung anfordern
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white/70 backdrop-blur-sm text-[var(--color-graphite)] rounded-full hover:bg-white transition-all shadow-md hover:shadow-lg border border-[var(--color-soft-silver)]">
                Unsere Lösungen
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
