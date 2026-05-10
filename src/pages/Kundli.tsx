import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Calendar, Clock, MapPin, ChevronRight, FileText, Download, Share2, Star } from 'lucide-react';

const Kundli: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    gender: 'Male',
    birthDate: '',
    birthTime: '',
    birthPlace: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-12 space-y-4">
            <h1 className="text-4xl md:text-5xl font-display font-bold">Free <span className="gold-text">Janam Kundli</span></h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Get your free online Janam Kundli by date of birth. Our software is based on Vedic Astrology and provides detailed predictions.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="glass-card p-8 md:p-12"
              >
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input 
                          type="text" 
                          placeholder="Enter your name" 
                          required
                          className="w-full bg-secondary border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-all"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Gender</label>
                      <div className="flex p-1 bg-secondary rounded-2xl border border-white/10">
                        {['Male', 'Female'].map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setFormData({...formData, gender: g})}
                            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${formData.gender === g ? 'bg-gold text-background shadow-lg' : 'text-gray-400 hover:text-white'}`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Birth Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input 
                          type="date" 
                          required
                          className="w-full bg-secondary border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-all text-white"
                          value={formData.birthDate}
                          onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Birth Time</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input 
                          type="time" 
                          required
                          className="w-full bg-secondary border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-all text-white"
                          value={formData.birthTime}
                          onChange={(e) => setFormData({...formData, birthTime: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Birth Place</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input 
                          type="text" 
                          placeholder="City, State, Country" 
                          required
                          className="w-full bg-secondary border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-all"
                          value={formData.birthPlace}
                          onChange={(e) => setFormData({...formData, birthPlace: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="w-full btn-gold !py-5 text-lg shadow-2xl shadow-gold/20 flex items-center justify-center space-x-3 group">
                    <span>Generate My Kundli</span>
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
              >
                {/* Result Header */}
                <div className="glass-card p-8 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-gold/10 rounded-3xl flex items-center justify-center text-gold border-2 border-gold/20">
                      <FileText size={40} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-display font-bold">{formData.name}'s Janam Kundli</h2>
                      <p className="text-sm text-gray-400">{new Date(formData.birthDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} | {formData.birthTime}</p>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button className="p-4 bg-white/5 rounded-2xl hover:text-gold transition-colors border border-white/10"><Download size={20} /></button>
                    <button className="p-4 bg-white/5 rounded-2xl hover:text-gold transition-colors border border-white/10"><Share2 size={20} /></button>
                    <button onClick={() => setStep(1)} className="px-6 py-4 bg-white/5 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors border border-white/10">Edit Details</button>
                  </div>
                </div>

                {/* Kundli Summary Tabs */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-1 space-y-6">
                    <div className="glass-card p-6">
                      <h3 className="font-bold mb-6 text-gold flex items-center space-x-2">
                        <Star size={18} fill="currentColor" />
                        <span>Planetary Positions</span>
                      </h3>
                      <div className="space-y-4">
                        {[
                          { p: 'Sun', s: 'Aries', d: '15° 24\'' },
                          { p: 'Moon', s: 'Taurus', d: '02° 11\'' },
                          { p: 'Mars', s: 'Leo', d: '22° 45\'' },
                          { p: 'Jupiter', s: 'Sagittarius', d: '10° 30\'' },
                          { p: 'Venus', s: 'Pisces', d: '05° 18\'' },
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between items-center text-sm py-2 border-b border-white/5 last:border-0">
                            <span className="text-gray-400">{item.p}</span>
                            <div className="text-right">
                              <p className="font-bold">{item.s}</p>
                              <p className="text-[10px] text-gray-500">{item.d}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="glass-card p-6 bg-gold/5 border-gold/20">
                      <h3 className="font-bold mb-4 text-gold">Lucky Information</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-background/40 p-3 rounded-xl">
                          <p className="text-[10px] text-gray-500 uppercase font-bold">Lucky No</p>
                          <p className="text-lg font-black text-gold">7</p>
                        </div>
                        <div className="bg-background/40 p-3 rounded-xl">
                          <p className="text-[10px] text-gray-500 uppercase font-bold">Lucky Color</p>
                          <p className="text-lg font-black text-gold">Gold</p>
                        </div>
                        <div className="bg-background/40 p-3 rounded-xl">
                          <p className="text-[10px] text-gray-500 uppercase font-bold">Lucky Day</p>
                          <p className="text-lg font-black text-gold">Sunday</p>
                        </div>
                        <div className="bg-background/40 p-3 rounded-xl">
                          <p className="text-[10px] text-gray-500 uppercase font-bold">Lucky Gem</p>
                          <p className="text-lg font-black text-gold">Ruby</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-8">
                    {/* Visual Chart - Simplified */}
                    <div className="glass-card p-8 flex flex-col items-center">
                      <h3 className="font-display font-bold text-xl mb-8">Lagna Chart (D1)</h3>
                      <div className="w-full max-w-sm aspect-square relative border-2 border-gold/30 rounded-lg overflow-hidden">
                        {/* Kundli SVG Mockup */}
                        <svg viewBox="0 0 100 100" className="w-full h-full stroke-gold/30 stroke-[0.5] fill-none">
                          <line x1="0" y1="0" x2="100" y2="100" />
                          <line x1="100" y1="0" x2="0" y2="100" />
                          <rect x="0" y="0" width="100" height="100" />
                          <polygon points="50,0 100,50 50,100 0,50" />
                        </svg>
                        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 p-4 pointer-events-none">
                          <div className="flex items-center justify-center text-xs font-bold text-gray-500">12</div>
                          <div className="flex items-center justify-center text-lg font-black text-gold">1</div>
                          <div className="flex items-center justify-center text-xs font-bold text-gray-500">2</div>
                          <div className="flex items-center justify-center text-xs font-bold text-gray-500">11</div>
                          <div className="flex items-center justify-center text-xs font-bold text-gold">Sun</div>
                          <div className="flex items-center justify-center text-xs font-bold text-gray-500">3</div>
                          <div className="flex items-center justify-center text-xs font-bold text-gray-500">10</div>
                          <div className="flex items-center justify-center text-xs font-bold text-blue-400">Moon</div>
                          <div className="flex items-center justify-center text-xs font-bold text-gray-500">4</div>
                        </div>
                      </div>
                    </div>

                    <div className="glass-card p-8 space-y-6">
                      <h3 className="text-xl font-display font-bold">General Predictions</h3>
                      <div className="space-y-4">
                        <div className="p-4 bg-white/5 rounded-2xl border-l-4 border-gold">
                          <h4 className="font-bold text-gold mb-2">Personality & Nature</h4>
                          <p className="text-sm text-gray-400 leading-relaxed">
                            You are a person of strong will and determination. Your birth chart indicates a natural leadership quality and a deep inclination towards creative arts and spirituality.
                          </p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border-l-4 border-blue-500">
                          <h4 className="font-bold text-blue-400 mb-2">Health & Wellness</h4>
                          <p className="text-sm text-gray-400 leading-relaxed">
                            Focus on maintaining a balanced diet and regular meditation. Avoid over-stressing about future events as it might affect your digestive health.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Kundli;
