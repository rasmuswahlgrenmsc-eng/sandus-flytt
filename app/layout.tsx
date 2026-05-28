import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Chatbot from "@/components/Chatbot";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sandus Flytt – Professionell Flyttfirma & Flytthjälp i Skåne",
  description: "Sandus Flytt är din pålitliga flyttfirma i Lund, Malmö och Skåne. Vi erbjuder trygg flytthjälp, dödsbotömning, bärhjälp, montering samt flyttstädning med RUT-avdrag.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sv"
      className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-cream-base text-charcoal-dark antialiased">
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
