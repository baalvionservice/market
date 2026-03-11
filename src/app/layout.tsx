import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/language-context";
import { NotificationProvider } from "@/context/notification-context";
import { ToastContainer } from "@/components/notifications/toast-container";
import { GlobalSearch } from "@/components/layout/global-search";
import { CryptoTicker } from "@/components/layout/ticker";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Market Underworld Forum | Global Intelligence",
  description: "A hidden network for market knowledge and elite exchange.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-background text-foreground antialiased`}>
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
