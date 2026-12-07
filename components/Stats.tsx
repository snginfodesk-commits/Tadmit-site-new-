import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Handshake, Smile, MapPin } from 'lucide-react';
import { STATS } from '../constants';
import CountUp from './CountUp';
import SectionHeader from './SectionHeader';

const ICONS = [<TrendingUp size={20} />, <Handshake size={20} />, <Smile size={20} />, <MapPin size={20} />];

const Stats: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-5 md:px-10 relative z-10">
        <SectionHeader eyebrow="הצלחה מוכחת בשטח" icon={<TrendingUp size={14} />} title="המספרים שמאחורי" highlight="הקרקע" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass glass-hover rounded-[1.75rem] px-4 py-8 md:py-10 text-center"
            >
              <div className="text-aqua mb-4 flex justify-center">{ICONS[idx % ICONS.length]}</div>
              <div className="text-5xl md:text-7xl font-black text-white mb-3 tracking-tighter font-inter leading-none">
                <CountUp to={parseInt(stat.value)} duration={2.5} delay={idx * 0.15} className="font-inter" />
                {stat.suffix && <span className="grad-text">{stat.suffix}</span>}
              </div>
              <p className="text-white/50 font-bold text-base md:text-lg leading-tight max-w-[150px] mx-auto">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
