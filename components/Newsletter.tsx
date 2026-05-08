"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="relative py-32 md:py-48 px-6 md:px-10 bg-noir-900 overflow-hidden">
      {/* Decorative sigil */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 font-display italic text-[28vw] text-ivory/[0.02] leading-none select-none pointer-events-none">
        N
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-[10px] tracking-luxe text-gold-300 mb-6"
        >
          — LES INITIÉS ——
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-ivory leading-[1.05] text-balance mb-8"
        >
          Receive private{" "}
          <span className="italic text-gold-200">invitations.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-serif text-ivory/60 text-lg max-w-xl mx-auto mb-12"
        >
          Early access to the collection before public release. Intimate
          scent dinners. Letters from the perfumers.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          onSubmit={(e) => {
            e.preventDefault();
            if (email) setSent(true);
          }}
          className="relative max-w-xl mx-auto"
        >
          {!sent ? (
            <div className="flex items-center border-b border-ivory/20 focus-within:border-gold-400 transition-colors">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent py-4 px-1 text-ivory placeholder:text-ivory/30 outline-none font-serif text-lg"
              />
              <button
                type="submit"
                className="text-[11px] tracking-luxe text-gold-300 hover:text-gold-100 transition px-4"
              >
                SUBMIT →
              </button>
            </div>
          ) : (
            <div className="py-6 font-display italic text-xl text-gold-200">
              Merci. A letter awaits you.
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
