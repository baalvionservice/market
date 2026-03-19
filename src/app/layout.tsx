import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CryptoTicker } from "@/components/layout/ticker";
import { IdentityProvider } from "@/context/identity-context";
import { cn } from "@/lib/utils";

const isDev = process.env.NODE_ENV === 'development';

// Only load fonts in production to speed up dev environment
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

export const viewport: Viewport = {
  themeColor: "#0B0C0F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // Allow accessibility zooming
};

export const metadata: Metadata = {
  title: {
    default: "Market Underworld | Elite Global Trade Network",
    template: "%s | Market Underworld"
  },
  description: "The world's premier secure intelligence node for global knowledge exchange and commodity trade. Verified operators only.",
  metadataBase: new URL('https://marketunderworld.com'),
  openGraph: {
    title: "Market Underworld",
    description: "Secure Trade & Intelligence Node",
    type: "website",
    url: "https://marketunderworld.com",
    siteName: "Market Underworld",
    images: [
      {
        url: "/og-image.jpg", // Ensure this exists in public/
        width: 1200,
        height: 630,
        alt: "Market Underworld Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Market Underworld",
    description: "The underground marketplace where the world trades.",
    creator: "@marketunderworld",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
          // In development, use system font stack for instant paint
          !isDev ? `${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}` : "font-sans",
          "bg-[#0B0C0F] text-white antialiased min-h-screen flex flex-col"
        )}
        style={isDev ? { fontFamily: 'system-ui, -apple-system, sans-serif' } : {}}
      >
        <IdentityProvider>
          <header>
            <CryptoTicker />
          </header>
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          {/* JSON-LD Structured Data for Global Trade Node */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "Market Underworld",
                "url": "https://marketunderworld.com",
                "logo": "https://marketunderworld.com/logo.png",
                "description": "Premier secure intelligence and trade network.",
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": "https://marketunderworld.com/marketplace?q={search_term_string}",
                  "query-input": "required name=search_term_string"
                }
              }),
            }}
          />
        </IdentityProvider>
      </body>
    </html>
  );
}
