"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [120, -120]);

  const paragraph =
    "We do not follow trends. We compose with what lasts — aged patchouli from Sulawesi, Turkish rose harvested at first light, Laotian oud aged for seven winters. Each flacon is the result of a quiet dialogue between master perfumer and material. Rare. Obsessive. Unrepeatable.";
  const words = paragraph.split(" ");

  return (
    <section
      id="manifesto"
      ref={ref}
      className="relative py-40 md:py-56 px-6 md:px-10 bg-noir-950 overflow-hidden"
    >
      <motion.div
        style={{ y }}
        className="absolute -top-40 right-0 text-[22vw] font-display italic text-ivory/[0.02] select-none pointer-events-none"
      >
        manifesto
      </motion.div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid md:grid-cols-[180px_1fr] gap-10 md:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1 }}
            className="md:pt-3"
          >
            <div className="text-[10px] tracking-luxe text-gold-300 mb-3">
              01 · MANIFESTO
            </div>
            <div className="font-display italic text-ivory/50 text-sm leading-relaxed">
              A quiet philosophy of scent.
            </div>
          </motion.div>

          <div>
            <h2 className="font-display text-3xl md:text-5xl lg:text-[58px] leading-[1.15] text-ivory font-light text-balance">
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.15, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-[0.28em]"
                >
                  {w}
                </motion.span>
              ))}
            </h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-16 h-[1px] bg-gradient-to-r from-gold-400/60 via-gold-200/30 to-transparent origin-left"
            />

            <div className="mt-10 grid sm:grid-cols-3 gap-8">
              {[
                { k: "28", l: "Master Perfumers" },
                { k: "1997", l: "Founded · Paris" },
                { k: "142", l: "Rare Absolutes" },
              ].map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6 + i * 0.12 }}
                >
                  <div className="font-display text-4xl text-gold-300 font-light">
                    {s.k}
                  </div>
                  <div className="mt-2 text-[10px] tracking-luxe text-ivory/50">
                    {s.l}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
