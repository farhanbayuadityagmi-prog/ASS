"use client";

import { motion } from "framer-motion";

const COLS = [
  {
    t: "LA MAISON",
    l: ["About", "Manifesto", "Craft", "Heritage", "Press"],
  },
  {
    t: "COLLECTION",
    l: ["Les Rares", "Signatures", "Home Scents", "Candles", "Gift Sets"],
  },
  {
    t: "SERVICES",
    l: ["Private Atelier", "Engraving", "Concierge", "Scent Consultation", "Gift Cards"],
  },
  {
    t: "CARE",
    l: ["Shipping", "Returns", "FAQ", "Contact", "Atelier Visits"],
  },
];

const BOUTIQUES = [
  { city: "Paris", addr: "12 rue Saint-Honoré" },
  { city: "Milano", addr: "Via Montenapoleone 8" },
  { city: "Tokyo", addr: "Ginza Six, 6-10-1" },
  { city: "New York", addr: "812 Madison Avenue" },
];

export default function Footer() {
  return (
    <footer id="atelier" className="relative bg-noir-950 pt-24 pb-10 px-6 md:px-10 border-t border-ivory/10">
      <div className="mx-auto max-w-[1600px]">
        {/* Giant wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mb-20"
        >
          <div className="font-display font-light text-[18vw] md:text-[14vw] leading-[0.85] text-ivory tracking-tight text-balance">
            MAISON<span className="italic text-gold-300"> noir.</span>
          </div>
          <div className="shimmer-line h-[1px] mt-8 animate-shimmer bg-[length:200%_100%]" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-20" id="boutiques">
          <div className="col-span-2 lg:col-span-1">
            <div className="text-[10px] tracking-luxe text-gold-300 mb-5">
              ATELIERS
            </div>
            <ul className="space-y-4">
              {BOUTIQUES.map((b) => (
                <li key={b.city}>
                  <div className="font-display text-lg text-ivory">{b.city}</div>
                  <div className="text-xs text-ivory/50 font-serif mt-1">
                    {b.addr}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {COLS.map((c) => (
            <div key={c.t}>
              <div className="text-[10px] tracking-luxe text-gold-300 mb-5">
                {c.t}
              </div>
              <ul className="space-y-3">
                {c.l.map((it) => (
                  <li key={it}>
                    <a
                      href="#"
                      className="text-sm text-ivory/70 hover:text-gold-200 transition-colors font-serif"
                    >
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-10 border-t border-ivory/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-6 text-[10px] tracking-luxe text-ivory/40">
            <span>© MMXXVI MAISON NOIR</span>
            <span className="hidden md:inline">·</span>
            <a href="#" className="hover:text-gold-300 transition">PRIVACY</a>
            <span className="hidden md:inline">·</span>
            <a href="#" className="hover:text-gold-300 transition">TERMS</a>
          </div>

          <div className="flex items-center gap-6">
            {["INSTAGRAM", "PINTEREST", "SPOTIFY", "JOURNAL"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[10px] tracking-luxe text-ivory/50 hover:text-gold-300 transition"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-10 text-center font-display italic text-ivory/30">
          <span className="text-gold-300">·</span> Quiet luxury. Timeless craft.{" "}
          <span className="text-gold-300">·</span>
        </div>
      </div>
    </footer>
  );
}
