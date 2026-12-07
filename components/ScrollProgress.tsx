import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '100% 50%' }}
      className="fixed top-0 inset-x-0 h-[3px] bg-gold z-[120] pointer-events-none"
    />
  );
};

export default ScrollProgress;
