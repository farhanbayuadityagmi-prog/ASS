"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

type Product = {
  id: string;
  name: string;
  family: string;
  notes: string;
  price: string;
  volume: string;
  image: string;
  accent: string;
};

const PRODUCTS: Product[] = [
  {
    id: "01",
    name: "Oud Royale",
    family: "Oriental · Woody",
    notes: "Laotian Oud · Saffron · Bulgarian Rose",
    price: "€ 420",
    volume: "100 ML",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1600&auto=format&fit=crop",
    accent: "from-amber-900/40 to-noir-950",
  },
  {
    id: "02",
    name: "Jasmin de Nuit",
    family: "Floral · Sensual",
    notes: "Grandiflorum Jasmine · Tuberose · White Musk",
    price: "€ 380",
    volume: "100 ML",
    image:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?q=80&w=1600&auto=format&fit=crop",
    accent: "from-rose-950/40 to-noir-950",
  },
  {
    id: "03",
    name: "Cuir Noir",
    family: "Leather · Smoky",
    notes: "Russian Leather · Birch Tar · Vetiver",
    price: "€ 440",
    volume: "100 ML",
    image:
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?q=80&w=1600&auto=format&fit=crop",
    accent: "from-stone-900/40 to-noir-950",
  },
  {
    id: "04",
    name: "Ambre Privé",
    family: "Amber · Resinous",
    notes: "Labdanum · Benzoin · Vanilla Absolute",
    price: "€ 360",
    volume: "100 ML",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1600&auto=format&fit=crop",
    accent: "from-orange-950/40 to-noir-950",
  },
  {
    id: "05",
    name: "Iris Pallida",
    family: "Powdery · Chypre",
    notes: "Florentine Iris · Violet · Oakmoss",
    price: "€ 495",
    volume: "100 ML",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1600&auto=format&fit=crop",
    accent: "from-violet-950/40 to-noir-950",
  },
  {
    id: "06",
    name: "Encens Sacré",
    family: "Incense · Meditative",
    notes: "Olibanum · Myrrh · Sandalwood Mysore",
    price: "€ 410",
    volume: "100 ML",
    image:
      "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?q=80&w=1600&auto=format&fit=crop",
    accent: "from-emerald-950/40 to-noir-950",
  },
];

export default function Collection() {
  return (
    <section
      id="collection"
      className="relative py-28 md:py-40 px-6 md:px-10 bg-noir-950"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20">
          <div>
            <div className="text-[10px] tracking-luxe text-gold-300 mb-4">
              02 · THE COLLECTION
            </div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-ivory text-balance">
              Les Parfums <span className="italic text-gold-200">rares</span>
            </h2>
          </div>
          <p className="max-w-sm font-serif text-ivory/60 leading-relaxed">
            Six compositions, each a meditation on a single rare material.
            Blended in Grasse, aged for twelve months, bottled by hand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <a href="#" className="btn-luxe">
            View the entire atelier
            <span className="block w-10 h-[1px] bg-current" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [hover, setHover] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group"
      data-cursor="hover"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-noir-800">
        <motion.div
          animate={{ scale: hover ? 1.08 : 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>

        <div
          className={`absolute inset-0 bg-gradient-to-t ${product.accent} opacity-60`}
        />

        {/* Top overlay */}
        <div className="absolute top-5 left-5 right-5 flex items-start justify-between text-[10px] tracking-luxe text-ivory/70">
          <span>№ {product.id}</span>
          <span>{product.volume}</span>
        </div>

        {/* Hover reveal */}
        <motion.div
          animate={{ y: hover ? 0 : 20, opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-5 left-5 right-5 backdrop-blur-md bg-noir-950/40 border border-ivory/10 p-4"
        >
          <div className="text-[10px] tracking-luxe text-gold-300 mb-2">
            NOTES
          </div>
          <p className="font-serif text-sm text-ivory/90 leading-snug">
            {product.notes}
          </p>
        </motion.div>

        <div className="absolute inset-0 ring-1 ring-inset ring-ivory/5 group-hover:ring-gold-400/30 transition-colors duration-700 pointer-events-none" />
      </div>

      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-light text-ivory leading-none">
            {product.name}
          </h3>
          <div className="mt-2 text-[10px] tracking-luxe text-ivory/50">
            {product.family}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-serif text-gold-300 text-lg">{product.price}</div>
          <button className="mt-2 text-[10px] tracking-luxe text-ivory/60 hover:text-gold-300 transition">
            ADD TO CART ↗
          </button>
        </div>
      </div>
    </motion.article>
  );
}
