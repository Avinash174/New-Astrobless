import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, Star, MessageCircle, Phone, X, Check } from 'lucide-react';

const astrologers = [
  { id: 1, name: 'Astro Priya', expertise: 'Vedic, Face Reading', exp: 8, lang: 'Hindi, English', rate: 15, rating: 4.9, reviews: 1250, image: 'https://i.pravatar.cc/300?img=1', isOnline: true },
  { id: 2, name: 'Pandit Ramesh', expertise: 'Vastu, Numerology', exp: 15, lang: 'Hindi, Sanskrit', rate: 25, rating: 4.8, reviews: 2100, image: 'https://i.pravatar.cc/300?img=2', isOnline: true },
  { id: 3, name: 'Dr. Anjali', expertise: 'Tarot, Psychic', exp: 10, lang: 'English, Marathi', rate: 20, rating: 4.7, reviews: 850, image: 'https://i.pravatar.cc/300?img=3', isOnline: false },
  { id: 4, name: 'Acharya Guru', expertise: 'KP Astrology, Nadi', exp: 20, lang: 'Hindi, English', rate: 50, rating: 5.0, reviews: 3500, image: 'https://i.pravatar.cc/300?img=4', isOnline: true },
  { id: 5, name: 'Sonalika', expertise: 'Numerology, Vastu', exp: 5, lang: 'Hindi, English', rate: 10, rating: 4.6, reviews: 450, image: 'https://i.pravatar.cc/300?img=5', isOnline: true },
  { id: 6, name: 'Astro Kabir', expertise: 'Western, Palmistry', exp: 12, lang: 'Hindi, Urdu', rate: 30, rating: 4.9, reviews: 1800, image: 'https://i.pravatar.cc/300?img=6', isOnline: false },
];

const filters = [
  { name: 'Expertise', options: ['Vedic', 'Tarot', 'Numerology', 'Vastu', 'Psychic'] },
  { name: 'Language', options: ['Hindi', 'English', 'Sanskrit', 'Marathi', 'Gujarati'] },
  { name: 'Experience', options: ['0-5 Years', '5-10 Years', '10-15 Years', '15+ Years'] },
  { name: 'Price', options: ['₹0 - ₹20', '₹20 - ₹50', '₹50+'] },
];

