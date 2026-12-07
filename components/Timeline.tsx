
import React from 'react';
import { motion } from 'framer-motion';

interface TimelineStep {
  title: string;
  desc: string;
  icon: React.ReactNode;
  visual?: React.ReactNode;
  image?: string;
  imageAspect?: string;
  imageContain?: boolean;
  imageClass?: string;
}

interface TimelineProps {
  steps: TimelineStep[];
  priceLabel?: string;
  onCta?: () => void;
}

const Timeline: React.FC<TimelineProps> = ({ steps, priceLabel, onCta }) => {
  return (
    <div className="relative py-20 px-4 max-w-6xl mx-auto">
      {/* Central Line with Gradient */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-aqua/40 to-transparent -translate-x-1/2 hidden md:block" />

      <div className="space-y-20 md:space-y-32 relative">
        {steps.map((step, idx) => {
          // A step with an illustration and no photo: the illustration takes the photo's side, enlarged.
          const split = Boolean(step.visual) && !step.image;
          return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className={`flex flex-col md:flex-row items-center gap-16 lg:gap-24 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
          >
            {/* Step Content Card */}
            <div className={`md:w-1/2 w-full group`}>
              <div className={`relative p-8 lg:p-12 ${split ? 'md:py-14 lg:py-16' : ''} glass glass-hover rounded-[2rem] md:rounded-[2.5rem] text-right overflow-hidden`}>
                {/* Large Background Number */}
                <span className="absolute -top-10 -left-10 text-[12rem] font-black text-white/[0.04] select-none italic">
                  0{idx + 1}
                </span>

                <div className="relative z-10">
                  {split ? null : step.visual ?? (
                    <div className="w-20 h-20 rounded-3xl icon-tile mb-8 transform group-hover:rotate-6 transition-transform duration-500">
                      {step.icon}
                    </div>
                  )}

                  <h4 className={`${split ? 'text-4xl lg:text-5xl' : 'text-3xl lg:text-4xl'} font-black text-white mb-6 leading-tight group-hover:text-aqua transition-colors duration-500`}>
                    {step.title}
                  </h4>

                  <p className={`${split ? 'text-2xl lg:text-[1.7rem] text-white/75' : 'text-xl text-white/65 max-w-md'} font-medium leading-relaxed mr-0 ml-auto`}>
                    {step.desc}
                  </p>
                </div>

                {/* Decorative Accent */}
                <div className="absolute bottom-0 right-0 w-32 h-1 bg-gradient-to-l from-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
            </div>

            {/* Step Central Marker */}
            <div className="relative z-20 flex-shrink-0">
              <div className="w-20 h-20 bg-ink rounded-full border border-aqua/30 shadow-2xl flex items-center justify-center p-2">
                <div className="w-full h-full bg-[#0d1b2a] rounded-full border-4 border-gold/30 flex items-center justify-center text-gold font-black text-2xl relative overflow-hidden group-hover:border-gold transition-colors duration-500">
                  {idx + 1}
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0, 0.2] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-gold rounded-full"
                  />
                </div>
              </div>

              {/* Connector Path for Mobile (Vertical) */}
              {idx !== steps.length - 1 && (
                <div className="absolute top-full left-1/2 w-0.5 h-32 bg-aqua/30 -translate-x-1/2 md:hidden" />
              )}
            </div>

            {/* Illustration or image */}
            {split ? (
              <div className="md:w-1/2 w-full order-first md:order-none -mb-8 md:mb-0 [&>div]:mb-0 [&>div]:rounded-[2rem] [&>div]:shadow-2xl [&>div]:shadow-black/40">
                {step.visual}
              </div>
            ) : (
            <div className="md:w-1/2 w-full mt-12 md:mt-0 p-4 md:p-0">
              <div className={`relative w-full ${step.imageAspect || 'aspect-video'} rounded-[3rem] overflow-hidden border border-aqua/25 shadow-2xl shadow-black/40 transition-all duration-500 bg-white/5 flex items-center justify-center`}>
                {step.image ? (
                  <img src={step.image} alt={step.title} loading="lazy" className={step.imageClass ?? (step.imageContain ? "w-full h-full object-contain" : "w-full h-full object-cover")} />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-navy/5 to-gold/10" />
                    <span className="text-navy/50 font-bold text-xl text-center px-6 relative z-10 leading-relaxed">
                      מקום לתמונה
                      <br />
                      <span className="text-sm opacity-70">{step.title}</span>
                    </span>
                  </>
                )}
              </div>
            </div>
            )}
          </motion.div>
          );
        })}
      </div>

      {priceLabel && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="mt-40 text-center"
        >
          <button type="button" onClick={onCta} className="inline-block relative p-1 hover:scale-[1.03] active:scale-[0.99] transition-transform">
            <div className="absolute inset-0 bg-gold rounded-[4rem] blur-2xl opacity-20 animate-pulse" />
            <div className="relative glass text-white px-10 md:px-20 py-10 md:py-12 rounded-[3rem] shadow-3xl overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
              <p className="text-gold font-black uppercase tracking-[0.5em] text-xs mb-4">רוצים לשמוע עוד?</p>
              <p className="text-4xl md:text-6xl font-black tracking-tight">{priceLabel}</p>
              <div className="mt-8 flex items-center justify-center gap-2 text-white/40">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span className="text-sm font-bold">צמד ברזל</span>
                <div className="w-2 h-2 rounded-full bg-gold" />
              </div>
            </div>
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default Timeline;
