import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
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
  icons: {
    icon: "/favicon.svg",
    apple: "/logo.jpeg",
  },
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
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
