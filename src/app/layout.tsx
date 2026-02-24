import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jungletic — Adventures in Costa Rica",
  description:
    "Discover Costa Rica with Jungletic. Premium rentals, unforgettable tours, and curated experiences in the heart of the tropics.",
  keywords: [
    "Costa Rica",
    "tours",
    "rentals",
    "adventures",
    "travel",
    "Jungletic",
    "tropical",
    "vacation",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
