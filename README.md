# Indika Tours Startup

This project is a modern, modular, statically-exported Next.js application using Tailwind CSS v4, built to provide a blazing-fast and easily maintainable landing page for Indika Tours.

## Project Structure Overview

The codebase has been meticulously organized to separate concerns, making it easier to scale, maintain, and update content without touching complex UI logic.

```text
indikatours/
├── app/
│   ├── globals.css         # Tailwind v4 @theme config & custom animations
│   ├── layout.tsx          # Root layout (Google Fonts, Metadata)
│   └── page.tsx            # Main assembly file that imports all section components
│
├── components/
│   ├── icons.tsx           # Shared SVG icons and brand color constants (TEAL, CORAL, etc.)
│   ├── Navbar.tsx          # Top navigation bar
│   ├── Footer.tsx          # Page footer
│   ├── WhatsAppFloat.tsx   # Floating WhatsApp action button
│   │
│   ├── sections/           # Large, distinct sections of the landing page
│   │   ├── BookingBar.tsx
│   │   ├── Contact.tsx     # Contains Web3Forms integration
│   │   ├── Destinations.tsx
│   │   ├── ExperienceTabs.tsx
│   │   ├── Gallery.tsx
│   │   ├── Hero.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── NewsletterBanner.tsx
│   │   ├── Packages.tsx
│   │   ├── StatsSection.tsx
│   │   ├── Testimonials.tsx
│   │   └── WhyUs.tsx
│   │
│   └── ui/                 # Small, reusable, generic UI components
│       ├── Badge.tsx
│       ├── Button.tsx
│       └── SectionHeading.tsx
│
├── lib/
│   ├── constants.ts        # All site data (Packages, Testimonials, Gallery images, etc.)
│   └── utils.ts            # Shared React hooks (useInView, useCountUp)
│
├── next.config.ts          # Configured for static export (output: 'export')
└── package.json            # Project dependencies and scripts
```

---

## Key Concepts

### 1. Data Separation (`lib/constants.ts`)
We have completely separated the **content** from the **UI logic**. If you need to update a tour package's price, add a new testimonial, or change a destination image, you **only** need to edit `lib/constants.ts`. You do not need to touch the React components.

### 2. Modular Sections (`components/sections/`)
The massive monolithic page file was broken down into 11 independent section components. This means:
- You can easily re-order sections in `app/page.tsx`.
- Developers can work on different sections simultaneously without merge conflicts.
- It's much easier to find and fix bugs within a specific visual block.

### 3. Shared UI (`components/ui/`)
Generic elements like buttons, badges, and section headings have been extracted into `components/ui/`. If you decide to change the border radius or hover effect of buttons across the entire site, you only need to change `components/ui/Button.tsx`.

### 4. Styling & Tailwind v4 (`app/globals.css`)
This project leverages the new **Tailwind v4** configuration. 
- There is no `tailwind.config.ts` file. 
- All brand colors (e.g., `--color-teal-950`), custom fonts, and animations are defined directly inside `app/globals.css` using the `@theme` block.

### 5. Static Export (`next.config.ts`)
The project is built to be hosted anywhere for free (GitHub Pages, Vercel, Netlify, S3) without requiring a Node.js server. 
- Running `pnpm build` generates fully static HTML/CSS/JS files inside the `/out` directory.
- `next/image` optimization is intentionally disabled (`unoptimized: true`) to support static HTML exports.

### 6. Contact Form (Web3Forms)
The contact form in `components/sections/Contact.tsx` does not require a backend API. It submits directly to the **Web3Forms API**. 
*Note: Make sure your `access_key` is updated before taking the site live.*

## Running the Project

To run the development server locally:
```bash
pnpm install
pnpm dev
```

To build for production (static export):
```bash
pnpm build
```
This will generate the `/out` folder, which can be deployed to your hosting provider.
