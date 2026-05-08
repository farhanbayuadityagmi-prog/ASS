"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 2200;
    const tick = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(p);
      if (p < 100) requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 400);
    };
    tick();
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-noir-950"
        >
          <motion.div
            exit={{ y: "-120%", transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute inset-0 bg-noir-950"
          />

          <div className="relative flex flex-col items-center gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="text-[10px] tracking-luxe text-gold-400 mb-4">
                EST · MCMXCVII
              </div>
              <h1 className="font-display text-5xl md:text-7xl tracking-wider2 text-ivory">
                MAISON
                <span className="italic font-light text-gold-300"> noir</span>
              </h1>
            </motion.div>

            <div className="w-[280px] md:w-[420px] flex flex-col items-center gap-3">
              <div className="relative w-full h-[1px] bg-ivory/10 overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gold-400"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <div className="flex items-center justify-between w-full text-[10px] tracking-luxe text-ivory/50">
                <span>LOADING THE ATELIER</span>
                <span className="tabular-nums text-gold-300">
                  {String(progress).padStart(3, "0")}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
