import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[var(--color-soft-ivory)] px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="mb-4 text-[var(--color-graphite)]">ByondX Smart-Home</h3>
            <p className="text-sm">
              Intelligente Lösungen für Ihr Zuhause und Ihr Unternehmen.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-[var(--color-graphite)]">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-[var(--color-medium-gray)] hover:text-[var(--color-graphite)] transition-colors">
                  Startseite
                </a>
              </li>
              <li>
                <a href="#" className="text-[var(--color-medium-gray)] hover:text-[var(--color-graphite)] transition-colors">
                  Leistungen
                </a>
              </li>
              <li>
                <a href="#" className="text-[var(--color-medium-gray)] hover:text-[var(--color-graphite)] transition-colors">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[var(--color-graphite)]">Rechtliches</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-[var(--color-medium-gray)] hover:text-[var(--color-graphite)] transition-colors">
                  Impressum
                </a>
              </li>
              <li>
                <a href="#" className="text-[var(--color-medium-gray)] hover:text-[var(--color-graphite)] transition-colors">
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="#" className="text-[var(--color-medium-gray)] hover:text-[var(--color-graphite)] transition-colors">
                  AGB
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[var(--color-graphite)]">Folgen Sie uns</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all shadow-sm"
              >
                <Facebook className="w-5 h-5 text-[var(--color-medium-gray)]" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all shadow-sm"
              >
                <Instagram className="w-5 h-5 text-[var(--color-medium-gray)]" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all shadow-sm"
              >
                <Linkedin className="w-5 h-5 text-[var(--color-medium-gray)]" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all shadow-sm"
              >
                <Twitter className="w-5 h-5 text-[var(--color-medium-gray)]" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--color-soft-silver)]/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--color-medium-gray)]">
            &copy; 2025 ByondX Smart-Home. Alle Rechte vorbehalten.
          </p>
          <p className="text-sm text-[var(--color-medium-gray)]">
            Ein Unternehmen der <span className="text-[var(--color-graphite)]">ByondX Group</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
