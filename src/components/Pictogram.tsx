// Original AAC-style pictograms for the board: simple neutral adult figures,
// objects and gestures on one 64×64 grid, one stroke weight, currentColor only
// (soft fills are currentColor at low opacity, so meaning never rides on hue).

const soft = { fill: "currentColor", fillOpacity: 0.16 } as const;
const solid = { fill: "currentColor", stroke: "none" } as const;

/** Head-and-shoulders figure. */
const bust = (cx: number, hy: number, r: number) => {
  const top = hy + r + 3, w = r * 1.75, k = r * 0.9;
  return (
    <>
      <circle cx={cx} cy={hy} r={r} {...soft} />
      <path d={`M${cx - w} 62V${top + k}a${k} ${k} 0 0 1 ${k}-${k}h${2 * w - 2 * k}a${k} ${k} 0 0 1 ${k} ${k}V62`} {...soft} />
    </>
  );
};

/** Standing figure without arms (arms are drawn per gesture). Shoulders at y≈24. */
const stand = (cx: number) => (
  <>
    <circle cx={cx} cy={9} r={6} {...soft} />
    <path d={`M${cx - 9} 39V25a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v14z`} {...soft} />
    <path d={`M${cx - 4.5} 39v19M${cx + 4.5} 39v19`} />
  </>
);

/** Patient lying in bed, head on pillow (left). */
const inBed = (
  <>
    <path d="M5 26v32M5 47h54M59 38v20" />
    <rect x="8" y="36" width="14" height="7" rx="3.5" {...soft} />
    <circle cx="15" cy="30" r="6" {...soft} />
    <path d="M23 47v-6a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v6z" {...soft} />
  </>
);

/** Round face for emotions and sensations. */
const face = (cx = 32, cy = 34, r = 22) => <circle cx={cx} cy={cy} r={r} {...soft} />;

const bubble = "M10 6h44a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H30l-10 9v-9H10a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z";

const unsure = (
  <>
    <circle cx="32" cy="32" r="24" {...soft} />
    <path d="M18 34c4.7-6 9.3-6 14 0s9.3 6 14 0" />
  </>
);

