import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LightHeaven — Complete Digital Setup for Cafes & Restaurants",
  description:
    "Websites, WhatsApp automation, bookings and more — all in one place. LightHeaven helps new cafes go fully digital in 7 days.",
  keywords: [
    "cafe website",
    "restaurant digital setup",
    "WhatsApp chatbot",
    "booking system",
    "POS integration",
  ],
  openGraph: {
    title: "LightHeaven — Digital Setup for Cafes & Restaurants",
    description:
      "Websites, WhatsApp automation, bookings and more — all in one place.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
