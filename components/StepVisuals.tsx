import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, MotionValue } from 'framer-motion';

// Small illustrated scenes for the "ליווי אישי" process steps.
// Each one plays forward as its card scrolls through the viewport. Decorative only.

const AQUA = '#00b4d8';
const GOLD = '#D4AF37';
const PAPER = '#e8edf2';
const STEEL = '#52647a';

const useSeg = (p: MotionValue<number>, a: number, b: number) => useTransform(p, [a, b], [0, 1], { clamp: true });

const Frame: React.FC<{ children: (p: MotionValue<number>) => React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.3'] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  return (
    <div ref={ref} aria-hidden="true" className="relative rounded-2xl overflow-hidden mb-8 border border-aqua/20 bg-[#0b1626]/80">
      <svg viewBox="0 0 320 150" className="block w-full h-auto">
        <defs>
          <pattern id="sv-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#fff" strokeOpacity="0.05" />
          </pattern>
        </defs>
        <rect width="320" height="150" fill="url(#sv-grid)" />
        {children(p)}
      </svg>
    </div>
  );
};

const Person: React.FC<{ x: number; color: string }> = ({ x, color }) => (
  <g>
    <circle cx={x} cy="72" r="12" fill="#f1c9a5" />
    <path d={`M${x - 20},110 Q${x - 20},88 ${x},88 Q${x + 20},88 ${x + 20},110 Z`} fill={color} />
  </g>
);

/* 1. אפיון אישי וניסוח תכנית עסקית - a consultation meeting that ends with a plan */
const MeetingScene: React.FC<{ p: MotionValue<number> }> = ({ p }) => {
  const b1 = useSeg(p, 0.08, 0.26);
  const b2 = useSeg(p, 0.3, 0.48);
  const c1 = useSeg(p, 0.5, 0.62);
  const c2 = useSeg(p, 0.6, 0.72);
  const c3 = useSeg(p, 0.7, 0.82);
  const goal = useSeg(p, 0.8, 0.98);
  const arrowX = useTransform(goal, [0, 1], [-46, 0]);
  return (
    <g>
      <Person x={62} color={AQUA} />
      <Person x={258} color={GOLD} />
      <rect x="40" y="110" width="240" height="7" rx="3.5" fill={STEEL} />
      <rect x="70" y="117" width="6" height="26" fill={STEEL} />
      <rect x="244" y="117" width="6" height="26" fill={STEEL} />
      {/* the plan on the table */}
      <rect x="124" y="60" width="72" height="50" rx="4" fill={PAPER} />
      {[c1, c2, c3].map((c, i) => (
        <g key={i}>
          <motion.path d={`M132,${73 + i * 12} l4,4 l7,-8`} fill="none" stroke="#1f9d55" strokeWidth="2.6" strokeLinecap="round" style={{ pathLength: c }} />
          <motion.line x1="150" y1={74 + i * 12} x2="188" y2={74 + i * 12} stroke="#8795a8" strokeWidth="3" strokeLinecap="round" style={{ pathLength: c }} />
        </g>
      ))}
      {/* conversation */}
      <motion.g style={{ opacity: b1, scale: b1 }}>
        <path d="M78,22 h46 a8,8 0 0 1 8,8 v12 a8,8 0 0 1 -8,8 h-30 l-10,9 v-9 h-6 a8,8 0 0 1 -8,-8 v-12 a8,8 0 0 1 8,-8 z" fill={AQUA} opacity="0.9" />
        {[90, 101, 112].map((x) => <circle key={x} cx={x} cy="36" r="3" fill="#0b1626" />)}
      </motion.g>
      <motion.g style={{ opacity: b2, scale: b2 }}>
        <path d="M196,14 h46 a8,8 0 0 1 8,8 v12 a8,8 0 0 1 -8,8 h-6 v9 l-10,-9 h-30 a8,8 0 0 1 -8,-8 v-12 a8,8 0 0 1 8,-8 z" fill={GOLD} opacity="0.95" />
        <path d="M206,34 l8,-8 l7,5 l12,-11" fill="none" stroke="#0b1626" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      {/* goal reached */}
      <motion.g style={{ opacity: goal }}>
        <circle cx="160" cy="30" r="15" fill="none" stroke={PAPER} strokeWidth="2" />
        <circle cx="160" cy="30" r="9" fill="none" stroke={GOLD} strokeWidth="2" />
        <circle cx="160" cy="30" r="3.5" fill={GOLD} />
        <motion.g style={{ x: arrowX }}>
          <path d="M132,30 H158 M152,25 l6,5 l-6,5" fill="none" stroke={AQUA} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </motion.g>
    </g>
  );
};

