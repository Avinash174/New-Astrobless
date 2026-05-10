import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, ShieldCheck, Zap, Gift, ChevronRight, CreditCard } from 'lucide-react';

const WalletPage: React.FC = () => {
  const [selectedPack, setSelectedPack] = useState(2);

  const packs = [
    { id: 1, amount: 200, bonus: 20, tag: 'Starter' },
    { id: 2, amount: 500, bonus: 75, tag: 'Popular', highlight: true },
    { id: 3, amount: 1000, bonus: 200, tag: 'Best Value' },
    { id: 4, amount: 2000, bonus: 500, tag: 'Premium' },
  ];

  const transactions = [
    { id: 1, type: 'credit', title: 'Wallet Recharge', date: '10 May 2024, 02:30 PM', amount: 500, status: 'Success' },
    { id: 2, type: 'debit', title: 'Consultation with Astro Priya', date: '09 May 2024, 11:15 AM', amount: -150, status: 'Success' },
    { id: 3, type: 'debit', title: 'Consultation with Pandit Ramesh', date: '08 May 2024, 05:45 PM', amount: -225, status: 'Success' },
    { id: 4, type: 'credit', title: 'Bonus Received', date: '08 May 2024, 10:00 AM', amount: 50, status: 'Success' },
  ];

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Wallet Balance Summary */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gold-gradient p-8 rounded-[2.5rem] text-background shadow-2xl shadow-gold/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:rotate-12 transition-transform duration-500">
                <Wallet size={120} />
              </div>
              <div className="relative z-10 space-y-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">Current Balance</p>
                  <h2 className="text-5xl font-display font-black mt-2">₹1,240.50</h2>
                </div>
                <div className="flex items-center space-x-2 bg-white/20 w-fit px-4 py-2 rounded-full backdrop-blur-md">
                  <Zap size={16} fill="currentColor" />
                  <span className="text-xs font-bold uppercase tracking-wider">Astro Gold Member</span>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-background/10">
                  <div>
                    <p className="text-[10px] font-bold uppercase opacity-60">Last Recharge</p>
                    <p className="font-bold text-sm">₹500.00</p>
                  </div>
                  <button className="bg-background text-white p-3 rounded-2xl hover:scale-105 transition-transform">
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="glass-card p-6 grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] text-gray-500 uppercase font-bold">Total Spent</p>
                <p className="text-lg font-bold">₹4,250</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-500 uppercase font-bold">Total Bonus</p>
                <p className="text-lg font-bold text-gold">₹850</p>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="glass-card p-6 space-y-6">
              <h3 className="font-bold flex items-center space-x-2">
                <CreditCard size={18} className="text-gold" />
                <span>Saved Methods</span>
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 cursor-pointer hover:border-gold/30 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center font-black text-[8px] text-white">VISA</div>
                    <span className="text-sm font-medium">•••• 4582</span>
                  </div>
                  <ChevronRight size={16} className="text-gray-600" />
                </div>
                <button className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl text-xs font-bold text-gray-500 hover:text-gold hover:border-gold/30 transition-all uppercase tracking-widest">
                  + Add New Method
                </button>
              </div>
            </div>
          </div>

          {/* Recharge Packs & History */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recharge Packs */}
            <div className="glass-card p-8">
              <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                <h2 className="text-3xl font-display font-bold">Recharge <span className="gold-text">Wallet</span></h2>
                <div className="flex items-center space-x-2 bg-green-500/10 text-green-500 px-4 py-2 rounded-xl border border-green-500/20 text-xs font-bold">
                  <ShieldCheck size={16} />
                  <span>100% Safe & Secure Payments</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {packs.map((pack) => (
                  <motion.div
                    key={pack.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedPack(pack.id)}
                    className={`p-6 rounded-3xl border-2 transition-all cursor-pointer relative overflow-hidden group ${
                      selectedPack === pack.id 
                      ? 'bg-gold/5 border-gold shadow-xl shadow-gold/5' 
                      : 'bg-white/5 border-white/5 hover:border-white/20'
                    }`}
                  >
                    {pack.highlight && (
                      <div className="absolute top-0 right-0 bg-accent text-background text-[10px] font-bold px-4 py-1.5 rounded-bl-2xl uppercase tracking-tighter">
                        Best Offer
                      </div>
                    )}
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{pack.tag}</p>
                          <h4 className="text-4xl font-display font-black mt-2">₹{pack.amount}</h4>
                        </div>
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                          selectedPack === pack.id ? 'bg-gold text-background' : 'bg-white/5 text-gray-400'
                        }`}>
                          <Plus size={24} />
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 text-green-400 font-bold text-sm bg-green-400/5 w-fit px-3 py-1.5 rounded-lg border border-green-400/10">
                        <Gift size={16} />
                        <span>Extra ₹{pack.bonus} Bonus</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Total Payable</p>
                  <p className="text-3xl font-display font-black">₹{packs.find(p => p.id === selectedPack)?.amount}.00</p>
                </div>
                <button className="w-full md:w-auto btn-gold !px-16 !py-5 text-lg shadow-2xl shadow-gold/30">
                  Proceed to Pay
                </button>
              </div>
            </div>

            {/* Transaction History */}
            <div className="glass-card overflow-hidden">
              <div className="p-8 border-b border-white/5 flex justify-between items-center">
                <h3 className="text-2xl font-display font-bold">Transaction History</h3>
                <button className="text-sm text-gold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5 text-left text-[10px] text-gray-500 uppercase tracking-[0.2em]">
                    <tr>
                      <th className="px-8 py-4">Transaction Details</th>
                      <th className="px-8 py-4 text-right">Amount</th>
                      <th className="px-8 py-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {transactions.map((t) => (
                      <tr key={t.id} className="hover:bg-white/5 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                              t.type === 'credit' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                            }`}>
                              {t.type === 'credit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                            </div>
                            <div>
                              <p className="font-bold text-sm group-hover:text-gold transition-colors">{t.title}</p>
                              <p className="text-[10px] text-gray-500 mt-1">{t.date}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <span className={`font-black ${t.type === 'credit' ? 'text-green-500' : 'text-white'}`}>
                            {t.type === 'credit' ? '+' : ''}₹{Math.abs(t.amount)}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <span className="px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
