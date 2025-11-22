import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[var(--color-soft-silver)]/30">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-champagne-gold)] to-[var(--color-soft-blue)] flex items-center justify-center shadow-sm">
              <span className="text-white">BX</span>
            </div>
            <div>
              <div className="text-[var(--color-graphite)]">ByondX Smart-Home</div>
              <div className="text-xs text-[var(--color-medium-gray)]">Teil der ByondX Group</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-[var(--color-graphite)] hover:text-[var(--color-medium-gray)] transition-colors">
              Startseite
            </a>
            <a href="#" className="text-[var(--color-graphite)] hover:text-[var(--color-medium-gray)] transition-colors">
              Leistungen
            </a>
            <a href="#" className="text-[var(--color-graphite)] hover:text-[var(--color-medium-gray)] transition-colors">
              Technologien
            </a>
            <a href="#" className="text-[var(--color-graphite)] hover:text-[var(--color-medium-gray)] transition-colors">
              Kontakt
            </a>
            <button className="px-6 py-2 bg-[var(--color-champagne-gold)] text-[var(--color-graphite)] rounded-full hover:bg-[#d0bb91] transition-all shadow-sm">
              Beratung
            </button>
          </nav>

          <button
            className="md:hidden w-10 h-10 flex items-center justify-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-[var(--color-graphite)]" />
            ) : (
              <Menu className="w-6 h-6 text-[var(--color-graphite)]" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-[var(--color-soft-silver)]/30 flex flex-col gap-4">
            <a href="#" className="text-[var(--color-graphite)] hover:text-[var(--color-medium-gray)] transition-colors">
              Startseite
            </a>
            <a href="#" className="text-[var(--color-graphite)] hover:text-[var(--color-medium-gray)] transition-colors">
              Leistungen
            </a>
            <a href="#" className="text-[var(--color-graphite)] hover:text-[var(--color-medium-gray)] transition-colors">
              Technologien
            </a>
            <a href="#" className="text-[var(--color-graphite)] hover:text-[var(--color-medium-gray)] transition-colors">
              Kontakt
            </a>
            <button className="px-6 py-2 bg-[var(--color-champagne-gold)] text-[var(--color-graphite)] rounded-full hover:bg-[#d0bb91] transition-all shadow-sm">
              Beratung
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
