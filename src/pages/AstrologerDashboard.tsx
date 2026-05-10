import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, MessageSquare, Wallet, Settings, Star, ChevronRight, TrendingUp, Clock, Power } from 'lucide-react';

const AstrologerDashboard: React.FC = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState('Overview');

  const stats = [
    { name: 'Today\'s Earnings', value: '₹4,250', icon: Wallet, color: 'text-green-500', bg: 'bg-green-500/10' },
    { name: 'Active Consultations', value: '3', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { name: 'Total Rating', value: '4.9', icon: Star, color: 'text-gold', bg: 'bg-gold/10' },
    { name: 'Wait Time', value: '5 mins', icon: Clock, color: 'text-accent', bg: 'bg-accent/10' },
  ];

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Top bar with Status Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 glass-card p-6 border-white/5">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <img src="https://i.pravatar.cc/200?img=1" alt="Astro" className="w-16 h-16 rounded-2xl border-2 border-gold/20 object-cover" />
              <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-secondary ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold">Namaste, Astro Priya!</h1>
              <p className="text-sm text-gray-500">Your profile is currently <span className={isOnline ? 'text-green-500 font-bold' : 'text-red-500 font-bold'}>{isOnline ? 'VISIBLE' : 'HIDDEN'}</span> to seekers.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-background/50 p-2 rounded-2xl border border-white/5">
            <span className={`text-xs font-bold uppercase tracking-widest ${!isOnline ? 'text-red-500' : 'text-gray-500'}`}>Offline</span>
            <button 
              onClick={() => setIsOnline(!isOnline)}
              className={`w-14 h-8 rounded-full relative transition-all duration-300 ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}
            >
              <motion.div 
                animate={{ x: isOnline ? 24 : 4 }}
                className="w-6 h-6 bg-white rounded-full absolute top-1 shadow-lg"
              />
            </button>
            <span className={`text-xs font-bold uppercase tracking-widest ${isOnline ? 'text-green-500' : 'text-gray-500'}`}>Online</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-card overflow-hidden">
              <div className="p-2">
                {[
                  { name: 'Overview', icon: LayoutDashboard },
                  { name: 'Consultations', icon: MessageSquare },
                  { name: 'Earnings', icon: TrendingUp },
                  { name: 'My Reviews', icon: Star },
                  { name: 'My Clients', icon: Users },
                  { name: 'Settings', icon: Settings },
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setActiveTab(item.name)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${
                      activeTab === item.name 
                      ? 'bg-gold text-background shadow-lg shadow-gold/20' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <item.icon size={18} className={activeTab === item.name ? 'text-background' : 'text-gold group-hover:scale-110 transition-transform'} />
                      <span className="font-bold text-sm">{item.name}</span>
                    </div>
                    <ChevronRight size={14} className={activeTab === item.name ? 'text-background' : 'text-gray-600'} />
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mt-8 glass-card p-6 bg-red-500/5 border-red-500/10">
              <button className="w-full flex items-center justify-center space-x-3 text-red-500 font-bold text-sm uppercase tracking-widest">
                <Power size={18} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Main Dashboard */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6 space-y-4"
                >
                  <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em]">{stat.name}</p>
                    <h3 className="text-3xl font-display font-black mt-1">{stat.value}</h3>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Performance Chart Placeholder */}
            <div className="glass-card p-8">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-display font-bold">Earnings Analytics</h3>
                <div className="flex space-x-2">
                  {['Week', 'Month', 'Year'].map((t) => (
                    <button key={t} className={`px-4 py-1.5 rounded-lg text-xs font-bold ${t === 'Week' ? 'bg-gold text-background' : 'bg-white/5 text-gray-500'}`}>{t}</button>
                  ))}
                </div>
              </div>
              <div className="h-64 w-full bg-white/5 rounded-3xl flex items-end justify-between px-8 pb-4 space-x-4 border border-white/5">
                {[40, 60, 45, 90, 65, 80, 55].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    className="flex-1 bg-gold-gradient rounded-t-xl opacity-80 hover:opacity-100 transition-opacity relative group"
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-background text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">₹{h * 100}</div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between px-8 mt-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>

            {/* Live Queue */}
            <div className="glass-card overflow-hidden">
              <div className="p-8 border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <h3 className="text-2xl font-display font-bold">Upcoming Consultations</h3>
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">LIVE</span>
                </div>
                <button className="text-sm text-gold font-bold hover:underline">View All Queue</button>
              </div>
              <div className="divide-y divide-white/5">
                {[1, 2].map((i) => (
                  <div key={i} className="p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-white/5 transition-colors group">
                    <div className="flex items-center space-x-6">
                      <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 border-2 border-blue-500/20">
                        <Users size={32} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg group-hover:text-gold transition-colors">Amit Kumar</h4>
                        <p className="text-xs text-gray-500 flex items-center mt-1">
                          <MessageSquare size={12} className="mr-2 text-blue-400" />
                          Chat Consultation • In Queue
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-[10px] text-gray-500 uppercase font-bold">Estimated Time</p>
                        <p className="font-bold">5 Mins wait</p>
                      </div>
                      <button className="btn-gold !px-8 !py-3 !text-xs">Start Now</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AstrologerDashboard;
