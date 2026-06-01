import { ArrowDown, Star, Milestone, Coffee, Heart, Users } from 'lucide-react';
import Tilt3D from './Tilt3D';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  // Cinematic slideshow panels using carefully-themed high-res warm atmospheric restaurant images
  const slides = [
    {
      img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1600',
      tagline: 'Gourmet Barista Crafted Coffee'
    },
    {
      img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600',
      tagline: 'Warm Romantic Amber Ambience'
    },
    {
      img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80&w=1600',
      tagline: 'Signature Boring Road Nest Swings'
    }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12"
    >
      {/* Cinematic Media Slideshow - uses high-contrast overlay & blur guards */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#1A120B]/50 to-[#1A120B] z-10" />
        <div className="absolute inset-0 bg-black/55 z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A120B] to-transparent z-10" />
        
        {/* Soft atmospheric slow scale slide frame */}
        <div className="w-full h-full relative overflow-hidden">
          <img
            src={slides[0].img}
            alt="Cafe 13 Ambiance Patna"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
        </div>
      </div>

      {/* Floating Sparkles & Moving Steam Particles (Micro Animation) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-32 h-32 bg-gold/5 blur-[90px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-gold/10 blur-[110px] rounded-full animate-pulse" />
        
        {/* Anti-Gravity CSS floating beans or particles */}
        <div className="absolute top-1/3 left-10 w-2 h-2 bg-gold/40 rounded-full animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-3.5 h-3.5 bg-gold/20 rounded-full animate-float-delayed" />
        <div className="absolute top-1/4 right-10 w-1.5 h-1.5 bg-gold/30 rounded-full animate-float-delayed" />
        <div className="absolute bottom-1/3 right-1/5 w-2.5 h-2.5 bg-gold/25 rounded-full animate-float" />
      </div>

      {/* Main Content Pane */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20 text-center flex flex-col items-center">
        
        {/* Micro-story top category */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3C2A21]/75 border border-gold/35 mb-6 animate-fade-in text-xs tracking-widest font-mono text-gold uppercase shadow-md scale-95 sm:scale-100">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
          <span>ESTD. 2018 • THE HEART OF PATNA</span>
        </div>

        {/* Cinematic Headline with premium spacing */}
        <h1 className="max-w-4xl text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white tracking-tight leading-tight mb-6 px-1">
          Where Every Sip <br className="hidden sm:inline" /> 
          <span className="text-gold-gradient italic font-normal font-serif">Feels Like Home.</span>
        </h1>

        {/* Refined Subhead */}
        <p className="max-w-2xl text-sm sm:text-base md:text-lg font-sans font-light text-cream/80 tracking-wide leading-relaxed mb-10 px-2">
          Patna’s most loved café experience with handcrafted artisanal flavors, cozy vibes, premium micro-lot coffee, and unforgettable memories on Boring Road.
        </p>

        {/* Dynamic CTA Double Button Stack */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 w-full sm:w-auto px-4">
          <button
            onClick={() => onNavigate('reservation')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold to-[#D5CEA3] text-[#1A120B] font-poppins font-medium tracking-wider uppercase text-xs hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition duration-300 transform hover:-translate-y-0.5"
          >
            Reserve a Table
          </button>
          
          <button
            onClick={() => onNavigate('menu')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#3C2A21]/50 border border-gold/45 text-cream font-poppins font-medium tracking-wider uppercase text-xs hover:bg-[#3C2A21]/80 hover:border-gold transition duration-300 transform hover:-translate-y-0.5"
          >
            Explore Menu
          </button>
        </div>

        {/* Luxury Badges Grid Layout (Anti-gravity aesthetic cards) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full px-2">
          
          {/* Card 1: Google rating */}
          <Tilt3D className="bg-glass-card rounded-2xl p-4 flex flex-col items-center justify-center hover:border-gold/30 transition duration-300 group cursor-pointer">
            <div className="flex items-center gap-1 mb-1 text-gold">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" className="opacity-70" />
            </div>
            <span className="text-xl font-bold text-white font-mono">4.2 / 5.0</span>
            <span className="text-[10px] uppercase font-poppins text-cream/55 tracking-wider text-center">
              Google Rating
            </span>
          </Tilt3D>

          {/* Card 2: Satisfied guests */}
          <Tilt3D className="bg-glass-card rounded-2xl p-4 flex flex-col items-center justify-center hover:border-gold/30 transition duration-300 group cursor-pointer">
            <div className="p-1 text-gold mb-1 group-hover:scale-110 transition-transform duration-300">
              <Users size={18} />
            </div>
            <span className="text-xl font-bold text-white font-mono">4,313+</span>
            <span className="text-[10px] uppercase font-poppins text-cream/55 tracking-wider text-center">
              Verified Reviews
            </span>
          </Tilt3D>

          {/* Card 3: Ambience Focus */}
          <Tilt3D className="bg-glass-card rounded-2xl p-4 flex flex-col items-center justify-center hover:border-gold/30 transition duration-300 group cursor-pointer">
            <div className="p-1 text-gold mb-1 group-hover:scale-110 transition-transform duration-300">
              <Coffee size={18} />
            </div>
            <span className="text-xl font-bold text-white font-mono">Cozy Nest</span>
            <span className="text-[10px] uppercase font-poppins text-cream/55 tracking-wider text-center">
              Swing Chair Seating
            </span>
          </Tilt3D>

          {/* Card 4: Price Friendly */}
          <Tilt3D className="bg-glass-card rounded-2xl p-4 flex flex-col items-center justify-center hover:border-gold/30 transition duration-300 group cursor-pointer">
            <div className="p-1 text-gold mb-1 group-hover:scale-110 transition-transform duration-300">
              <Heart size={18} className="animate-pulse" />
            </div>
            <span className="text-xl font-bold text-white font-mono">₹200–₹400</span>
            <span className="text-[10px] uppercase font-poppins text-cream/55 tracking-wider text-center">
              Per Guest Average
            </span>
          </Tilt3D>

        </div>

        {/* Scroll down mouse indicator */}
        <button
          onClick={() => onNavigate('about')}
          className="mt-16 flex flex-col items-center gap-2 text-cream/40 hover:text-gold transition duration-300 cursor-pointer"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase font-mono">Discover Story</span>
          <div className="w-6 h-10 rounded-full border border-cream/20 flex justify-center pt-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" />
          </div>
        </button>

      </div>
    </section>
  );
}
