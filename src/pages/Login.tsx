import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Mail, Globe, MessageSquare } from 'lucide-react';

const Login: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const navigate = useNavigate();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOtpSent(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent/5 blur-[120px] rounded-full animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
      </div>

      <div className="container max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 bg-secondary rounded-[3rem] overflow-hidden shadow-2xl relative z-10 border border-white/5">
        {/* Left Side - Illustration */}
        <div className="hidden lg:flex bg-gold-gradient relative items-center justify-center p-20 overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-[100px] rounded-full -mr-32 -mt-32"></div>
          
          <div className="relative z-10 text-background text-center space-y-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="w-48 h-48 mx-auto bg-background/20 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white/30"
            >
              <div className="text-8xl font-black -rotate-12">A</div>
            </motion.div>
            <div className="space-y-4">
              <h2 className="text-4xl font-display font-black leading-tight">Welcome to the <br /> Cosmic Circle.</h2>
              <p className="text-background/80 font-medium text-lg">Your spiritual journey begins here. Connect with destiny.</p>
            </div>
            
            <div className="pt-10 grid grid-cols-2 gap-4">
              <div className="bg-background/20 backdrop-blur-md p-4 rounded-3xl border border-white/10 text-left">
                <ShieldCheck size={24} className="mb-2" />
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Privacy</p>
                <p className="font-bold text-sm">100% Confidential</p>
              </div>
              <div className="bg-background/20 backdrop-blur-md p-4 rounded-3xl border border-white/10 text-left">
                <ShieldCheck size={24} className="mb-2" />
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Verified</p>
                <p className="font-bold text-sm">Expert Astrologers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-10 md:p-20 flex flex-col justify-center">
          <div className="mb-12">
            <Link to="/" className="flex items-center space-x-2 mb-8 lg:hidden">
              <div className="w-8 h-8 bg-gold-gradient rounded-lg flex items-center justify-center">
                <span className="text-background font-bold">A</span>
              </div>
              <span className="text-xl font-display font-bold">ASTRO<span className="gold-text">BLESS</span></span>
            </Link>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              {isOtpSent ? 'Verify OTP' : 'Login / Signup'}
            </h2>
            <p className="text-text-muted">
              {isOtpSent ? `Enter the code sent to +91 ${phone}` : 'Enter your mobile number to continue'}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!isOtpSent ? (
              <motion.form 
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSendOtp} 
                className="space-y-8"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-muted/60 uppercase tracking-[0.2em] ml-2">Phone Number</label>
                  <div className="relative group">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white font-bold border-r border-white/10 pr-4">+91</div>
                    <input 
                      type="tel" 
                      placeholder="98765 43210" 
                      required
                      maxLength={10}
                      className="w-full bg-white/5 border border-white/10 rounded-[2rem] py-5 pl-24 pr-6 focus:outline-none focus:border-gold/50 transition-all text-xl font-bold tracking-widest text-white"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                </div>

                <button type="submit" className="w-full btn-gold !py-5 text-lg shadow-2xl shadow-gold/20 flex items-center justify-center space-x-3 group">
                  <span>Send OTP</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                  <div className="relative flex justify-center text-[10px] uppercase tracking-widest"><span className="bg-secondary px-4 text-text-muted">Or continue with</span></div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[Mail, Globe, MessageSquare].map((Icon, i) => (
                    <button key={i} type="button" className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 hover:border-gold/30 transition-all">
                      <Icon size={20} />
                    </button>
                  ))}
                </div>
              </motion.form>
            ) : (
              <motion.form 
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleVerifyOtp} 
                className="space-y-8"
              >
                <div className="flex justify-between gap-4">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      className="w-full aspect-square bg-white/5 border border-white/10 rounded-3xl text-center text-3xl font-black text-gold focus:outline-none focus:border-gold shadow-inner"
                      value={digit}
                      onChange={(e) => {
                        const newOtp = [...otp];
                        newOtp[i] = e.target.value;
                        setOtp(newOtp);
                        if (e.target.value && i < 3) {
                          (e.target.nextSibling as HTMLInputElement)?.focus();
                        }
                      }}
                    />
                  ))}
                </div>

                <div className="flex justify-between items-center px-2">
                  <p className="text-xs text-text-muted">Haven't received the code?</p>
                  <button type="button" className="text-xs font-bold text-gold hover:underline">Resend OTP</button>
                </div>

                <button type="submit" className="w-full btn-gold !py-5 text-lg shadow-2xl shadow-gold/20 flex items-center justify-center space-x-3 group">
                  <span>Verify & Login</span>
                  <ShieldCheck size={20} className="group-hover:scale-110 transition-transform" />
                </button>

                <button 
                  type="button" 
                  onClick={() => setIsOtpSent(false)}
                  className="w-full py-4 text-xs font-bold text-text-muted uppercase tracking-widest hover:text-white transition-colors"
                >
                  Back to Login
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="mt-12 text-center text-[10px] text-text-muted leading-relaxed uppercase tracking-widest">
            By continuing, you agree to our <br />
            <a href="#" className="text-gold hover:underline">Terms of Service</a> and <a href="#" className="text-gold hover:underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
