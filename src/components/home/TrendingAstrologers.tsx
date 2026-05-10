import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageCircle, Phone, ShieldCheck } from 'lucide-react';

const astrologers = [
  {
    id: 1,
    name: 'Astro Priya',
    expertise: 'Vedic, Face Reading',
    experience: '8 Years',
    language: 'Hindi, English',
    rate: 15,
    rating: 4.9,
    reviews: 1250,
    image: 'https://i.pravatar.cc/300?img=1',
    isOnline: true,
  },
  {
    id: 2,
    name: 'Pandit Ramesh',
    expertise: 'Vastu, Numerology',
    experience: '15 Years',
    language: 'Hindi, Sanskrit',
    rate: 25,
    rating: 4.8,
    reviews: 2100,
    image: 'https://i.pravatar.cc/300?img=2',
    isOnline: true,
  },
  {
    id: 3,
    name: 'Dr. Anjali',
    expertise: 'Tarot, Psychic',
    experience: '10 Years',
    language: 'English, Marathi',
    rate: 20,
    rating: 4.7,
    reviews: 850,
    image: 'https://i.pravatar.cc/300?img=3',
    isOnline: false,
  },
  {
    id: 4,
    name: 'Acharya Guru',
    expertise: 'KP Astrology, Nadi',
    experience: '20 Years',
    language: 'Hindi, English, Gujarati',
    rate: 50,
    rating: 5.0,
    reviews: 3500,
    image: 'https://i.pravatar.cc/300?img=4',
    isOnline: true,
  },
];

const TrendingAstrologers: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4 text-left">
            <h2 className="text-4xl md:text-5xl font-display font-bold">Trending <span className="gold-text">Astrologers</span></h2>
            <p className="text-gray-400 max-w-xl">
              Consult with our most popular and highly-rated experts. Trusted by thousands of happy users worldwide.
            </p>
          </div>
          <button className="btn-outline">View All Astrologers</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {astrologers.map((astrologer, index) => (
            <motion.div
              key={astrologer.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card overflow-hidden group border-white/5 hover:border-gold/30 transition-colors duration-500"
            >
              {/* Profile Image & Badge */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={astrologer.image}
                  alt={astrologer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1 ${
                    astrologer.isOnline ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 'bg-gray-500/20 text-gray-500 border border-gray-500/30'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${astrologer.isOnline ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></span>
                    <span>{astrologer.isOnline ? 'Online' : 'Offline'}</span>
                  </div>
                  {astrologer.rating >= 4.9 && (
                    <div className="bg-gold/20 text-gold border border-gold/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1">
                      <ShieldCheck size={10} />
                      <span>Verified</span>
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-background to-transparent p-4">
                  <div className="flex items-center space-x-1 text-gold">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-bold">{astrologer.rating}</span>
                    <span className="text-gray-400 text-xs font-normal">({astrologer.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 space-y-4">
                <div>
                  <h3 className="text-xl font-display font-bold group-hover:text-gold transition-colors">{astrologer.name}</h3>
                  <p className="text-gray-400 text-xs line-clamp-1">{astrologer.expertise}</p>
                </div>
                
                <div className="flex justify-between text-xs text-gray-400 border-y border-white/5 py-3">
                  <div className="flex flex-col">
                    <span>Exp</span>
                    <span className="text-white font-semibold">{astrologer.experience}</span>
                  </div>
                  <div className="flex flex-col">
                    <span>Lang</span>
                    <span className="text-white font-semibold line-clamp-1">{astrologer.language}</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span>Rate</span>
                    <span className="text-gold font-bold">₹{astrologer.rate}/min</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button className="flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 text-white py-2 rounded-xl text-sm font-semibold transition-colors">
                    <MessageCircle size={16} className="text-blue-400" />
                    <span>Chat</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 text-white py-2 rounded-xl text-sm font-semibold transition-colors">
                    <Phone size={16} className="text-green-400" />
                    <span>Call</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingAstrologers;
