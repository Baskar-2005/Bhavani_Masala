import { useEffect, useState } from "react";

function CurryLeaf({ size, dark = false }: { size: number; dark?: boolean }) {
  const fill = dark ? "#3a6b30" : "#5D8A4F";
  const h = size * 2.4;
  return (
    <svg width={size} height={h} viewBox="0 0 18 44" fill="none" style={{ display: "block" }}>
      <path
        d="M9 42 C9 42 1.5 30 1.5 18 C1.5 7 9 2 9 2 C9 2 16.5 7 16.5 18 C16.5 30 9 42 9 42Z"
        fill={fill}
        opacity="0.88"
      />
      <path d="M9 2 L9 42" stroke="rgba(255,255,255,0.25)" strokeWidth="0.9" />
      {/* lateral veins */}
      <path d="M9 14 Q13 16 15 20" stroke="rgba(255,255,255,0.15)" strokeWidth="0.6" fill="none" />
      <path d="M9 14 Q5 16 3 20" stroke="rgba(255,255,255,0.15)" strokeWidth="0.6" fill="none" />
      <path d="M9 22 Q13.5 24 15.5 28" stroke="rgba(255,255,255,0.1)" strokeWidth="0.6" fill="none" />
      <path d="M9 22 Q4.5 24 2.5 28" stroke="rgba(255,255,255,0.1)" strokeWidth="0.6" fill="none" />
    </svg>
  );
}

function CorianderLeaf({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none" style={{ display: "block" }}>
      <path d="M15 2 C8 2 3 8 3 14 C3 14 9 11 15 14 C21 11 27 14 27 14 C27 8 22 2 15 2Z" fill="#5D8A4F" opacity="0.82" />
      <path d="M15 14 C13 18 10 22 8 28" stroke="#4a7340" strokeWidth="1.2" fill="none" opacity="0.7" />
      <path d="M15 14 C16 19 18 23 19 28" stroke="#4a7340" strokeWidth="0.8" fill="none" opacity="0.5" />
    </svg>
  );
}

function FenugreekLeaf({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 20 28" fill="none" style={{ display: "block" }}>
      <ellipse cx="10" cy="8" rx="8" ry="7" fill="#5D8A4F" opacity="0.75" />
      <ellipse cx="5" cy="20" rx="5" ry="4.5" fill="#5D8A4F" opacity="0.7" />
      <ellipse cx="15" cy="20" rx="5" ry="4.5" fill="#5D8A4F" opacity="0.7" />
      <path d="M10 15 L10 28" stroke="#4a7340" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

function DustParticle({ color, size }: { color: string; size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        opacity: 0.65,
      }}
    />
  );
}

type LeafType = "curry" | "curry-dark" | "coriander" | "fenugreek" | "turmeric-dust" | "chili-dust" | "green-dust";

interface Leaf {
  id: number;
  type: LeafType;
  left: number;
  size: number;
  duration: number;
  delay: number;
  rotateDeg: number;
  driftX: number;
  swayX: number;
  swayPeriod: number;
}

const dustColors: Record<string, string> = {
  "turmeric-dust": "#EFBF3A",
  "chili-dust": "#C73E2D",
  "green-dust": "#5D8A4F",
};

function randomLeaves(count: number): Leaf[] {
  const types: LeafType[] = [
    "curry", "curry", "curry", "curry-dark",
    "coriander", "coriander",
    "fenugreek",
    "turmeric-dust", "turmeric-dust",
    "chili-dust",
    "green-dust",
  ];
  return Array.from({ length: count }, (_, i) => {
    const type = types[Math.floor(Math.random() * types.length)];
    const isDust = type.endsWith("-dust");
    return {
      id: i,
      type,
      left: Math.random() * 102,
      size: isDust ? 2.5 + Math.random() * 3 : 10 + Math.random() * 18,
      duration: isDust ? 18 + Math.random() * 14 : 14 + Math.random() * 18,
      delay: Math.random() * 22,
      rotateDeg: (Math.random() - 0.5) * 260,
      driftX: (Math.random() - 0.5) * 120,
      swayX: 25 + Math.random() * 30,
      swayPeriod: 2.5 + Math.random() * 2.5,
    };
  });
}

