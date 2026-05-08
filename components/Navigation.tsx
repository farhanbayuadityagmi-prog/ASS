"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { label: "Collection", href: "#collection" },
  { label: "Manifesto", href: "#manifesto" },
  { label: "Craft", href: "#craft" },
  { label: "Heritage", href: "#heritage" },
  { label: "Journal", href: "#journal" },
  { label: "Atelier", href: "#atelier" },
];

const BOUTIQUES = ["Paris — 12 rue Saint-Honoré", "Milano — Via Montenapoleone 8", "Tokyo — Ginza Six", "New York — 812 Madison Ave"];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 2.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-[90] transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-noir-950/60 border-b border-ivory/5"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 h-20 flex items-center justify-between">
          {/* Left: Menu button */}
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-3 text-[11px] tracking-luxe text-ivory/80 hover:text-gold-300 transition"
            aria-label="Open menu"
          >
            <span className="flex flex-col gap-[5px]">
              <span className="block w-6 h-[1px] bg-current" />
              <span className="block w-4 h-[1px] bg-current" />
            </span>
            MENU
          </button>

          {/* Center: Logo */}
          <a href="#" className="group text-center select-none">
            <div className="font-display text-[22px] md:text-[26px] tracking-[0.22em] text-ivory leading-none">
              MAISON
              <span className="italic font-light text-gold-300"> noir</span>
            </div>
            <div className="text-[9px] tracking-luxe text-ivory/40 mt-1">
              HAUTE PARFUMERIE · EST MCMXCVII
            </div>
          </a>

          {/* Right: Actions */}
          <div className="flex items-center gap-6">
            <a
              href="#boutiques"
              className="hidden md:block text-[11px] tracking-luxe text-ivory/80 hover:text-gold-300 transition"
            >
              BOUTIQUES
            </a>
            <button
              className="relative text-[11px] tracking-luxe text-ivory/80 hover:text-gold-300 transition"
              aria-label="Cart"
            >
              CART
              <span className="ml-2 text-gold-300">(0)</span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && <FullScreenMenu onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function FullScreenMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-noir-950"
      initial={{ clipPath: "circle(0% at 2% 6%)" }}
      animate={{ clipPath: "circle(150% at 2% 6%)" }}
      exit={{ clipPath: "circle(0% at 2% 6%)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-0 vignette pointer-events-none" />

      <div className="relative h-full flex flex-col">
        <div className="px-6 md:px-10 h-20 flex items-center justify-between">
          <div className="font-display text-[22px] tracking-[0.22em]">
            MAISON<span className="italic font-light text-gold-300"> noir</span>
          </div>
          <button
            onClick={onClose}
            className="text-[11px] tracking-luxe text-ivory/80 hover:text-gold-300 transition flex items-center gap-3"
          >
            CLOSE
            <span className="relative block w-5 h-[1px] bg-current before:content-[''] before:absolute before:inset-0 before:rotate-90 before:bg-current" />
          </button>
        </div>

        <div className="flex-1 grid md:grid-cols-[1.4fr_1fr] gap-10 px-6 md:px-10 pb-10 overflow-y-auto">
          <nav className="flex flex-col justify-center gap-2 md:gap-4 pt-10 md:pt-0">
            {LINKS.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={onClose}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 0.4 + i * 0.08,
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group font-display text-5xl md:text-7xl lg:text-8xl tracking-tight text-ivory hover:text-gold-300 transition-colors flex items-baseline gap-4"
              >
                <span className="text-[11px] tracking-luxe text-ivory/30 font-sans">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative">
                  {l.label}
                  <span className="block h-[1px] w-0 group-hover:w-full bg-gold-400 transition-all duration-700" />
                </span>
              </motion.a>
            ))}
          </nav>

          <motion.aside
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="flex flex-col justify-end gap-10 md:border-l md:border-ivory/10 md:pl-10"
          >
            <div>
              <div className="text-[10px] tracking-luxe text-gold-300 mb-5">
                ——  MAISONS
              </div>
              <ul className="space-y-3">
                {BOUTIQUES.map((b) => (
                  <li key={b} className="text-sm text-ivory/70 font-serif">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-[10px] tracking-luxe text-gold-300 mb-5">
                ——  CONTACT
              </div>
              <a
                href="mailto:atelier@maisonnoir.com"
                className="text-sm text-ivory/80 hover:text-gold-300 transition font-serif"
              >
                atelier@maisonnoir.com
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </motion.div>
  );
}
