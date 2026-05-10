import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/10 blur-[100px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 blur-[120px] rounded-full animate-pulse delay-700"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
              <Sparkles size={16} className="text-gold" />
              <span className="text-xs md:text-sm font-semibold tracking-wider text-gold uppercase">India's Most Trusted Astrology Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-tight">
              Unlock Your <br />
              <span className="gold-text">Celestial Destiny</span>
            </h1>
            
            <p className="text-text-muted text-lg md:text-xl max-w-xl leading-relaxed">
              Connect with India's best astrologers for instant guidance on love, career, health, and wealth. Get your first consultation at just <span className="text-gold font-bold">₹1</span>.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button className="btn-gold flex items-center space-x-2">
                <MessageCircle size={20} />
                <span>Chat with Astrologer</span>
              </button>
              <button className="btn-outline flex items-center space-x-2">
                <Phone size={20} />
                <span>Call with Astrologer</span>
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-8">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="User"
                    className="w-12 h-12 rounded-full border-2 border-background"
                  />
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-background bg-secondary flex items-center justify-center text-xs font-bold text-gold">
                  +10k
                </div>
              </div>
              <div>
                <p className="text-sm font-bold">Trusted by 10,000+ users</p>
                <div className="flex text-gold">
                  {'★'.repeat(5)}
                  <span className="ml-2 text-text-muted font-normal">4.9/5 Rating</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            {/* Main Visual */}
            <div className="relative z-10 w-full max-w-[500px] mx-auto aspect-square rounded-full border border-white/10 p-8">
              <div className="w-full h-full rounded-full border border-gold/20 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-gold/10 animate-spin-slow"></div>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2921/2921226.png"
                  alt="Zodiac"
                  className="w-4/5 h-4/5 object-contain drop-shadow-[0_0_30px_rgba(212,160,23,0.3)]"
                />
              </div>
            </div>

            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-10 right-0 glass-card p-4 flex items-center space-x-3 z-20 shadow-2xl"
            >
              <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                <MessageCircle size={18} />
              </div>
              <div>
                <p className="text-[10px] text-text-muted">Live Consultation</p>
                <p className="text-xs font-bold">Astro Priya is Online</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute bottom-10 left-0 glass-card p-4 flex items-center space-x-3 z-20 shadow-2xl"
            >
              <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center text-gold">
                <Sparkles size={18} />
              </div>
              <div>
                <p className="text-[10px] text-text-muted">Prediction</p>
                <p className="text-xs font-bold">Career Growth in 2024</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Wave Bottom */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 120" className="fill-background w-full h-auto">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
