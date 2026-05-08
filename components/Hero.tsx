"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const CHARS = "MAISON NOIR".split("");

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[110vh] w-full overflow-hidden bg-noir-950"
    >
      {/* Video / ambient background */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2400&auto=format&fit=crop"
          className="w-full h-full object-cover opacity-70"
        >
          <source
            src="https://cdn.pixabay.com/video/2023/09/20/181506-866729598_large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-noir-950/50 via-noir-950/20 to-noir-950" />
        <div className="absolute inset-0 vignette" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 min-h-[110vh] flex flex-col justify-center px-6 md:px-10 pt-32"
      >
        <div className="mx-auto max-w-[1600px] w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 3 }}
            className="flex items-center gap-4 mb-10"
          >
            <span className="block w-16 h-[1px] bg-gold-400/60" />
            <span className="text-[10px] tracking-luxe text-gold-300">
              THE AUTUMN COLLECTION · MMXXVI
            </span>
          </motion.div>

          <h1 className="font-display font-light text-ivory leading-[0.92] text-balance">
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.4, delay: 3.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap text-[14vw] md:text-[11vw] lg:text-[9vw] tracking-tight"
              >
                {CHARS.map((c, i) => (
                  <span key={i} className="inline-block">
                    {c === " " ? "\u00A0" : c}
                  </span>
                ))}
              </motion.div>
            </div>
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.4, delay: 3.25, ease: [0.22, 1, 0.36, 1] }}
                className="italic text-gold-200 text-[14vw] md:text-[11vw] lg:text-[9vw] tracking-tight"
              >
                parfums rares
              </motion.div>
            </div>
          </h1>

          <div className="mt-14 grid md:grid-cols-[1fr_auto_1fr] gap-10 items-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 3.8 }}
              className="max-w-md font-serif text-ivory/70 text-lg leading-relaxed text-balance"
            >
              An atelier of rare essences, aged absolutes, and the quiet
              authority of scent. Composed in Grasse, finished by hand in Paris.
            </motion.p>

            <motion.a
              href="#collection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 4 }}
              className="btn-luxe"
            >
              Discover the House
              <span className="block w-10 h-[1px] bg-current" />
            </motion.a>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 4.2 }}
              className="md:justify-self-end text-right"
            >
              <div className="text-[10px] tracking-luxe text-ivory/40 mb-1">
                — SCROLL
              </div>
              <div className="text-[11px] tracking-luxe text-gold-300">
                EXPLORE
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 4.4 }}
        className="absolute bottom-0 left-0 right-0 z-10 border-t border-ivory/10 backdrop-blur-md bg-noir-950/40"
      >
        <div className="flex overflow-hidden whitespace-nowrap py-4">
          <div className="flex shrink-0 animate-marquee">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center">
                {[
                  "OUD ROYALE",
                  "JASMIN DE NUIT",
                  "CUIR NOIR",
                  "AMBRE PRIVÉ",
                  "ROSE ABSOLUE",
                  "IRIS PALLIDA",
                  "ENCENS SACRÉ",
                  "BERGAMOTE D'ITALIE",
                ].map((t) => (
                  <span
                    key={t}
                    className="mx-10 text-[11px] tracking-luxe text-ivory/50 flex items-center gap-10"
                  >
                    {t}
                    <span className="w-1 h-1 bg-gold-400 rounded-full" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
