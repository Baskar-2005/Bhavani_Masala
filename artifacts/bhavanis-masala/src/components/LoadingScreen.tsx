import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const DURATION = 4200;

function CurryLeafSVG({ size = 18, color = "#5D8A4F" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 2.2} viewBox="0 0 18 40" fill="none">
      <path
        d="M9 38 C9 38 2 28 2 18 C2 8 9 2 9 2 C9 2 16 8 16 18 C16 28 9 38 9 38Z"
        fill={color}
        opacity="0.9"
      />
      <path d="M9 2 L9 38" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
    </svg>
  );
}

function CorianderLeafSVG({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2 C6 2 2 7 2 12 C2 12 7 10 12 12 C17 10 22 12 22 12 C22 7 18 2 12 2Z" fill="#5D8A4F" opacity="0.85" />
      <path d="M12 12 C12 12 8 16 6 22" stroke="#5D8A4F" strokeWidth="1.5" fill="none" opacity="0.6" />
    </svg>
  );
}

function SpiceParticle({ color }: { color: string }) {
  return <div className="rounded-full" style={{ width: 4, height: 4, background: color }} />;
}

interface FallingItem {
  id: number;
  type: "curry" | "coriander" | "dust";
  left: number;
  size: number;
  duration: number;
  delay: number;
  rotateStart: number;
  rotateEnd: number;
  driftX: number;
  color: string;
}

function generateItems(count: number): FallingItem[] {
  const dustColors = ["#EFBF3A", "#C73E2D", "#5D8A4F", "#8A5A44"];
  return Array.from({ length: count }, (_, i) => {
    const type = i % 5 === 0 ? "coriander" : i % 3 === 0 ? "dust" : "curry";
    return {
      id: i,
      type,
      left: Math.random() * 100,
      size: type === "dust" ? 3 + Math.random() * 3 : 12 + Math.random() * 14,
      duration: 4 + Math.random() * 5,
      delay: Math.random() * 4,
      rotateStart: Math.random() * 60 - 30,
      rotateEnd: Math.random() * 120 - 60,
      driftX: Math.random() * 60 - 30,
      color: dustColors[Math.floor(Math.random() * dustColors.length)],
    };
  });
}

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [items] = useState(() => generateItems(30));

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1100);
    const t3 = setTimeout(() => setPhase(3), 2200);
    const t4 = setTimeout(() => setPhase(4), 3200);
    const t5 = setTimeout(() => setExiting(true), DURATION - 600);
    const t6 = setTimeout(() => onComplete(), DURATION);
    return () => [t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
          style={{ background: "#080503" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {/* Split panels for exit */}
        </motion.div>
      ) : null}
      {/* Always render the two split panels */}
      <SplitPanel exiting={exiting} />
      {/* Content layer (always on top of panels) */}
      <LoaderContent phase={phase} items={items} exiting={exiting} />
    </AnimatePresence>
  );
}

