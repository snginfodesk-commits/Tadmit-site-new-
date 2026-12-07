import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

// Each paragraph "lights up" as it reaches the reading zone.
const ScrollParagraph: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'start 0.5'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.22, 1]);
  return (
    <motion.p ref={ref} style={{ opacity }}>
      {children}
    </motion.p>
  );
};

const Hi: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <strong className="text-navy font-black underline decoration-gold decoration-[0.14em] underline-offset-[0.22em]">{children}</strong>
);

const MissionVision: React.FC = () => {
  return (
    <section id="vision" className="py-24 md:py-36 bg-offwhite relative overflow-hidden">
      <div className="container mx-auto px-5 md:px-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 text-right">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <div className="w-16 h-16 bg-ink text-gold rounded-2xl flex items-center justify-center mb-7">
                <ShieldCheck size={34} />
              </div>
              <h2 className="display text-6xl md:text-7xl lg:text-8xl text-ink">החזון <br className="hidden lg:block" />שלנו</h2>
              <div className="w-24 h-2 bg-gold mt-8 rounded-full" />
            </div>
          </div>

          <div className="lg:col-span-8 text-2xl md:text-[2.1rem] text-ink leading-[1.55] md:leading-[1.5] font-medium space-y-10 md:space-y-14">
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
      </div>
    </section>
  );
};

export default MissionVision;
