import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "WanderLocal — Local-First Travel Discovery",
    template: "%s | WanderLocal",
  },
  description:
    "Discover hidden Himalayan villages, stay with local families, and travel like you belong there. No booking fees. No tourist traps.",
  keywords: [
    "offbeat travel India",
    "hidden Himalayan villages",
    "local travel discovery",
    "Jibhi",
    "Tirthan Valley",
    "Chitkul",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "WanderLocal — Local-First Travel Discovery",
    description: "Discover India's hidden corners. Travel like a local.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
