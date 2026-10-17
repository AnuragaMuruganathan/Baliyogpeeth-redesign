import type { Metadata } from "next";
import { Delius, Nunito, Unbounded } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import "./globals.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", display: "swap" });
const delius = Delius({ subsets: ["latin"], weight: "400", variable: "--font-delius-face", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.baliyogpeeth.com"),
  title: {
    default: "Yoga Teacher Training in Bali - Bali Yogpeeth",
    template: "%s | Bali Yogpeeth",
  },
  description:
    "Yoga Alliance certified 100, 200, 300 and 500 hour yoga teacher training in Bali at Bali Yogpeeth.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${nunito.variable} ${unbounded.variable} ${delius.variable}`}>
      {/* Bottom padding reserves room for the mobile action bar in FloatingActions */}
      <body className="min-h-dvh pb-[calc(3.75rem+env(safe-area-inset-bottom))] lg:pb-0">
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
