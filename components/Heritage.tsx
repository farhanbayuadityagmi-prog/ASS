"use client";

import { motion } from "framer-motion";

const MILESTONES = [
  {
    year: "1997",
    title: "Founding",
    place: "Rue Saint-Honoré · Paris",
    text: "A single atelier on the Right Bank. Three perfumers. A vow: no trend, no shortcut.",
  },
  {
    year: "2003",
    title: "Grasse",
    place: "Provence · France",
    text: "Acquisition of a six-hectare jasmine and rose field, tended without pesticides.",
  },
  {
    year: "2011",
    title: "Oud Royale",
    place: "Luang Prabang · Laos",
    text: "A seven-year partnership with aloeswood masters yields our most rare composition.",
  },
  {
    year: "2019",
    title: "Milano",
    place: "Via Montenapoleone",
    text: "The second maison opens in a restored palazzo. One room, by appointment only.",
  },
  {
    year: "2026",
    title: "Les Rares",
    place: "Worldwide release",
    text: "The autumn collection — six compositions, each limited to 999 numbered flacons.",
  },
];

export default function Heritage() {
  return (
    <section
      id="heritage"
      className="relative py-32 md:py-48 px-6 md:px-10 bg-noir-950 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <div className="text-[10px] tracking-luxe text-gold-300 mb-4">
            04 · HERITAGE
          </div>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-ivory text-balance">
            Twenty-nine <span className="italic text-gold-200">winters</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold-400/40 to-transparent" />

          <div className="space-y-24">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className={`relative grid md:grid-cols-2 gap-8 items-center ${
                  i % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-2 w-[9px] h-[9px] rounded-full bg-gold-400 ring-4 ring-noir-950" />

                <div className={`pl-10 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"}`}>
                  <div className="font-display text-6xl md:text-7xl lg:text-8xl text-gold-300/90 font-light leading-none">
                    {m.year}
                  </div>
                </div>

                <div className={`pl-10 md:pl-0 ${i % 2 === 0 ? "md:pl-16" : "md:text-right md:pr-16"}`}>
                  <div className="text-[10px] tracking-luxe text-ivory/40 mb-3">
                    {m.place}
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl text-ivory mb-3 italic">
                    {m.title}
                  </h3>
                  <p className="font-serif text-ivory/60 leading-relaxed max-w-md md:ml-auto md:mr-0">
                    {m.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
