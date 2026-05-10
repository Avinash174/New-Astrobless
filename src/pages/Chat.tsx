import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Phone, Video, X, Paperclip, Smile, Timer, Wallet, AlertCircle } from 'lucide-react';

const Chat: React.FC = () => {
  const [message, setMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Namaste! I am Astro Priya. How can I help you today?', time: '10:00 AM' },
    { id: 2, type: 'user', text: 'Namaste. I want to know about my career growth in the coming year.', time: '10:01 AM' },
    { id: 3, type: 'bot', text: 'Sure, please share your date, time and place of birth.', time: '10:01 AM' },
  ]);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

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

  const handleSend = () => {
    if (!message.trim()) return;
    const newMessage = {
      id: Date.now(),
      type: 'user' as const,
      text: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMessage]);
    setMessage('');
    
    // Mock auto response
    setTimeout(() => {
      const response = {
        id: Date.now() + 1,
        type: 'bot' as const,
        text: 'I am analyzing your charts. Just a moment please...',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, response]);
    }, 2000);
  };

  return (
    <div className="bg-background h-[calc(100vh-80px)] flex flex-col overflow-hidden">
      {/* Chat Header */}
      <div className="bg-secondary/80 backdrop-blur-md border-b border-white/5 py-3 px-4 md:px-8 flex items-center justify-between z-20">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img src="https://i.pravatar.cc/100?img=1" alt="Astro" className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-gold/20" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-secondary"></div>
          </div>
          <div>
            <h3 className="font-display font-bold text-sm md:text-base">Astro Priya</h3>
            <p className="text-[10px] md:text-xs text-green-500 font-medium">Analyzing charts...</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 md:space-x-6">
          <div className="hidden md:flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
            <Timer size={16} className="text-gold" />
            <span className="text-sm font-mono font-bold text-gold">{formatTime(timeLeft)}</span>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"><Phone size={20} /></button>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"><Video size={20} /></button>
            <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors"><X size={20} /></button>
          </div>
        </div>
      </div>

      {/* Wallet Banner */}
      <div className="bg-gold/10 px-4 py-2 flex items-center justify-between border-b border-gold/20">
        <div className="flex items-center space-x-2">
          <Wallet size={14} className="text-gold" />
          <span className="text-[10px] md:text-xs font-semibold text-gold">Wallet Balance: ₹450</span>
        </div>
        <div className="flex items-center space-x-2">
          <AlertCircle size={14} className="text-accent" />
          <span className="text-[10px] md:text-xs text-gray-400">Consultation rate: ₹15/min</span>
        </div>
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-grow overflow-y-auto p-4 md:p-8 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-fixed"
      >
        <div className="flex justify-center mb-8">
          <span className="bg-secondary/50 px-4 py-1 rounded-full text-[10px] text-gray-500 uppercase tracking-widest border border-white/5">Today</span>
        </div>

        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] md:max-w-[60%] space-y-1`}>
              <div className={`p-4 rounded-2xl text-sm md:text-base ${
                msg.type === 'user' 
                ? 'bg-gold text-background font-medium rounded-tr-none' 
                : 'bg-secondary border border-white/10 text-white rounded-tl-none'
              }`}>
                {msg.text}
              </div>
              <p className={`text-[10px] text-gray-500 ${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Typing Indicator */}
      <div className="px-8 py-2 h-6 flex items-center">
        <AnimatePresence>
          {messages[messages.length - 1].type === 'user' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex space-x-1"
            >
              <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce delay-100"></div>
              <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce delay-200"></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="bg-secondary/50 backdrop-blur-md p-4 md:p-6 border-t border-white/5">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-500 hover:text-gold transition-colors"><Paperclip size={22} /></button>
            <div className="flex-grow relative">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message here..." 
                className="w-full bg-background/50 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-gold/50 text-sm md:text-base"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gold transition-colors"><Smile size={20} /></button>
            </div>
            <button 
              onClick={handleSend}
              disabled={!message.trim()}
              className={`p-4 rounded-2xl transition-all ${message.trim() ? 'bg-gold text-background shadow-lg shadow-gold/20 scale-100' : 'bg-white/5 text-gray-600 scale-95 pointer-events-none'}`}
            >
              <Send size={22} fill="currentColor" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
