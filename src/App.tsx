import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Space from './components/Space';
import Care from './components/Care';
import Location from './components/Location';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-beige-light font-sans text-text-dark selection:bg-accent selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Space />
        <Care />
        <Location />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
