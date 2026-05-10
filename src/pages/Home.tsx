import React from 'react';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import TrendingAstrologers from '../components/home/TrendingAstrologers';
import { motion } from 'framer-motion';
import { Search, MapPin, Quote, ChevronRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="bg-background overflow-hidden">
      <Hero />
      
      {/* Search Section */}
      <section className="-mt-12 relative z-20 container mx-auto px-4 md:px-6">
        <div className="glass-card p-4 md:p-6 shadow-2xl max-w-5xl mx-auto flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 w-full relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="text" 
              placeholder="Search Astrologers by name, expertise..." 
              className="w-full bg-background/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
          <div className="w-full md:w-48 bg-background/50 border border-white/10 rounded-xl py-4 px-4 flex items-center justify-between cursor-pointer">
            <div className="flex items-center space-x-2 text-text-muted">
              <MapPin size={18} />
              <span className="text-sm">Category</span>
            </div>
            <ChevronRight size={16} className="text-text-muted/60" />
          </div>
          <button className="w-full md:w-auto btn-gold !py-4 !px-10">
            Search
          </button>
        </div>
      </section>

      <TrendingAstrologers />
      
      <Services />

      {/* Kundli Matching Section */}
      <section className="py-24 relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-1/4 left-10 w-[500px] h-[500px] border border-gold rounded-full"></div>
          <div className="absolute top-1/3 left-20 w-[400px] h-[400px] border border-gold rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6">
          <div className="glass-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-10 md:p-16 space-y-8">
                <h2 className="text-4xl md:text-5xl font-display font-bold">Free <span className="gold-text">Kundli Matching</span></h2>
                <p className="text-text-muted leading-relaxed">
                  Plan your future with cosmic precision. Our advanced algorithm analyzes 36 Gunas to provide the most accurate compatibility report for a blissful married life.
                </p>
                <div className="space-y-4">
                  {[
                    'Ashta Koota Analysis',
                    'Manglik Dosha Check',
                    'Personalized Remedies',
                    'Detailed PDF Report'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-gold/20 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-gold rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <button className="btn-gold !px-12">Match Now</button>
              </div>
              <div className="bg-secondary/50 p-10 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gold/5 blur-[100px] animate-pulse"></div>
                <div className="relative z-10 grid grid-cols-2 gap-8 w-full max-w-sm">
                  {/* Visual representation of matching */}
                  <div className="space-y-4 text-center">
                    <div className="w-24 h-24 mx-auto rounded-full border-4 border-pink-500/30 p-1">
                      <img src="https://i.pravatar.cc/100?img=5" alt="Bride" className="w-full h-full rounded-full object-cover" />
                    </div>
                    <p className="text-xs font-bold text-pink-400">BRIDE</p>
                  </div>
                  <div className="space-y-4 text-center">
                    <div className="w-24 h-24 mx-auto rounded-full border-4 border-blue-500/30 p-1">
                      <img src="https://i.pravatar.cc/100?img=6" alt="Groom" className="w-full h-full rounded-full object-cover" />
                    </div>
                    <p className="text-xs font-bold text-blue-400">GROOM</p>
                  </div>
                  <div className="col-span-2 text-center pt-4">
                    <div className="text-4xl font-display font-black text-gold">32/36</div>
                    <p className="text-xs text-text-muted tracking-[0.2em] mt-2 uppercase">Guna Match Score</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl font-display font-bold mb-16">Voice of Our <span className="gold-text">Happy Seekers</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="glass-card p-8 text-left relative"
              >
                <Quote className="absolute top-8 right-8 text-gold/10" size={60} />
                <div className="flex text-gold mb-6">
                  {'★'.repeat(5)}
                </div>
                <p className="text-text-muted italic mb-8 leading-relaxed">
                  "I was going through a very tough phase in my career. The guidance I received from Astro Priya was life-changing. Her predictions were accurate and remedies were simple yet effective."
                </p>
                <div className="flex items-center space-x-4">
                  <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="User" className="w-12 h-12 rounded-full border-2 border-gold/20" />
                  <div>
                    <h4 className="font-bold">Siddharth Sharma</h4>
                    <p className="text-xs text-text-muted">Software Engineer, Bangalore</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-4xl font-display font-bold text-center mb-16">Frequently Asked <span className="gold-text">Questions</span></h2>
          <div className="space-y-4">
            {[
              'How to connect with an astrologer?',
              'Is my consultation private and confidential?',
              'How can I recharge my wallet?',
              'What if I am not satisfied with the consultation?',
              'Are the astrologers verified?'
            ].map((q, i) => (
              <div key={i} className="glass-card p-6 cursor-pointer hover:border-gold/30 transition-colors flex justify-between items-center group">
                <span className="font-semibold text-text-muted/80 group-hover:text-white transition-colors">{q}</span>
                <ChevronRight size={20} className="text-text-muted/40 group-hover:text-gold" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App CTA Section */}
      <section className="py-24 container mx-auto px-4 md:px-6">
        <div className="bg-gold-gradient rounded-[2rem] p-10 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 blur-[100px] rounded-full -mr-64 -mt-64"></div>
          
          <div className="relative z-10 text-background space-y-6 max-w-xl">
            <h2 className="text-4xl md:text-6xl font-display font-black leading-tight">Your Destiny in Your Pocket.</h2>
            <p className="text-background/80 text-lg font-medium">
              Download the AstroBless app for a seamless experience. Get daily updates, live notifications, and exclusive offers.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-background text-white px-8 py-4 rounded-2xl flex items-center space-x-3 hover:scale-105 transition-transform">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-8" />
              </button>
              <button className="bg-background text-white px-8 py-4 rounded-2xl flex items-center space-x-3 hover:scale-105 transition-transform">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8" />
              </button>
            </div>
          </div>
          
          <div className="relative z-10 hidden lg:block">
            <motion.img 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              src="https://freepngimg.com/thumb/apple_iphone/112660-iphone-12-max-pro-free-png-hq.png" 
              alt="App Mockup" 
              className="h-[500px] drop-shadow-2xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
