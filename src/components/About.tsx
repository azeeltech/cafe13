import { Heart, Award, ShieldCheck, Sparkles, Smile, Coffee, Eye, MapPin } from 'lucide-react';
import Tilt3D from './Tilt3D';

export default function About() {
  const values = [
    {
      title: 'Cozy Accent Swings',
      desc: 'Our iconic swing-seating nests aren’t just chairs—they are physical sanctuaries to float away your worries in romantic amber lighting.',
      icon: Smile,
    },
    {
      title: 'Women-Led Excellence',
      desc: 'Formulated with passionate local hospitality experts. Cafe 13 prides itself on high professional training, warmth, and secure safety profiles.',
      icon: Award,
    },
    {
      title: 'Inspirations & Workspace',
      desc: 'Fully equipped with power sockets, high-bandwidth optical fiber, and acoustic-absorbing wooden textures perfect for coding or reading.',
      icon: Sparkles,
    },
    {
      title: 'LGBTQ+ Friendly Space',
      desc: 'An inclusive, zero-judgment human-centric zone with absolute safety parameters where everyone belongs and finds a warm mug of comfort.',
      icon: Heart,
    }
  ];

  return (
    <section
      id="about"
      className="relative py-24 bg-gradient-to-b from-[#1A120B] via-[#3C2A21]/20 to-[#1A120B] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Bento */}
          <div className="lg:col-span-5 relative">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-72 h-72 bg-gold/5 blur-3xl pointer-events-none rounded-full" />
            
            {/* Elegant overlay card arrangement */}
            <div className="relative group">
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-gold/30 to-transparent blur-lg opacity-75 group-hover:opacity-100 transition duration-300" />
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800"
                alt="Cafe 13 Cozy Interior Seating"
                referrerPolicy="no-referrer"
                className="w-full h-[380px] sm:h-[450px] object-cover rounded-2xl relative z-10 border border-gold/25"
              />
            </div>
            
            {/* Overlapping glass floating bubble */}
            <div className="absolute -bottom-6 -right-6 md:right-4 bg-[#3C2A21]/90 backdrop-blur-md rounded-xl p-5 border border-gold/30 shadow-2xl z-20 max-w-xs animate-float">
              <span className="text-xs uppercase font-mono text-gold tracking-widest block mb-1">Authentic Experience</span>
              <p className="text-xs font-sans text-cream/90 leading-relaxed font-light">
                “Excellent espresso roast crema that smells of sweet hazelnut, topped under amber-hued Edison micro bulbs.”
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="h-[1px] w-6 bg-gold" />
                <span className="text-[10px] uppercase font-bold text-[#FFF8EA]/80 font-poppins">Boring Road Food Columnist</span>
              </div>
            </div>
          </div>

          {/* Right Column: Copywriting Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-left">
              <span className="text-xs font-mono text-gold tracking-[0.2em] uppercase block mb-2">Our Manifesto</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-6">
                More Than Just <br className="hidden sm:inline" /> Any Standard Café.
              </h2>
              <p className="text-sm sm:text-base font-sans text-cream/75 leading-relaxed font-light mb-6">
                Nestled gracefully on the first floor of Surya Crystal on Boring Road, 
                <strong className="text-gold font-medium"> Cafe 13 </strong> was founded in 2018 with a singular, human ambition: to create an organic urban living room for Patna’s students, creators, couples, and friends.
              </p>
              <p className="text-sm sm:text-base font-sans text-cream/70 leading-relaxed font-light mb-8">
                We believe that premium, slow-drip coffee has the power to soothe minds. From our carefully structured swing seating layouts that offer soft, playful, floating relaxation, to our hand-stretched pizzas, we use locally-sourced premium ingredients prepared under strict hygienic conditions. Visit Patna’s golden retreat to unwind, work, or fall in love over single-estate coffee roasts.
              </p>

              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-8">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#3C2A21]/60 text-gold border border-gold/15 mt-0.5">
                    <Coffee size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-sans font-semibold text-white">Single-Estate</h3>
                    <p className="text-xs text-cream/50 mt-0.5">Premium Arabica beans sourced directly from certified organic estates.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#3C2A21]/60 text-gold border border-gold/15 mt-0.5">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-sans font-semibold text-white">Locatable Nest</h3>
                    <p className="text-xs text-cream/50 mt-0.5">Conveniently situated right opposite Karlo Automobiles, Boring Rd.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-20 border-t border-white/5 pt-16">
          <div className="text-center mb-12">
            <span className="text-gold text-xs font-mono tracking-widest uppercase">Safe & Beautiful Environment</span>
            <h3 className="text-2xl font-serif text-white mt-1">What makes Cafe 13 stand apart</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => {
              const IconComp = v.icon;
              return (
                <Tilt3D
                  key={idx}
                  className="bg-glass-card hover:border-gold/30 p-6 rounded-2xl transition duration-300 flex flex-col group cursor-pointer"
                >
                  <div className="p-3 w-12 h-12 rounded-xl bg-[#3C2A21]/80 text-gold border border-gold/15 mb-4 group-hover:bg-gold group-hover:text-espresso transition-colors duration-300 flex items-center justify-center">
                    <IconComp size={20} />
                  </div>
                  <h4 className="text-base font-sans font-semibold text-white mb-2">{v.title}</h4>
                  <p className="text-xs text-cream/65 leading-relaxed font-light mt-auto">{v.desc}</p>
                </Tilt3D>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
