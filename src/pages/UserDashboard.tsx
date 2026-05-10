import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Wallet, History, MessageSquare, Phone, Settings, LogOut, Bell, ChevronRight, Star, Clock } from 'lucide-react';

const UserDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const menuItems = [
    { name: 'Overview', icon: User },
    { name: 'My Consultations', icon: History },
    { name: 'Wallet & Payments', icon: Wallet },
    { name: 'Notifications', icon: Bell },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="glass-card p-8 text-center space-y-6">
              <div className="relative w-32 h-32 mx-auto">
                <img src="https://i.pravatar.cc/200?img=12" alt="User" className="w-full h-full rounded-full border-4 border-gold/20 object-cover" />
                <button className="absolute bottom-0 right-0 p-3 bg-gold text-background rounded-full shadow-lg border-4 border-secondary">
                  <User size={18} />
                </button>
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold">Avinash Magar</h2>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-bold">Member since May 2024</p>
              </div>
              <div className="flex justify-center space-x-2">
                <div className="bg-gold/10 px-4 py-2 rounded-xl border border-gold/20 flex items-center space-x-2">
                  <Wallet size={16} className="text-gold" />
                  <span className="text-sm font-bold text-gold">₹1,240</span>
                </div>
              </div>
            </div>

            <div className="glass-card overflow-hidden">
              <div className="p-2">
                {menuItems.map((item) => (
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
                      <item.icon size={20} className={activeTab === item.name ? 'text-background' : 'text-gold group-hover:scale-110 transition-transform'} />
                      <span className="font-bold text-sm">{item.name}</span>
                    </div>
                    <ChevronRight size={16} className={activeTab === item.name ? 'text-background' : 'text-gray-600'} />
                  </button>
                ))}
              </div>
              <div className="p-4 border-t border-white/5">
                <button className="w-full flex items-center space-x-4 p-4 text-red-500 hover:bg-red-500/10 rounded-2xl transition-all">
                  <LogOut size={20} />
                  <span className="font-bold text-sm">Logout</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-3 space-y-8">
            {activeTab === 'Overview' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="glass-card p-8 bg-gold/5 border-gold/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-500">
                      <MessageSquare size={80} />
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-2">Total Chats</p>
                    <h3 className="text-4xl font-display font-black">24</h3>
                    <p className="text-xs text-green-500 font-bold mt-4 flex items-center">
                      <Clock size={12} className="mr-1" />
                      12.5 Hours total
                    </p>
                  </div>
                  <div className="glass-card p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-500">
                      <Phone size={80} />
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-2">Total Calls</p>
                    <h3 className="text-4xl font-display font-black">15</h3>
                    <p className="text-xs text-blue-500 font-bold mt-4 flex items-center">
                      <Clock size={12} className="mr-1" />
                      5.2 Hours total
                    </p>
                  </div>
                  <div className="glass-card p-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-500">
                      <Star size={80} />
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-2">Reviews Given</p>
                    <h3 className="text-4xl font-display font-black">12</h3>
                    <div className="flex text-gold mt-4">
                      {'★'.repeat(5)}
                    </div>
                  </div>
                </div>

                {/* Recent Consultations */}
                <div className="glass-card overflow-hidden">
                  <div className="p-8 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-2xl font-display font-bold">Recent Consultations</h3>
                    <button className="text-sm text-gold font-bold hover:underline">View History</button>
                  </div>
                  <div className="divide-y divide-white/5">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-white/5 transition-colors group">
                        <div className="flex items-center space-x-6">
                          <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Astro" className="w-16 h-16 rounded-2xl object-cover border-2 border-white/10 group-hover:border-gold/50 transition-colors" />
                          <div>
                            <h4 className="font-bold text-lg group-hover:text-gold transition-colors">Astro Priya</h4>
                            <p className="text-xs text-gray-500 flex items-center mt-1">
                              <MessageSquare size={12} className="mr-2 text-blue-400" />
                              Chat Consultation • 10 May 2024
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-12">
                          <div className="text-right">
                            <p className="text-[10px] text-gray-500 uppercase font-bold">Duration</p>
                            <p className="font-bold">15 Mins</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] text-gray-500 uppercase font-bold">Amount</p>
                            <p className="font-black text-red-500">₹225.00</p>
                          </div>
                          <button className="p-4 bg-white/5 rounded-2xl hover:bg-gold hover:text-background transition-all">
                            <Star size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Wallet & Payments' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="glass-card p-12 text-center space-y-8 bg-gold/5 border-gold/20">
                   <div className="w-24 h-24 bg-gold-gradient rounded-full mx-auto flex items-center justify-center text-background shadow-2xl">
                     <Wallet size={40} />
                   </div>
                   <div className="space-y-2">
                     <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Total Wallet Balance</p>
                     <h2 className="text-6xl font-display font-black">₹1,240.50</h2>
                   </div>
                   <div className="flex justify-center gap-4">
                     <button className="btn-gold !px-12 !py-4 shadow-2xl shadow-gold/20">Recharge Wallet</button>
                     <button className="btn-outline !px-12 !py-4">Download Statement</button>
                   </div>
                </div>
              </motion.div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
