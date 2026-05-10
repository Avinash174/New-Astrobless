import React from 'react';

import { Star, MessageCircle, Phone, ShieldCheck, Languages, GraduationCap, Clock, CheckCircle2, Share2, Heart } from 'lucide-react';

const Profile: React.FC = () => {
  // const { id } = useParams(); // Removed unused id

  const astrologer = {
    name: 'Astro Priya',
    expertise: 'Vedic Astrology, Face Reading, Palmistry',
    exp: 8,
    lang: 'Hindi, English, Punjabi',
    rate: 15,
    rating: 4.9,
    reviews: 1250,
    image: 'https://i.pravatar.cc/400?img=1',
    isOnline: true,
    about: 'I am a certified Vedic Astrologer with over 8 years of experience. I specialize in relationship guidance, career path analysis, and financial prosperity. My approach combines traditional wisdom with modern practical solutions to help you navigate life\'s challenges with confidence.',
    skills: ['Vedic Astrology', 'Nadi Astrology', 'Prashna Kundli', 'Numerology', 'Vastu'],
  };

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Profile Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Image and Basic Stats */}
          <div className="lg:col-span-1 space-y-6">
            <div className="relative">
              <img src={astrologer.image} alt={astrologer.name} className="w-full aspect-square object-cover rounded-[3rem] border-2 border-gold/20 shadow-2xl shadow-gold/10" />
              {astrologer.isOnline && (
                <div className="absolute top-6 right-6 bg-green-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg flex items-center space-x-2 animate-pulse">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span>ONLINE</span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center px-4">
              <button className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors border border-white/5">
                <Share2 size={24} className="text-gold" />
              </button>
              <button className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors border border-white/5">
                <Heart size={24} className="text-red-500" />
              </button>
            </div>
          </div>

          {/* Details & Actions */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <h1 className="text-5xl font-display font-black text-white">{astrologer.name}</h1>
                <CheckCircle2 size={28} className="text-blue-400" />
              </div>
              <p className="text-xl text-gold font-medium">{astrologer.expertise}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Experience', value: `${astrologer.exp} Years`, icon: GraduationCap },
                { label: 'Rating', value: astrologer.rating, icon: Star },
                { label: 'Reviews', value: astrologer.reviews, icon: MessageCircle },
                { label: 'Languages', value: 'Hindi, Eng', icon: Languages },
              ].map((stat, i) => (
                <div key={i} className="glass-card p-4 text-center space-y-2 border-white/5">
                  <stat.icon size={20} className="mx-auto text-gold/60" />
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{stat.label}</p>
                  <p className="font-bold text-white">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-display font-bold text-white">Consultation Price</h3>
              <div className="flex items-center space-x-6 bg-white/5 p-6 rounded-[2rem] border border-white/10 inline-block">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Starting from</p>
                  <p className="text-4xl font-display font-black text-white">₹{astrologer.rate}<span className="text-lg font-medium text-gray-500">/min</span></p>
                </div>
                <div className="h-12 w-px bg-white/10"></div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-green-500">Wait Time: 5 mins</p>
                  <p className="text-xs text-gray-500 italic">Trusted by 10,000+ users</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 pt-4">
              <button className="flex-1 bg-gold hover:bg-gold/90 text-background py-5 rounded-3xl font-black text-lg flex items-center justify-center space-x-3 shadow-xl shadow-gold/20 transition-all hover:-translate-y-1 active:scale-95">
                <MessageCircle size={24} />
                <span>CHAT CONSULTATION</span>
              </button>
              <button className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 py-5 rounded-3xl font-black text-lg flex items-center justify-center space-x-3 transition-all hover:-translate-y-1 active:scale-95">
                <Phone size={24} className="text-gold" />
                <span>CALL CONSULTATION</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabbed Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            
            {/* About Section */}
            <section className="glass-card p-10 border-white/5">
              <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center">
                <ShieldCheck size={24} className="text-gold mr-3" />
                About {astrologer.name}
              </h3>
              <p className="text-gray-400 leading-relaxed text-lg">{astrologer.about}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10">
                {astrologer.skills.map((skill) => (
                  <div key={skill} className="flex items-center space-x-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="w-2 h-2 bg-gold rounded-full"></div>
                    <span className="text-sm font-medium text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Reviews Section */}
            <section className="space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-display font-bold text-white">Client Reviews</h3>
                <button className="text-gold font-bold hover:underline">Write a Review</button>
              </div>
              
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="glass-card p-8 border-white/5 hover:bg-white/[0.03] transition-colors">
                    <div className="flex justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-gold font-bold">R</div>
                        <div>
                          <h4 className="font-bold text-white">Rahul Sharma</h4>
                          <div className="flex text-gold">
                            {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={12} fill="currentColor" />)}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 font-medium">2 days ago</span>
                    </div>
                    <p className="text-gray-400 italic">"Priya ji is truly gifted. Her predictions about my career change were 100% accurate. She explained everything so clearly and gave simple remedies that worked wonders. Highly recommended!"</p>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Availability Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass-card p-8 sticky top-24 border-gold/20 bg-gold/5">
              <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center">
                <Clock size={24} className="text-gold mr-3" />
                Availability
              </h3>
              <div className="space-y-4">
                {[
                  { day: 'Monday', time: '10 AM - 08 PM' },
                  { day: 'Tuesday', time: '10 AM - 08 PM' },
                  { day: 'Wednesday', time: '10 AM - 08 PM' },
                  { day: 'Thursday', time: '10 AM - 08 PM' },
                  { day: 'Friday', time: '10 AM - 08 PM' },
                  { day: 'Saturday', time: '12 PM - 06 PM' },
                  { day: 'Sunday', time: 'OFF' },
                ].map((slot) => (
                  <div key={slot.day} className="flex justify-between text-sm py-2 border-b border-white/5">
                    <span className="text-gray-400 font-medium">{slot.day}</span>
                    <span className={slot.time === 'OFF' ? 'text-red-400 font-bold' : 'text-white font-bold'}>{slot.time}</span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 btn-gold !py-4 shadow-lg shadow-gold/10">NOTIFY ME WHEN ONLINE</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
