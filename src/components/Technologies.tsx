import { MonitorSmartphone, Wifi, Video, Mic, Smartphone } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const technologies = [
  {
    icon: MonitorSmartphone,
    title: 'Touch-Panels',
    description: 'Elegante Wandpanels zur zentralen Steuerung',
  },
  {
    icon: Wifi,
    title: 'Sensoren & IoT-Geräte',
    description: 'Vernetzte Sensoren für intelligente Automatisierung',
  },
  {
    icon: Video,
    title: 'Kamerasysteme',
    description: 'HD-Kameras mit KI-gestützter Erkennung',
  },
  {
    icon: Mic,
    title: 'Smart-Speaker',
    description: 'Sprachsteuerung für alle Systeme',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Dashboard',
    description: 'Vollständige Kontrolle von überall',
  },
];

export function Technologies() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[var(--color-soft-ivory)] to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-[var(--color-graphite)]">Smart-Home Technologien</h2>
          <p className="max-w-2xl mx-auto">
            Modernste Technologie für ein intelligentes Zuhause der nächsten Generation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-soft-blue)]/30 to-[var(--color-champagne-gold)]/30 rounded-3xl blur-3xl" />
            <div className="relative bg-white/50 backdrop-blur-sm rounded-3xl p-4 shadow-xl border border-white">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1717323454555-f053c31ff4b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjBjb250cm9sJTIwcGFuZWx8ZW58MXx8fHwxNzYzNjI2MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Smart Home Control Panel"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>

          <div className="space-y-6">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-white"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-soft-blue)] to-[var(--color-champagne-gold)]/70 flex items-center justify-center shadow-sm">
                  <tech.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="mb-1 text-[var(--color-graphite)]">{tech.title}</h3>
                  <p className="text-sm">{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
