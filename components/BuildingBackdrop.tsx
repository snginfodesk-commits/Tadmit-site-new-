import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, MotionValue } from 'framer-motion';

// A construction site that progresses as the visitor scrolls the page:
// excavation -> concrete frame rising floor by floor -> facade and lit windows -> roof.
// Trucks, a concrete mixer and a tower crane move with the scroll.
// Purely decorative: fixed behind the content, driven by motion values (no re-renders).

const GROUND = 950;
const FLOOR_H = 38;
const AQUA = '#00b4d8';
const GOLD = '#D4AF37';

interface Tower { x: number; w: number; floors: number; from: number; to: number; cols: number; }

// from/to = the slice of scroll progress during which the concrete frame of this tower rises
const TOWERS: Tower[] = [
  { x: 24, w: 80, floors: 8, from: 0.03, to: 0.34, cols: 2 },
  { x: 236, w: 84, floors: 12, from: 0.1, to: 0.56, cols: 2 },
  { x: 110, w: 120, floors: 21, from: 0.05, to: 0.8, cols: 3 },
];
const MAIN = TOWERS[2];
const MAIN_TOP = GROUND - MAIN.floors * FLOOR_H;

const lit = (t: number, f: number, c: number) => ((t * 7 + f * 13 + c * 5) % 5) < 2;

/* ---------- One floor: bare concrete frame first, facade a few floors later ---------- */
const Floor: React.FC<{ p: MotionValue<number>; tower: Tower; ti: number; f: number }> = ({ p, tower, ti, f }) => {
  const step = (tower.to - tower.from) / tower.floors;
  const a0 = tower.from + f * step;
  const frame = useTransform(p, [a0, a0 + step], [0, 1]);
  const frameY = useTransform(p, [a0, a0 + step], [-18, 0]);
  const b0 = a0 + step * 3;
  const facade = useTransform(p, [b0, b0 + step], [0, 1]);
  const glow = useTransform(p, [b0 + step, b0 + step * 3], [0, 1]);
  const top = GROUND - (f + 1) * FLOOR_H;
  const gap = tower.w / tower.cols;
  return (
    <g>
      {/* frame: slab, columns, scaffolding braces */}
      <motion.g style={{ opacity: frame, y: frameY }}>
        <rect x={tower.x} y={top + 5} width={tower.w} height={FLOOR_H - 5} fill="#0b1626" />
        <rect x={tower.x - 3} y={top} width={tower.w + 6} height="5" fill="#9aa7b8" />
        {Array.from({ length: tower.cols + 1 }).map((_, c) => (
          <rect key={c} x={tower.x + c * gap - (c === tower.cols ? 5 : 0)} y={top + 5} width="5" height={FLOOR_H - 5} fill="#77869a" />
        ))}
        {Array.from({ length: tower.cols }).map((_, c) => (
          <g key={c} stroke={GOLD} strokeOpacity="0.55" strokeWidth="1">
            <line x1={tower.x + c * gap + 5} y1={top + 5} x2={tower.x + (c + 1) * gap} y2={top + FLOOR_H} />
            <line x1={tower.x + (c + 1) * gap} y1={top + 5} x2={tower.x + c * gap + 5} y2={top + FLOOR_H} />
          </g>
        ))}
      </motion.g>

      {/* facade: wall, glazing, balcony rail, lights */}
      <motion.g style={{ opacity: facade }}>
        <rect x={tower.x} y={top + 5} width={tower.w} height={FLOOR_H - 5} fill="url(#wall)" />
        <rect x={tower.x - 3} y={top} width={tower.w + 6} height="5" fill="#b4bfcc" />
        {Array.from({ length: tower.cols }).map((_, c) => {
          const wx = tower.x + c * gap + gap * 0.16;
          const ww = gap * 0.68;
          return (
            <g key={c}>
              <rect x={wx} y={top + 10} width={ww} height={FLOOR_H - 17} rx="1.5" fill="url(#glass)" stroke="#5fd3ea" strokeOpacity="0.55" strokeWidth="0.8" />
              <line x1={wx + ww / 2} y1={top + 10} x2={wx + ww / 2} y2={top + FLOOR_H - 7} stroke="#0b1626" strokeOpacity="0.7" strokeWidth="1" />
              {lit(ti, f, c) && (
                <motion.rect x={wx} y={top + 10} width={ww} height={FLOOR_H - 17} rx="1.5" fill="url(#warm)" style={{ opacity: glow }} />
              )}
              {(f + c) % 2 === 0 && <rect x={wx - 2} y={top + FLOOR_H - 9} width={ww + 4} height="2.2" fill="#d5dde6" opacity="0.8" />}
            </g>
          );
        })}
      </motion.g>
    </g>
  );
};

