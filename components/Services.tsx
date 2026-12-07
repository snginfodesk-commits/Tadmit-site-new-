import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowLeft, Home, Building2, BookOpen } from 'lucide-react';
import { SERVICES, NAV_LINKS } from '../constants';

const ICONS: Record<string, React.ReactNode> = {
  home: <Home size={30} />,
  building: <Building2 size={30} />,
  book: <BookOpen size={30} />,
};

interface ServicesProps {
  navigateTo: (page: string) => void;
}

const Services: React.FC<ServicesProps> = ({ navigateTo }) => {
  return (
    <section id="services" className="py-20 md:py-32 bg-ink text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 blur-[140px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-5 md:px-10 relative z-10">
        <div className="text-right mb-12 md:mb-16 max-w-5xl">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="eyebrow block mb-5"
          >
            איך אנחנו עובדים
          </motion.span>
          <h2 className="display text-5xl md:text-7xl lg:text-8xl">
            מתודולוגיה מוכחת. <span className="text-gold">תוצאות בשטח.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 md:gap-6">
          {SERVICES.map((service, idx) => {
            const navLabel = NAV_LINKS.find((l) => l.href === service.href)?.label;
            return (
              <motion.a
                key={idx}
                href={service.href}
                onClick={(e) => { e.preventDefault(); navigateTo(service.href); }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group relative flex flex-col text-right bg-white/[0.04] border border-white/10 rounded-[2rem] p-7 md:p-9 hover:bg-white/[0.07] hover:border-gold/50 hover:-translate-y-1.5 transition-all duration-500 overflow-hidden"
              >
                <span className="absolute -top-6 left-4 font-inter font-bold text-[8rem] leading-none text-white/[0.04] group-hover:text-gold/15 transition-colors duration-500 select-none" aria-hidden="true">
                  0{idx + 1}
                </span>

                <div className="relative flex items-center justify-between mb-8">
                  <div className="w-16 h-16 bg-gold text-ink rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-500">
                    {ICONS[service.iconType]}
                  </div>
                  {navLabel && (
                    <span className="text-xs font-black tracking-widest text-gold border border-gold/30 rounded-full px-3 py-1.5">{navLabel}</span>
                  )}
                </div>

                <h3 className="display relative text-3xl md:text-4xl mb-4">{service.title}</h3>

                <p className="relative text-base md:text-lg text-white/65 font-medium mb-7 leading-relaxed">
                  {service.description}
                </p>

                <ul className="relative space-y-3 mb-9 flex-1">
                  {service.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 border-b border-white/10 pb-3">
                      <CheckCircle2 className="text-gold shrink-0 mt-1" size={18} />
                      <span className="font-bold text-white/90 text-base md:text-lg leading-snug" dangerouslySetInnerHTML={{ __html: bullet }} />
                    </li>
                  ))}
                </ul>

                <span className="relative mt-auto inline-flex items-center justify-between gap-4 bg-white/5 group-hover:bg-gold group-hover:text-ink text-gold font-black text-lg rounded-2xl px-5 py-4 transition-colors duration-300">
                  גלו עוד על המסלול
                  <ArrowLeft className="transform group-hover:-translate-x-1.5 transition-transform" size={22} />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
