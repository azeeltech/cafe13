import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Reservation from './components/Reservation';
import Location from './components/Location';
import Footer from './components/Footer';
import { Calendar, Phone, Sparkles } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [autofillText, setAutofillText] = useState('');

  // Auto scroll navigation helper
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset navbar height
      const navbarElement = document.getElementById('main-navbar');
      const offset = navbarElement ? navbarElement.offsetHeight : 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Auto-scrolling section tracker (Active Nav indicators)
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'menu', 'gallery', 'reviews', 'location', 'reservation'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReserveWithDishes = (text: string) => {
    setAutofillText(text);
    handleNavigate('reservation');
  };

  return (
    <div className="min-h-screen bg-[#1A120B] text-cream flex flex-col font-sans overflow-x-hidden antialiased">
      
      {/* Floating Glassmorphism Header */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Cinematic Hero */}
      <Hero onNavigate={handleNavigate} />

      {/* Narrative Brand Story segment */}
      <About />

      {/* Interactive Bento Menu system with Bill Simulator */}
      <Menu onReserveWithDishes={handleReserveWithDishes} />

      {/* Elegant 15-item Masonry Grid */}
      <Gallery />

      {/* Google reviews with posting simulation reviews */}
      <Reviews />

      {/* Integrated Google coordinates map layout */}
      <Location />

      {/* Multi-tier booking receipts calendar form */}
      <Reservation 
        autofillEstimateText={autofillText} 
        onClearAutofill={() => setAutofillText('')} 
      />

      {/* Mobile Sticky Quick Action bottom ribbon */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-espresso/90 backdrop-blur-md border-t border-gold/15 py-3.5 px-4 flex sm:hidden justify-around items-center text-xs shadow-2xl">
        <a 
          href="tel:09525566665" 
          className="flex flex-col items-center gap-1 text-gold hover:text-white transition"
        >
          <Phone size={16} />
          <span className="text-[9px] font-mono tracking-widest uppercase">Call Us</span>
        </a>

        <button 
          onClick={() => handleNavigate('menu')} 
          className="flex flex-col items-center gap-1 text-cream hover:text-gold transition"
        >
          <Sparkles size={16} className="text-gold" />
          <span className="text-[9px] font-mono tracking-widest uppercase">Our Menu</span>
        </button>

        <button 
          onClick={() => handleNavigate('reservation')} 
          className="flex flex-col items-center gap-1 text-gold hover:text-white transition"
        >
          <Calendar size={16} />
          <span className="text-[9px] font-mono tracking-widest uppercase">Reserve</span>
        </button>
      </div>

      {/* Multi-coordinates Footer strip */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
