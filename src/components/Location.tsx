import { useState } from 'react';
import { MapPin, Phone, Clock, Compass, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Location() {
  const [copied, setCopied] = useState(false);

  const address = "1st Floor, Surya Crystal, Boring Rd, Opp. Karlo Automobiles, Anandpuri, Patna, Bihar 800001";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="location"
      className="relative py-24 bg-[#1a120b] border-b border-gold/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gridded Coordinates Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Embedded Map (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-gold/25 shadow-2xl h-[350px] sm:h-[450px] group bg-[#3C2A21]/30">
              
              {/* Actual Google Maps embed frame */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.5878235284143!2d85.1200235763044!3d25.618605077443105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed59807c43d931%3A0xb4c5a5f56ca352d3!2sc13%20cafe!5e0!3m2!1sen!2sin!4v1716911133339!5m2!1sen!2sin"
                className="w-full h-full border-0 brightness-[0.85] contrast-[1.05] invert-[0.1] sepia-[0.3]"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer"
                title="Cafe 13 GPS Boring Road Patna Map Coordinates"
              ></iframe>

              {/* Float navigation guide overlay bubble */}
              <div className="absolute bottom-4 left-4 bg-espresso/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-gold/30 flex items-center gap-2 max-w-xs text-[11px] text-cream">
                <Compass size={14} className="text-gold animate-spin-slow" />
                <span>Surya Crystal 1st Floor, Boring Rd</span>
              </div>
            </div>
          </div>

          {/* Right Block: Structured parameters & CTAs (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left">
            <span className="text-xs font-mono text-gold tracking-widest uppercase block mb-2">Visit the Sanctuary</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-6">
              Find Us on <br />Boring Road.
            </h2>
            <p className="text-xs sm:text-sm text-cream/70 leading-relaxed font-light mb-8">
              We are centrally nestled directly opposite Karlo Automobiles in the luxury Surya Crystal commercial complex. Enjoy spacious indoor dining with ambient conditioning.
            </p>

            {/* Quick parameter entries */}
            <div className="space-y-5 mb-8">
              
              {/* Item 1: Address */}
              <div className="flex gap-3">
                <div className="p-2.5 h-10 w-10 text-gold rounded-xl bg-[#3C2A21]/60 border border-gold/15 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white tracking-wider uppercase font-mono">Location Address</h4>
                  <p className="text-xs text-cream/70 mt-1 leading-relaxed">
                    1st Floor, Surya Crystal, Boring Rd, Opp. Karlo Automobiles, Anandpuri, Patna, Bihar 800001
                  </p>
                  
                  {/* Copy trigger */}
                  <button 
                    onClick={handleCopyAddress}
                    type="button"
                    className="text-gold hover:underline font-mono text-[10px] mt-2 flex items-center gap-1 transition"
                  >
                    {copied ? (
                      <span className="text-emerald-400 flex items-center gap-1"><CheckCircle2 size={10} /> Copied to Clipboard</span>
                    ) : (
                      <span>Copy Full Street Address</span>
                    )}
                  </button>
                </div>
              </div>

              {/* Item 2: Telephone */}
              <div className="flex gap-3">
                <div className="p-2.5 h-10 w-10 text-gold rounded-xl bg-[#3C2A21]/60 border border-gold/15 flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white tracking-wider uppercase font-mono">Instant Call Line</h4>
                  <p className="text-xs text-cream/70 mt-1 leading-relaxed">
                    For catering emergencies or physical home deliveries:
                  </p>
                  <a href="tel:09525566665" className="text-gold text-xs font-bold font-mono mt-1.5 block hover:underline">
                    095255 66665
                  </a>
                </div>
              </div>

              {/* Item 3: Operational hours */}
              <div className="flex gap-3">
                <div className="p-2.5 h-10 w-10 text-gold rounded-xl bg-[#3C2A21]/60 border border-gold/15 flex items-center justify-center shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white tracking-wider uppercase font-mono">Operations Clock</h4>
                  <p className="text-xs text-cream/70 mt-1 leading-relaxed">
                    Open Daily: <strong className="text-gold text-xs">10:00 AM – 10:00 PM</strong> inclusive of national bank holidays.
                  </p>
                </div>
              </div>

            </div>

            {/* Premium action links to Map coordinates list */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://google.com/maps/place/c13+cafe/data=!4m2!3m1!1s0x39ed59807c43d931:0xb4c5a5f56ca352d3"
                target="_blank"
                rel="no-referrer no-opener"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-gold to-[#D5CEA3] text-espresso font-poppins font-semibold text-xs tracking-wider uppercase hover:shadow-lg transition text-center flex items-center justify-center gap-1.5"
              >
                <span>Navigate on Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
