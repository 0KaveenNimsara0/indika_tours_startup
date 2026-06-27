# Indika Tours — Colour Palette & Design Tokens

A teal-anchored palette designed for warmth, trust, and the lush tropical identity of Sri Lanka. Every colour has a deliberate role — this document explains what each one is for and how to use it correctly in Tailwind CSS and inline styles.

---

## Colour Palette Overview

| Role | Name | Hex | Tailwind Equivalent |
|---|---|---|---|
| Primary | Deep Teal | `#0D6E6E` | `teal-700` (approx.) |
| Primary Dark | Teal Midnight | `#0A4F4F` | `teal-900` (approx.) |
| Primary Darkest | Teal Ink | `#1A2E2E` | `teal-950` |
| Accent Light | Aqua Mist | `#A8DADC` | `teal-200` |
| Accent Subtle | Teal Haze | `#CDEDF0` | `teal-100` |
| Surface | Warm Sand | `#F4F1E8` | *(custom — use inline style)* |
| CTA | Coral Flame | `#E76F51` | *(custom — use inline style)* |
| CTA Hover | Coral Deep | `#CF5F43` | *(custom — use inline style)* |
| Text Primary | Teal Charcoal | `#1A2E2E` | `teal-950` |
| Text Secondary | Muted Teal | `#4A7A7A` | `teal-700` (approx.) |
| White | Pure White | `#FFFFFF` | `white` |

---

## Colour Roles Explained

### 🟦 Primary — Deep Teal `#0D6E6E`

The brand's dominant colour. Use it for:
- Section backgrounds (e.g. the booking bar, testimonial strip)
- Primary buttons (when not using Coral)
- Logo backgrounds, active nav indicators
- Icon fills and decorative accents

```tsx
// Section background (inline — not in default Tailwind scale)
<section style={{ backgroundColor: "#0D6E6E" }}>

// Or use Tailwind's closest built-in
<div className="bg-teal-700">
```

---

### 🟦 Primary Dark — Teal Midnight `#0A4F4F`

Use for hover states of teal buttons, borders, and dark card overlays.

```tsx
<button className="bg-teal-700 hover:bg-teal-900 text-white">
  Book Now
</button>
```

---

### ⬛ Primary Darkest — Teal Ink `#1A2E2E` / Tailwind: `teal-950`

The deepest dark in the palette. Use for:
- Navigation background (on scroll)
- Footer background
- Overlay gradients on hero images
- Dark card surfaces

```tsx
<nav className="bg-teal-950">
<footer className="bg-teal-950">

// Overlay gradient
<div className="absolute inset-0 bg-gradient-to-t from-teal-950/85 to-transparent">
```

---

### 🩵 Accent Light — Aqua Mist `#A8DADC` / Tailwind: `teal-200`

For decorative highlights, icon strokes, secondary labels, and light badges.

```tsx
<span className="text-teal-200">Scroll</span>
<div className="border border-teal-200 rounded-full px-4">Tag</div>
```

---

### 🩵 Accent Subtle — Teal Haze `#CDEDF0` / Tailwind: `teal-100`

For borders on white cards, very subtle backgrounds, and dividers.

```tsx
<div className="border border-teal-100 rounded-2xl bg-white shadow-sm">
```

---

### 🟡 Surface — Warm Sand `#F4F1E8`

A warm off-white — used as the background for alternating sections (e.g. "Why Us"). It creates warmth and contrast without resorting to plain grey.

> ⚠️ This is a **custom colour** not in Tailwind's default scale. Always use `style={{ backgroundColor: "#F4F1E8" }}`.

```tsx
<section style={{ backgroundColor: "#F4F1E8" }}>
  {/* "Why Us" section, alternating content sections */}
</section>
```

To use it site-wide via Tailwind, extend your config (see below).

---

### 🟠 CTA — Coral Flame `#E76F51` & Coral Deep `#CF5F43`

The call-to-action colour. It contrasts sharply against teal, drawing the eye to booking buttons, key links, and primary actions.

> ⚠️ Also a **custom colour** — use inline `style` or extend Tailwind config.

```tsx
// Button (inline style with hover)
<button
  style={{ backgroundColor: "#E76F51" }}
  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#CF5F43")}
  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#E76F51")}
  className="text-white font-semibold px-6 py-3 rounded-full"
>
  Plan My Trip
</button>
```

---

