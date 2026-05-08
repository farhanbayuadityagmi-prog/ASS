"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Craftsmanship() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section
      id="craft"
      ref={ref}
      className="relative min-h-screen bg-noir-900 overflow-hidden"
    >
      <div className="relative grid md:grid-cols-2 min-h-screen">
        {/* Left image with parallax */}
        <div className="relative h-[60vh] md:h-auto overflow-hidden">
          <motion.div style={{ y: imgY }} className="absolute inset-0 scale-125">
            <Image
              src="https://images.unsplash.com/photo-1592136957897-b2b6ca21e10d?q=80&w=1600&auto=format&fit=crop"
              alt="Craftsmanship"
              fill
              sizes="50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-noir-950/30" />
          </motion.div>

          <div className="absolute bottom-8 left-8 text-[10px] tracking-luxe text-ivory/60">
            — GRASSE · CÔTE D'AZUR
          </div>
        </div>

        {/* Right content */}
        <motion.div
          style={{ y: textY }}
          className="relative flex flex-col justify-center px-8 md:px-16 py-20 md:py-0"
        >
          <div className="max-w-lg">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-[10px] tracking-luxe text-gold-300 mb-6"
            >
              03 · CRAFTSMANSHIP
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-ivory leading-[1.05] text-balance mb-10"
            >
              The patience of{" "}
              <span className="italic text-gold-200">a single drop.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="font-serif text-ivory/70 text-lg leading-relaxed mb-12"
            >
              Every flacon passes through eleven pairs of hands. From the
              harvest of May rose petals at dawn, through twelve months of
              maceration, to the final gold-pressed seal — we measure time in
              years, not quarters.
            </motion.p>

            <div className="space-y-5">
              {[
                { n: "I.", t: "Harvest", d: "Petals gathered by hand before sunrise" },
                { n: "II.", t: "Distillation", d: "Traditional copper alembic, 40 days" },
                { n: "III.", t: "Maceration", d: "Twelve months in Limousin oak" },
                { n: "IV.", t: "Atelier", d: "Hand-bottled · numbered · sealed" },
              ].map((step, i) => (
                <motion.div
                  key={step.t}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.1 }}
                  className="flex items-baseline gap-6 border-b border-ivory/10 pb-5"
                >
                  <span className="font-display italic text-gold-300 text-xl w-10">
                    {step.n}
                  </span>
                  <div className="flex-1">
                    <div className="font-display text-xl text-ivory">{step.t}</div>
                    <div className="mt-1 text-sm text-ivory/50 font-serif">
                      {step.d}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
