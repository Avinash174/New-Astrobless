import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, MessageSquare, Share2, Info } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full -mr-64 -mt-64"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gold-gradient rounded-lg flex items-center justify-center shadow-lg transform rotate-45">
                <span className="text-background font-bold text-lg -rotate-45">A</span>
              </div>
              <span className="text-xl font-display font-extrabold tracking-tight">
                ASTRO<span className="gold-text">BLESS</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed">
              Experience the divine wisdom of astrology. Connect with world-class astrologers for guidance on life, love, career, and more. Our platform brings ancient wisdom to modern seekers.
            </p>
            <div className="flex space-x-4">
              {[Globe, MessageSquare, Share2, Info].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-background transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Astrologers', 'Horoscope', 'Kundli', 'Services', 'Pricing'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase()}`} className="text-text-muted hover:text-gold transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="text-lg font-display font-bold mb-8">Legal & Support</h4>
            <ul className="space-y-4">
              {['About Us', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Refund Policy', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(/ /g, '-')}`} className="text-text-muted hover:text-gold transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-display font-bold mb-8">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin size={20} className="text-gold flex-shrink-0" />
                <span className="text-text-muted">123 Cosmic Tower, Spiritual District, Mumbai - 400001</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Phone size={20} className="text-gold flex-shrink-0" />
                <span className="text-text-muted">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Mail size={20} className="text-gold flex-shrink-0" />
                <span className="text-text-muted">support@astrobless.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-text-muted/50 text-xs text-center md:text-left">
            © {currentYear} AstroBless Spiritual Solutions Private Limited. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-50 hover:opacity-100 transition-opacity" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="MasterCard" className="h-6 opacity-50 hover:opacity-100 transition-opacity" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