function SplitPanel({ exiting }: { exiting: boolean }) {
  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 z-[99]"
        style={{ height: "50vh", background: "#080503" }}
        animate={exiting ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-[99]"
        style={{ height: "50vh", background: "#080503" }}
        animate={exiting ? { y: "100%" } : { y: 0 }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      />
    </>
  );
}

function LoaderContent({
  phase,
  items,
  exiting,
}: {
  phase: number;
  items: FallingItem[];
  exiting: boolean;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center pointer-events-none overflow-hidden"
      animate={exiting ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.4, delay: exiting ? 0.3 : 0 }}
    >
      {/* Ember glow */}
      <motion.div
        className="absolute rounded-full"
        style={{ background: "#EFBF3A", width: 6, height: 6 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={
          phase >= 1
            ? {
                scale: [1, 30, 55],
                opacity: [1, 0.18, 0.07],
              }
            : {}
        }
        transition={{ duration: 2.5, ease: "easeOut" }}
      />

      {/* Warm golden radial glow */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle, rgba(239,191,58,0.22) 0%, rgba(199,62,45,0.08) 50%, transparent 70%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={phase >= 1 ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 1.6, ease: "easeOut" }}
      />

      {/* Falling ambient particles */}
      <div className="absolute inset-0 overflow-hidden opacity-60">
        {items.map((item) => (
          <motion.div
            key={item.id}
            className="absolute"
            style={{ left: `${item.left}%`, top: "-60px" }}
            initial={{ y: 0, opacity: 0 }}
            animate={
              phase >= 1
                ? {
                    y: ["0vh", "110vh"],
                    x: [0, item.driftX],
                    rotate: [item.rotateStart, item.rotateEnd],
                    opacity: [0, 0.7, 0.7, 0],
                  }
                : {}
            }
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {item.type === "curry" && <CurryLeafSVG size={item.size} />}
            {item.type === "coriander" && <CorianderLeafSVG size={item.size} />}
            {item.type === "dust" && <SpiceParticle color={item.color} />}
          </motion.div>
        ))}
      </div>

      {/* Spice mandala ring */}
      <motion.div
        className="absolute"
        style={{ width: 260, height: 260 }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={phase >= 2 ? { opacity: 0.12, scale: 1, rotate: 360 } : {}}
        transition={{ opacity: { duration: 0.8 }, scale: { duration: 0.8 }, rotate: { duration: 18, repeat: Infinity, ease: "linear" } }}
      >
        <svg viewBox="0 0 260 260" fill="none">
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const cx = 130 + 110 * Math.cos(angle);
            const cy = 130 + 110 * Math.sin(angle);
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={i % 3 === 0 ? 6 : 3} fill="#EFBF3A" />
                <line x1="130" y1="130" x2={cx} y2={cy} stroke="#EFBF3A" strokeWidth="0.5" opacity="0.4" />
              </g>
            );
          })}
          <circle cx="130" cy="130" r="108" stroke="#EFBF3A" strokeWidth="0.8" strokeDasharray="6 4" />
          <circle cx="130" cy="130" r="80" stroke="#C73E2D" strokeWidth="0.4" strokeDasharray="3 8" opacity="0.5" />
        </svg>
      </motion.div>

      {/* Bhavani's brand name */}
      <div className="relative flex flex-col items-center">
        <div className="flex items-end gap-5 mb-2">
          {/* Spice flame icon */}
          <motion.svg
            width="42" height="54" viewBox="0 0 42 54" fill="none"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={phase >= 2 ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <path d="M21 4C21 4 8 16 8 30C8 38.284 13.716 45 21 45C28.284 45 34 38.284 34 30C34 16 21 4 21 4Z" fill="#EFBF3A" />
            <ellipse cx="21" cy="34" rx="6" ry="6" fill="#C73E2D" />
            <path d="M15 18 Q21 12 27 18" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
          </motion.svg>

          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={phase >= 2 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif italic text-[4.5rem] leading-none tracking-tight"
            style={{ color: "#FFF9F2" }}
          >
            Bhavani's
          </motion.span>
        </div>

        {/* Golden underline draws itself */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={phase >= 2 ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: "easeInOut" }}
          style={{ originX: 0, height: 2, background: "linear-gradient(to right, transparent, #EFBF3A, transparent)", width: "100%" }}
          className="rounded-full mb-3"
        />

        {/* MASALA letter-by-letter */}
        <div className="flex gap-1">
          {"MASALA".split("").map((ch, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.09, ease: "easeOut" }}
              className="font-black tracking-[0.35em] text-[1.5rem]"
              style={{ color: "#EFBF3A" }}
            >
              {ch}
            </motion.span>
          ))}
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-5 text-xs tracking-[0.35em] uppercase font-medium"
          style={{ color: "rgba(255,249,242,0.5)" }}
        >
          The Taste of Home · Est. 1999
        </motion.p>

        {/* Spice icons row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={phase >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-5 mt-8"
        >
          {["🌶", "✨", "🌿", "⭐", "🍃"].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -6, 0], rotate: [0, 8, -8, 0] }}
              transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
              className="text-xl opacity-80"
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>

        {/* Loading dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-1.5 mt-7"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#EFBF3A" }}
              animate={{ scale: [1, 1.8, 1], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, delay: i * 0.25, repeat: Infinity }}
            />
          ))}
        </motion.div>
      </div>

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 origin-left"
        style={{ background: "linear-gradient(to right, #C73E2D, #EFBF3A, #5D8A4F)" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: DURATION / 1000, ease: "linear" }}
      />
    </motion.div>
  );
}
