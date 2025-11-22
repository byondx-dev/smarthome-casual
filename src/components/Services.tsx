import { Home, Building, Blocks, Camera, Lightbulb, Brain } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Smart-Home für Privathaushalte',
    description: 'Vollständige Automatisierung Ihres Zuhauses für maximalen Komfort und Sicherheit.',
  },
  {
    icon: Building,
    title: 'Smart-Building für Unternehmen',
    description: 'Professionelle Gebäudeautomation für effiziente und moderne Arbeitsumgebungen.',
  },
  {
    icon: Blocks,
    title: 'Automatisierung für Wohnblöcke',
    description: 'Intelligente Lösungen für Apartmentanlagen und Mehrfamilienhäuser.',
  },
  {
    icon: Camera,
    title: 'Sicherheits- und Überwachungssysteme',
    description: 'Modernste Kamera- und Alarmsysteme für umfassenden Schutz.',
  },
  {
    icon: Lightbulb,
    title: 'Licht-, Klima- & Rollladensteuerung',
    description: 'Intuitive Steuerung aller Komfortfunktionen per App oder Sprachbefehl.',
  },
  {
    icon: Brain,
    title: 'AI-basierte Energieoptimierung',
    description: 'Künstliche Intelligenz zur automatischen Reduzierung des Energieverbrauchs.',
  },
];

export function Services() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-[var(--color-graphite)]">Unsere Leistungen</h2>
          <p className="max-w-2xl mx-auto">
            Umfassende Smart-Home-Lösungen für jeden Bedarf – von der Planung bis zur Umsetzung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden bg-gradient-to-br from-white via-[var(--color-soft-ivory)] to-white rounded-3xl p-8 shadow-md hover:shadow-xl transition-all border border-[var(--color-soft-silver)]/30"
              style={{
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[var(--color-soft-blue)]/20 to-transparent rounded-full blur-2xl transform translate-x-8 -translate-y-8" />
              
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--color-champagne-gold)] to-[var(--color-soft-blue)] flex items-center justify-center mb-6 shadow-sm">
                  <service.icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 text-[var(--color-graphite)]">{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
