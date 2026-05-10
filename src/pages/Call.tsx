import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Settings, Maximize, User, Wallet, Clock, AlertCircle } from 'lucide-react';

const Call: React.FC = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes
  const [isEnding, setIsEnding] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-background z-[100] flex flex-col items-center justify-center overflow-hidden">
      {/* Cosmic Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/10 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      </div>

      {/* Header Info */}
      <div className="absolute top-0 left-0 w-full p-8 flex justify-between items-start z-10">
        <div className="flex items-center space-x-6">
          <div className="bg-secondary/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 flex items-center space-x-4 shadow-2xl">
            <div className="relative">
              <img src="https://i.pravatar.cc/100?img=1" alt="Astro" className="w-12 h-12 rounded-full border-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-secondary"></div>
            </div>
            <div>
              <h3 className="font-display font-bold text-lg">Astro Priya</h3>
              <p className="text-xs text-gold">Vedic Expert</p>
            </div>
          </div>
          
          <div className="bg-secondary/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 flex items-center space-x-3 shadow-2xl">
            <Clock size={20} className="text-gold" />
            <span className="font-mono text-xl font-bold text-gold">{formatTime(timeLeft)}</span>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 flex items-center space-x-4">
          <div className="text-right">
            <p className="text-[10px] text-gray-500 uppercase font-bold">Wallet Balance</p>
            <p className="font-bold">₹1,240.00</p>
          </div>
          <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center text-gold">
            <Wallet size={20} />
          </div>
        </div>
      </div>

      {/* Main Call UI */}
      <div className="relative z-10 w-full max-w-6xl px-8 flex flex-col items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
          {/* Astrologer View */}
          <div className="relative aspect-video rounded-[2.5rem] overflow-hidden bg-secondary border-2 border-white/5 shadow-2xl group">
            {isVideoOn ? (
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000" alt="Video" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center space-y-6">
                <div className="w-40 h-40 rounded-full bg-gold/10 flex items-center justify-center border-4 border-gold/20 animate-pulse">
                  <User size={80} className="text-gold/40" />
                </div>
                <p className="text-gray-500 font-medium">Astrologer is analyzing your charts...</p>
              </div>
            )}
            <div className="absolute bottom-6 left-6 bg-background/50 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold border border-white/10">
              Astro Priya (Remote)
            </div>
          </div>

          {/* User View */}
          <div className="relative aspect-video rounded-[2.5rem] overflow-hidden bg-secondary border-2 border-white/5 shadow-2xl group">
            <div className="w-full h-full flex flex-col items-center justify-center space-y-6">
              <div className="w-40 h-40 rounded-full bg-blue-500/10 flex items-center justify-center border-4 border-blue-500/20">
                <User size={80} className="text-blue-500/40" />
              </div>
              <p className="text-gray-500 font-medium">Your camera is off</p>
            </div>
            <div className="absolute bottom-6 left-6 bg-background/50 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold border border-white/10">
              You (Local)
            </div>
            
            <div className="absolute top-6 right-6">
              <button className="p-3 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-all text-white">
                <Maximize size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Low Balance Warning */}
        {timeLeft < 300 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 bg-red-500/10 border border-red-500/20 px-8 py-4 rounded-2xl flex items-center space-x-4 text-red-500"
          >
            <AlertCircle size={24} />
            <div>
              <p className="font-bold">Low Wallet Balance!</p>
              <p className="text-xs opacity-80">Consultation will end automatically in 5 minutes. Please recharge soon.</p>
            </div>
            <button className="bg-red-500 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-red-500/20 ml-4">Recharge</button>
          </motion.div>
        )}
      </div>

      {/* Call Controls */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-6">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-xl ${isMuted ? 'bg-red-500 text-white shadow-red-500/20' : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'}`}
        >
          {isMuted ? <MicOff size={28} /> : <Mic size={28} />}
        </button>
        
        <button 
          className="w-20 h-20 rounded-3xl bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-all shadow-2xl shadow-red-600/40 transform active:scale-90"
          onClick={() => setIsEnding(true)}
        >
          <PhoneOff size={32} />
        </button>

        <button 
          onClick={() => setIsVideoOn(!isVideoOn)}
          className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-xl ${!isVideoOn ? 'bg-red-500 text-white shadow-red-500/20' : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'}`}
        >
          {!isVideoOn ? <VideoOff size={28} /> : <Video size={28} />}
        </button>
        
        <button className="w-16 h-16 rounded-2xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 border border-white/10 transition-all">
          <Settings size={28} />
        </button>
      </div>

      {/* Call End Modal */}
      <AnimatePresence>
        {isEnding && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/95 backdrop-blur-xl z-[110]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 flex items-center justify-center z-[120] p-8"
            >
              <div className="glass-card max-w-md w-full p-10 text-center space-y-8">
                <div className="w-24 h-24 mx-auto rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                  <PhoneOff size={40} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-3xl font-display font-bold">End Consultation?</h3>
                  <p className="text-gray-400">Are you sure you want to end your consultation with Astro Priya?</p>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setIsEnding(false)} className="flex-1 py-4 bg-white/5 rounded-2xl font-bold hover:bg-white/10 transition-all">Cancel</button>
                  <button onClick={() => window.history.back()} className="flex-1 py-4 bg-red-600 rounded-2xl font-bold shadow-lg shadow-red-600/20 transition-all">End Call</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Call;
