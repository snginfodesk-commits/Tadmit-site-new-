import React from 'react';
import { motion, useScroll, useSpring, useTransform, MotionValue } from 'framer-motion';

// A blueprint tower that gets built floor by floor as the visitor scrolls the page.
// Purely decorative: fixed behind the content, driven by scroll progress (no re-renders).

const GROUND = 960;
const FLOOR_H = 38;
const AQUA = '#00b4d8';
const GOLD = '#D4AF37';

interface Tower { x: number; w: number; floors: number; from: number; to: number; cols: number; }

// from/to = the slice of scroll progress during which this tower rises
const TOWERS: Tower[] = [
  { x: 28, w: 78, floors: 8, from: 0.02, to: 0.38, cols: 2 },
  { x: 232, w: 82, floors: 12, from: 0.12, to: 0.62, cols: 2 },
  { x: 112, w: 114, floors: 21, from: 0.04, to: 0.9, cols: 3 },
];
const MAIN = TOWERS[2];
const MAIN_TOP = GROUND - MAIN.floors * FLOOR_H;

const lit = (t: number, f: number, c: number) => ((t * 7 + f * 13 + c * 5) % 5) < 2;

const Floor: React.FC<{ p: MotionValue<number>; tower: Tower; ti: number; f: number }> = ({ p, tower, ti, f }) => {
  const step = (tower.to - tower.from) / tower.floors;
  const start = tower.from + f * step;
  const opacity = useTransform(p, [start, start + step], [0, 1]);
  const y = useTransform(p, [start, start + step], [-16, 0]);
  const glow = useTransform(p, [start + step, start + step * 2.5], [0, 1]);
  const top = GROUND - (f + 1) * FLOOR_H;
  const gap = tower.w / tower.cols;
  const ww = gap * 0.46;
  return (
    <motion.g style={{ opacity, y }}>
      <rect x={tower.x} y={top} width={tower.w} height={FLOOR_H} fill="rgba(10,22,40,0.85)" stroke={AQUA} strokeWidth="1.4" />
      {Array.from({ length: tower.cols }).map((_, c) => {
        const wx = tower.x + c * gap + (gap - ww) / 2;
        return (
          <g key={c}>
            <rect x={wx} y={top + 9} width={ww} height={FLOOR_H - 18} fill="none" stroke={AQUA} strokeOpacity="0.55" strokeWidth="1" />
            {lit(ti, f, c) && (
              <motion.rect x={wx} y={top + 9} width={ww} height={FLOOR_H - 18} fill={GOLD} style={{ opacity: glow }} />
            )}
          </g>
        );
      })}
    </motion.g>
  );
};

const BuildingBackdrop: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  // Crane rides above the main tower, then leaves once the roof is on
  const craneY = useTransform(p, [MAIN.from, MAIN.to], [GROUND - MAIN_TOP - FLOOR_H * 2, 0]);
  const craneOpacity = useTransform(p, [0, 0.03, 0.9, 0.97], [0.5, 1, 1, 0]);
  const hookY = useTransform(p, (v) => MAIN_TOP - 90 + 34 + 22 * Math.sin(v * 40));
  const trolleyX = useTransform(p, (v) => 150 + 50 * Math.sin(v * 26));
  const roofOpacity = useTransform(p, [0.9, 0.98], [0, 1]);
  const roofY = useTransform(p, [0.9, 0.98], [-18, 0]);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Glows + blueprint grid, as in the map section */}
      <div className="absolute -top-40 right-0 w-[700px] h-[700px] rounded-full bg-aqua/[0.08] blur-[160px]" />
      <div className="absolute -bottom-40 left-0 w-[600px] h-[600px] rounded-full bg-gold/[0.08] blur-[140px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#023e8a]/10 blur-[200px]" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <svg
        viewBox="0 0 340 1000"
        preserveAspectRatio="xMinYMax meet"
        className="absolute bottom-0 left-0 h-[86vh] md:h-[94vh] w-auto max-w-[70vw] opacity-[0.22] lg:opacity-[0.5]"
      >
        <defs>
          <clipPath id="above-ground"><rect x="-50" y="-200" width="500" height={GROUND + 200} /></clipPath>
        </defs>

        {/* The plan: dashed outline of what is about to be built */}
        <g fill="none" stroke={AQUA} strokeOpacity="0.28" strokeWidth="1" strokeDasharray="5 7">
          {TOWERS.map((t, i) => (
            <rect key={i} x={t.x} y={GROUND - t.floors * FLOOR_H} width={t.w} height={t.floors * FLOOR_H} />
          ))}
        </g>

        {/* Floors */}
        {TOWERS.map((t, ti) =>
          Array.from({ length: t.floors }).map((_, f) => <Floor key={`${ti}-${f}`} p={p} tower={t} ti={ti} f={f} />)
        )}

        {/* Roof + antenna when the main tower tops out */}
        <motion.g style={{ opacity: roofOpacity, y: roofY }} stroke={GOLD} strokeWidth="2" fill="none">
          <rect x={MAIN.x - 6} y={MAIN_TOP - 10} width={MAIN.w + 12} height="10" fill="rgba(212,175,55,0.25)" />
          <line x1={MAIN.x + MAIN.w / 2} y1={MAIN_TOP - 10} x2={MAIN.x + MAIN.w / 2} y2={MAIN_TOP - 70} />
          <circle cx={MAIN.x + MAIN.w / 2} cy={MAIN_TOP - 74} r="4" fill={GOLD} />
        </motion.g>

        {/* Tower crane */}
        <g clipPath="url(#above-ground)">
          <motion.g style={{ y: craneY, opacity: craneOpacity }} stroke={GOLD} strokeWidth="1.6" fill="none">
            {/* mast */}
            <line x1="322" y1={MAIN_TOP - 96} x2="322" y2={GROUND + 900} />
            <line x1="334" y1={MAIN_TOP - 96} x2="334" y2={GROUND + 900} />
            {Array.from({ length: 70 }).map((_, i) => (
              <line key={i} x1={i % 2 ? 322 : 334} y1={MAIN_TOP - 96 + i * 26} x2={i % 2 ? 334 : 322} y2={MAIN_TOP - 70 + i * 26} strokeOpacity="0.6" />
            ))}
            {/* jib + counter-jib */}
            <line x1="90" y1={MAIN_TOP - 96} x2="340" y2={MAIN_TOP - 96} strokeWidth="2.2" />
            <line x1="90" y1={MAIN_TOP - 96} x2="328" y2={MAIN_TOP - 132} strokeOpacity="0.7" />
            <line x1="328" y1={MAIN_TOP - 132} x2="328" y2={MAIN_TOP - 96} />
            {/* trolley + hook */}
            <motion.g style={{ x: trolleyX }}>
              <rect x="-7" y={MAIN_TOP - 96} width="14" height="6" fill={GOLD} />
              <motion.line x1="0" y1={MAIN_TOP - 90} x2="0" y2={hookY} />
              <motion.rect x="-9" width="18" height="12" fill="rgba(0,180,216,0.35)" stroke={AQUA} y={hookY} />
            </motion.g>
          </motion.g>
        </g>

        {/* Ground */}
        <line x1="0" y1={GROUND} x2="340" y2={GROUND} stroke={AQUA} strokeWidth="2" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={i * 30} y1={GROUND + 14} x2={i * 30 + 14} y2={GROUND} stroke={AQUA} strokeOpacity="0.4" strokeWidth="1" />
        ))}
      </svg>
    </div>
  );
};

export default BuildingBackdrop;
