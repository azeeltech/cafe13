import { useState, useEffect } from 'react';
import { Menu, X, Coffee, Calendar, Phone, Eye } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', hindi: 'मुख्य' },
    { id: 'about', label: 'Story', hindi: 'कहानी' },
    { id: 'menu', label: 'Menu', hindi: 'व्यंजन' },
    { id: 'gallery', label: 'Gallery', hindi: 'गैलरी' },
    { id: 'reviews', label: 'Reviews', hindi: 'समीक्षा' },
    { id: 'location', label: 'Find Us', hindi: 'पता' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? 'py-3 bg-[#1A120B]/85 backdrop-blur-md border-b border-gold/10 box-shadow-lg'
          : 'py-6 bg-gradient-to-b from-[#1A120B]/90 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div 
            onClick={() => handleLinkClick('home')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-full border border-gold/30 bg-[#3C2A21]/40 group-hover:border-gold transition-colors duration-300">
              <span className="font-serif text-lg font-bold text-gold tracking-widest">13</span>
              <div className="absolute -inset-0.5 rounded-full bg-gold/10 blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white block group-hover:text-gold transition-colors duration-300">
                Cafe 13<span className="text-gold">.</span>
              </span>
              <span className="text-[10px] font-display text-gold tracking-[0.25em] block -mt-1 uppercase">
                कैफ़े १३ • Patna
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link items */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  id={`nav-link-${link.id}`}
                  className={`relative px-4 py-2 rounded-md group text-left transition-all duration-300`}
                >
                  <span className="block text-xs font-display text-gold/60 tracking-wider text-center group-hover:text-gold uppercase leading-tight scale-90 transition-transform">
                    {link.hindi}
                  </span>
                  <span
                    className={`block text-sm font-sans tracking-wide font-medium relative z-10 ${
                      isActive ? 'text-gold' : 'text-[#FFF8EA]/80 group-hover:text-white'
                    }`}
                  >
                    {link.label}
                  </span>
                  
                  {/* Underlining Active Segment animation */}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-gold rounded" />
                  )}
                  <span className="absolute bottom-0 left-1/2 right-1/2 h-[1px] bg-gold/50 rounded transition-all duration-300 group-hover:left-4 group-hover:right-4" />
                </button>
              );
            })}
          </div>

          {/* Reservation Call to Action triggers */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:09525566665"
              className="flex items-center gap-2 px-3 py-2 text-xs font-mono text-[#D5CEA3] hover:text-[#FFF8EA] transition"
            >
              <Phone size={14} className="text-gold" />
              <span>095255 66665</span>
            </a>
            
            <button
              onClick={() => handleLinkClick('reservation')}
              id="btn-nav-reserve"
              className="relative px-6 py-2.5 rounded-full overflow-hidden group transition-all duration-300 border border-gold/40 hover:border-gold scale-95 hover:scale-100 flex items-center gap-2 bg-[#3C2A21]/30 glass-glow"
            >
              <Calendar size={14} className="text-gold group-hover:rotate-12 transition-transform" />
              <span className="text-xs font-poppins text-cream font-medium tracking-wider uppercase">
                Book a Table
              </span>
              <div className="absolute inset-0 bg-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-10" />
            </button>
          </div>

          {/* Mobile hamburger menu indicator */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleLinkClick('reservation')}
              className="sm:hidden p-2 text-gold hover:text-white"
              title="Book Reservation"
            >
              <Calendar size={20} />
            </button>
            <button
              id="hamburger-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#FFF8EA] hover:text-gold hover:bg-[#3C2A21]/40 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Glass Drawer slide out option */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 py-6 px-4 bg-[#1A120B]/98 backdrop-blur-xl border-b border-gold/15 flex flex-col gap-4 animate-fade-in animate-slide-down">
          <div className="grid grid-cols-2 gap-2 pb-4 border-b border-white/5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex flex-col items-start p-3 rounded-lg border transition ${
                    isActive
                      ? 'bg-[#3C2A21]/50 border-gold/40 text-gold'
                      : 'bg-[#1A120B]/40 border-white/5 text-cream/70'
                  }`}
                >
                  <span className="text-[10px] font-mono text-gold/50">{link.hindi}</span>
                  <span className="text-sm font-medium tracking-wide">{link.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center px-2 text-xs text-[#FFF8EA]/60">
              <span>Boring Road, Patna</span>
              <a href="tel:09525566665" className="text-gold font-mono flex items-center gap-1">
                <Phone size={12} /> 095255 66665
              </a>
            </div>
            
            <button
              onClick={() => handleLinkClick('reservation')}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#3C2A21] to-[#6F4E37] text-gold font-medium tracking-wider uppercase text-xs text-center border border-gold/40 hover:border-gold flex items-center justify-center gap-2"
            >
              <Calendar size={14} />
              <span>Click to Reserve a Table</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
