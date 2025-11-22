import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhyUs } from './components/WhyUs';
import { InteractiveHouse } from './components/InteractiveHouse';
import { Technologies } from './components/Technologies';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <InteractiveHouse />
        <Technologies />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}