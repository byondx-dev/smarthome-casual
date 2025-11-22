import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Form handling would go here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[var(--color-soft-ivory)] to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-[var(--color-graphite)]">Kontaktieren Sie uns</h2>
          <p className="max-w-2xl mx-auto">
            Lassen Sie uns gemeinsam Ihr perfektes Smart-Home-System entwickeln.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-soft-blue)] to-[var(--color-champagne-gold)] flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="mb-1 text-[var(--color-graphite)]">E-Mail</h3>
                <p>kontakt@byondx-smarthome.de</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-soft-blue)] to-[var(--color-champagne-gold)] flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="mb-1 text-[var(--color-graphite)]">Telefon</h3>
                <p>+49 (0) 89 1234 5678</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-soft-blue)] to-[var(--color-champagne-gold)] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="mb-1 text-[var(--color-graphite)]">Standort</h3>
                <p>Musterstraße 123<br />80331 München, Deutschland</p>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-[var(--color-soft-silver)]/30">
              <div className="aspect-video bg-gradient-to-br from-[var(--color-soft-blue)]/20 to-[var(--color-champagne-gold)]/20 rounded-xl flex items-center justify-center">
                <MapPin className="w-12 h-12 text-[var(--color-medium-gray)]" />
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2 text-[var(--color-graphite)]">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--color-soft-silver)] bg-white/80 focus:outline-none focus:ring-2 focus:ring-[var(--color-champagne-gold)] transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-[var(--color-graphite)]">
                  E-Mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--color-soft-silver)] bg-white/80 focus:outline-none focus:ring-2 focus:ring-[var(--color-champagne-gold)] transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block mb-2 text-[var(--color-graphite)]">
                  Telefonnummer
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--color-soft-silver)] bg-white/80 focus:outline-none focus:ring-2 focus:ring-[var(--color-champagne-gold)] transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 text-[var(--color-graphite)]">
                  Nachricht
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--color-soft-silver)] bg-white/80 focus:outline-none focus:ring-2 focus:ring-[var(--color-champagne-gold)] transition-all resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[var(--color-champagne-gold)] to-[var(--color-soft-blue)] text-[var(--color-graphite)] rounded-xl hover:shadow-lg transition-all"
              >
                Nachricht senden
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
