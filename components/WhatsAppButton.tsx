import React from 'react';
import { motion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_URL } from './lead';

// Desktop floating button. On mobile the same link lives in the sticky bottom bar (MobileCtaBar).
const WhatsAppButton: React.FC = () => {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="דברו איתנו בוואטסאפ"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="hidden md:flex fixed bottom-8 right-8 z-[90] bg-whatsapp text-white p-4 rounded-full shadow-2xl items-center justify-center group"
    >
      <WhatsAppIcon size={32} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:mr-3 transition-all duration-500 font-bold text-lg">
        דברו איתנו בוואטסאפ
      </span>
    </motion.a>
  );
};

export default WhatsAppButton;
