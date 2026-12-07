import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_URL } from './lead';

interface SubPageHeroProps {
  title: string;
  subtitle: string;
  badge: string;
  onConsult?: () => void;
}

const SubPageHero: React.FC<SubPageHeroProps> = ({ title, subtitle, badge, onConsult }) => {
  return (
    <section className="pt-32 md:pt-44 pb-14 md:pb-20 relative overflow-hidden text-right text-white border-b border-aqua/10">
      <div className="container mx-auto px-5 md:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="pill mb-6">
            {badge}
          </span>
          <h1 className="display grad-text text-[clamp(2.75rem,9vw,7.5rem)] mb-7 pb-2">
            {title}
          </h1>
          <p className="text-lg md:text-2xl text-white/70 max-w-3xl leading-relaxed font-medium">
            {subtitle}
          </p>

          {onConsult && (
            <div className="flex flex-col sm:flex-row gap-3 mt-9">
              <button
                onClick={onConsult}
                className="bg-gold text-ink px-8 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <PhoneCall size={20} />
                לשיחת ייעוץ
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 border border-white/15 text-white hover:border-[#25D366] hover:text-[#25D366] transition-colors"
              >
                <WhatsAppIcon size={20} />
                דברו איתנו בוואטסאפ
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default SubPageHero;
