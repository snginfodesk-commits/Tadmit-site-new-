import React from 'react';
import { Send, ShieldCheck, ArrowDown } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_COMMUNITY_URL } from './lead';

interface HeroProps {
  navigateTo: (page: string) => void;
  onConsult: () => void;
}

const VALUES = ['שקיפות', 'מקצוענות', 'רווחיות'];

const Hero: React.FC<HeroProps> = ({ onConsult }) => {
  return (
    <section id="home" className="relative text-white overflow-hidden">
      <div className="container mx-auto px-5 md:px-10 relative z-10 pt-28 md:pt-36 pb-14 md:pb-20 lg:min-h-[92vh] flex items-center">
        {/* Text */}
        <div className="w-full lg:w-[62%] text-right animate-[fadeInUp_0.8s_ease-out_both]">
          <div className="pill mb-7">
            <ShieldCheck size={16} />
            <span>שקיפות, מקצוענות, רווחיות</span>
          </div>
          <h1 className="display text-[clamp(2.9rem,8.2vw,6.75rem)] mb-7">
            <span className="grad-text">צמד ברזל</span> <br />
            מובילים מהפכה בעולם הנדל&quot;ן.
          </h1>
          <p className="text-lg md:text-2xl text-white/70 leading-relaxed mb-9 max-w-2xl">
            צמד ברזל מגדירים מחדש מהי יושרה, מקצועיות ונאמנות ללקוח,
            ומציבים סטנדרט חדש של ליווי אסטרטגי המבוסס על שקיפות מלאה וניתוח נתונים מדויק.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <button
              onClick={onConsult}
              className="bg-gold text-ink px-9 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:brightness-110 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-gold/25 active:scale-[0.98]"
            >
              לשיחת ייעוץ לחץ כאן
              <Send size={20} />
            </button>
            <a
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 border border-white/15 text-white hover:border-[#25D366] hover:text-[#25D366] transition-colors"
            >
              <WhatsAppIcon size={20} />
              קהילת הווצאפ
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hidden lg:flex absolute bottom-24 left-1/2 -translate-x-1/2 z-10 w-11 h-11 rounded-full border border-white/15 items-center justify-center text-white/50 animate-bounce" aria-hidden="true">
        <ArrowDown size={18} />
      </div>

      {/* Values marquee */}
      <div className="relative z-10 overflow-hidden py-4 border-y border-aqua/15 bg-aqua/[0.06]" dir="ltr" aria-hidden="true">
        <div className="marquee-track items-center">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="display grad-text text-2xl md:text-3xl whitespace-nowrap px-6 md:px-9 flex items-center gap-12 md:gap-[4.5rem]" dir="rtl">
              {VALUES[i % VALUES.length]}
              <span className="w-2 h-2 rounded-full bg-gold inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
