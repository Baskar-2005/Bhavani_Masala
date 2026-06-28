import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Total duration before onComplete fires (ms)
const TOTAL_MS = 4200;

// Easing for the split-panel slide
const PANEL_EASE = [0.76, 0, 0.24, 1] as const;
const PANEL_DUR = 0.95;

// ─── tiny SVG helpers ────────────────────────────────────────────────────────

function CurryLeafSVG({ size = 16, color = "#5D8A4F" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 2.3} viewBox="0 0 18 42" fill="none">
      <path
        d="M9 40C9 40 1.5 29 1.5 18C1.5 7 9 2 9 2C9 2 16.5 7 16.5 18C16.5 29 9 40 9 40Z"
        fill={color}
        opacity="0.88"
      />
      <path d="M9 2L9 40" stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />
      <path d="M9 15Q13.5 17 15 21" stroke="rgba(255,255,255,0.14)" strokeWidth="0.6" fill="none" />
      <path d="M9 15Q4.5 17 3 21" stroke="rgba(255,255,255,0.14)" strokeWidth="0.6" fill="none" />
    </svg>
  );
}

function CorianderSVG({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path
        d="M14 2C7 2 2 8 2 14C2 14 8 11 14 14C20 11 26 14 26 14C26 8 21 2 14 2Z"
        fill="#5D8A4F"
        opacity="0.8"
      />
      <path d="M14 14C12 19 9 23 7 28" stroke="#4a7340" strokeWidth="1.2" fill="none" opacity="0.65" />
    </svg>
  );
}

function DustDot({ color, size }: { color: string; size: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: color, opacity: 0.7 }} />
  );
}

// ─── particle field ───────────────────────────────────────────────────────────

interface Particle {
  id: number;
  type: "curry" | "coriander" | "dust";
  left: number;
  size: number;
  dur: number;
  delay: number;
  rotateEnd: number;
  driftX: number;
  color: string;
}

function makeParticles(n: number): Particle[] {
  const dustCols = ["#EFBF3A", "#C73E2D", "#5D8A4F", "#8A5A44"];
  return Array.from({ length: n }, (_, i) => {
    const type = i % 5 === 0 ? "coriander" : i % 3 === 0 ? "dust" : "curry";
    return {
      id: i,
      type,
      left: Math.random() * 100,
      size: type === "dust" ? 2.5 + Math.random() * 3 : 11 + Math.random() * 12,
      dur: 5 + Math.random() * 6,
      delay: Math.random() * 4,
      rotateEnd: (Math.random() - 0.5) * 180,
      driftX: (Math.random() - 0.5) * 80,
      color: dustCols[i % dustCols.length],
    };
  });
}

