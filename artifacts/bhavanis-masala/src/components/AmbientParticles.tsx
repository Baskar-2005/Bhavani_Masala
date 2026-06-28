import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function AmbientParticles() {
  const [particles, setParticles] = useState<Array<{ id: number; left: string; size: number; duration: number; delay: number; color: string }>>([]);

  useEffect(() => {
    const colors = ["#EFBF3A", "#C73E2D", "#8A5A44"]; // Turmeric, Chili, Cinnamon
    const newParticles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      size: Math.random() * 6 + 2, // 2px to 8px
      duration: Math.random() * 20 + 15, // 15s to 35s
      delay: Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle absolute"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
            opacity: 0
          }}
        />
      ))}
    </div>
  );
}
