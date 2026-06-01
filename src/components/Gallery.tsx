import { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import Tilt3D from './Tilt3D';
import { X, ZoomIn, Instagram, Grid, Heart, Sparkles, MessageCircle } from 'lucide-react';

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState('ALL');

  // Derive unique categories from items
  const categories = ['ALL', ...Array.from(new Set(GALLERY_ITEMS.map(i => i.category)))];

  const filteredItems = activeCategory === 'ALL'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const getGridSpan = (size: 'normal' | 'tall' | 'wide') => {
    switch (size) {
      case 'tall':
        return 'md:col-span-1 md:row-span-2 h-[350px] md:h-[480px]';
      case 'wide':
        return 'md:col-span-2 md:row-span-1 h-[220px] md:h-[230px]';
      default:
        return 'md:col-span-1 md:row-span-1 h-[220px] md:h-[230px]';
    }
  };

  return (
    <section
      id="gallery"
      className="relative py-24 bg-[#1a120b] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Title Block */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-gold tracking-[0.25em] uppercase block mb-2">
            The Living Canvas
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            Aesthetic Corners & Crafts
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-cream/70 font-light leading-relaxed">
            Take a visual tour through Patna's most photogenic coffee spots, featuring the signature swings, hand-poured coffees, and delightful desserts.
          </p>
        </div>

        {/* Category Switcher Tabs - Carousel look */}
        <div className="flex items-center justify-start md:justify-center overflow-x-auto pb-4 gap-2 mb-10 scrollbar-none snap-x">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 transform border shrink-0 ${
                activeCategory === cat
                  ? 'bg-gold text-espresso border-gold font-semibold shadow-md'
                  : 'bg-[#3C2A21]/30 border-white/5 text-cream/60 hover:text-white hover:border-gold/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-inspired bento grid with 15 elements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 auto-rows-[230px]">
          {filteredItems.map((item) => (
            <Tilt3D
              key={item.id}
              onClick={() => setSelectedItem(item)}
              scale={1.03}
              maxRotation={8}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer border border-white/5 bg-[#3C2A21]/30 flex flex-col justify-end transition-all duration-500 hover:border-gold/30 hover:shadow-2xl ${getGridSpan(item.size)}`}
            >
              {/* Dynamic Lazy Load Overlay with Zoom trigger */}
              <div className="absolute inset-0 z-0">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-transparent opacity-85 transition-opacity group-hover:opacity-90" />
              </div>

              {/* Hover Interactive Eye/Overlay Frame */}
              <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="w-10 h-10 rounded-full bg-gold/90 text-espresso flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn size={18} />
                </div>
              </div>

              {/* Text label content (Bottom Align) */}
              <div className="relative z-20 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[9px] font-mono font-medium text-gold tracking-widest uppercase mb-1 block">
                  {item.category}
                </span>
                <h3 className="text-sm font-sans font-medium text-white tracking-wide">
                  {item.title}
                </h3>
              </div>
            </Tilt3D>
          ))}
        </div>

        {/* Real Dynamic Lightbox Modal Overlay */}
        {selectedItem && (
          <div 
            className="fixed inset-0 bg-espresso/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#3C2A21]/70 text-cream hover:text-gold border border-gold/10 transition z-50"
              title="Close Gallery Lightbox"
            >
              <X size={20} />
            </button>

            {/* Modal Body Container */}
            <div 
              className="relative max-w-4xl w-full rounded-2xl bg-[#3C2A21]/40 border border-gold/15 overflow-hidden p-3 shadow-2xl flex flex-col md:flex-row gap-6 items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Image Side */}
              <div className="w-full md:w-3/5 h-64 sm:h-96 md:h-[450px] overflow-hidden rounded-xl">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Description & Interactive Side */}
              <div className="w-full md:w-2/5 p-4 flex flex-col justify-between self-stretch">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-gold/15 text-gold text-[9px] font-mono uppercase tracking-wider">
                      {selectedItem.category}
                    </span>
                    <span className="text-[10px] text-cream/40 font-mono">ID: {selectedItem.id}</span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-white mb-4">
                    {selectedItem.title}
                  </h3>
                  
                  <p className="text-xs text-cream/70 font-sans leading-relaxed mb-6 font-light">
                    Every capture reflects the authentic, hand-prepared details at Cafe 13 Patna, Boring Road. We maintain clean food preparation surfaces, ambient cooling grids, and beautiful romantic fixtures.
                  </p>
                </div>

                {/* Simulated engagement stats to look professional & visual */}
                <div className="border-t border-white/5 pt-6 space-y-4">
                  <div className="flex items-center justify-between text-xs text-cream/55 font-mono">
                    <span className="flex items-center gap-1"><Heart size={14} className="text-red-500 fill-current" /> 140 Likes</span>
                    <span className="flex items-center gap-1"><MessageCircle size={14} className="text-gold" /> 23 Comments</span>
                  </div>

                  <a
                    href="https://google.com/maps/place/c13+cafe/data=!4m2!3m1!1s0x39ed59807c43d931:0xb4c5a5f56ca352d3"
                    target="_blank"
                    rel="no-opener no-referrer"
                    className="w-full py-2.5 rounded-xl bg-[#1A120B]/90 border border-gold/30 hover:border-gold text-gold text-[10px] font-mono tracking-wider uppercase text-center transition block"
                  >
                    View physical spot
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
