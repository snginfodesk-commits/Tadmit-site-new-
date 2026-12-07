import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { SERVICES, NAV_LINKS } from '../constants';

interface OtherPathsProps {
  current: string;
  navigateTo: (page: string) => void;
}

// Cross-links between the three tracks, so a visitor never hits a dead end at the bottom of a page.
const OtherPaths: React.FC<OtherPathsProps> = ({ current, navigateTo }) => {
  const others = SERVICES.filter((s) => s.href !== `#${current}`);
  return (
    <section className="py-16 md:py-20 bg-ink text-white">
      <div className="container mx-auto px-5 md:px-10 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-5">
          {others.map((s) => (
            <a
              key={s.href}
              href={s.href}
              onClick={(e) => { e.preventDefault(); navigateTo(s.href); }}
              className="group flex items-center justify-between gap-6 text-right bg-white/[0.04] border border-white/10 hover:border-gold/50 hover:bg-white/[0.07] rounded-[1.75rem] p-7 md:p-8 transition-all duration-300"
            >
              <div>
                <span className="eyebrow block mb-3">{NAV_LINKS.find((l) => l.href === s.href)?.label}</span>
                <span className="display block text-3xl md:text-4xl mb-3">{s.title}</span>
                <span className="text-gold font-black">גלו עוד על המסלול</span>
              </div>
              <span className="shrink-0 w-14 h-14 rounded-full bg-white/5 group-hover:bg-gold group-hover:text-ink text-gold flex items-center justify-center transition-colors">
                <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherPaths;
