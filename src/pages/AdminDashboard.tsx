import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  UserCheck, 
  DollarSign, 
  AlertCircle, 
  Search, 
  Filter,
  BarChart3,
  MessageCircle,
  FileText,
  ShieldCheck,
  Settings
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const stats = [
    { name: 'Total Revenue', value: '₹12,45,000', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-500/10' },
    { name: 'Total Users', value: '45.2K', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { name: 'Astrologers', value: '850', icon: UserCheck, color: 'text-gold', bg: 'bg-gold/10' },
    { name: 'Active Sessions', value: '124', icon: MessageCircle, color: 'text-accent', bg: 'bg-accent/10' },
  ];

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-display font-black text-white">System Command Center</h1>
            <p className="text-gray-500 mt-1">Real-time overview of AstroBless ecosystem</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-hover:text-gold transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search transactions, users..." 
                className="bg-secondary/50 border border-white/5 rounded-2xl py-3 pl-12 pr-6 text-sm focus:border-gold/50 focus:outline-none w-64 transition-all"
              />
            </div>
            <button className="p-3 bg-secondary/50 border border-white/5 rounded-2xl text-gray-400 hover:text-white transition-colors">
              <Filter size={20} />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 flex items-center space-x-6"
            >
              <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center ${stat.color}`}>
                <stat.icon size={28} />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em]">{stat.name}</p>
                <h3 className="text-2xl font-display font-black mt-1 text-white">{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Revenue Chart Placeholder */}
            <div className="glass-card p-8">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-display font-black text-white">Revenue Analytics</h3>
                <select className="bg-background border border-white/5 rounded-xl px-4 py-2 text-xs font-bold text-gray-400 outline-none">
                  <option>Last 30 Days</option>
                  <option>Last 6 Months</option>
                  <option>This Year</option>
                </select>
              </div>
              <div className="h-72 w-full relative">
                {/* SVG Mock Chart */}
                <svg className="w-full h-full" viewBox="0 0 800 300">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D4A017" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#D4A017" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path 
                    d="M0,250 Q100,220 200,240 T400,100 T600,150 T800,50" 
                    fill="none" 
                    stroke="#D4A017" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                  />
                  <path 
                    d="M0,250 Q100,220 200,240 T400,100 T600,150 T800,50 V300 H0 Z" 
                    fill="url(#chartGradient)" 
                  />
                  {/* Data Points */}
                  {[0, 200, 400, 600, 800].map((x, i) => (
                    <circle key={i} cx={x} cy={i === 2 ? 100 : i === 4 ? 50 : 250} r="6" fill="#D4A017" stroke="#0B1020" strokeWidth="2" />
                  ))}
                </svg>
              </div>
            </div>

            {/* Pending Approvals */}
            <div className="glass-card overflow-hidden">
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <div className="flex items-center space-x-4">
                  <h3 className="text-xl font-display font-black text-white">Pending Verification</h3>
                  <span className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full">12 NEW</span>
                </div>
                <button className="text-sm text-gold font-bold hover:underline">View All</button>
              </div>
              <div className="divide-y divide-white/5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors group">
                    <div className="flex items-center space-x-4">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-12 h-12 rounded-xl object-cover" alt="Astro" />
                      <div>
                        <h4 className="font-bold text-white group-hover:text-gold transition-colors">Astro Rameshwar</h4>
                        <p className="text-xs text-gray-500">Vedic Astrology • 12 years exp.</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="px-4 py-2 rounded-xl bg-white/5 text-gray-400 text-xs font-bold hover:bg-white/10">Preview</button>
                      <button className="px-4 py-2 rounded-xl bg-gold text-background text-xs font-bold">Approve</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            
            {/* System Health */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-display font-black text-white mb-6">System Health</h3>
              <div className="space-y-6">
                {[
                  { label: 'API Gateway', status: 'Optimal', color: 'text-green-500' },
                  { label: 'Payment Server', status: 'Slow', color: 'text-yellow-500' },
                  { label: 'Database', status: 'Optimal', color: 'text-green-500' },
                  { label: 'Chat Service', status: 'Optimal', color: 'text-green-500' },
                ].map((s) => (
                  <div key={s.label} className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">{s.label}</span>
                    <span className={`text-xs font-bold ${s.color}`}>{s.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Critical Issues */}
            <div className="glass-card p-6 bg-red-500/5 border-red-500/10">
              <div className="flex items-center space-x-3 mb-6">
                <AlertCircle className="text-red-500" size={20} />
                <h3 className="text-lg font-display font-black text-red-500">Critical Alerts</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-red-500/10 rounded-2xl border border-red-500/20">
                  <p className="text-xs text-red-200 font-medium">Failed Payouts detected for 5 astrologers. Immediate action required.</p>
                  <button className="mt-3 text-[10px] font-black uppercase tracking-widest text-red-400 hover:text-red-200 transition-colors">Fix Now</button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-display font-black text-white mb-6">Quick Tools</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: ShieldCheck, label: 'Audit Logs' },
                  { icon: FileText, label: 'Reports' },
                  { icon: BarChart3, label: 'Marketing' },
                  { icon: Settings, label: 'Config' },
                ].map((tool) => (
                  <button key={tool.label} className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-gold/30 hover:bg-gold/5 transition-all group">
                    <tool.icon size={20} className="text-gold group-hover:scale-110 transition-transform mb-2" />
                    <span className="text-[10px] font-bold text-gray-500 uppercase">{tool.label}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
