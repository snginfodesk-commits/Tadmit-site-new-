import React, { useEffect, useState } from 'react';
import { PhoneCall } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_URL } from './lead';

// Mobile only: the two main actions stay within thumb reach once the visitor starts scrolling.
const MobileCtaBar: React.FC<{ onConsult: () => void }> = ({ onConsult }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`md:hidden fixed bottom-0 inset-x-0 z-[90] px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-ink/95 backdrop-blur-md border-t border-white/10 flex gap-3 transition-transform duration-300 ${visible ? 'translate-y-0' : 'translate-y-full'}`}
      aria-hidden={!visible}
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        aria-label="דברו איתנו בוואטסאפ"
        className="w-14 h-14 shrink-0 rounded-2xl bg-whatsapp text-white flex items-center justify-center"
      >
        <WhatsAppIcon size={28} />
      </a>
      <button
        onClick={onConsult}
        tabIndex={visible ? 0 : -1}
        className="flex-1 h-14 rounded-2xl bg-gold text-ink font-black text-lg flex items-center justify-center gap-2.5 active:scale-[0.98] transition-transform"
      >
        <PhoneCall size={20} />
        לשיחת ייעוץ
      </button>
    </div>
  );
};

export default MobileCtaBar;
