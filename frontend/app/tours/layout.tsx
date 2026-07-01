import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private Tours | Indika Tours",
  description: "Book customized private tours in Sri Lanka. Experience the beauty and culture of Sri Lanka with our expert local guides.",
};

export default function ToursLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
