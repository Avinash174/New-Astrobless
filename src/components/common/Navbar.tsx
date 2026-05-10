import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Wallet, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Astrologers', path: '/astrologers' },
    { name: 'Horoscope', path: '/horoscope' },
    { name: 'Kundli', path: '/kundli' },
    { name: 'Dashboard', path: '/user/dashboard' },
    { name: 'Admin', path: '/admin' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-md py-3 shadow-lg border-b border-white/5' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center shadow-lg transform rotate-45">
            <span className="text-background font-bold text-xl -rotate-45">A</span>
          </div>
          <span className="text-2xl font-display font-extrabold tracking-tight">
            ASTRO<span className="gold-text">BLESS</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-gold ${
                location.pathname === link.path ? 'text-gold underline underline-offset-8 decoration-2' : 'text-text-muted/80'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-4">
          <button className="p-2 text-text-muted hover:text-gold transition-colors">
            <Search size={20} />
          </button>
          <Link to="/wallet" className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 transition-colors">
            <Wallet size={18} className="text-gold" />
            <span className="text-sm font-semibold">₹500</span>
          </Link>
          <Link to="/login" className="btn-gold !py-2 !px-6 !text-sm">
            Sign In
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-secondary border-t border-white/5 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-lg font-medium text-text-muted hover:text-gold py-2 border-b border-white/5"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-4">
                <Link to="/wallet" className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                  <Wallet size={18} className="text-gold" />
                  <span className="text-sm font-semibold">₹500</span>
                </Link>
                <Link to="/login" className="btn-gold !py-2 !px-8" onClick={() => setIsMobileMenuOpen(false)}>
                  Sign In
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