const P: Record<string, React.ReactNode> = {
  // ── Categories ────────────────────────────────────────────────
  pain: (
    <>
      {stand(24)}
      <path d="M15 24l-4 14" />
      <path d="M33 24l7 9-10 2" />
      <circle cx="28" cy="35" r="3.2" {...solid} />
      <path d="M45 26l6-4M47 34h8M45 42l6 4" />
    </>
  ),
  thirst: (
    <>
      {bust(20, 22, 9)}
      <path d="M40 24h19l-2.7 34H42.7z" />
      <path d="M41.3 38h16.4l-1.6 20H42.9z" {...solid} fillOpacity={0.4} />
      <path d="M33 50c4 0 7-2 9-6" />
      <path d="M50 4c-3 4-4.5 6.5-4.5 9a4.5 4.5 0 0 0 9 0c0-2.5-1.5-5-4.5-9z" />
    </>
  ),
  position: (
    <>
      {inBed}
      <path d="M26 22a15 15 0 0 1 26 0" />
      <path d="M45 21.5l7 .5 1-7" />
    </>
  ),
  care: (
    <>
      <path d="M8 30h24l-3.5 28h-17z" {...soft} />
      <g transform="rotate(22 20 44)">
        <path d="M20 50V12" />
        <rect x="20" y="4" width="8" height="14" rx="2" {...soft} />
        <path d="M20 8h8M20 12h8" />
      </g>
      <path d="M36 12h26" />
      <path d="M40 12h18v38a3 3 0 0 1-3 3H43a3 3 0 0 1-3-3z" {...soft} />
      <path d="M40 44h18" />
    </>
  ),
  rest: (
    <>
      {inBed}
      <path d="M30 10h9l-9 10h9M44 4h6l-6 7h6" />
    </>
  ),
  feelings: (
    <>
      {face(26, 38, 20)}
      <circle cx="19" cy="34" r="2.2" {...solid} />
      <circle cx="33" cy="34" r="2.2" {...solid} />
      <path d="M18 44c4.5 5 11.5 5 16 0" />
      <path d="M50 24c-9-6-11-11-9-14.5 2-3.2 6.3-3 9 .3 2.7-3.3 7-3.5 9-.3 2 3.5 0 8.5-9 14.5z" {...soft} fillOpacity={0.5} />
    </>
  ),
  questions: (
    <>
      <path d="M18 3h28a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5H36l-4 5-4-5H18a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5z" />
      <path d="M27.5 11a4.5 4.5 0 1 1 6.5 4c-1.4.8-2 1.6-2 3.2" />
      <circle cx="32" cy="23" r="1.8" {...solid} />
      {bust(12, 40, 6)}
      {bust(52, 40, 6)}
    </>
  ),
  help: (
    <>
      <path d="M4 30v28M4 49h34M38 42v16" />
      <rect x="6" y="38" width="12" height="6" rx="3" {...soft} />
      <circle cx="12" cy="32" r="5.5" {...soft} />
      <path d="M19 49v-5a5 5 0 0 1 5-5h9a5 5 0 0 1 5 5v5z" {...soft} />
      <path d="M22 40l7-17" />
      <path d="M29.5 21.5l-1-6M32 22l1.5-5.5M33.5 25l4-3" />
      {stand(52)}
      <path d="M43 24l-5 12M61 24l2 14" />
    </>
  ),

  // ── Quick replies ─────────────────────────────────────────────
  yes: (
    <>
      <circle cx="32" cy="32" r="24" {...soft} />
      <path d="M20 33l8.5 8.5L45 24" strokeWidth={4} />
    </>
  ),
  no: (
    <>
      <rect x="9" y="9" width="46" height="46" rx="10" {...soft} />
      <path d="M22 22l20 20M42 22L22 42" strokeWidth={4} />
    </>
  ),
  unsure,
  notsure: unsure,
  wait: (
    <>
      <path d="M16 6h32M16 58h32" />
      <path d="M20 6c0 12 12 16 12 26S20 46 20 58M44 6c0 12-12 16-12 26s12 14 12 26" />
      <path d="M24 16h16c-2 5-8 8-8 10-0-2-6-5-8-10z" {...solid} fillOpacity={0.35} />
      <path d="M22.5 54c2-6 9.5-10 9.5-10s7.5 4 9.5 10z" {...solid} fillOpacity={0.35} />
    </>
  ),

  // ── Body sensations ───────────────────────────────────────────
  discomfort: (
    <>
      {face()}
      <path d="M17 27l8-3M47 27l-8-3" />
      <circle cx="24" cy="33" r="2.2" {...solid} />
      <circle cx="40" cy="33" r="2.2" {...solid} />
      <path d="M20 46l4-3 4 3 4-3 4 3 4-3 4 3" />
    </>
  ),
  itch: (
    <>
      {stand(30)}
      <path d="M21 24l-6 17" />
      <path d="M39 24l3 11-23 0" />
      <circle cx="18" cy="35" r="3.2" {...solid} />
      <path d="M2 26c2-2 4 2 6 0M2 34c2-2 4 2 6 0M2 42c2-2 4 2 6 0" strokeWidth={2.5} />
    </>
  ),
  numb: (
    <>
      <path
        d="M22 34V15a3.5 3.5 0 0 1 7 0v14M29 28V10a3.5 3.5 0 0 1 7 0v18M36 28V12a3.5 3.5 0 0 1 7 0v17M43 30v-8a3.5 3.5 0 0 1 7 0v13c0 11-7 21-17 21h-1c-6 0-10-3-13-7.5L11 40a3.4 3.4 0 0 1 5.5-4L22 42"
        strokeDasharray="5 4.5"
      />
      <path d="M6 12l4 4M10 12l-4 4M54 6l4 4M58 6l-4 4M56 46l4 4M60 46l-4 4" strokeWidth={2.5} />
    </>
  ),
  burn: (
    <>
      <path d="M32 4c2 9 18 16 18 34a18 18 0 0 1-36 0c0-9 5-14 9-18 0 7 3 10 7 10-3-9-1-18 2-26z" {...soft} />
      <path d="M32 58a8 8 0 0 1-8-8c0-5 4-8 6-11 1 4 3 5 5 5 2 2 3 4 3 6a8 8 0 0 1-6 8z" {...solid} fillOpacity={0.35} />
    </>
  ),
  tight: (
    <>
      {bust(32, 14, 9)}
      <path d="M17 42h30" strokeWidth={4} />
      <path d="M2 42h10M7 37l5 5-5 5M62 42H52M57 37l-5 5 5 5" />
    </>
  ),
  other: (
    <>
      <rect x="8" y="14" width="48" height="36" rx="10" {...soft} />
      <circle cx="21" cy="32" r="3.6" {...solid} />
      <circle cx="32" cy="32" r="3.6" {...solid} />
      <circle cx="43" cy="32" r="3.6" {...solid} />
    </>
  ),
  breath: (
    <>
      <path d="M32 4v20M32 24l-6 6M32 24l6 6" />
      <path d="M25 18c-9 2-17 16-17 31 0 6 3 9 8 9 6 0 10-4 10-10V26c0-4-1-7-1-8z" {...soft} />
      <path d="M39 18c9 2 17 16 17 31 0 6-3 9-8 9-6 0-10-4-10-10V26c0-4 1-7 1-8z" {...soft} />
    </>
  ),
  toilet: (
    <>
      <rect x="12" y="6" width="16" height="22" rx="3" {...soft} />
      <path d="M8 28h46c0 9-6 15-15 16l2 14H19l2-15c-8-2-13-7-13-15z" {...soft} />
      <path d="M8 28h46" />
    </>
  ),
  cold: (
    <>
      <path d="M16 38V10a6 6 0 0 1 12 0v28a10 10 0 1 1-12 0z" {...soft} />
      <circle cx="22" cy="46" r="5" {...solid} />
      <path d="M22 46v-6" strokeWidth={4} />
      <path d="M48 18v32M34.1 26l27.8 16M34.1 42l27.8-16" />
      <path d="M44 20l4 4 4-4M44 48l4-4 4 4" />
    </>
  ),
  hot: (
    <>
      <path d="M16 38V10a6 6 0 0 1 12 0v28a10 10 0 1 1-12 0z" {...soft} />
      <circle cx="22" cy="46" r="5" {...solid} />
      <path d="M22 46V12" strokeWidth={4} />
      <circle cx="48" cy="34" r="7" {...soft} />
      <path d="M48 18v4M48 46v4M32 34h4M60 34h4M36.7 22.7l2.8 2.8M56.5 42.5l2.8 2.8M36.7 45.3l2.8-2.8M56.5 25.5l2.8-2.8" />
    </>
  ),
  nausea: (
    <>
      {face()}
      <path d="M18 30c2 2 6 2 8 0M38 30c2 2 6 2 8 0" />
      <path d="M21 46c2.7-3 5.3-3 8 0s5.3 3 8 0 4-3 6 0" />
      <circle cx="15" cy="42" r="4" {...solid} fillOpacity={0.35} />
      <circle cx="49" cy="42" r="4" {...solid} fillOpacity={0.35} />
      <path d="M54 6a4 4 0 1 0 4 4 7 7 0 1 0-7 7" strokeWidth={2.5} />
    </>
  ),
  dizzy: (
    <>
      {face(32, 38, 21)}
      <path d="M24 37a3 3 0 1 1-3-3 5 5 0 1 1-5 5" />
      <path d="M44 37a3 3 0 1 1-3-3 5 5 0 1 1-5 5" />
      <path d="M26 49h12" />
      <path d="M12 12c6-6 34-6 40 0" />
      <path d="M22 6l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5.5-3-2-2 3-.5zM46 8l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5.5-3-2-2 3-.5z" {...solid} />
    </>
  ),
  tired: (
    <>
      {face()}
      <path d="M18 31h10M36 31h10M19 31c1 3 3 4 4 4s4-1 4-4M37 31c1 3 3 4 4 4s4-1 4-4" />
      <ellipse cx="32" cy="46" rx="5" ry="6" {...solid} fillOpacity={0.4} />
      <path d="M48 4h7l-7 8h7" />
    </>
  ),
  scared: (
    <>
      {face()}
      <path d="M18 23l7-3M46 23l-7-3" />
      <circle cx="24" cy="31" r="4.5" />
      <circle cx="40" cy="31" r="4.5" />
      <circle cx="24" cy="31" r="1.5" {...solid} />
      <circle cx="40" cy="31" r="1.5" {...solid} />
      <ellipse cx="32" cy="46" rx="6" ry="5" />
      <path d="M4 28l3 3-3 3M60 28l-3 3 3 3" strokeWidth={2.5} />
    </>
  ),
  sad: (
    <>
      {face()}
      <path d="M17 28l8-4M47 28l-8-4" />
      <circle cx="24" cy="33" r="2.4" {...solid} />
      <circle cx="40" cy="33" r="2.4" {...solid} />
      <path d="M23 49c5-5 13-5 18 0" />
      <path d="M44 38c-2 3-3 4.5-3 6a3 3 0 0 0 6 0c0-1.5-1-3-3-6z" {...solid} fillOpacity={0.5} />
    </>
  ),
  calm: (
    <>
      {face()}
      <path d="M18 33c2-3 8-3 10 0M36 33c2-3 8-3 10 0" />
      <path d="M24 44c4.5 3.5 11.5 3.5 16 0" />
    </>
  ),

  // ── People ────────────────────────────────────────────────────
  body: (
    <>
      {stand(32)}
      <path d="M23 24l-5 15M41 24l5 15" />
    </>
  ),
  caregiver: (
    <>
      {bust(32, 16, 10)}
      <path d="M24 30l8 11 8-11" />
      <rect x="39" y="44" width="10" height="7" rx="1.5" {...solid} fillOpacity={0.5} />
      <path d="M44 38v6" strokeWidth={2} />
    </>
  ),
  doctor: (
    <>
      {bust(32, 16, 10)}
      <path d="M24 30l8 11 8-11" />
      <path d="M23 30v12a9 9 0 0 0 18 0V30" />
      <path d="M41 42v6" />
      <circle cx="41" cy="52" r="4" {...solid} />
    </>
  ),
  patient: inBed,
  family: (
    <>
      <circle cx="14" cy="10" r="6" {...soft} />
      <path d="M5 40V26a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v14zM9.5 40v18M18.5 40v18" {...soft} />
      <circle cx="50" cy="10" r="6" {...soft} />
      <path d="M41 40V26a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v14zM45.5 40v18M54.5 40v18" {...soft} />
      <circle cx="32" cy="26" r="4.5" {...soft} />
      <path d="M25.5 46v-9a4.5 4.5 0 0 1 4.5-4.5h4a4.5 4.5 0 0 1 4.5 4.5v9zM29 46v12M35 46v12" {...soft} />
      <path d="M23 28l2.5 6M41 28l-2.5 6" />
    </>
  ),

  // ── Conversation ──────────────────────────────────────────────
  speak: (
    <>
      {bust(22, 24, 10)}
      <path d="M38 18a10 10 0 0 1 0 14M44 12a18 18 0 0 1 0 26M50 6a26 26 0 0 1 0 38" />
    </>
  ),
  listen: (
    <>
      <path d="M26 44c0 8 12 10 14 2 2-6 12-10 12-22a16 16 0 0 0-32 0" {...soft} />
      <path d="M30 24a8 8 0 0 1 16 0c0 5-5 6-6 10" />
      <path d="M14 20a12 12 0 0 0 0 16M7 14a21 21 0 0 0 0 28" />
    </>
  ),
  repeat: (
    <>
      <path d={bubble} {...soft} />
      <path d="M22 23a10 10 0 0 1 18-6M42 23a10 10 0 0 1-18 6" />
      <path d="M41 11v6h-6M23 35v-6h6" />
    </>
  ),
  clarify: (
    <>
      <path d="M8 4h30a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H22l-8 7v-7H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z" {...soft} />
      <path d="M11 12h24M11 19h16" />
      <circle cx="46" cy="44" r="14" {...soft} />
      <path d="M46 36v16M38 44h16" strokeWidth={4} />
    </>
  ),
  explain: (
    <>
      {stand(18)}
      <path d="M9 24l-3 14" />
      <path d="M27 24l8 6 6-6" />
      <path d="M41 24l1-5M41 24l4-3" strokeWidth={2.5} />
      <path d="M36 3h22a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-9l-5 5v-5h-8a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" {...soft} />
      <path d="M38 9h18M38 15h12" />
    </>
  ),
};

export function Pictogram({ name, size = 48 }: { name: string; size?: number }) {
  const art = P[name];
  if (!art) return null;
  return (
    <svg
      className="picto"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {art}
    </svg>
  );
}

export const hasPictogram = (name: string) => name in P;