/* 2. חקר שוק - bars grow, the trend is traced, a magnifier scans, the spot is pinned */
const ResearchScene: React.FC<{ p: MotionValue<number> }> = ({ p }) => {
  const heights = [34, 52, 44, 70, 88];
  const bars = [useSeg(p, 0.05, 0.25), useSeg(p, 0.12, 0.32), useSeg(p, 0.19, 0.39), useSeg(p, 0.26, 0.46), useSeg(p, 0.33, 0.53)];
  const trend = useSeg(p, 0.35, 0.75);
  const lensX = useTransform(p, [0.1, 0.85], [0, 176], { clamp: true });
  const lensY = useTransform(p, [0.1, 0.85], [0, -44], { clamp: true });
  const pin = useSeg(p, 0.78, 0.96);
  const pinY = useTransform(pin, [0, 1], [-26, 0]);
  return (
    <g>
      <path d="M40,20 V128 H292" fill="none" stroke={STEEL} strokeWidth="2" />
      {heights.map((h, i) => (
        <motion.rect key={i} x={58 + i * 46} y={128 - h} width="28" height={h} rx="3" fill={i === 4 ? GOLD : AQUA} opacity={i === 4 ? 1 : 0.75}
          style={{ scaleY: bars[i], originY: 1 }} />
      ))}
      <motion.path d="M72,88 L118,70 L164,78 L210,52 L256,30" fill="none" stroke={PAPER} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: trend }} />
      <motion.g style={{ opacity: pin, y: pinY }}>
        <path d="M256,26 c-9,-12 -13,-17 -13,-24 a13,13 0 0 1 26,0 c0,7 -4,12 -13,24 z" transform="translate(0,6)" fill="#ff5a5a" />
        <circle cx="256" cy="8" r="4.5" fill="#fff" />
      </motion.g>
      <motion.g style={{ x: lensX, y: lensY }}>
        <circle cx="76" cy="84" r="19" fill="rgba(191,238,250,0.16)" stroke={PAPER} strokeWidth="3.5" />
        <line x1="90" y1="98" x2="106" y2="114" stroke={PAPER} strokeWidth="6" strokeLinecap="round" />
      </motion.g>
    </g>
  );
};

/* 3. הצגת עסקה - a deal sheet builds up on a presentation screen */
const PresentationScene: React.FC<{ p: MotionValue<number> }> = ({ p }) => {
  const screen = useSeg(p, 0.02, 0.2);
  const tower = useSeg(p, 0.18, 0.42);
  const rows = [useSeg(p, 0.35, 0.5), useSeg(p, 0.45, 0.6), useSeg(p, 0.55, 0.7)];
  const donut = useSeg(p, 0.6, 0.92);
  const badge = useSeg(p, 0.85, 0.98);
  return (
    <g>
      <motion.g style={{ opacity: screen }}>
        <rect x="36" y="12" width="248" height="112" rx="8" fill="#101c2e" stroke={AQUA} strokeWidth="2" />
        <path d="M160,124 V140 M128,142 H192" stroke={STEEL} strokeWidth="4" strokeLinecap="round" />
      </motion.g>
      {/* the property */}
      <motion.g style={{ scaleY: tower, originY: 1, opacity: tower }}>
        <rect x="58" y="40" width="44" height="72" fill="#33455c" />
        {[0, 1, 2, 3].map((r) => [0, 1].map((c) => (
          <rect key={`${r}${c}`} x={65 + c * 18} y={48 + r * 15} width="12" height="9" fill={(r + c) % 2 ? '#ffe9a6' : '#1f6f8a'} />
        )))}
      </motion.g>
      <line x1="50" y1="112" x2="112" y2="112" stroke={STEEL} strokeWidth="2" />
      {/* the numbers */}
      {rows.map((r, i) => (
        <g key={i}>
          <motion.line x1="128" y1={38 + i * 18} x2={200 - i * 14} y2={38 + i * 18} stroke={PAPER} strokeWidth="5" strokeLinecap="round" style={{ pathLength: r }} />
          <motion.circle cx="120" cy={38 + i * 18} r="3" fill={GOLD} style={{ opacity: r }} />
        </g>
      ))}
      <circle cx="238" cy="62" r="24" fill="none" stroke="#33455c" strokeWidth="9" />
      <motion.circle cx="238" cy="62" r="24" fill="none" stroke={GOLD} strokeWidth="9" strokeLinecap="round" transform="rotate(-90 238 62)" style={{ pathLength: useTransform(donut, [0, 1], [0, 0.72]) }} />
      <motion.g style={{ opacity: badge, scale: badge }}>
        <circle cx="238" cy="62" r="11" fill="#1f9d55" />
        <path d="M232,62 l4,4 l8,-9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <motion.line x1="128" y1="100" x2="270" y2="100" stroke={AQUA} strokeWidth="3" strokeLinecap="round" style={{ pathLength: donut }} />
    </g>
  );
};

