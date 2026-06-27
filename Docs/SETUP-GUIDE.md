# Indika Tours — Full Project Setup & Deployment Guide

> A complete walkthrough for building and deploying the Indika Tours website as a **fully static site** — no backend, no server, no hosting costs.

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Create the Next.js Project](#2-create-the-nextjs-project)
3. [Install Dependencies](#3-install-dependencies)
4. [Folder Structure](#4-folder-structure)
5. [Configuration Files](#5-configuration-files)
6. [File-by-File Setup](#6-file-by-file-setup)
7. [Moving Sections into Components](#7-moving-sections-into-components)
8. [Moving Data into constants.ts](#8-moving-data-into-constantsts)
9. [Contact Form (No Backend)](#9-contact-form-no-backend)
10. [Build for Static Export](#10-build-for-static-export)
11. [Deploy to Vercel (Free)](#11-deploy-to-vercel-free)
12. [Deploy to Netlify (Alternative)](#12-deploy-to-netlify-alternative)
13. [Deploy to GitHub Pages (Alternative)](#13-deploy-to-github-pages-alternative)
14. [Adding a Custom Domain](#14-adding-a-custom-domain)
15. [Replacing Unsplash Images with Your Own](#15-replacing-unsplash-images-with-your-own)
16. [Common Errors & Fixes](#16-common-errors--fixes)
17. [Future Additions (Still Free)](#17-future-additions-still-free)

---

## 1. Prerequisites

Before you start, make sure these are installed on your computer.

### Check if Node.js is installed
```bash
node -v
```
You need **v18.17 or higher**. If not installed, download from [nodejs.org](https://nodejs.org) — choose the LTS version.

### Check if Git is installed
```bash
git --version
```
If not installed, download from [git-scm.com](https://git-scm.com).

### Check if npm is installed (comes with Node)
```bash
npm -v
```

### Install pnpm (do this once, globally)
```bash
npm install -g pnpm

# Verify pnpm is installed
pnpm -v
```

> ✅ After this, use `pnpm` for everything instead of `npm`. It is faster, saves disk space, and works identically with Next.js and Vercel.

---

## 2. Create the Next.js Project

If you already created your Next.js project, skip to step 3.

```bash
# Create a new Next.js project with TypeScript and Tailwind CSS
pnpm dlx create-next-app@latest indika-tours \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir no \
  --import-alias "@/*"

# Move into the project folder
cd indika-tours
```

When prompted, answer:
- Would you like to use TypeScript? → **Yes**
- Would you like to use ESLint? → **Yes**
- Would you like to use Tailwind CSS? → **Yes**
- Would you like your code inside a `src/` directory? → **No**
- Would you like to use App Router? → **Yes**
- Would you like to use Turbopack? → **No** (keep it simple)
- Would you like to customize the import alias? → **No** (keep `@/*`)

---

## 3. Install Dependencies

```bash
# No extra packages needed for the base site.
# Tailwind CSS and TypeScript are already included by create-next-app.

# Optional: install these if you want form handling later
pnpm add @formspree/react     # for contact form (free tier)
```

---

## 4. Folder Structure

Create the following folder structure inside your project. Create any folders that don't exist yet.

```
indika-tours/
│
├── app/                              ← Next.js App Router pages
│   ├── layout.tsx                    ← root layout (fonts, metadata)
│   ├── page.tsx                      ← home page /
│   ├── globals.css                   ← global CSS + Tailwind directives
│   │
│   ├── destinations/
│   │   └── page.tsx                  ← /destinations
│   ├── packages/
│   │   └── page.tsx                  ← /packages
│   ├── about/
│   │   └── page.tsx                  ← /about
│   ├── blog/
│   │   ├── page.tsx                  ← /blog
│   │   └── [slug]/
│   │       └── page.tsx              ← /blog/ella-travel-guide
│   └── contact/
│       └── page.tsx                  ← /contact
│
├── components/                       ← all reusable components
│   ├── Navbar.tsx                    ← site header (already created)
│   ├── Footer.tsx                    ← site footer (already created)
│   ├── icons.tsx                     ← shared icons + brand colours (already created)
│   │
│   ├── ui/                           ← small reusable UI pieces
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   └── SectionHeading.tsx
│   │
│   └── sections/                     ← full page sections
│       ├── Hero.tsx
│       ├── BookingBar.tsx
│       ├── StatsSection.tsx
│       ├── Destinations.tsx
│       ├── ExperienceTabs.tsx
│       ├── Packages.tsx
│       ├── Gallery.tsx
│       ├── HowItWorks.tsx
│       ├── WhyUs.tsx
│       ├── Testimonials.tsx
│       ├── NewsletterBanner.tsx
│       ├── Contact.tsx
│       └── WhatsAppFloat.tsx
│
├── lib/
│   └── constants.ts                  ← all site data (destinations, packages, etc.)
│
├── public/
│   ├── images/                       ← your own photos go here
│   │   ├── destinations/
│   │   │   ├── sigiriya.jpg
│   │   │   ├── mirissa.jpg
│   │   │   ├── ella.jpg
│   │   │   └── galle.jpg
│   │   ├── packages/
│   │   │   ├── pearl-south.jpg
│   │   │   ├── cultural-triangle.jpg
│   │   │   └── grand-tour.jpg
│   │   └── hero/
│   │       ├── slide-1.jpg
│   │       └── slide-2.jpg
│   ├── logo.svg
│   └── favicon.ico
│
├── next.config.ts                    ← ⚠️ CRITICAL: static export config
├── tailwind.config.ts                ← Tailwind + custom colours
├── tsconfig.json                     ← TypeScript config (untouched)
└── package.json
```

### Create the folders in one command

```bash
mkdir -p app/destinations app/packages app/about app/blog/"[slug]" app/contact
mkdir -p components/ui components/sections
mkdir -p lib
mkdir -p public/images/destinations public/images/packages public/images/hero
```

---

## 5. Configuration Files

### `next.config.ts` — The most important file

This tells Next.js to export a fully static site (plain HTML/CSS/JS) instead of running a Node.js server.

```ts
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",        // Exports to /out folder as static HTML/CSS/JS
  trailingSlash: true,     // /about → /about/index.html (works on all hosts)
  images: {
    unoptimized: true,     // Required: static export can't use Next.js image server
  },
};

export default nextConfig;
```

> ⚠️ **Without `output: "export"` your site will require a Node.js server to run.**
> Adding this one line makes it fully static and free to host anywhere.

---

### `tailwind.config.ts` — Custom brand colours

Replace the default Tailwind config with this to add the Indika Tours colour palette as named classes.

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
        brand: {
          primary:  "#0D6E6E",   // Deep Teal      → bg-brand-primary
          dark:     "#0A4F4F",   // Teal Midnight   → bg-brand-dark
          ink:      "#1A2E2E",   // Teal Ink        → bg-brand-ink (= teal-950)
          mist:     "#A8DADC",   // Aqua Mist       → bg-brand-mist
          haze:     "#CDEDF0",   // Teal Haze       → bg-brand-haze
        },
        sand:  "#F4F1E8",        // Warm Sand       → bg-sand
        coral: {
          DEFAULT: "#E76F51",    // Coral Flame     → bg-coral
          dark:    "#CF5F43",    // Coral Deep      → bg-coral-dark
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans:    ["var(--font-sans)", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};

export default config;
```

---

### `app/globals.css` — Global styles

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Smooth scrolling site-wide */
html {
  scroll-behavior: smooth;
}

/* Custom scrollbar (optional) */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #f4f1e8;
}
::-webkit-scrollbar-thumb {
  background: #0d6e6e;
  border-radius: 3px;
}

/* Respect reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

/* Page animations */
@keyframes kenBurns {
  from { transform: scale(1); }
  to   { transform: scale(1.08); }
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-8px); }
}
```

---

### `app/layout.tsx` — Root layout with fonts and metadata

```tsx
// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indika Tours — Discover Sri Lanka",
  description:
    "Sri Lanka's most trusted boutique travel partner since 2006. Handcrafted journeys across the Cultural Triangle, Southern Coast, Hill Country, and beyond.",
  keywords: [
    "Sri Lanka tours",
    "Sri Lanka travel",
    "Sigiriya",
    "Ella",
    "Mirissa",
    "boutique tours Sri Lanka",
    "Indika Tours",
  ],
  openGraph: {
    title: "Indika Tours — Discover Sri Lanka",
    description: "Handcrafted Sri Lanka journeys. Local expertise. Unforgettable memories.",
    url: "https://www.indika-tours.lk",
    siteName: "Indika Tours",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
```

> ✅ Moving fonts here means they load once for every page — no repeat imports in every component.
> You can now **remove** the `@import url('https://fonts.googleapis.com...')` from the `<style>` tag inside `page.tsx`.

---

## 6. File-by-File Setup

### Place your downloaded files

| Downloaded file | Goes to |
|---|---|
| `page.tsx` | `app/page.tsx` |
| `components/Navbar.tsx` | `components/Navbar.tsx` |
| `components/Footer.tsx` | `components/Footer.tsx` |
| `components/icons.tsx` | `components/icons.tsx` |

### Verify imports in `page.tsx`

The top of `app/page.tsx` should read:

```tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Icons, CORAL, CORAL_DARK, TEAL, SAND } from "@/components/icons";
```

The `@/` alias maps to your project root — this works by default in Next.js.

---

## 7. Moving Sections into Components

Right now all sections (Hero, Destinations, etc.) live in `page.tsx`. As the site grows, move each one into `components/sections/` — one file per section.

### Example: extracting `Hero.tsx`

**Step 1** — Create `components/sections/Hero.tsx`:

```tsx
// components/sections/Hero.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { Icons, CORAL, CORAL_DARK } from "@/components/icons";
import { heroSlides } from "@/lib/constants";   // ← data moved to constants.ts

export default function Hero() {
  // ... paste the Hero function body from page.tsx here ...
}
```

**Step 2** — In `app/page.tsx`, replace the inline function with an import:

```tsx
// Remove:   function Hero() { ... }
// Add at top:
import Hero from "@/components/sections/Hero";
```

**Step 3** — Repeat for every section. The order to extract (easiest first):

```
WhatsAppFloat  → no props, self-contained
StatsSection   → no props
NewsletterBanner → no props
WhyUs          → no props
HowItWorks     → no props
Gallery        → no props (uses galleryImages from constants)
Testimonials   → no props (uses testimonials from constants)
Contact        → no props
BookingBar     → no props
Packages       → uses packages from constants
Destinations   → uses destinationCards from constants
ExperienceTabs → uses experienceTabs from constants
Hero           → uses heroSlides from constants
```

---

## 8. Moving Data into `constants.ts`

All the data arrays (`heroSlides`, `packages`, `destinations`, etc.) should live in one place so you can update content without touching component code.

```ts
// lib/constants.ts

export const BRAND = {
  name:    "Indika Tours",
  phone:   "+94 77 123 4567",
  email:   "hello@indika-tours.lk",
  address: "Colombo 03, Sri Lanka",
  whatsapp: "94771234567",
  regNo:   "TDA-2006-4827",
};

export const heroSlides = [
  {
    location: "Sigiriya",
    region:   "Cultural Triangle",
    image:    "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=1800&q=85",
    tagline:  "Rise above ancient kingdoms.",
  },
  {
    location: "Mirissa",
    region:   "Southern Coast",
    image:    "https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=1800&q=85",
    tagline:  "Where whales meet the horizon.",
  },
  // ... add more slides here
];

export const destinations = [
  {
    name:   "Sigiriya Rock Fortress",
    region: "Cultural Triangle",
    days:   "2 days",
    image:  "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&q=80",
    tag:    "UNESCO Heritage",
    price:  "from $180",
  },
  // ... rest of destinations
];

export const packages = [
  {
    name:       "Pearl of the South",
    days:       7,
    price:      1290,
    badge:      "Most Popular",
    badgeColor: "#E76F51",
    image:      "https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=800&q=80",
    desc:       "The southern coast in full...",
    includes:   [
      "Boutique hotel (7 nights)",
      "Private AC vehicle & driver",
      "All breakfasts + 3 dinners",
      "Whale-watching boat trip",
      "English-speaking guide",
    ],
  },
  // ... rest of packages
];

export const testimonials = [
  {
    name:   "Sarah M.",
    origin: "London, UK",
    avatar: "SM",
    text:   "Indika Tours gave us an authentic Sri Lanka...",
    rating: 5,
  },
  // ... rest of testimonials
];

export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=600&q=80", caption: "Sigiriya at dawn" },
  // ... rest of images
];

export const howItWorks = [
  { num: "01", title: "Tell Us Your Dream",        desc: "Fill our enquiry form or WhatsApp us..." },
  { num: "02", title: "We Build Your Itinerary",   desc: "Within 48 hours our team crafts..." },
  { num: "03", title: "Refine Together",            desc: "We revise until the itinerary is exactly right..." },
  { num: "04", title: "Travel with Confidence",     desc: "Your dedicated guide meets you at the airport..." },
];
```

---

## 9. Contact Form (No Backend)

Since this is a static site, you can't process forms server-side. Use one of these free services that send form submissions straight to your email.

### Option A — Web3Forms (Recommended, completely free)

1. Go to [web3forms.com](https://web3forms.com) and enter your email → get a free access key
2. Replace your contact form with:

```tsx
// components/sections/Contact.tsx (form part only)
"use client";
import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return submitted ? (
    <div className="text-center py-12">
      <p className="text-teal-700 font-semibold text-lg">✅ Message sent!</p>
      <p className="text-teal-600/70 text-sm mt-2">We'll get back to you within 24 hours.</p>
    </div>
  ) : (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={() => setSubmitted(true)}
    >
      {/* Replace with your actual access key from web3forms.com */}
      <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
      <input type="hidden" name="subject" value="New Enquiry — Indika Tours" />
      <input type="hidden" name="redirect" value="false" />

      <input type="text"  name="name"        placeholder="Your name"    required />
      <input type="email" name="email"       placeholder="your@email.com" required />
      <select name="destination">
        <option>Island-Wide Tour</option>
        <option>Cultural Triangle</option>
        <option>Southern Coast</option>
        <option>Hill Country</option>
        <option>Custom</option>
      </select>
      <textarea name="message" placeholder="Tell us about your trip..." required />

      <button type="submit">Send My Enquiry →</button>
    </form>
  );
}
```

### Option B — Formspree (free up to 50 submissions/month)

1. Go to [formspree.io](https://formspree.io) → create a free account → new form → copy the form ID
2. Set your form action to:

```tsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  <input type="text"  name="name"    required />
  <input type="email" name="_replyto" required />
  <textarea name="message" required />
  <button type="submit">Send</button>
</form>
```

### Option C — EmailJS (sends email directly from the browser, no form action needed)

Good for a fully React-controlled form with custom success states:

```bash
pnpm add emailjs-com
```

```tsx
import emailjs from "emailjs-com";

// Sign up at emailjs.com → get Service ID, Template ID, User ID (all free)
emailjs.sendForm(
  "YOUR_SERVICE_ID",
  "YOUR_TEMPLATE_ID",
  formRef.current,
  "YOUR_USER_ID"
);
```

---

## 10. Build for Static Export

Once your site is ready, generate the static files:

```bash
# Make sure you're in the project root
cd indika-tours

# Build and export
pnpm build
```

If successful, you'll see an `/out` folder created containing:
```
out/
├── index.html          ← home page
├── destinations/
│   └── index.html
├── packages/
│   └── index.html
├── about/
│   └── index.html
├── _next/
│   └── static/         ← JS, CSS, fonts
└── images/             ← your public/ files
```

**This `/out` folder is your entire website.** Upload it anywhere.

### Test locally before deploying

```bash
# Serve the /out folder (no install needed — pnpm dlx runs it directly)
pnpm dlx serve out

# Open http://localhost:3000 in your browser
```

---

## 11. Deploy to Vercel (Free — Recommended)

Vercel is made by the Next.js team. It auto-detects Next.js, builds on every push to GitHub, and stays free forever for personal/small projects.

### Step 1 — Push your project to GitHub

```bash
# In your project folder
git init
git add .
git commit -m "Initial commit — Indika Tours"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/indika-tours.git
git branch -M main
git push -u origin main
```

### Step 2 — Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account (free)
2. Click **"Add New Project"**
3. Import your `indika-tours` GitHub repository
4. Vercel auto-detects Next.js — click **"Deploy"**
5. Done. Your site is live at `indika-tours.vercel.app` in about 60 seconds

### Step 3 — Auto-deploys

Every time you push to GitHub, Vercel rebuilds and redeploys automatically. No manual steps needed after the first setup.

```bash
# Make a change, push, and it's live in ~60 seconds
git add .
git commit -m "Update package prices"
git push
```

---

## 12. Deploy to Netlify (Alternative)

### Option A — Drag and drop (no GitHub needed)

1. Run `pnpm build` to generate the `/out` folder
2. Go to [netlify.com](https://netlify.com) → sign up free
3. On the dashboard, drag and drop your `/out` folder onto the page
4. Your site is live immediately at a random `*.netlify.app` URL

### Option B — Connect GitHub (recommended for ongoing updates)

1. Go to [netlify.com](https://netlify.com) → **"Add new site"** → **"Import from Git"**
2. Connect your GitHub account → select `indika-tours`
3. Set build settings:
   - **Build command:** `pnpm build`
   - **Publish directory:** `out`
4. Click **"Deploy site"**

---

## 13. Deploy to GitHub Pages (Alternative)

Add this to your `package.json` scripts:

```json
{
  "scripts": {
    "build": "next build",
    "deploy": "pnpm build && touch out/.nojekyll && gh-pages -d out"
  }
}
```

Then:

```bash
pnpm add -D gh-pages
pnpm deploy
```

Go to your GitHub repo → **Settings** → **Pages** → set source to `gh-pages` branch.

Your site will be at `https://YOUR_USERNAME.github.io/indika-tours/`.

> ⚠️ Add `basePath: "/indika-tours"` to `next.config.ts` if using a subdirectory on GitHub Pages.

---

## 14. Adding a Custom Domain

### On Vercel

1. Go to your project dashboard → **"Settings"** → **"Domains"**
2. Type your domain name (e.g. `indika-tours.lk`) → **"Add"**
3. Vercel shows you two DNS records to add. Go to your domain registrar (the site where you bought the domain)
4. Add the records, wait up to 24 hours for DNS to propagate
5. Vercel automatically issues a free SSL certificate (HTTPS)

### On Netlify

1. Go to **"Site settings"** → **"Domain management"** → **"Add custom domain"**
2. Enter your domain → follow the DNS instructions shown
3. Netlify also issues a free SSL certificate automatically

### Recommended Sri Lanka domain registrars

- [domains.lk](https://www.domains.lk) — for `.lk` domains
- [Namecheap](https://www.namecheap.com) — for `.com` domains (~$10/year)
- [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) — cheapest `.com` at cost price

---

## 15. Replacing Unsplash Images with Your Own

The current site uses Unsplash URLs. Replace them with your own photos for a real business site.

### Step 1 — Add your photos

```
public/
└── images/
    ├── destinations/
    │   ├── sigiriya.jpg        ← ideally 800×600px, under 200KB
    │   ├── mirissa.jpg
    │   ├── ella.jpg
    │   ├── galle.jpg
    │   ├── yala.jpg
    │   └── kitulgala.jpg
    ├── packages/
    │   ├── pearl-south.jpg
    │   ├── cultural-triangle.jpg
    │   └── grand-tour.jpg
    └── hero/
        ├── slide-sigiriya.jpg  ← 1800×1000px, under 500KB for hero slides
        ├── slide-mirissa.jpg
        ├── slide-ella.jpg
        ├── slide-galle.jpg
        └── slide-yala.jpg
```

### Step 2 — Update `lib/constants.ts`

```ts
// Change this:
image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&q=80"

// To this:
image: "/images/destinations/sigiriya.jpg"
```

### Step 3 — Compress images before adding

Large images slow the site down. Compress for free at:
- [squoosh.app](https://squoosh.app) — best quality, browser-based
- [tinypng.com](https://tinypng.com) — drag and drop, simple

**Target sizes:**
- Hero slides: max 500KB each (1800×1000px)
- Destination cards: max 150KB each (800×600px)
- Package thumbnails: max 100KB each (600×400px)

---

## 16. Common Errors & Fixes

### Error: `Error: Image Optimization using Next.js' default loader is not compatible with next export`

**Cause:** You're using `<Image>` from `next/image` without setting `unoptimized: true`.

**Fix:** Add to `next.config.ts`:
```ts
images: { unoptimized: true }
```

Or replace `<Image>` with a regular `<img>` tag in your components.

---

### Error: `useEffect` or `useState` used in a Server Component

**Cause:** A component uses React hooks but doesn't have `"use client"` at the top.

**Fix:** Add `"use client"` as the very first line of any component that uses hooks:
```tsx
"use client";
import { useState } from "react";
```

---

### Error: Build fails with `Dynamic server usage`

**Cause:** Something in your code is using server-only Next.js features incompatible with static export.

**Common culprits and fixes:**
```ts
// ❌ These don't work with static export
import { headers } from "next/headers";
import { cookies } from "next/headers";
export const dynamic = "force-dynamic";

// ✅ Static export is fine with:
export const dynamic = "force-static";   // or just remove the export
```

---

### Error: `Module not found: Can't resolve '@/components/...'`

**Cause:** The `@/` alias isn't configured.

**Fix:** Check `tsconfig.json` has:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

---

### The site builds but pages show a blank white screen

**Cause:** Usually a JavaScript error at runtime.

**Fix:** Open browser DevTools (F12) → Console tab → read the error. Common causes:
- `window is not defined` — you're using `window` inside a component that runs on the server. Wrap it in `useEffect`.
- Missing import — check all imports are correct.

---

### CSS / Tailwind classes not applying

**Cause:** Tailwind's content paths don't cover your file locations.

**Fix:** Check `tailwind.config.ts` content array includes your files:
```ts
content: [
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
],
```

---

## 17. Future Additions (Still Free)

As the business grows, here are zero-cost ways to add more features:

| Feature | Free Tool | Notes |
|---|---|---|
| **Contact form emails** | Web3Forms / Formspree | Submissions sent to your email |
| **Blog / CMS** | Notion + notion-to-md | Write posts in Notion, render on site |
| **Blog / CMS (alternative)** | Contentlayer + MDX files | Write posts as `.mdx` files in the repo |
| **Analytics** | Vercel Analytics (free tier) | See visitor counts, top pages |
| **Analytics (alternative)** | Google Analytics 4 | Full analytics, free forever |
| **WhatsApp chat widget** | WhatsApp Business link | Already in site as floating button |
| **SEO sitemap** | next-sitemap | Auto-generates sitemap.xml on build |
| **Reviews widget** | Google Reviews embed | Embed Google Business reviews |
| **Booking form** | Web3Forms + Google Sheets | Submissions go to a spreadsheet |
| **Live chat** | Tawk.to | Free live chat widget |
| **Maps** | Google Maps embed (free) | Embed a static map iframe |
| **Image gallery** | Cloudinary free tier | 25GB storage, auto-optimises images |

### Add a sitemap (good for Google SEO)

```bash
pnpm add next-sitemap
```

```js
// next-sitemap.config.js
module.exports = {
  siteUrl: "https://www.indika-tours.lk",
  generateRobotsTxt: true,
};
```

```json
// package.json — add to scripts:
"postbuild": "next-sitemap"
```

---

## Quick Reference — Daily Commands

```bash
# Start development server (live preview at localhost:3000)
pnpm dev

# Check for TypeScript errors
pnpm dlx tsc --noEmit

# Build static site (creates /out folder)
pnpm build

# Test the built static site locally
pnpm dlx serve out

# Push changes to GitHub (triggers auto-deploy on Vercel)
git add .
git commit -m "Your change description"
git push
```

---

## Summary Checklist

- [ ] Node.js v18+ installed
- [ ] pnpm installed globally (`npm install -g pnpm`)
- [ ] Project created with `pnpm dlx create-next-app@latest`
- [ ] `output: "export"` added to `next.config.ts`
- [ ] `images: { unoptimized: true }` added to `next.config.ts`
- [ ] Custom colours added to `tailwind.config.ts`
- [ ] `page.tsx` placed in `app/`
- [ ] `Navbar.tsx`, `Footer.tsx`, `icons.tsx` placed in `components/`
- [ ] `app/layout.tsx` updated with fonts and metadata
- [ ] `globals.css` updated with animations
- [ ] Contact form connected to Web3Forms or Formspree
- [ ] `pnpm build` runs without errors
- [ ] `/out` folder generated
- [ ] Pushed to GitHub
- [ ] Connected to Vercel
- [ ] Custom domain added (optional)
- [ ] Own photos replacing Unsplash URLs (optional)

---

*Guide written for Indika Tours — Sri Lanka's boutique travel brand.*
*Stack: Next.js 15 · TypeScript · Tailwind CSS · pnpm · Static Export · Vercel (free)*