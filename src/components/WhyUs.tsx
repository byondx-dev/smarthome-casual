import { Cpu, Shield, Zap, Building2 } from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: 'Intelligente Automatisierung',
    description: 'Modernste KI-gestützte Systeme für nahtlose Steuerung aller Smart-Home-Funktionen.',
  },
  {
    icon: Shield,
    title: 'Sicherheit & Überwachung',
    description: 'Umfassende Sicherheitslösungen mit modernsten Kamera- und Alarmsystemen.',
  },
  {
    icon: Zap,
    title: 'Energieoptimierung',
    description: 'Intelligente Energieverwaltung zur Reduzierung von Kosten und CO₂-Ausstoß.',
  },
  {
    icon: Building2,
    title: 'Skalierbare Lösungen',
    description: 'Perfekt angepasst für Privathaushalte, Firmen, Wohnblöcke und Konzerne.',
  },
];

export function WhyUs() {
  return (
    <section className="py-24 px-6 bg-[var(--color-soft-ivory)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-[var(--color-graphite)]">Warum wir?</h2>
          <p className="max-w-2xl mx-auto">
            Wir bieten maßgeschneiderte Smart-Home-Lösungen, die Komfort, Sicherheit und Effizienz vereinen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-sm hover:shadow-md transition-all border border-white"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-soft-blue)] to-[var(--color-champagne-gold)] flex items-center justify-center mb-6">
                <feature.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="mb-4 text-[var(--color-graphite)]">{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
