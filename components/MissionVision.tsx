import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';

// Each paragraph "lights up" as it reaches the reading zone.
const ScrollParagraph: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'start 0.5'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  return (
    <motion.p ref={ref} style={{ opacity }}>
      {children}
    </motion.p>
  );
};

const Hi: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <strong className="grad-text font-black">{children}</strong>
);

const MissionVision: React.FC = () => {
  return (
    <section id="vision" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-5 md:px-10 relative z-10">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl icon-tile">
            <ShieldCheck size={34} />
          </div>
        </div>
        <SectionHeader title="החזון" highlight="שלנו" />

        <div className="glass rounded-[2rem] md:rounded-[2.5rem] p-7 md:p-14 max-w-5xl mx-auto text-right text-xl md:text-[1.9rem] text-white leading-[1.6] md:leading-[1.55] font-medium space-y-8 md:space-y-12">
          <ScrollParagraph>
            החזון שלנו הוא להוביל מהפכה של <Hi>יושרה</Hi> בשוק הנדל"ן הישראלי ולהגדיר מחדש את משמעות <Hi>הנאמנות ללקוח</Hi>.
          </ScrollParagraph>
          <ScrollParagraph>
            אנו מחויבים להעניק ליווי אסטרטגי <Hi>אובייקטיבי, שקוף ומבוסס נתונים</Hi> המהווה מגן מקצועי עבור המשקיע ומציב את <Hi>האינטרס שלו מעל הכל</Hi>.
          </ScrollParagraph>
          <ScrollParagraph>
            אנחנו כאן כדי להפוך את הדרך ל<Hi>חופש כלכלי</Hi> לתהליך בטוח ומשנה חיים המאפשר לכל לקוח לצמוח בראש שקט לעבר העתיד שתמיד שאף אליו.
          </ScrollParagraph>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
