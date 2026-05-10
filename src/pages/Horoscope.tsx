import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Briefcase, Pill, ChevronRight } from 'lucide-react';

const zodiacs = [
  { name: 'Aries', date: 'Mar 21 - Apr 19', icon: '♈' },
  { name: 'Taurus', date: 'Apr 20 - May 20', icon: '♉' },
  { name: 'Gemini', date: 'May 21 - Jun 20', icon: '♊' },
  { name: 'Cancer', date: 'Jun 21 - Jul 22', icon: '♋' },
  { name: 'Leo', date: 'Jul 23 - Aug 22', icon: '♌' },
  { name: 'Virgo', date: 'Aug 23 - Sep 22', icon: '♍' },
  { name: 'Libra', date: 'Sep 23 - Oct 22', icon: '♎' },
  { name: 'Scorpio', date: 'Oct 23 - Nov 21', icon: '♏' },
  { name: 'Sagittarius', date: 'Nov 22 - Dec 21', icon: '♐' },
  { name: 'Capricorn', date: 'Dec 22 - Jan 19', icon: '♑' },
  { name: 'Aquarius', date: 'Jan 20 - Feb 18', icon: '♒' },
  { name: 'Pisces', date: 'Feb 19 - Mar 20', icon: '♓' },
];

const Horoscope: React.FC = () => {
  const [selectedZodiac, setSelectedZodiac] = useState('Aries');
  const [activeTab, setActiveTab] = useState('Daily');

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      {/* Background Decorative */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full -mr-64 -mt-64 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold">Daily <span className="gold-text">Horoscope</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Get your daily, weekly, and monthly zodiac predictions curated by India's top astrologers.
          </p>
        </div>

        {/* Zodiac Grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-16">
          {zodiacs.map((z) => (
            <motion.div
              key={z.name}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedZodiac(z.name)}
              className={`p-4 rounded-[2rem] border transition-all cursor-pointer text-center group ${
                selectedZodiac === z.name 
                ? 'bg-gold-gradient border-gold shadow-xl shadow-gold/20' 
                : 'bg-white/5 border-white/10 hover:border-gold/30'
              }`}
            >
              <div className={`text-3xl mb-2 transition-transform duration-500 ${selectedZodiac === z.name ? 'scale-125' : 'group-hover:scale-110'}`}>
                {z.icon}
              </div>
              <h3 className={`text-xs md:text-sm font-bold uppercase tracking-wider ${selectedZodiac === z.name ? 'text-background' : 'text-white'}`}>
                {z.name}
              </h3>
              <p className={`text-[8px] md:text-[10px] mt-1 ${selectedZodiac === z.name ? 'text-background/70' : 'text-gray-500'}`}>
                {z.date}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Prediction Content */}
        <div className="max-w-5xl mx-auto">
          <div className="glass-card overflow-hidden">
            <div className="flex border-b border-white/5">
              {['Daily', 'Weekly', 'Monthly', 'Yearly'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-6 text-sm font-bold uppercase tracking-widest transition-all relative ${
                    activeTab === tab ? 'text-gold' : 'text-gray-500 hover:text-white'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-1 bg-gold" />
                  )}
                </button>
              ))}
            </div>

            <div className="p-8 md:p-12 space-y-12">
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center space-x-6">
                  <div className="w-24 h-24 bg-gold-gradient rounded-[2rem] flex items-center justify-center text-background text-5xl shadow-2xl">
                    {zodiacs.find(z => z.name === selectedZodiac)?.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-display font-black">{selectedZodiac}</h2>
                    <p className="text-gold font-bold">{activeTab} Horoscope for May 10, 2024</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10 w-24">
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Lucky Color</p>
                    <p className="font-bold text-gold">Yellow</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10 w-24">
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Lucky No</p>
                    <p className="font-bold text-gold">9</p>
                  </div>
                </div>
              </div>

              {/* Grid of Predictions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glass-card p-6 border-l-4 border-red-500 bg-red-500/5">
                  <div className="flex items-center space-x-3 mb-4">
                    <Heart className="text-red-500" size={20} fill="currentColor" />
                    <h4 className="font-bold">Love & Relationships</h4>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Today is a great day to express your feelings to someone special. Existing relationships will see a boost in emotional connection.
                  </p>
                </div>
                <div className="glass-card p-6 border-l-4 border-blue-500 bg-blue-500/5">
                  <div className="flex items-center space-x-3 mb-4">
                    <Briefcase className="text-blue-500" size={20} fill="currentColor" />
                    <h4 className="font-bold">Career & Finance</h4>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    New opportunities are on the horizon. Be cautious with major investments, but trust your intuition regarding creative projects.
                  </p>
                </div>
                <div className="glass-card p-6 border-l-4 border-green-500 bg-green-500/5">
                  <div className="flex items-center space-x-3 mb-4">
                    <Pill className="text-green-500" size={20} fill="currentColor" />
                    <h4 className="font-bold">Health & Vitality</h4>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Your energy levels are high. It's a perfect time to start a new fitness routine or engage in outdoor activities to refresh your mind.
                  </p>
                </div>
              </div>

              {/* Main Reading */}
              <div className="space-y-6">
                <h3 className="text-2xl font-display font-bold flex items-center">
                  <Sparkles size={24} className="text-gold mr-3" />
                  Celestial Insights
                </h3>
                <div className="text-gray-400 leading-relaxed space-y-4">
                  <p>
                    As the sun aligns with your planetary ruler, {selectedZodiac} natives will experience a profound sense of clarity and purpose today. The cosmic energy is favoring new beginnings and bold decisions.
                  </p>
                  <p>
                    You might find yourself drawn towards spiritual activities or deep philosophical discussions. This is a time for introspection and identifying what truly matters in your life. Don't be afraid to let go of old patterns that no longer serve your growth.
                  </p>
                </div>
              </div>

              <div className="flex justify-center pt-8">
                <button className="btn-gold !px-12 flex items-center space-x-3">
                  <span>Chat with an Expert for Detailed Reading</span>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Horoscope;