export function FallingElements() {
  const [leaves] = useState(() => randomLeaves(55));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 4400);
    return () => clearTimeout(t);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 5 }}
      aria-hidden="true"
    >
      {leaves.map((leaf) => {
        const isDust = leaf.type.endsWith("-dust");
        const animDuration = leaf.duration;
        const swayDuration = leaf.swayPeriod;

        return (
          <div
            key={leaf.id}
            className="absolute"
            style={{
              left: `${leaf.left}%`,
              top: "-80px",
              animation: `
                leaf-fall-${leaf.id % 6} ${animDuration}s linear ${leaf.delay}s infinite,
                leaf-sway ${swayDuration}s ease-in-out ${leaf.delay * 0.3}s infinite alternate
              `,
              "--drift": `${leaf.driftX}px`,
              "--sway": `${leaf.swayX}px`,
              "--rotate": `${leaf.rotateDeg}deg`,
            } as React.CSSProperties}
          >
            {leaf.type === "curry" && <CurryLeaf size={leaf.size} />}
            {leaf.type === "curry-dark" && <CurryLeaf size={leaf.size} dark />}
            {leaf.type === "coriander" && <CorianderLeaf size={leaf.size} />}
            {leaf.type === "fenugreek" && <FenugreekLeaf size={leaf.size} />}
            {isDust && (
              <DustParticle color={dustColors[leaf.type]} size={leaf.size} />
            )}
          </div>
        );
      })}

      <style>{`
        @keyframes leaf-fall-0 {
          0%   { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
          5%   { opacity: 0.75; }
          90%  { opacity: 0.6; }
          100% { transform: translateY(110vh) translateX(var(--drift)) rotate(var(--rotate)); opacity: 0; }
        }
        @keyframes leaf-fall-1 {
          0%   { transform: translateY(0) translateX(0) rotate(10deg); opacity: 0; }
          5%   { opacity: 0.7; }
          90%  { opacity: 0.55; }
          100% { transform: translateY(110vh) translateX(var(--drift)) rotate(calc(var(--rotate) + 20deg)); opacity: 0; }
        }
        @keyframes leaf-fall-2 {
          0%   { transform: translateY(0) translateX(0) rotate(-15deg); opacity: 0; }
          6%   { opacity: 0.65; }
          88%  { opacity: 0.5; }
          100% { transform: translateY(110vh) translateX(var(--drift)) rotate(var(--rotate)); opacity: 0; }
        }
        @keyframes leaf-fall-3 {
          0%   { transform: translateY(0) translateX(10px) rotate(5deg); opacity: 0; }
          7%   { opacity: 0.8; }
          85%  { opacity: 0.6; }
          100% { transform: translateY(110vh) translateX(calc(var(--drift) + 20px)) rotate(calc(var(--rotate) - 10deg)); opacity: 0; }
        }
        @keyframes leaf-fall-4 {
          0%   { transform: translateY(0) translateX(-8px) rotate(-5deg); opacity: 0; }
          5%   { opacity: 0.7; }
          90%  { opacity: 0.45; }
          100% { transform: translateY(110vh) translateX(var(--drift)) rotate(var(--rotate)); opacity: 0; }
        }
        @keyframes leaf-fall-5 {
          0%   { transform: translateY(0) translateX(5px) rotate(20deg); opacity: 0; }
          8%   { opacity: 0.6; }
          92%  { opacity: 0.5; }
          100% { transform: translateY(110vh) translateX(calc(var(--drift) - 15px)) rotate(calc(var(--rotate) + 30deg)); opacity: 0; }
        }
        @keyframes leaf-sway {
          0%   { margin-left: calc(-1 * var(--sway)); }
          100% { margin-left: var(--sway); }
        }
      `}</style>
    </div>
  );
}
