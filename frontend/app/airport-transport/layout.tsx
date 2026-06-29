import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Airport Transfers Sri Lanka | Private Airport Pickup & Taxi Service | Indika Tours",
  description: "Book reliable private airport transfers in Sri Lanka. 24/7 pickup from Bandaranaike International Airport (CMB) to Bentota, Galle, Kandy, Ella, Mirissa & more. Safe, comfortable, and affordable.",
};

export default function AirportTransportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
