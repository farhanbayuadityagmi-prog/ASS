# MAISON NOIR — Haute Parfumerie

> **Quiet luxury. Timeless craft.**
> A premium luxury brand landing page · Next.js 14 · TypeScript · Tailwind · Framer Motion · Lenis · GSAP

---

## Preview

```bash
npm install
npm run dev
# → open http://localhost:3000
```

## Build for production

```bash
npm run build
npm run start
```

---

## What's inside

| Section | File | Notes |
|---|---|---|
| **Loader** | `components/Loader.tsx` | Progress bar with est. date · reveal curtain on exit |
| **Custom Cursor** | `components/CustomCursor.tsx` | Dual-ring cursor, `mix-blend-difference`, hover scale |
| **Smooth Scroll** | `components/SmoothScroll.tsx` | Lenis cinematic scroll |
| **Navigation** | `components/Navigation.tsx` | Glass on scroll · full-screen menu with clip-path reveal |
| **Hero** | `components/Hero.tsx` | Video background · letter reveal · parallax · marquee |
| **Manifesto** | `components/Manifesto.tsx` | Word-by-word scroll reveal |
| **Collection** | `components/Collection.tsx` | 6 product cards · hover zoom · accent gradient per product |
| **Craftsmanship** | `components/Craftsmanship.tsx` | Split-screen parallax with step list |
| **Heritage** | `components/Heritage.tsx` | Alternating timeline · 5 milestones |
| **Newsletter** | `components/Newsletter.tsx` | Minimal email capture with success state |
| **Footer** | `components/Footer.tsx` | Giant wordmark · 4 ateliers · link columns |

---

## Design tokens

- **Colors:** `noir-950` `#0A0908` · `gold-300/400` `#D4B878/#C9A866` · `ivory` `#F5F1E8`
- **Fonts:** Fraunces (display) · Cormorant Garamond (serif italic) · Inter (UI)
- **Luxe details:** film grain overlay · shimmer lines · gold gradient text · `btn-luxe` with slide-in fill

---

## Customize for your brand

1. **Brand name** → search & replace `MAISON NOIR` in all `.tsx` files
2. **Products** → edit `PRODUCTS` array in `components/Collection.tsx`
3. **Timeline** → edit `MILESTONES` in `components/Heritage.tsx`
4. **Colors** → edit `tailwind.config.ts` under `theme.extend.colors`
5. **Hero video** → swap `src` in `components/Hero.tsx`

---

Built with obsession. `AMDG`.
