import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const particles = Array.from({ length: 20 });

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0, transition: { duration: 0.1, delay: 0.8 } }}
        className="fixed inset-0 z-50 pointer-events-none flex flex-col"
      >
        {/* Top Half */}
        <motion.div
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="absolute top-0 left-0 right-0 h-1/2 bg-[#0D0906] z-10"
        />
        
        {/* Bottom Half */}
        <motion.div
          exit={{ y: '100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#0D0906] z-10"
        />

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
          {/* Particles */}
          <div className="absolute inset-0 overflow-hidden opacity-40">
            {particles.map((_, i) => {
              const isDot = i % 3 === 0;
              const isLeaf = i % 3 === 1;
              return (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${Math.random() * 100}%`,
                    bottom: '-20px',
                    opacity: Math.random() * 0.5 + 0.2,
                    scale: Math.random() * 1.5 + 0.5,
                  }}
                  animate={{
                    y: ['0vh', '-100vh'],
                    x: [0, Math.random() * 100 - 50],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: Math.random() * 3 + 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {isDot ? (
                    <div className="w-2 h-2 rounded-full bg-[#EFBF3A]" />
                  ) : isLeaf ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="#5D8A4F">
                      <path d="M12 2C12 2 4 10 4 18C4 22.4183 7.5817 26 12 26C16.4183 26 20 22.4183 20 18C20 10 12 2 12 2Z" />
                    </svg>
                  ) : (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="#C73E2D">
                      <path d="M12,2 C12,2 6,8 6,14 C6,17.3137 8.68629,20 12,20 C15.3137,20 18,17.3137 18,14 C18,8 12,2 12,2 Z" />
                    </svg>
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="w-1 h-1 rounded-full bg-[#EFBF3A] shadow-[0_0_120px_60px_rgba(239,191,58,0.4)] absolute"
          />

          <div className="relative flex flex-col items-center z-30 mix-blend-screen">
            <div className="flex items-center gap-4">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="font-serif italic text-6xl text-[#FFF9F2]"
              >
                Bhavani's
              </motion.span>
              <motion.svg
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 1 }}
                className="w-10 h-10 text-[#EFBF3A] mt-2"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0L14 9L23 12L14 15L12 24L10 15L1 12L10 9L12 0Z" />
              </motion.svg>
            </div>
            
            <div className="flex mt-2">
              {"MASALA".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
                  className="font-sans font-black tracking-[0.3em] text-[#EFBF3A] text-xl ml-1"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, delay: 1.5, ease: "easeInOut" }}
              className="h-[1px] bg-[#EFBF3A] mt-4 shadow-[0_0_10px_rgba(239,191,58,1)]"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.8 }}
              className="mt-6 text-[#FFF9F2]/70 text-sm tracking-widest uppercase font-medium"
            >
              The Taste of Home
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.8, ease: "linear" }}
          className="absolute bottom-0 left-0 right-0 h-1 bg-[#EFBF3A] origin-left z-30 opacity-40"
        />
      </motion.div>
    </AnimatePresence>
  );
}
