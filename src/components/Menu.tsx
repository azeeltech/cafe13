import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data';
import { MenuItem } from '../types';
import Tilt3D from './Tilt3D';
import { 
  Plus, 
  Minus, 
  Star, 
  ShoppingBag, 
  Search, 
  Heart, 
  Trash2,
  Sparkles,
  UtensilsCrossed,
  Sunrise,
  Sun,
  Moon,
  GlassWater,
  Cookie,
  Coffee as CoffeeIcon,
  Milk,
  Pizza as PizzaIcon,
  Soup,
  Utensils
} from 'lucide-react';

interface MenuProps {
  onReserveWithDishes: (itemsText: string) => void;
}

export default function Menu({ onReserveWithDishes }: MenuProps) {
  const [activeTab, setActiveTab] = useState('COFFEE');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom mock bag state for order estimation
  const [bag, setBag] = useState<Record<string, { item: MenuItem; quantity: number }>>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  // Icon mapping for tabs
  const getCategoryIcon = (categoryId: string) => {
    switch (categoryId) {
      case 'BREAKFAST': return <Sunrise size={16} />;
      case 'LUNCH': return <Sun size={16} />;
      case 'DINNER': return <Moon size={16} />;
      case 'DRINKS': return <GlassWater size={16} />;
      case 'DESSERTS': return <Cookie size={16} />;
      case 'COFFEE': return <CoffeeIcon size={16} />;
      case 'SHAKES': return <Milk size={16} />;
      case 'PIZZA': return <PizzaIcon size={16} />;
      case 'PASTA': return <Soup size={16} />;
      case 'SNACKS': return <Utensils size={16} />;
      default: return <UtensilsCrossed size={16} />;
    }
  };

  // Add item to simulator bag
  const addToBag = (item: MenuItem) => {
    setBag(prev => {
      const existing = prev[item.id];
      if (existing) {
        return {
          ...prev,
          [item.id]: { ...existing, quantity: existing.quantity + 1 }
        };
      } else {
        return {
          ...prev,
          [item.id]: { item, quantity: 1 }
        };
      }
    });
  };

  // Subtract item from bag
  const removeFromBag = (item: MenuItem) => {
    setBag(prev => {
      const existing = prev[item.id];
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        const copy = { ...prev };
        delete copy[item.id];
        return copy;
      }
      return {
        ...prev,
        [item.id]: { ...existing, quantity: existing.quantity - 1 }
      };
    });
  };

  // Clear Bag
  const clearBag = () => setBag({});

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  // Total Calculation
  const bagItemsArray = Object.values(bag) as { item: MenuItem; quantity: number }[];
  const subtotal = bagItemsArray.reduce((acc, current) => acc + (current.item.price * current.quantity), 0);
  const gst = Math.round(subtotal * 0.05); // 5% GST on Restaurant Service
  const serviceCharge = subtotal > 0 ? 30 : 0; // Nominal state charge
  const total = subtotal + gst + serviceCharge;

  // Prepare reservation pass text
  const getReservationSummaryText = () => {
    const list = bagItemsArray.map(b => `${b.item.name} (x${b.quantity})`).join(', ');
    return `Interactive Menu Estimate: ${list} | Total Subtotal: ₹${total}`;
  };

  // Filter items based on activeTab & Search query
  const rawItems = MENU_ITEMS[activeTab] || [];
  const filteredItems = rawItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section 
      id="menu" 
      className="relative py-24 bg-[#1A120B] border-t border-b border-gold/10 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#1A120B]/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-gold tracking-[0.25em] uppercase block mb-2">
            The Culinary Symphony
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            Interactive Gastronomy Menu
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-cream/75 font-light leading-relaxed">
            Every dish is freshly prepared to order. Use our interactive **Estimate Bag** to formulate your ideal culinary selection and connect them automatically to your reservation details!
          </p>
        </div>

        {/* Dynamic Search Keyword inputs */}
        <div className="max-w-md mx-auto mb-10 relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#D5CEA3]/50">
            <Search size={16} />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search our espresso roast, Penne Pasta, KitKat Shakes..."
            className="w-full pl-10 pr-4 py-3 rounded-full bg-[#3C2A21]/30 border border-gold/20 text-[#FFF8EA] placeholder:text-[#FFF8EA]/30 text-xs focus:outline-none focus:border-gold transition-colors duration-300 shadow-inner"
          />
        </div>

        {/* Categories Tab Layout -- Horizontal Scrollable Carousel */}
        <div className="flex items-center justify-start lg:justify-center overflow-x-auto pb-4 gap-2 mb-12 scrollbar-none snap-x mask-gradient">
          {MENU_CATEGORIES.map((cat) => {
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveTab(cat.id);
                  setSearchQuery('');
                }}
                className={`snap-center shrink-0 px-4 py-2.5 rounded-full flex items-center gap-2 text-xs font-sans tracking-wide transition-all duration-300 border font-medium ${
                  isSelected
                    ? 'bg-gradient-to-r from-gold to-amber-gold text-espresso border-gold font-semibold shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                    : 'bg-[#3C2A21]/20 border-white/5 text-cream/70 hover:text-white hover:border-gold/30'
                }`}
              >
                {getCategoryIcon(cat.id)}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items System Grid & Sidebar Estimate Double Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Block: Gourmet Item Cards (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {filteredItems.length === 0 ? (
              <div className="bg-glass-card rounded-2xl py-16 px-4 text-center border border-white/5">
                <p className="text-sm text-cream/50 mb-3">No delicious dishes match your search keywords.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-gold underline hover:no-underline font-mono"
                >
                  Clear search terms
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredItems.map((item) => {
                  const bagQuantity = bag[item.id]?.quantity || 0;
                  const isFavorited = favorites.includes(item.id);

                  return (
                    <Tilt3D
                      key={item.id}
                      className="gold-animated-border rounded-2xl overflow-hidden flex flex-col group relative transition-all duration-300"
                    >
                      {/* Badge if present */}
                      {item.tag && (
                        <div className="absolute top-3 left-3 bg-espresso/90 border border-gold/45 rounded-lg px-2.5 py-1 text-[9px] font-mono font-medium text-gold uppercase tracking-wider z-25">
                          {item.tag}
                        </div>
                      )}

                      {/* Favorite Button Overlay */}
                      <button
                        onClick={() => toggleFavorite(item.id)}
                        className="absolute top-3 right-3 p-1.5 rounded-full bg-espresso/60 hover:bg-espresso text-cream hover:text-[#ff4e50] border border-white/10 transition z-25"
                      >
                        <Heart size={14} fill={isFavorited ? '#ff4e50' : 'none'} className={isFavorited ? 'text-[#ff4e50]' : ''} />
                      </button>

                      {/* Food Image viewport */}
                      <div className="h-44 overflow-hidden relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B] via-transparent to-transparent opacity-80" />
                      </div>

                      {/* Content block */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <h3 className="text-sm font-sans font-semibold text-white tracking-wide group-hover:text-gold transition">
                              {item.name}
                            </h3>
                            <span className="text-sm font-mono font-bold text-gold shrink-0">
                              ₹{item.price}
                            </span>
                          </div>

                          <p className="text-xs text-[#FFF8EA]/65 leading-relaxed font-light mb-4 line-clamp-2">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5 text-[11px] text-cream/45">
                          {/* Rating display */}
                          <div className="flex items-center gap-1 font-mono text-gold/80">
                            <Star size={11} fill="currentColor" />
                            <span>{item.rating}</span>
                          </div>

                          {/* Incrementor system */}
                          {bagQuantity > 0 ? (
                            <div className="flex items-center gap-3 bg-[#3C2A21]/70 border border-gold/30 rounded-full px-2 py-0.5">
                              <button
                                onClick={() => removeFromBag(item)}
                                className="p-1 text-cream hover:text-gold transition"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="font-mono text-xs font-semibold text-white">{bagQuantity}</span>
                              <button
                                onClick={() => addToBag(item)}
                                className="p-1 text-cream hover:text-gold transition"
                              >
                                <Plus size={11} />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addToBag(item)}
                              className="px-3.5 py-1.5 rounded-full bg-[#3C2A21]/30 hover:bg-gold hover:text-espresso border border-gold/40 hover:border-gold transition-all font-mono font-medium tracking-wide flex items-center gap-1.5 text-[10px] text-gold"
                            >
                              <Plus size={10} />
                              <span>Simulation Bag</span>
                            </button>
                          )}
                        </div>

                      </div>
                    </Tilt3D>
                  );
                })}
              </div>
            )}

          </div>

          {/* Right Block: Estimative Bill Simulator Sidebar (4 Cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-glass-card rounded-2xl border border-gold/15 shadow-2xl p-6">
              
              <div className="flex items-center gap-2 pb-4 border-b border-white/5 mb-4">
                <ShoppingBag className="text-gold" size={18} />
                <h3 className="text-sm font-sans font-bold text-white tracking-widest uppercase">
                  Gourmet Bag Estimator
                </h3>
              </div>

              {bagItemsArray.length === 0 ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#1A120B]/50 flex items-center justify-center border border-white/5 text-[#FFF8EA]/30 mb-3">
                    <ShoppingBag size={20} />
                  </div>
                  <p className="text-xs text-cream/45 max-w-[190px] leading-relaxed font-light">
                    Your simulator bag is empty. Add coffee or swing-favorite side orders to calculate.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Bag Items list */}
                  <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                    {bagItemsArray.map(({ item, quantity }) => (
                      <div 
                        key={item.id}
                        className="flex items-center justify-between text-xs py-1 border-b border-white/5 hover:border-gold/10 transition"
                      >
                        <div className="flex-1 min-w-0 pr-2">
                          <span className="font-medium text-white block truncate">{item.name}</span>
                          <span className="text-[10px] text-gold font-mono">₹{item.price} each</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => removeFromBag(item)}
                            className="p-1 hover:text-[#ff4e50] text-[#FFF8EA]/40 transition"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="font-mono text-white text-xs px-1">{quantity}</span>
                          <button
                            onClick={() => addToBag(item)}
                            className="p-1 hover:text-gold text-[#FFF8EA]/40 transition"
                          >
                            <Plus size={11} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="bg-[#1A120B]/40 rounded-xl p-4 border border-white/5 space-y-2 text-xs">
                    <div className="flex justify-between text-[#cream]/70">
                      <span>Subtotal Selection</span>
                      <span className="font-mono text-white">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#cream]/50">
                      <span className="flex items-center gap-1">
                        GST (5%) <Sparkles size={10} className="text-gold/50" />
                      </span>
                      <span className="font-mono text-white">₹{gst}</span>
                    </div>
                    <div className="flex justify-between text-[#cream]/50">
                      <span>Ambience Charge</span>
                      <span className="font-mono text-white">₹{serviceCharge}</span>
                    </div>
                    <div className="border-t border-white/5 pt-2 flex justify-between text-white font-bold">
                      <span className="text-gold">Total (Est.)</span>
                      <span className="font-mono text-gold">₹{total}</span>
                    </div>
                  </div>

                  {/* Actions to connect reservation */}
                  <div className="pt-2 space-y-2">
                    <button
                      onClick={() => onReserveWithDishes(getReservationSummaryText())}
                      className="w-full py-3 rounded-full bg-gradient-to-r from-gold to-amber-gold hover:opacity-90 text-espresso font-poppins font-semibold text-[10px] uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
                    >
                      <span>Auto-Fill Reservation</span>
                    </button>
                    
                    <button
                      onClick={clearBag}
                      className="w-full py-1.5 rounded-lg text-[9px] font-mono text-cream/40 hover:text-cream transition flex items-center justify-center gap-1.5"
                    >
                      <Trash2 size={10} />
                      <span>Empty Simulation Bag</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
