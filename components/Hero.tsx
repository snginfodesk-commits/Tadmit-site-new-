import React from 'react';
import { Send, ShieldCheck, ArrowDown } from 'lucide-react';
import { STATS } from '../constants';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_COMMUNITY_URL } from './lead';

interface HeroProps {
  navigateTo: (page: string) => void;
  onConsult: () => void;
}

const VALUES = ['שקיפות', 'מקצוענות', 'רווחיות'];

const Hero: React.FC<HeroProps> = ({ onConsult }) => {
  return (
    <section id="home" className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 grid-lines pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[42rem] h-[42rem] bg-gold/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[36rem] h-[36rem] bg-navy/60 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-5 md:px-10 relative z-10 pt-28 md:pt-36 pb-14 md:pb-20 lg:min-h-[92vh] grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Text */}
        <div className="lg:col-span-7 text-right animate-[fadeInUp_0.8s_ease-out_both]">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold/10 border border-gold/25 rounded-full mb-7">
            <ShieldCheck className="text-gold" size={16} />
            <span className="text-gold font-black tracking-widest text-xs">שקיפות, מקצוענות, רווחיות</span>
          </div>
          <h1 className="display text-[clamp(2.9rem,8.2vw,6.75rem)] mb-7">
            <span className="text-gold">צמד ברזל</span> <br />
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

        {/* Photo */}
        <div className="lg:col-span-5 relative animate-[fadeIn_1s_ease-out_0.2s_both]">
          <div className="absolute -inset-3 md:-inset-4 border border-gold/30 rounded-[2.25rem] rotate-2 pointer-events-none" />
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] lg:aspect-square shadow-2xl shadow-black/50">
            <img
              src="/assets/hero.webp"
              alt="צמד ברזל - ליווי נדלן"
              fetchPriority="high"
              className="w-full h-full object-cover object-[50%_70%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 grid grid-cols-2 gap-3">
              {[STATS[1], STATS[0]].map((s) => (
                <div key={s.label} className="bg-ink/70 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3 text-right">
                  <div className="font-inter font-bold text-3xl md:text-4xl text-gold leading-none">{s.value}{s.suffix}</div>
                  <div className="text-white/80 font-bold text-sm mt-1.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hidden lg:flex absolute bottom-24 left-1/2 -translate-x-1/2 z-10 w-11 h-11 rounded-full border border-white/15 items-center justify-center text-white/50 animate-bounce" aria-hidden="true">
        <ArrowDown size={18} />
      </div>

      {/* Values marquee */}
      <div className="relative z-10 bg-gold text-ink overflow-hidden py-3.5" dir="ltr" aria-hidden="true">
        <div className="marquee-track items-center">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="display text-2xl md:text-3xl whitespace-nowrap px-6 md:px-9 flex items-center gap-12 md:gap-[4.5rem]" dir="rtl">
              {VALUES[i % VALUES.length]}
              <span className="w-2 h-2 rounded-full bg-ink/40 inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
