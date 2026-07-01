import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Destinations | Indika Tours",
  description: "Explore the beautiful destinations in Sri Lanka with Indika Tours. Discover beaches, cultural sites, and wildlife parks.",
};

export default function DestinationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
