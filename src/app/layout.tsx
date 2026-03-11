
import type {Metadata} from 'next';
import './globals.css';
import { CryptoTicker } from "@/components/layout/ticker";
import { ReadingProgressBar } from "@/components/layout/reading-progress";
import { GlobalSearch } from "@/components/layout/global-search";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/context/language-context";
import { NotificationProvider } from "@/context/notification-context";
import { ToastContainer } from "@/components/notifications/toast-container";

export const metadata: Metadata = {
  title: 'NEXUS | The Global Learning Ecosystem',
  description: 'Global EdTech and Marketplace Platform - Learn. Trade. Connect.',
  viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-[#0A0A0F] text-[#A0A0B8] selection:bg-[#6C63FF]/30 overflow-x-hidden min-h-screen">
        <LanguageProvider>
          <NotificationProvider>
            <CryptoTicker />
            <ReadingProgressBar />
            <GlobalSearch />
            <ToastContainer />
            
            <div className="relative z-10">
              {children}
            </div>

            <Toaster />
          </NotificationProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