// ─── main component ───────────────────────────────────────────────────────────

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  const [particles] = useState(() => makeParticles(28));

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 350);
    const t2 = setTimeout(() => setPhase(2), 1000);
    const t3 = setTimeout(() => setPhase(3), 2100);
    const t4 = setTimeout(() => setPhase(4), 3100);
    // onComplete fires after all entrance animations; AnimatePresence then
    // runs the exit animations (panels sweep, content fades) before unmounting.
    const t5 = setTimeout(onComplete, TOTAL_MS);
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, [onComplete]);

  return (
    // This single root motion.div is what AnimatePresence tracks.
    // Its exit prop fades the entire loading layer AFTER the panels finish.
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25, delay: PANEL_DUR - 0.1 } }}
    >
      {/* ── TOP PANEL (slides up on exit) ── */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1/2"
        style={{ background: "#080503", zIndex: 20 }}
        exit={{ y: "-100%", transition: { duration: PANEL_DUR, ease: PANEL_EASE } }}
      />

      {/* ── BOTTOM PANEL (slides down on exit) ── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1/2"
        style={{ background: "#080503", zIndex: 20 }}
        exit={{ y: "100%", transition: { duration: PANEL_DUR, ease: PANEL_EASE } }}
      />

      {/* ── PARTICLE FIELD ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 25 }}>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{ left: `${p.left}%`, top: "-60px" }}
            animate={
              phase >= 1
                ? {
                    y: ["0vh", "110vh"],
                    x: [0, p.driftX],
                    rotate: [0, p.rotateEnd],
                    opacity: [0, 0.65, 0.65, 0],
                  }
                : {}
            }
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "linear" }}
          >
            {p.type === "curry" && <CurryLeafSVG size={p.size} />}
            {p.type === "coriander" && <CorianderSVG size={p.size} />}
            {p.type === "dust" && <DustDot color={p.color} size={p.size} />}
          </motion.div>
        ))}
      </div>

      {/* ── GOLDEN EMBER GLOW ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 22,
          background:
            "radial-gradient(circle at 50% 50%, rgba(239,191,58,0.18) 0%, rgba(199,62,45,0.06) 45%, transparent 70%)",
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={phase >= 1 ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.8, ease: "easeOut" }}
      />

      {/* ── ROTATING MANDALA RING ── */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 280, height: 280, top: "50%", left: "50%", marginTop: -140, marginLeft: -140, zIndex: 24 }}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={phase >= 2 ? { opacity: 0.11, scale: 1, rotate: 360 } : {}}
        transition={{
          opacity: { duration: 0.9 },
          scale: { duration: 0.9 },
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
        }}
      >
        <svg viewBox="0 0 280 280" fill="none">
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            const cx = 140 + 118 * Math.cos(a);
            const cy = 140 + 118 * Math.sin(a);
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={i % 3 === 0 ? 5.5 : 2.5} fill="#EFBF3A" />
                <line x1="140" y1="140" x2={cx} y2={cy} stroke="#EFBF3A" strokeWidth="0.5" opacity="0.35" />
              </g>
            );
          })}
          <circle cx="140" cy="140" r="116" stroke="#EFBF3A" strokeWidth="0.7" strokeDasharray="6 5" />
          <circle cx="140" cy="140" r="85" stroke="#C73E2D" strokeWidth="0.4" strokeDasharray="3 9" opacity="0.45" />
        </svg>
      </motion.div>

      {/* ── BRAND CONTENT (above panels & particles) ── */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ zIndex: 30 }}
      >
        {/* Flame icon */}
        <motion.svg
          width="48" height="62" viewBox="0 0 48 62" fill="none"
          initial={{ opacity: 0, y: 24, scale: 0.8 }}
          animate={phase >= 2 ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d="M24 4C24 4 9 19 9 34C9 43.941 15.059 52 24 52C32.941 52 39 43.941 39 34C39 19 24 4 24 4Z"
            fill="#EFBF3A"
          />
          <ellipse cx="24" cy="38" rx="7" ry="7" fill="#C73E2D" />
          <path d="M17 20Q24 14 31 20" stroke="rgba(255,255,255,0.45)" strokeWidth="1.6" fill="none" />
        </motion.svg>

        {/* "Bhavani's" wordmark */}
        <div className="flex items-center gap-3 mt-3">
          <motion.span
            initial={{ opacity: 0, x: -28 }}
            animate={phase >= 2 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: "4.8rem", lineHeight: 1, color: "#FFF9F2", fontWeight: 600 }}
          >
            Bhavani's
          </motion.span>
        </div>

        {/* Gold underline draws in */}
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          animate={phase >= 2 ? { scaleX: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.35, ease: "easeInOut" }}
          style={{ height: 2, width: "22rem", background: "linear-gradient(to right, transparent, #EFBF3A 30%, #EFBF3A 70%, transparent)", borderRadius: 2, marginTop: 6 }}
        />

        {/* "MASALA" letter by letter */}
        <div className="flex mt-3 gap-[0.12em]">
          {"MASALA".split("").map((ch, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.09, ease: "easeOut" }}
              style={{ fontWeight: 900, letterSpacing: "0.32em", fontSize: "1.55rem", color: "#EFBF3A", fontFamily: "Poppins, sans-serif" }}
            >
              {ch}
            </motion.span>
          ))}
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.65 }}
          style={{ marginTop: 20, fontSize: "0.72rem", letterSpacing: "0.38em", textTransform: "uppercase", color: "rgba(255,249,242,0.42)", fontFamily: "Poppins, sans-serif", fontWeight: 500 }}
        >
          The Taste of Home · Est. 1999
        </motion.p>

        {/* Floating spice emojis */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={phase >= 4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-5 mt-8"
        >
          {["🌶", "✨", "🌿", "⭐", "🍃"].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -7, 0], rotate: [0, 8, -8, 0] }}
              transition={{ duration: 2.6, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
              style={{ fontSize: "1.3rem", opacity: 0.82 }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>

        {/* Pulsing dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-2 mt-8"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              style={{ width: 6, height: 6, borderRadius: "50%", background: "#EFBF3A" }}
              animate={{ scale: [1, 1.7, 1], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.3, delay: i * 0.26, repeat: Infinity }}
            />
          ))}
        </motion.div>
      </div>

      {/* ── PROGRESS BAR ── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 origin-left"
        style={{ height: 2, background: "linear-gradient(to right, #C73E2D, #EFBF3A, #5D8A4F)", zIndex: 35 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: TOTAL_MS / 1000, ease: "linear" }}
      />
    </motion.div>
  );
}
