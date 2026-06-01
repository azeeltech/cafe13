import { useState, FormEvent } from 'react';
import { GOOGLE_REVIEWS } from '../data';
import { Review } from '../types';
import Tilt3D from './Tilt3D';
import { Star, MessageSquareCode, Quote, ChevronLeft, ChevronRight, CheckCircle2, UserCheck } from 'lucide-react';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', text: '', rating: 5 });
  const [demoReviews, setDemoReviews] = useState<Review[]>(GOOGLE_REVIEWS);
  const [success, setSuccess] = useState(false);

  // Navigations for the carousel
  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? demoReviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev === demoReviews.length - 1 ? 0 : prev + 1));
  };

  // Submit test review
  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) return;

    const added: Review = {
      id: `custom-${Date.now()}`,
      author: newReview.name,
      text: newReview.text,
      rating: newReview.rating,
      date: 'Just now',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      isLocalGuide: false
    };

    setDemoReviews([added, ...demoReviews]);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setShowAddForm(false);
      setNewReview({ name: '', text: '', rating: 5 });
      setCurrentIndex(0);
    }, 1500);
  };

  const currentReview = demoReviews[currentIndex];

  return (
    <section
      id="reviews"
      className="relative py-24 bg-gradient-to-b from-[#1A120B] via-[#3C2A21]/30 to-[#1A120B] overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Header with Google Badging */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-5 text-left">
            <span className="text-xs font-mono text-gold tracking-widest uppercase block mb-2">Guest Testimonial Matrix</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-6">
              Our Guests <br />Speak for Us.
            </h2>
            <p className="text-xs sm:text-sm text-cream/70 leading-relaxed font-light mb-8">
              We focus heavily on hospitality, hygiene, ingredient quality, and swift responses. Read real-inspired Google reviews from our 4,313+ satisfied coffee lovers in Patna, Bihar.
            </p>

            {/* Google Metric Block */}
            <div className="flex items-center gap-6 bg-[#3C2A21]/40 border border-gold/15 p-6 rounded-2xl max-w-sm">
              <div className="text-center shrink-0 border-r border-white/10 pr-6">
                <span className="text-4xl font-mono font-bold text-gold block">4.2</span>
                <span className="text-[10px] text-cream/45 uppercase tracking-wider font-poppins mt-1 block">Rating Score</span>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill={i < 4 ? 'currentColor' : 'none'} className={i < 4 ? 'text-gold' : 'text-gold/50'} />
                  ))}
                </div>
                <p className="text-[11px] text-cream/80 font-medium">
                  Based on <strong className="text-white">4,313+</strong> Google Reviews
                </p>
                <a
                  href="https://google.com/maps/place/c13+cafe/data=!4m2!3m1!1s0x39ed59807c43d931:0xb4c5a5f56ca352d3"
                  target="_blank"
                  rel="no-referrer no-opener"
                  className="text-[10px] text-gold hover:underline mt-1 inline-block font-mono"
                >
                  View live on Google Maps
                </a>
              </div>
            </div>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="mt-8 px-6 py-2.5 rounded-full border border-gold/40 hover:border-gold text-gold hover:bg-gold hover:text-espresso font-poppins text-xs uppercase tracking-wider font-semibold transition"
            >
              {showAddForm ? 'View Testimonials' : 'Leave Your Feedback'}
            </button>
          </div>

          {/* Right Column: Sliding Carousel or Leave Review Mode */}
          <div className="lg:col-span-7">
            
            {showAddForm ? (
              /* Add Review Form Component */
              <div className="bg-glass-card rounded-2xl p-8 border border-gold/15 shadow-2xl relative">
                <h3 className="text-lg font-serif font-bold text-white mb-2">Write Guest Feedback</h3>
                <p className="text-xs text-cream/60 mb-6 font-light">Your review registers immediately on current browser session storage simulation.</p>

                {success ? (
                  <div className="py-10 text-center flex flex-col items-center gap-3">
                    <CheckCircle2 size={44} className="text-emerald-500 animate-bounce" />
                    <h4 className="text-sm font-sans font-semibold text-white">Review Posted Successfully!</h4>
                    <p className="text-xs text-cream/50">Shuffling your feedback into our local carousel...</p>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                        placeholder="e.g. Priyanshu Ranjan"
                        className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-4 py-3 placeholder:text-cream/20 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1">Star Count</label>
                      <select
                        value={newReview.rating}
                        onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                        className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-4 py-3 text-xs text-gold focus:outline-none"
                      >
                        <option value="5">⭐⭐⭐⭐⭐ (Excellent Ambient Quality)</option>
                        <option value="4">⭐⭐⭐⭐ (Great Food & Vibes)</option>
                        <option value="3">⭐⭐⭐ (Average / Good)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] tracking-wider uppercase font-mono text-[#D5CEA3]/80 block mb-1">Your Experiences</label>
                      <textarea
                        required
                        rows={4}
                        value={newReview.text}
                        onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                        placeholder="Write details of your favorite dishes, our swing seating, and staff polite behavior..."
                        className="w-full bg-[#1A120B]/90 border border-gold/15 focus:border-gold rounded-xl px-4 py-3 placeholder:text-cream/20 text-xs text-cream focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gold text-espresso font-poppins text-xs uppercase tracking-wider font-bold rounded-full transition hover:opacity-90 mt-2"
                    >
                      Post Review Simulation
                    </button>
                  </form>
                )}

              </div>
            ) : (
              /* Review Showcase Panel with quote symbols */
              <div className="relative">
                <div className="absolute -top-12 -left-8 text-gold/10 pointer-events-none select-none">
                  <Quote size={120} className="fill-current" />
                </div>

                <Tilt3D 
                  maxRotation={6} 
                  className="bg-glass-card rounded-2xl p-8 md:p-12 border border-gold/15 shadow-2xl relative overflow-hidden transition-all duration-500 cursor-grab active:cursor-grabbing"
                >
                  <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between pb-6 border-b border-white/5 mb-6">
                    
                    {/* User profile details */}
                    <div className="flex items-center gap-3">
                      <img
                        src={currentReview.avatar}
                        alt={currentReview.author}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover border border-gold/20"
                      />
                      <div>
                        <h4 className="text-sm font-sans font-bold text-white flex items-center gap-1.5 leading-none">
                          <span>{currentReview.author}</span>
                          {currentReview.isLocalGuide && (
                            <span 
                              className="text-[8px] bg-gold/15 text-gold border border-gold/20 rounded px-1 flex items-center gap-0.5"
                              title="Verified Reviewer"
                            >
                              <UserCheck size={8} /> Guide
                            </span>
                          )}
                        </h4>
                        <span className="text-[10px] text-cream/40 font-mono mt-1 block">
                          Posted {currentReview.date}
                        </span>
                      </div>
                    </div>

                    {/* Quick Rating representation */}
                    <div className="flex items-center gap-0.5 text-gold">
                      {[...Array(5)].map((_, idx) => (
                        <Star 
                          key={idx} 
                          size={13} 
                          fill={idx < currentReview.rating ? 'currentColor' : 'none'} 
                          className={idx < currentReview.rating ? 'text-gold' : 'text-gold/40'} 
                        />
                      ))}
                    </div>

                  </div>

                  {/* Body Content paragraph */}
                  <p className="text-sm sm:text-base font-display italic font-light text-cream leading-relaxed tracking-wide min-h-[96px] whitespace-pre-line">
                    “{currentReview.text}”
                  </p>

                  {/* Carousel navigation controls */}
                  <div className="flex justify-between items-center mt-8 pt-4 border-t border-white/5">
                    <span className="text-xs text-cream/30 font-mono">
                      {currentIndex + 1} of {demoReviews.length} records
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handlePrev}
                        className="p-2 rounded-full bg-[#1A120B]/60 hover:bg-gold hover:text-espresso border border-gold/10 hover:border-gold transition text-gold"
                        title="Previous Guest Review"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        onClick={handleNext}
                        className="p-2 rounded-full bg-[#1A120B]/60 hover:bg-gold hover:text-espresso border border-gold/10 hover:border-gold transition text-gold"
                        title="Next Guest Review"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>

                </Tilt3D>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
