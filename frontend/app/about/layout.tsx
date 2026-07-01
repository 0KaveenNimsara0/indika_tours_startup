import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Indika Tours",
  description: "Discover our story. Eighteen years, twelve guides, and a belief that the best way to see Sri Lanka is with someone who was born here.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