/* ---------- Vehicles (drawn facing left; wheels touch y = 0) ---------- */
const Wheel: React.FC<{ cx: number; spin: MotionValue<number>; r?: number }> = ({ cx, spin, r = 11 }) => (
  <g transform={`translate(${cx},${-r})`}>
    <motion.g style={{ rotate: spin }}>
      <circle r={r} fill="#111a27" stroke="#3b4a5e" strokeWidth="2" />
      <circle r={r * 0.42} fill="#9aa7b8" />
      <line x1={-r + 2} y1="0" x2={r - 2} y2="0" stroke="#3b4a5e" strokeWidth="1.5" />
      <line x1="0" y1={-r + 2} x2="0" y2={r - 2} stroke="#3b4a5e" strokeWidth="1.5" />
    </motion.g>
  </g>
);

const Cab: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <path d="M6,-22 L6,-50 Q6,-64 20,-64 L48,-64 L48,-22 Z" fill={color} />
    <path d="M11,-44 L11,-51 Q11,-59 19,-59 L34,-59 L34,-44 Z" fill="#bfeefa" opacity="0.9" />
    <rect x="2" y="-27" width="8" height="6" rx="1.5" fill="#e8edf2" />
    <rect x="4" y="-34" width="4" height="4" fill="#ffd866" />
  </g>
);

const MixerTruck: React.FC<{ spin: MotionValue<number> }> = ({ spin }) => {
  // The drum turns with the scroll (a free-running animation would repaint the whole scene every frame, forever)
  const drum = useTransform(spin, (v) => ((Math.abs(v) / 14) % 26));
  return (
  <g>
    <rect x="6" y="-24" width="164" height="7" fill="#3a4658" />
    <Cab color={GOLD} />
    {/* drum */}
    <g transform="rotate(-11 108 -54)">
      <clipPath id="drum-clip"><ellipse cx="108" cy="-54" rx="50" ry="25" /></clipPath>
      <ellipse cx="108" cy="-54" rx="50" ry="25" fill="#e8edf2" />
      <g clipPath="url(#drum-clip)" stroke={AQUA} strokeWidth="7" opacity="0.9">
        <motion.g style={{ x: drum }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={30 + i * 26} y1="-84" x2={8 + i * 26} y2="-24" />
          ))}
        </motion.g>
      </g>
      <ellipse cx="108" cy="-54" rx="50" ry="25" fill="none" stroke="#8795a8" strokeWidth="1.5" />
      <path d="M152,-66 L170,-70 L170,-40 L152,-44 Z" fill="#8795a8" />
    </g>
    {/* drum supports + rear chute */}
    <path d="M60,-24 L72,-44 L80,-44 L80,-24 Z" fill="#52647a" />
    <path d="M140,-24 L148,-52 L158,-52 L160,-24 Z" fill="#52647a" />
    <path d="M166,-60 L190,-30 L184,-26 L160,-54 Z" fill="#9aa7b8" />
    <Wheel cx={28} spin={spin} />
    <Wheel cx={118} spin={spin} />
    <Wheel cx={146} spin={spin} />
  </g>
  );
};

const DumpTruck: React.FC<{ spin: MotionValue<number> }> = ({ spin }) => (
  <g>
    <rect x="6" y="-24" width="150" height="7" fill="#3a4658" />
    <Cab color="#48cae4" />
    <path d="M52,-26 L156,-26 L164,-62 L52,-62 Z" fill="#5d6f86" />
    <path d="M52,-62 L164,-62 L163,-57 L52,-57 Z" fill="#8795a8" />
    <path d="M58,-62 Q80,-88 104,-70 Q126,-86 158,-62 Z" fill="#8a6a3b" />
    <path d="M70,-66 Q84,-80 100,-70" fill="none" stroke="#a9884f" strokeWidth="2" />
    <Wheel cx={28} spin={spin} />
    <Wheel cx={108} spin={spin} />
    <Wheel cx={136} spin={spin} />
  </g>
);