/* 4. משא ומתן - the price steps down while two hands meet */
const NegotiationScene: React.FC<{ p: MotionValue<number> }> = ({ p }) => {
  const meet = useSeg(p, 0.1, 0.7);
  const leftX = useTransform(meet, [0, 1], [-64, 0]);
  const rightX = useTransform(meet, [0, 1], [64, 0]);
  const price = useSeg(p, 0.15, 0.7);
  const deal = useSeg(p, 0.7, 0.95);
  return (
    <g>
      {/* price coming down */}
      <motion.path d="M70,22 H120 V38 H170 V54 H222" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: price }} />
      <motion.path d="M214,48 l9,6 l-9,6" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: useSeg(p, 0.62, 0.72) }} />
      <text x="56" y="27" fontSize="15" fontWeight="800" fill={PAPER} textAnchor="middle" fontFamily="Inter, sans-serif">₪</text>
      {/* hands */}
      <motion.g style={{ x: leftX }}>
        <rect x="-10" y="84" width="124" height="30" rx="6" fill={AQUA} />
        <rect x="104" y="87" width="14" height="24" fill={PAPER} />
        <path d="M118,89 h34 a10,10 0 0 1 10,10 v2 a10,10 0 0 1 -10,10 h-34 z" fill="#f1c9a5" />
      </motion.g>
      <motion.g style={{ x: rightX }}>
        <rect x="206" y="84" width="124" height="30" rx="6" fill={GOLD} />
        <rect x="202" y="87" width="14" height="24" fill={PAPER} />
        <path d="M202,89 h-34 a10,10 0 0 0 -10,10 v2 a10,10 0 0 0 10,10 h34 z" fill="#e2b48d" />
      </motion.g>
      {/* agreement */}
      <motion.g style={{ opacity: deal, scale: deal }} stroke={PAPER} strokeWidth="2.6" strokeLinecap="round">
        <line x1="160" y1="74" x2="160" y2="62" />
        <line x1="142" y1="78" x2="134" y2="68" />
        <line x1="178" y1="78" x2="186" y2="68" />
        <line x1="142" y1="122" x2="134" y2="132" />
        <line x1="178" y1="122" x2="186" y2="132" />
      </motion.g>
    </g>
  );
};

