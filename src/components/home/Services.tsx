import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, PhoneCall, FileText, UserCheck, Calendar, Star } from 'lucide-react';

const services = [
  {
    title: 'Chat with Astrologer',
    description: 'Get instant answers to your questions via real-time chat.',
    icon: MessageSquare,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    title: 'Call with Astrologer',
    description: 'Speak directly with expert astrologers for deeper insights.',
    icon: PhoneCall,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
  },
  {
    title: 'Free Kundli',
    description: 'Generate your detailed birth chart and reports for free.',
    icon: FileText,
    color: 'text-gold',
    bg: 'bg-gold/10',
  },
  {
    title: 'Kundli Matching',
    description: 'Check compatibility with your partner using Vedic astrology.',
    icon: UserCheck,
    color: 'text-red-400',
    bg: 'bg-red-400/10',
  },
  {
    title: 'Daily Horoscope',
    description: 'Get your daily zodiac predictions and lucky tips.',
    icon: Calendar,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    title: 'Premium Services',
    description: 'Book exclusive ritual services and detailed reports.',
    icon: Star,
    color: 'text-accent',
    bg: 'bg-accent/10',
  },
];

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-display font-bold">Our <span className="gold-text">Services</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Choose from our wide range of astrology services designed to guide you through life's most important decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass-card p-8 group cursor-pointer"
            >
              <div className={`w-14 h-14 ${service.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className={service.color} size={28} />
              </div>
              <h3 className="text-xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex items-center text-gold font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300">
                <span>Learn More</span>
                <span className="ml-2">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