const FlatbedTruck: React.FC<{ spin: MotionValue<number> }> = ({ spin }) => (
  <g>
    <rect x="6" y="-24" width="176" height="7" fill="#3a4658" />
    <Cab color="#e8edf2" />
    <rect x="52" y="-31" width="132" height="6" fill="#8795a8" />
    <rect x="52" y="-58" width="4" height="28" fill="#8795a8" />
    {/* load: precast panels + rebar bundle */}
    <rect x="62" y="-45" width="58" height="14" fill="#c7d0da" />
    <rect x="66" y="-58" width="50" height="13" fill="#aab6c4" />
    {Array.from({ length: 5 }).map((_, i) => (
      <line key={i} x1="126" y1={-34 - i * 3} x2="180" y2={-34 - i * 3} stroke="#c0733a" strokeWidth="2" />
    ))}
    <line x1="140" y1="-50" x2="140" y2="-31" stroke={GOLD} strokeWidth="2" />
    <line x1="166" y1="-50" x2="166" y2="-31" stroke={GOLD} strokeWidth="2" />
    <Wheel cx={28} spin={spin} />
    <Wheel cx={132} spin={spin} />
    <Wheel cx={160} spin={spin} />
  </g>
);

const Excavator: React.FC<{ swing: MotionValue<number>; dig: MotionValue<number> }> = ({ swing, dig }) => (
  <g>
    <rect x="0" y="-16" width="78" height="16" rx="8" fill="#1a2535" stroke="#3b4a5e" strokeWidth="2" />
    {[10, 26, 42, 58, 70].map((x) => <circle key={x} cx={x} cy="-8" r="4.5" fill="#52647a" />)}
    <rect x="8" y="-40" width="56" height="24" rx="3" fill={GOLD} />
    <path d="M34,-40 L34,-64 L58,-64 L64,-40 Z" fill="#c29a2a" />
    <path d="M38,-44 L38,-60 L55,-60 L59,-44 Z" fill="#bfeefa" opacity="0.9" />
    {/* boom -> stick -> bucket, towards the left */}
    <g transform="translate(30,-38)">
      <motion.g style={{ rotate: swing, originX: 1, originY: 1 }}>
        <path d="M0,0 L-52,-58 L-44,-64 L8,-6 Z" fill="#b8912a" />
        <g transform="translate(-48,-61)">
          <motion.g style={{ rotate: dig, originX: 1, originY: 0 }}>
            <path d="M0,0 L-22,52 L-14,55 L8,3 Z" fill={GOLD} />
            <path d="M-26,50 L-6,58 L-14,76 L-34,66 Z" fill="#52647a" />
          </motion.g>
        </g>
      </motion.g>
    </g>
  </g>
);

// Pass a motion value on at most once every `ms`, so the scene is redrawn at a capped rate
const useThrottled = (src: MotionValue<number>, ms: number) => {
  const out = useMotionValue(src.get());
  useEffect(() => {
    let last = 0;
    let timer: number | undefined;
    const push = () => { last = performance.now(); timer = undefined; out.set(src.get()); };
    const unsub = src.on('change', () => {
      const wait = ms - (performance.now() - last);
      if (wait <= 0) push();
      else if (timer === undefined) timer = window.setTimeout(push, wait);
    });
    return () => { unsub(); if (timer !== undefined) window.clearTimeout(timer); };
  }, [src, out, ms]);
  return out;
};

