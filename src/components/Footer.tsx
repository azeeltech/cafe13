import { useState, FormEvent } from 'react';
import { INSTAGRAM_DEMO_POSTS } from '../data';
import { 
  Instagram, 
  MapPin, 
  Phone, 
  Clock, 
  Mail, 
  Sparkles, 
  CheckCircle2, 
  Heart,
  ChevronUp
} from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 2000);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onNavigate('home');
  };

  return (
    <footer className="bg-[#1A120B] text-cream border-t border-gold/10 pt-16 pb-8 relative overflow-hidden">
      
      {/* Decorative vertical separator line */}
      <div className="absolute top-0 left-1/2 -ml-[1px] h-12 w-[1px] bg-gradient-to-b from-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Master Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/5">
          
          {/* Col 1: C13 Description (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={handleScrollTop}>
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center bg-[#3C2A21]/30 group-hover:border-gold transition">
                <span className="font-serif text-sm font-bold text-gold tracking-widest">13</span>
              </div>
              <div>
                <span className="font-serif text-lg font-bold tracking-tight text-white block">Cafe 13<span className="text-gold">.</span></span>
                <span className="text-[9px] font-display text-gold tracking-[0.25em] block -mt-1 uppercase">कैफ़े 13 • Boring Rd</span>
              </div>
            </div>

            <p className="text-xs text-cream/65 leading-relaxed font-light">
              Experience Patna's benchmark of luxury coffee, swing-comfort architectures, premium home-rolled pizza, and gourmet bakes. A sanctuary constructed with pride and absolute inclusivity.
            </p>

            {/* Newsletter input */}
            <div className="pt-2">
              <h4 className="text-xs font-semibold text-white tracking-widest uppercase font-mono mb-2">
                Join our golden circles
              </h4>
              
              {subscribed ? (
                <div className="text-emerald-400 text-xs font-mono py-2 flex items-center gap-1.5 animate-pulse">
                  <CheckCircle2 size={12} />
                  <span>Subscribed! Check simulations soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="relative flex max-w-sm rounded-full overflow-hidden border border-gold/20 bg-[#3C2A21]/30 p-1">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email for weekend codes"
                    className="w-full bg-transparent pl-4 pr-2 py-1.5 text-xs text-white placeholder:text-cream/20 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-gold text-espresso hover:opacity-90 transition px-4 py-1.5 rounded-full font-mono text-[10px] tracking-wider uppercase font-bold shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 2: Navigation link shortcuts (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold text-white tracking-widest uppercase font-mono">
              Quick Portals
            </h4>
            <ul className="space-y-2 text-xs font-sans text-cream/70">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-gold transition">
                  Return Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-gold transition">
                  Our Story
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-gold transition">
                  Interactive Menu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-gold transition">
                  Aesthetic Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('reservation')} className="hover:text-gold transition text-gold font-medium">
                  Reserve a Table
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Details & Timings (3 Cols) */}
          <div className="lg:col-span-3 space-y-4 text-xs font-sans text-cream/70">
            <h4 className="text-xs font-semibold text-white tracking-widest uppercase font-mono">
              The Sanctuary Coordinates
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-gold shrink-0 mt-0.5" />
                <span>1st Floor, Surya Crystal, Boring Rd, Opp. Karlo Automobiles, Patna, Bihar</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={14} className="text-gold shrink-0" />
                <a href="tel:09525566665" className="hover:text-gold transition font-mono">095255 66665</a>
              </div>

              <div className="flex items-center gap-2">
                <Clock size={14} className="text-gold shrink-0" />
                <span>Open Daily: 10:00 AM – 10:00 PM</span>
              </div>
            </div>
          </div>

          {/* Col 4: Simulative Instagram Preview Feed (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-1.5">
              <Instagram size={14} className="text-gold" />
              <h4 className="text-xs font-semibold text-white tracking-widest uppercase font-mono">
                Instagram Feed
              </h4>
            </div>
            
            {/* Instagram Grid layout */}
            <div className="grid grid-cols-3 gap-2">
              {INSTAGRAM_DEMO_POSTS.map((post) => (
                <a
                  key={post.id}
                  href="https://google.com/maps/place/c13+cafe/data=!4m2!3m1!1s0x39ed59807c43d931:0xb4c5a5f56ca352d3"
                  target="_blank"
                  rel="no-referrer no-opener"
                  className="block h-12 rounded-lg overflow-hidden border border-white/5 hover:border-gold/30 transition relative group"
                >
                  <img
                    src={post.url}
                    alt="Instagram Post Snippet"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition duration-300" />
                </a>
              ))}
            </div>

            <p className="text-[9px] text-[#D5CEA3]/45 tracking-wider italic">
              Live updates via @c13_cafe
            </p>
          </div>

        </div>

        {/* Lower copyright brand strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-cream/45 gap-4">
          
          <p>© 2026 Cafe 13 (कैफ़े 13) Patna. All rights reserved.</p>

          <div className="flex items-center gap-2">
            <span>Made with</span>
            <Heart size={10} className="text-red-500 fill-current" />
            <span>for Patna’s gourmet circles</span>
          </div>

          {/* Quick scroll top */}
          <button
            onClick={handleScrollTop}
            className="p-2 rounded-xl bg-[#3C2A21]/40 border border-gold/15 text-gold hover:text-white transition transform hover:-translate-y-0.5"
            title="Scroll To Top of Screen"
          >
            <ChevronUp size={14} />
          </button>

        </div>

      </div>
    </footer>
  );
}
