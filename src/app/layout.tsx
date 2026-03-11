import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/language-context";
import { NotificationProvider } from "@/context/notification-context";
import { ToastContainer } from "@/components/notifications/toast-container";
import { GlobalSearch } from "@/components/layout/global-search";
import { CryptoTicker } from "@/components/layout/ticker";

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
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-[hsl(var(--bg-base))] text-[hsl(var(--text-primary))] antialiased`}>
        <LanguageProvider>
          <NotificationProvider>
            <CryptoTicker />
            {children}
            <ToastContainer />
            <GlobalSearch />
          </NotificationProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
