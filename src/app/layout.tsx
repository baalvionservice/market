import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CryptoTicker } from "@/components/layout/ticker";
import { IdentityProvider } from "@/context/identity-context";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Market Underworld | The underground marketplace where the world trades.",
  description: "A secure intelligence network for global knowledge exchange and trade.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-[#0B0C0F] text-white antialiased`}>
        <IdentityProvider>
          <CryptoTicker />
          {children}
        </IdentityProvider>
      </body>
    </html>
  );
}
