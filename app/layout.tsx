import type { Metadata } from "next";
import { Literata, Inter } from "next/font/google";
import "./globals.css";

const literata = Literata({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PinDrop — Curate trips, one pin at a time",
  description:
    "A visual bookmarking app for travelers that saves a location with a photo, note, and tag — then maps them all beautifully.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${literata.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}