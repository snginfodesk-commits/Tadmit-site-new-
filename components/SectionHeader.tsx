import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow?: string;
  icon?: React.ReactNode;
  title: React.ReactNode;
  highlight?: React.ReactNode;
  subtitle?: React.ReactNode;
  as?: 'h2' | 'h3';
  className?: string;
}

// Same header language as the map section: pill, big title with an aqua-to-gold phrase, gradient bar.
const SectionHeader: React.FC<SectionHeaderProps> = ({ eyebrow, icon, title, highlight, subtitle, as = 'h2', className = 'mb-12 md:mb-16' }) => {
  const Tag = motion[as];
  return (
    <div className={`text-center ${className}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="pill mb-6"
        >
          {icon}
          {eyebrow}
        </motion.span>
      )}
      <Tag
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
        className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-tight tracking-tighter"
      >
        {title}{highlight && <>{' '}<span className="grad-text">{highlight}</span></>}
      </Tag>
      <motion.div
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}
        className="h-1.5 mx-auto mt-6 rounded-full w-32 grad-bar"
      />
      {subtitle && <p className="mt-8 text-white/60 font-bold text-xl md:text-2xl">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
