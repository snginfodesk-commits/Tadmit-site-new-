import React from 'react';
import { motion } from 'framer-motion';
import { TEAM } from '../constants';
import SectionHeader from './SectionHeader';

const Team: React.FC = () => {
  return (
    <section id="team" className="py-20 md:py-28 relative">
      <div className="container mx-auto px-5 md:px-10 relative z-10">
        <SectionHeader title="מי" highlight="אנחנו" />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto">
          {TEAM.map((member, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="glass glass-hover rounded-[2rem] p-7 md:p-10 text-right"
            >
              <div className="flex items-center gap-5 md:gap-7 mb-8">
                <div className="relative w-28 h-28 md:w-36 md:h-36 shrink-0 rounded-[1.75rem] overflow-hidden bg-white/5 ring-2 ring-aqua/40">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: member.name === 'עמית גולד' ? 'center 0%' : '44% 15%',
                      transform: member.name === 'עמית גולד' ? 'scale(1.25) translateY(5%)' : 'scale(1.08)'
                    }}
                  />
                </div>
                <div>
                  <span className="font-inter font-bold text-sm text-aqua/70">0{idx + 1}</span>
                  <h3 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-2">{member.name}</h3>
                  <p className="text-base md:text-lg font-black text-gold">{member.role}</p>
                </div>
              </div>

              <div className="text-white/70 [&_b]:text-white text-lg leading-relaxed font-medium space-y-5 border-t border-white/10 pt-7">
                {member.bio.split('\n').filter(Boolean).map((para, pIdx) => (
                  <p key={pIdx} dangerouslySetInnerHTML={{ __html: para }} />
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
