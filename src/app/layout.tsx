import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CryptoTicker } from "@/components/layout/ticker";
import { IdentityProvider } from "@/context/identity-context";
import { cn } from "@/lib/utils";

const isDev = process.env.NODE_ENV === 'development';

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
  title: "Market Underworld | Elite Global Trade Network",
  description: "The world's premier secure intelligence node for global knowledge exchange and commodity trade. Verified operators only.",
  openGraph: {
    title: "Market Underworld",
    description: "Secure Trade & Intelligence Node",
    type: "website",
    url: "https://marketunderworld.com",
    images: ["https://picsum.photos/seed/og/1200/630"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Market Underworld",
    description: "The underground marketplace where the world trades.",
  },
  robots: {
    index: true,
    follow: true,
  }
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