## Extending Tailwind Config (Recommended)

To use custom colours as Tailwind classes (`bg-sand`, `bg-coral`, etc.), update your `tailwind.config.ts`:

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Teal (supplements Tailwind's built-in teal scale)
        brand: {
          primary: "#0D6E6E",      // bg-brand-primary
          dark:    "#0A4F4F",      // bg-brand-dark
          ink:     "#1A2E2E",      // bg-brand-ink
          mist:    "#A8DADC",      // bg-brand-mist
          haze:    "#CDEDF0",      // bg-brand-haze
        },
        // Surface
        sand:   "#F4F1E8",         // bg-sand
        // CTA
        coral: {
          DEFAULT: "#E76F51",      // bg-coral
          hover:   "#CF5F43",      // bg-coral-hover
        },
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans:    ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};

export default config;
```

Once extended, you can write:

```tsx
<section className="bg-sand">
<button className="bg-coral hover:bg-coral-hover text-white">
<div className="bg-brand-primary text-white">
```

---

## Typography Fonts

The design uses two Google Fonts. Add them to your `app/layout.tsx`:

```tsx
// app/layout.tsx
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
```

And in `tailwind.config.ts`, map the CSS variables:

```ts
fontFamily: {
  display: ["var(--font-display)", "Georgia", "serif"],
  sans:    ["var(--font-sans)", "ui-sans-serif", "system-ui"],
},
```

Usage:

```tsx
<h1 className="font-display text-5xl font-bold">The Island Awaits</h1>
<p className="font-sans text-base">Discover Sri Lanka...</p>
```

---

## Colour Pairing Rules

Follow these pairings for consistent, accessible design:

| Background | Foreground text | Use case |
|---|---|---|
| `#0D6E6E` (Deep Teal) | `white`, `teal-100` | Booking bar, testimonial section |
| `#1A2E2E` (Teal Ink) | `white`, `teal-300` | Navbar, footer, dark overlays |
| `#F4F1E8` (Warm Sand) | `teal-950`, `teal-700` | Alternating content sections |
| `white` | `teal-950`, `teal-700` | Cards, forms, detail views |
| `#E76F51` (Coral) | `white` | Buttons, badges, key CTAs only |

---

## Opacity Utilities (Tailwind)

Use Tailwind's opacity modifier for overlay tints, muted text, and borders:

```tsx
// Muted text
<p className="text-teal-100/80">   {/* 80% opacity teal-100 */}

// Subtle background
<div className="bg-teal-800/50">   {/* 50% opacity teal-800 */}

// Light border
<div className="border border-teal-600/40">

// Gradient overlay
<div className="bg-gradient-to-r from-teal-950/90 via-teal-900/70 to-teal-950/50">
```

---

## Quick Reference — Common Patterns

### Section with Sand background
```tsx
<section style={{ backgroundColor: "#F4F1E8" }} className="py-24 px-6">
```

### Section with Primary Teal background
```tsx
<section style={{ backgroundColor: "#0D6E6E" }} className="py-24 px-6">
```

### Primary CTA Button
```tsx
<button
  style={{ backgroundColor: "#E76F51" }}
  onMouseEnter={e => e.currentTarget.style.backgroundColor = "#CF5F43"}
  onMouseLeave={e => e.currentTarget.style.backgroundColor = "#E76F51"}
  className="text-white font-semibold px-7 py-3.5 rounded-full text-sm"
>
  Book Now
</button>
```

### Ghost / Outline Button (on dark background)
```tsx
<a className="text-white font-semibold px-7 py-3.5 rounded-full text-sm border border-white/30 hover:bg-white/10 transition-colors">
  Learn More
</a>
```

### Teal Card on White
```tsx
<div className="bg-white rounded-2xl p-8 shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
  <div className="text-teal-600 mb-5">{/* icon */}</div>
  <h3 className="font-display text-xl font-bold text-teal-950">Title</h3>
  <p className="text-teal-700/60 text-sm leading-relaxed">Description</p>
</div>
```

### Badge / Tag
```tsx
<span className="text-xs font-semibold text-white bg-teal-600/80 backdrop-blur-sm px-3 py-1 rounded-full">
  UNESCO Heritage
</span>
```

---

*Palette designed for Indika Tours — Sri Lanka's boutique travel brand. Maintain these token roles consistently to preserve visual coherence across all pages.*