const Astrologers: React.FC = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (option: string) => {
    setActiveFilters(prev => 
      prev.includes(option) ? prev.filter(f => f !== option) : [...prev, option]
    );
  };

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-display font-bold">Consult <span className="gold-text">Astrologers</span></h1>
            <p className="text-gray-400 text-sm mt-2">Connect with verified experts for instant guidance</p>
          </div>
          
          <div className="flex w-full md:w-auto items-center space-x-4">
            <div className="relative flex-grow md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search by name..." 
                className="w-full bg-secondary border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-gold/50 text-sm"
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`lg:hidden p-3 rounded-xl border transition-colors ${showFilters ? 'bg-gold border-gold text-background' : 'bg-secondary border-white/10 text-white'}`}
            >
              <Filter size={20} />
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-72 flex-shrink-0 space-y-6">
            <div className="glass-card p-6 sticky top-28">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold">Filters</h3>
                <button 
                  onClick={() => setActiveFilters([])}
                  className="text-xs text-gold hover:underline"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-8">
                {filters.map((filter) => (
                  <div key={filter.name}>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">{filter.name}</h4>
                    <div className="space-y-3">
                      {filter.options.map((option) => (
                        <label key={option} className="flex items-center space-x-3 cursor-pointer group">
                          <div 
                            onClick={() => toggleFilter(option)}
                            className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                              activeFilters.includes(option) ? 'bg-gold border-gold' : 'border-white/20 bg-white/5'
                            }`}
                          >
                            {activeFilters.includes(option) && <Check size={12} className="text-background stroke-[4]" />}
                          </div>
                          <span className={`text-sm transition-colors ${activeFilters.includes(option) ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                            {option}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Astrologer Grid */}
          <div className="flex-grow">
            {/* Quick Chips */}
            <div className="flex overflow-x-auto pb-6 gap-3 no-scrollbar">
              {['All', 'Vedic', 'Tarot', 'Numerology', 'Vastu', 'Career', 'Love', 'Marriage'].map((chip) => (
                <button 
                  key={chip}
                  className="px-6 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium hover:border-gold/50 hover:text-gold transition-all whitespace-nowrap"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {astrologers.map((astrologer, i) => (
                <motion.div
                  key={astrologer.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card overflow-hidden group hover:border-gold/30 transition-all duration-500"
                >
                  <div className="p-5 flex gap-4">
                    <div className="relative flex-shrink-0">
                      <img src={astrologer.image} alt={astrologer.name} className="w-20 h-20 rounded-2xl object-cover border-2 border-white/5" />
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${astrologer.isOnline ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start">
                        <h3 className="font-display font-bold text-lg group-hover:text-gold transition-colors">{astrologer.name}</h3>
                        <div className="flex items-center space-x-1 text-gold">
                          <Star size={14} fill="currentColor" />
                          <span className="text-sm font-bold">{astrologer.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 line-clamp-1">{astrologer.expertise}</p>
                      <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">{astrologer.lang}</p>
                      <div className="flex items-center space-x-4 mt-3">
                        <div className="text-xs">
                          <span className="text-gray-500">Exp: </span>
                          <span className="text-white font-bold">{astrologer.exp} yrs</span>
                        </div>
                        <div className="text-xs">
                          <span className="text-gray-500">Reviews: </span>
                          <span className="text-white font-bold">{astrologer.reviews}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-white/5 mt-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-500 uppercase">Rate</span>
                      <span className="text-gold font-black text-lg">₹{astrologer.rate}<span className="text-[10px] font-normal text-gray-400 ml-1">/min</span></span>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-3 bg-white/5 rounded-xl hover:bg-blue-500/20 text-blue-400 transition-all group/btn relative">
                        <MessageCircle size={20} />
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity">Chat</span>
                      </button>
                      <button className="p-3 bg-white/5 rounded-xl hover:bg-green-500/20 text-green-400 transition-all group/btn relative">
                        <Phone size={20} />
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-green-500 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity">Call</span>
                      </button>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-white/5 group-hover:bg-gold group-hover:text-background transition-all font-bold text-sm uppercase tracking-widest">
                    View Profile
                  </button>
                </motion.div>
              ))}
            </div>
            
            {/* Pagination */}
            <div className="mt-12 flex justify-center items-center space-x-4">
              <button className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center disabled:opacity-50" disabled>←</button>
              {[1, 2, 3, '...', 10].map((p, i) => (
                <button 
                  key={i} 
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${p === 1 ? 'bg-gold border-gold text-background' : 'border-white/10 hover:border-gold/50'}`}
                >
                  {p}
                </button>
              ))}
              <button className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center">→</button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 w-full bg-secondary rounded-t-[2.5rem] z-[70] p-8 h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-display font-bold">Filters</h3>
                <button onClick={() => setShowFilters(false)} className="p-2 bg-white/5 rounded-full">
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-10">
                {filters.map((filter) => (
                  <div key={filter.name}>
                    <h4 className="text-sm font-bold text-gold uppercase tracking-widest mb-6">{filter.name}</h4>
                    <div className="flex flex-wrap gap-3">
                      {filter.options.map((option) => (
                        <button 
                          key={option}
                          onClick={() => toggleFilter(option)}
                          className={`px-6 py-3 rounded-2xl text-sm font-medium transition-all ${
                            activeFilters.includes(option) ? 'bg-gold text-background font-bold' : 'bg-white/5 border border-white/10 text-gray-400'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="sticky bottom-0 pt-10 pb-4 bg-secondary">
                <button 
                  onClick={() => setShowFilters(false)}
                  className="w-full btn-gold"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Astrologers;
