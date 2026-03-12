import type { Metadata } from "next";
import { Caprasimo, Outfit, Figtree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fontDisplay = Caprasimo({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-display",
});
const fontHeading = Outfit({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
});
const fontBody = Outfit({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});
const fontLabel = Figtree({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-label",
});

export const metadata: Metadata = {
  title: "Le Shopayado — Atelier & galerie d'art, estampes, Lyon Croix-Rousse",
  description: "Galerie et atelier Le Shopayado à Lyon. Estampes artisanales, jolis dessins, taxidermiste de chimères. 63 montée de la Grande Côte.",
  keywords: ["galerie art Lyon", "Le Shopayado", "estampes", "Croix-Rousse", "Lyon"],
  openGraph: { images: ["/images/hero.png"] },
  robots: "index, follow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${fontDisplay.variable} ${fontHeading.variable} ${fontBody.variable} ${fontLabel.variable}`}>
      <body className="antialiased bg-background text-body">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