/* 5. מעורבות אנשי מקצוע - the professionals connect to the property one by one */
const ProsScene: React.FC<{ p: MotionValue<number> }> = ({ p }) => {
  const nodes = [
    { x: 46, y: 36, seg: useSeg(p, 0.08, 0.26) },
    { x: 274, y: 36, seg: useSeg(p, 0.24, 0.42) },
    { x: 46, y: 116, seg: useSeg(p, 0.4, 0.58) },
    { x: 274, y: 116, seg: useSeg(p, 0.56, 0.74) },
  ];
  const ok = useSeg(p, 0.78, 0.97);
  const glyphs = [
    // lawyer: scales
    <path key="a" d="M0,-10 V10 M-8,10 H8 M-11,-6 H11 M-11,-6 l-4,9 h8 z M11,-6 l-4,9 h8 z" fill="none" stroke="#0b1626" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />,
    // mortgage adviser: percent
    <g key="b" fill="none" stroke="#0b1626" strokeWidth="2.4" strokeLinecap="round"><line x1="-7" y1="8" x2="7" y2="-8" /><circle cx="-6" cy="-6" r="3" /><circle cx="6" cy="6" r="3" /></g>,
    // appraiser: ruler
    <g key="c" fill="none" stroke="#0b1626" strokeWidth="2" strokeLinecap="round"><rect x="-11" y="-5" width="22" height="10" rx="1.5" /><path d="M-6,-5 v4 M-1,-5 v6 M4,-5 v4" /></g>,
    // engineer: hard hat
    <path key="d" d="M-11,6 H11 M-9,6 a9,10 0 0 1 18,0 M0,-5 V1" fill="none" stroke="#0b1626" strokeWidth="2.2" strokeLinecap="round" />,
  ];
  return (
    <g>
      {nodes.map((n, i) => (
        <motion.line key={i} x1={n.x} y1={n.y} x2="160" y2="78" stroke={AQUA} strokeWidth="2" strokeDasharray="5 5" style={{ opacity: n.seg }} />
      ))}
      {/* the property in the middle */}
      <path d="M128,80 L160,50 L192,80 V112 H128 Z" fill="#101c2e" stroke={GOLD} strokeWidth="3" strokeLinejoin="round" />
      <rect x="152" y="90" width="16" height="22" fill={GOLD} />
      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.x},${n.y})`}>
          <motion.g style={{ scale: n.seg, opacity: n.seg }}>
            <circle r="21" fill={i % 2 ? GOLD : AQUA} />
            {glyphs[i]}
          </motion.g>
        </g>
      ))}
      <g transform="translate(192,52)">
        <motion.g style={{ scale: ok, opacity: ok }}>
          <circle r="13" fill="#1f9d55" />
          <path d="M-6,0 l4,4 l8,-9" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </g>
    </g>
  );
};

/* 6. הסכם מכר ורכישת הדירה - the contract is signed, stamped, and the key arrives */
const ContractScene: React.FC<{ p: MotionValue<number> }> = ({ p }) => {
  const lines = useSeg(p, 0.05, 0.3);
  const sign = useSeg(p, 0.3, 0.62);
  const stamp = useSeg(p, 0.62, 0.76);
  const key = useSeg(p, 0.74, 0.98);
  const keyX = useTransform(key, [0, 1], [70, 0]);
  const keyRot = useTransform(key, [0, 1], [-50, 0]);
  const penX = useTransform(sign, [0, 1], [0, 62]);
  return (
    <g>
      <rect x="70" y="10" width="118" height="132" rx="6" fill={PAPER} />
      {[0, 1, 2, 3].map((i) => (
        <motion.line key={i} x1="84" y1={30 + i * 15} x2={i === 3 ? 140 : 174} y2={30 + i * 15} stroke="#8795a8" strokeWidth="4" strokeLinecap="round" style={{ pathLength: lines }} />
      ))}
      <line x1="84" y1="122" x2="158" y2="122" stroke="#8795a8" strokeWidth="1.5" />
      <motion.path d="M88,116 c6,-18 10,-18 12,-4 c2,10 8,-22 14,-8 c4,10 8,-10 14,-2 c6,8 12,-6 22,-2" fill="none" stroke="#021f40" strokeWidth="2.8" strokeLinecap="round" style={{ pathLength: sign }} />
      <motion.g style={{ x: penX, opacity: useTransform(sign, [0, 0.05, 0.95, 1], [0, 1, 1, 0]) }}>
        <path d="M90,112 l22,-34 l8,5 l-22,34 l-10,5 z" fill={AQUA} />
        <path d="M90,112 l2,10 l8,-5 z" fill="#021f40" />
      </motion.g>
      <g transform="translate(160,96)">
        <motion.g style={{ scale: useTransform(stamp, [0, 1], [1.8, 1]), opacity: stamp }}>
          <circle r="17" fill="none" stroke="#1f9d55" strokeWidth="3" />
          <path d="M-8,0 l5,5 l10,-11" fill="none" stroke="#1f9d55" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </g>
      {/* the key */}
      <motion.g style={{ x: keyX, opacity: key }}>
        <g transform="translate(248,64)">
          <motion.g style={{ rotate: keyRot }}>
            <circle cx="0" cy="-22" r="17" fill="none" stroke={GOLD} strokeWidth="7" />
            <path d="M0,-5 V52 M0,30 h14 M0,44 h10" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
          </motion.g>
        </g>
      </motion.g>
    </g>
  );
};

export const MeetingVisual: React.FC = () => <Frame>{(p) => <MeetingScene p={p} />}</Frame>;
export const ResearchVisual: React.FC = () => <Frame>{(p) => <ResearchScene p={p} />}</Frame>;
export const PresentationVisual: React.FC = () => <Frame>{(p) => <PresentationScene p={p} />}</Frame>;
export const NegotiationVisual: React.FC = () => <Frame>{(p) => <NegotiationScene p={p} />}</Frame>;
export const ProsVisual: React.FC = () => <Frame>{(p) => <ProsScene p={p} />}</Frame>;
export const ContractVisual: React.FC = () => <Frame>{(p) => <ContractScene p={p} />}</Frame>;