const BuildingBackdrop: React.FC = () => {
  // Phones get a lighter scene: the main tower only, and no spring smoothing (touch scroll is already smooth)
  const [light] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches);
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const p = useThrottled(light ? scrollYProgress : smooth, light ? 66 : 33);
  const towers = light ? [MAIN] : TOWERS;

  // Tower crane rides above the main tower, then leaves once the roof is on
  const craneY = useTransform(p, [MAIN.from, MAIN.to], [GROUND - MAIN_TOP - FLOOR_H * 2, 0]);
  const craneOpacity = useTransform(p, [0, 0.03, 0.92, 0.98], [0.6, 1, 1, 0]);
  const hookY = useTransform(p, (v) => MAIN_TOP - 96 + 40 + 24 * Math.sin(v * 40));
  const trolleyX = useTransform(p, (v) => 170 + 55 * Math.sin(v * 26));
  const roofOpacity = useTransform(p, [0.93, 0.99], [0, 1]);
  const roofY = useTransform(p, [0.93, 0.99], [-18, 0]);

  // Vehicles: positions along the road, in the scene's own units
  const dumpX = useTransform(p, [0, 0.03, 0.26], [470, 470, 3000]);
  const mixerX = useTransform(p, [0.14, 0.44, 0.7, 0.96], [3000, 380, 380, -320]);
  const flatX = useTransform(p, [0.5, 0.82], [3000, 600]);
  const spinFwd = useTransform(p, (v) => v * -9000);
  const spinBack = useTransform(p, (v) => v * 9000);
  const excavatorOpacity = useTransform(p, [0, 0.1, 0.16], [1, 1, 0]);
  const swing = useTransform(p, (v) => 10 * Math.sin(v * 120));
  const dig = useTransform(p, (v) => 16 * Math.sin(v * 120 + 1));
  const pitOpacity = useTransform(p, [0, 0.06, 0.12], [1, 1, 0]);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Glows + blueprint grid, as in the map section */}
      <div className="absolute -top-72 -right-40 rounded-full pointer-events-none" style={{ width: 1000, height: 1000, background: 'radial-gradient(closest-side, rgba(0,180,216,0.10), transparent)' }} />
      <div className="absolute -bottom-72 -left-40 rounded-full pointer-events-none" style={{ width: 900, height: 900, background: 'radial-gradient(closest-side, rgba(212,175,55,0.10), transparent)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none" style={{ width: 1200, height: 1200, background: 'radial-gradient(closest-side, rgba(2,62,138,0.14), transparent)' }} />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <svg
        viewBox="0 0 400 1000"
        preserveAspectRatio="xMinYMax meet"
        style={{ overflow: 'visible', transform: 'translateZ(0)' }}
        className="absolute left-0 bottom-[4.75rem] md:bottom-0 h-[78vh] md:h-[94vh] w-auto opacity-[0.38] lg:opacity-90"
      >
        <defs>
          <clipPath id="above-ground"><rect x="-200" y="-400" width="4000" height={GROUND + 400} /></clipPath>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#33455c" />
            <stop offset="1" stopColor="#1e2c40" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1f6f8a" />
            <stop offset="0.5" stopColor="#0f3a52" />
            <stop offset="1" stopColor="#16506b" />
          </linearGradient>
          <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe9a6" />
            <stop offset="1" stopColor="#e9b949" />
          </linearGradient>
          <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b2636" />
            <stop offset="1" stopColor="#0c1420" />
          </linearGradient>
        </defs>

        {/* The plan: dashed outline of what is about to be built */}
        <g fill="none" stroke={AQUA} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="5 7">
          {towers.map((t, i) => (
            <rect key={i} x={t.x} y={GROUND - t.floors * FLOOR_H} width={t.w} height={t.floors * FLOOR_H} />
          ))}
        </g>

        {/* Floors */}
        {towers.map((t, ti) =>
          Array.from({ length: t.floors }).map((_, f) => <Floor key={`${ti}-${f}`} p={p} tower={t} ti={ti} f={f} />)
        )}

        {/* Roof: parapet, plant room, antenna */}
        <motion.g style={{ opacity: roofOpacity, y: roofY }}>
          <rect x={MAIN.x - 6} y={MAIN_TOP - 8} width={MAIN.w + 12} height="8" fill="#c7d0da" />
          <rect x={MAIN.x + 18} y={MAIN_TOP - 30} width="44" height="22" fill="url(#wall)" stroke="#8795a8" />
          <line x1={MAIN.x + 92} y1={MAIN_TOP - 8} x2={MAIN.x + 92} y2={MAIN_TOP - 74} stroke={GOLD} strokeWidth="2.5" />
          <circle cx={MAIN.x + 92} cy={MAIN_TOP - 78} r="4" fill="#ff5a5a" />
        </motion.g>

        {/* Tower crane */}
        <g clipPath="url(#above-ground)">
          <motion.g style={{ y: craneY, opacity: craneOpacity }} stroke={GOLD} strokeWidth="1.8" fill="none">
            <line x1="338" y1={MAIN_TOP - 96} x2="338" y2={GROUND + 900} />
            <line x1="352" y1={MAIN_TOP - 96} x2="352" y2={GROUND + 900} />
            {Array.from({ length: 70 }).map((_, i) => (
              <line key={i} x1={i % 2 ? 338 : 352} y1={MAIN_TOP - 96 + i * 26} x2={i % 2 ? 352 : 338} y2={MAIN_TOP - 70 + i * 26} strokeOpacity="0.65" />
            ))}
            {/* jib, counter-jib, tie bars, cab, counterweight */}
            <path d={`M96,${MAIN_TOP - 96} L392,${MAIN_TOP - 96} M96,${MAIN_TOP - 104} L352,${MAIN_TOP - 104}`} strokeWidth="2.2" />
            {Array.from({ length: 16 }).map((_, i) => (
              <line key={i} x1={96 + i * 16} y1={MAIN_TOP - 96} x2={104 + i * 16} y2={MAIN_TOP - 104} strokeOpacity="0.6" />
            ))}
            <path d={`M345,${MAIN_TOP - 140} L110,${MAIN_TOP - 104} M345,${MAIN_TOP - 140} L390,${MAIN_TOP - 100} M345,${MAIN_TOP - 140} L345,${MAIN_TOP - 96}`} strokeOpacity="0.75" />
            <rect x="326" y={MAIN_TOP - 94} width="20" height="18" fill="#bfeefa" stroke={GOLD} />
            <rect x="366" y={MAIN_TOP - 94} width="26" height="20" fill="#77869a" stroke="none" />
            {/* trolley, cable, load */}
            <motion.g style={{ x: trolleyX }}>
              <rect x="-8" y={MAIN_TOP - 96} width="16" height="6" fill={GOLD} stroke="none" />
              <motion.line x1="0" y1={MAIN_TOP - 90} x2="0" y2={hookY} />
              <motion.g style={{ y: hookY }} stroke="none">
                <path d="M0,0 L-14,12 M0,0 L14,12" stroke={GOLD} strokeWidth="1.2" />
                <rect x="-18" y="12" width="36" height="7" fill="#c7d0da" />
              </motion.g>
            </motion.g>
          </motion.g>
        </g>

        {/* Ground, road, site details */}
        <rect x="-200" y={GROUND} width="4200" height="60" fill="url(#road)" />
        <rect x="-200" y={GROUND} width="4200" height="3" fill="#52647a" />
        {Array.from({ length: 60 }).map((_, i) => (
          <rect key={i} x={380 + i * 60} y={GROUND + 22} width="28" height="3" fill="#e8edf2" opacity="0.35" />
        ))}
        {/* excavation pit + soil at the start */}
        <motion.g style={{ opacity: pitOpacity }}>
          <path d={`M24,${GROUND} L320,${GROUND} L308,${GROUND - 9} L36,${GROUND - 9} Z`} fill="#6b5330" />
          <path d={`M340,${GROUND} Q362,${GROUND - 34} 384,${GROUND} Z`} fill="#8a6a3b" />
        </motion.g>
        {/* hoarding, pallets, cones */}
        <g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={i * 8} y={GROUND - 26} width="6" height="26" fill={i % 2 ? '#e8edf2' : GOLD} opacity="0.85" />
          ))}
          <rect x="330" y={GROUND - 18} width="30" height="18" fill="#c7d0da" opacity="0.9" />
          <rect x="333" y={GROUND - 30} width="24" height="12" fill="#aab6c4" opacity="0.9" />
          <rect x="328" y={GROUND - 3} width="34" height="3" fill="#8a6a3b" />
          {[392, 430].map((x) => (
            <g key={x}>
              <path d={`M${x},${GROUND} L${x + 5},${GROUND - 15} L${x + 10},${GROUND} Z`} fill="#ff7a2f" />
              <rect x={x + 2.4} y={GROUND - 9} width="5.2" height="2.6" fill="#fff" />
            </g>
          ))}
        </g>

        {/* Vehicles */}
        <g transform={`translate(0,${GROUND})`}>
          <motion.g style={{ opacity: excavatorOpacity }}>
            <g transform="translate(372,0)"><Excavator swing={swing} dig={dig} /></g>
          </motion.g>
          <motion.g style={{ x: dumpX }}>
            <g transform="translate(160,0) scale(-1,1)"><DumpTruck spin={spinBack} /></g>
          </motion.g>
          <motion.g style={{ x: flatX }}><FlatbedTruck spin={spinFwd} /></motion.g>
          <motion.g style={{ x: mixerX }}><MixerTruck spin={spinFwd} /></motion.g>
        </g>
        <rect x="-200" y={GROUND + 60} width="4200" height="400" fill="#0c1420" />
      </svg>
    </div>
  );
};

export default BuildingBackdrop;
