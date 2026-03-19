import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CryptoTicker } from "@/components/layout/ticker";
import { IdentityProvider } from "@/context/identity-context";
import { cn } from "@/lib/utils";

const isDev = process.env.NODE_ENV === 'development';

// Load fonts with display swap for better perceived performance
// In dev, we can potentially skip these and use system fonts if speed is the absolute priority
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-space",
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: 'swap',
});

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
      <body 
        className={cn(
          // In dev, we fallback to system fonts immediately to avoid any render blocking
          !isDev ? `${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}` : "",
          "font-sans bg-[#0B0C0F] text-white antialiased"
        )}
        style={isDev ? { fontFamily: 'system-ui, -apple-system, sans-serif' } : {}}
      >
        <IdentityProvider>
          <CryptoTicker />
          {children}
        </IdentityProvider>
      </body>
    </html>
  );
}
