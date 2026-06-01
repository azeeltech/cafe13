import { useState, useEffect, FormEvent } from 'react';
import { ReservationDetails } from '../types';
import { 
  Calendar, 
  Users, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Ticket, 
  Heart, 
  Smile, 
  Laptop, 
  UsersRound, 
  Compass, 
  Copy 
} from 'lucide-react';

interface ReservationProps {
  autofillEstimateText?: string;
  onClearAutofill: () => void;
}

export default function Reservation({ autofillEstimateText, onClearAutofill }: ReservationProps) {
  const [formData, setFormData] = useState<ReservationDetails>({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: '2026-05-29',
    time: '19:00',
    seatingVibe: 'swing',
    specialRequests: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketDetails, setTicketDetails] = useState<ReservationDetails & { ticketId: string } | null>(null);

  // Sync autofill estimates from Menu selection
  useEffect(() => {
    if (autofillEstimateText) {
      setFormData(prev => ({
        ...prev,
        specialRequests: prev.specialRequests 
          ? `${prev.specialRequests}\n${autofillEstimateText}` 
          : autofillEstimateText,
        seatingVibe: 'general' // Default to general when custom foods are ordered
      }));
    }
  }, [autofillEstimateText]);

  const seatingOptions = [
    {
      id: 'swing',
      title: 'Romantic Swings',
      desc: 'Our signature hanging swing seats under warm fairy lights. Perfect for adventurous couples.',
      icon: Smile,
    },
    {
      id: 'couple',
      title: 'Intimate Couple Booths',
      desc: 'Slightly secluded velvet double seating booths providing ultimate privacy and dim acoustics.',
      icon: Heart,
    },
    {
      id: 'family',
      title: 'Family Banquet Deck',
      desc: 'Spacious circular hand-crafted mango solid wood tables supporting up to 8 guests comfortably.',
      icon: UsersRound,
    },
    {
      id: 'work',
      title: 'Silent Work Stations',
      desc: 'Fitted adjacent to our glass views. Furnished with high-speed socket strips and coffee warmers.',
      icon: Laptop,
    }
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) return;

    setIsSubmitting(true);
    
    // Simulate luxury API response latencies
    setTimeout(() => {
      const randomTicketId = `C13-RES-${Math.floor(1000 + Math.random() * 9000)}`;
      setTicketDetails({
        ...formData,
        ticketId: randomTicketId
      });
      setIsSubmitting(false);
      onClearAutofill(); // Clear out temporary estimator storage
    }, 1500);
  };

  return (
    <section
      id="reservation"
      className="relative py-24 bg-[#1a120b] border-t border-gold/10 overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/5 blur-[100px] rounded-full pointer-events-none transform -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title layout */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-gold tracking-[0.25em] uppercase block mb-2">
            Luxury Table Sizing
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            Secure Your Golden Hour
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-cream/70 font-light leading-relaxed">
            Patna's Boutique Lounge gets clustered quickly during weekend evenings. Book your preferred seating arrangement in seconds and receive your instant virtual pass confirmation.
          </p>
        </div>

        {ticketDetails ? (
          /* CINEMATIC BOARDING PASS TICKET OUTCOME */
          <div className="max-w-xl mx-auto animate-fade-in">
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-mono text-sm tracking-widest uppercase mb-6 animate-pulse">
              <CheckCircle2 size={16} />
              <span>Table Confirmed At Cafe 13 Patna</span>
            </div>

            {/* Boarding Pass Frame */}
            <div className="bg-[#3C2A21] rounded-3xl border border-gold/30 shadow-2xl overflow-hidden relative">
              <div className="absolute -left-4 top-1/2 -mt-4 w-8 h-8 rounded-full bg-[#1A120B] z-20 border-r border-gold/20" />
              <div className="absolute -right-4 top-1/2 -mt-4 w-8 h-8 rounded-full bg-[#1A120B] z-20 border-l border-gold/20" />
              
              {/* Ticket Top */}
              <div className="bg-[#1A120B]/80 px-6 py-6 border-b border-dashed border-gold/25 relative flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono text-gold tracking-widest uppercase block">Booking Voucher</span>
                  <span className="text-lg font-serif font-bold text-white tracking-wide">CAFE 13 DIGITAL PASS</span>
                </div>
                <Ticket className="text-gold" size={24} />
              </div>

              {/* Ticket details body */}
              <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-4 text-xs">
                <div>
                  <span className="text-cream/40 uppercase text-[9px] block mb-0.5 font-mono">Assigned Guest</span>
                  <span className="text-white text-sm font-semibold">{ticketDetails.name}</span>
                </div>

                <div>
                  <span className="text-cream/40 uppercase text-[9px] block mb-0.5 font-mono">Voucher Code</span>
                  <span className="text-gold font-mono font-bold text-sm">{ticketDetails.ticketId}</span>
                </div>

                <div>
                  <span className="text-cream/40 uppercase text-[9px] block mb-0.5 font-mono">Date Selected</span>
                  <span className="text-white text-sm font-medium">{ticketDetails.date}</span>
                </div>

                <div>
                  <span className="text-cream/40 uppercase text-[9px] block mb-0.5 font-mono">Expected Arrival</span>
                  <span className="text-white text-sm font-medium">{ticketDetails.time}</span>
                </div>

                <div>
                  <span className="text-cream/40 uppercase text-[9px] block mb-0.5 font-mono">Party Capacity</span>
                  <span className="text-white text-sm font-medium">{ticketDetails.guests} Guests</span>
                </div>

                <div>
                  <span className="text-cream/40 uppercase text-[9px] block mb-0.5 font-mono">Vibe Selection</span>
                  <span className="text-gold capitalize text-sm font-medium">{ticketDetails.seatingVibe} Booth</span>
                </div>

                {ticketDetails.specialRequests && (
                  <div className="col-span-2 pt-3 border-t border-white/5">
                    <span className="text-cream/40 uppercase text-[9px] block mb-1 font-mono">Your Estimate Selection / Notes</span>
                    <p className="text-cream/80 text-[10px] leading-relaxed italic bg-[#1A120B]/50 p-2.5 rounded-lg border border-white/5 whitespace-pre-wrap max-h-32 overflow-y-auto">
                      {ticketDetails.specialRequests}
                    </p>
                  </div>
                )}
              </div>

              {/* Ticket Footer / Instruction */}
              <div className="bg-[#1A120B]/40 px-6 py-4 text-center text-[10px] text-cream/50 tracking-wider">
                📍 Boring Road 1st Floor, Surya Crystal. Show this pass on arrival daily till 10 PM.
              </div>

            </div>

            {/* Print or Reserve Another */}
            <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
              <button
                onClick={() => setTicketDetails(null)}
                className="px-6 py-2.5 rounded-full bg-[#3C2A21] hover:bg-[#3C2A21]/70 text-gold text-xs font-mono tracking-wider transition text-center"
              >
                Reset & Modify Seating
              </button>
              
              <button
                onClick={() => {
                  alert("Digital reservation receipt code copied to clipboard! Thank you.");
                }}
                className="px-6 py-2.5 rounded-full bg-gold hover:opacity-90 text-espresso text-xs font-poppins font-medium tracking-wider uppercase text-center transition flex items-center justify-center gap-1"
                title="Copy Digital Receipt Code"
              >
                <Copy size={12} /><span>Copy Receipt Details</span>
              </button>
            </div>
          </div>
        ) : (
          /* MAIN GLASS INPUT RESERVATION FORM */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
            
            {/* Left: Interactive Vibe preview grids (7 Cols) */}
            <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
              <span className="text-xs font-mono text-gold tracking-widest uppercase block">Select Seating Arrangement</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {seatingOptions.map((opt) => {
                  const isSelected = formData.seatingVibe === opt.id;
                  const IconComp = opt.icon;

                  return (
                    <div
                      key={opt.id}
                      onClick={() => setFormData({ ...formData, seatingVibe: opt.id as any })}
                      className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col text-left group ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#3C2A21] to-[#6F4E37]/45 border-gold shadow-lg glow'
                          : 'bg-[#3C2A21]/20 border-white/5 hover:border-gold/30 hover:bg-[#3C2A21]/45'
                      }`}
                    >
                      <div className={`p-2 w-10 h-10 rounded-xl mb-3 flex items-center justify-center transition-all ${
                        isSelected 
                          ? 'bg-gold text-espresso' 
                          : 'bg-[#1A120B] text-gold group-hover:bg-gold group-hover:text-espresso'
                      }`}>
                        <IconComp size={18} />
                      </div>
                      <h4 className="text-sm font-sans font-semibold text-white mb-1">{opt.title}</h4>
                      <p className="text-[11px] text-cream/55 leading-relaxed font-light mt-auto">{opt.desc}</p>
                    </div>
                  );
                })}
              </div>

              {/* Instant Alert indicator for visual quality */}
              <div className="p-4 bg-gold/5 border border-gold/20 rounded-xl flex gap-3 text-xs text-cream/70 font-sans leading-relaxed">
                <Sparkles size={16} className="text-gold shrink-0 mt-0.5" />
                <span>
                  <strong>LGBTQ+ Safe & Couple Friendly</strong>: Cafe 13 Patna guarantees full security, cozy privacy grids, customized music options, and discrete seating layouts for your beautiful dates on Boring Road.
                </span>
              </div>
            </div>

            {/* Right: Glassmorphic form inputs (5 Cols) */}
            <form 
              onSubmit={handleSubmit} 
              className="lg:col-span-5 bg-glass-card p-6 sm:p-8 rounded-3xl border border-gold/15 shadow-2xl space-y-4 order-1 lg:order-2"
            >
              <h3 className="text-lg font-serif font-bold text-white block mb-1">
                Table Coordination Form
              </h3>
              
              {autofillEstimateText && (
                <div className="bg-gold/10 border border-gold/20 p-2.5 rounded-xl text-[10px] text-cream flex items-center justify-between gap-1">
                  <span>✨ Loaded estimation bag items!</span>
                  <button 
                    type="button" 
                    onClick={onClearAutofill} 
                    className="text-gold underline font-mono text-[9px] hover:no-underline"
                  >
                    Clear Menu Sync
                  </button>
                </div>
              )}

              {/* Name */}
              <div>
                <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1">FullName</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Abhinav Kumar"
                  className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-4 py-2.5 placeholder:text-cream/20 text-xs text-white focus:outline-none transition-colors"
                />
              </div>

              {/* Telephone */}
              <div>
                <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1">Mobile Contact</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +91 95255 66665"
                  className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-4 py-2.5 placeholder:text-cream/20 text-xs font-mono text-white focus:outline-none transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. guest@patnaflow.com"
                  className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-4 py-2.5 placeholder:text-cream/20 text-xs text-white focus:outline-none transition-colors"
                />
              </div>

              {/* Guest sliders & selectors */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1 flex items-center gap-1">
                    <Users size={12} /> Party Count
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                    className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Persons (Couple)</option>
                    <option value="4">4 Persons (Family)</option>
                    <option value="6">6 Persons (Group)</option>
                    <option value="8">8+ (Cooperative Banquet)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1 flex items-center gap-1">
                    <Clock size={12} /> Expected Hour
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="11:00">11:00 AM (Brunch)</option>
                    <option value="13:00">01:00 PM (Lunch)</option>
                    <option value="16:00">04:00 PM (Sunset Tea)</option>
                    <option value="18:30">06:30 PM (Evening lights)</option>
                    <option value="19:30">07:30 PM (Dinner Hour)</option>
                    <option value="21:00">09:00 PM (Late Night Shake)</option>
                  </select>
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1 flex items-center gap-1">
                  <Calendar size={12} /> Select Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-4 py-2 text-xs text-white focus:outline-none font-mono"
                />
              </div>

              {/* Special instructions */}
              <div>
                <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1">Notes & Requests</label>
                <textarea
                  rows={3}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="e.g. Scented candles for proposal date, wheelchair entrance, or spicy kitkat customizations..."
                  className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-4 py-2 placeholder:text-cream/20 text-xs text-cream focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-gold to-amber-gold hover:opacity-90 disabled:opacity-50 text-espresso font-poppins text-xs uppercase tracking-wider font-semibold rounded-full transition duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-espresso border-t-transparent animate-spin mr-1" />
                    <span>Confirming Table Sizing...</span>
                  </>
                ) : (
                  <>
                    <Compass size={14} className="animate-spin-slow" />
                    <span>Instant Reservation Confirmation</span>
                  </>
                )}
              </button>
            </form>

          </div>
        )}

      </div>
    </section>
  );
}
