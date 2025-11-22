import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    name: 'Dr. Michael Weber',
    role: 'Privathaushalt, München',
    image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzY2NzA0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quote: 'Die Smart-Home-Lösung hat unser Leben komplett verändert. Alles funktioniert perfekt und intuitiv.',
    rating: 5,
  },
  {
    name: 'Sandra Hoffmann',
    role: 'Geschäftsführerin, TechCorp GmbH',
    image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzY2NzA0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quote: 'Professionelle Beratung und erstklassige Umsetzung. Die Energieeinsparungen sind beeindruckend.',
    rating: 5,
  },
  {
    name: 'Thomas Schneider',
    role: 'Immobilienverwaltung, Hamburg',
    image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzY2NzA0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    quote: 'Die Automatisierung unserer Wohnanlage war ein voller Erfolg. Mieter sind begeistert.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-[var(--color-graphite)]">Was unsere Kunden sagen</h2>
          <p className="max-w-2xl mx-auto">
            Vertrauen Sie auf die Erfahrungen zufriedener Kunden aus ganz Deutschland.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-[var(--color-soft-ivory)] rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all border border-[var(--color-soft-silver)]/30"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-[var(--color-soft-blue)] to-[var(--color-champagne-gold)]">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
                <div>
                  <h3 className="text-[var(--color-graphite)]">{testimonial.name}</h3>
                  <p className="text-sm">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[var(--color-champagne-gold)] text-[var(--color-champagne-gold)]" />
                ))}
              </div>

              <p className="italic">&ldquo;{testimonial.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
