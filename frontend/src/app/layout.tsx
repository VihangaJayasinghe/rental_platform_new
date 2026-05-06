import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "PeerRent - P2P Rental Marketplace",
  description: "Rent everyday items from people in your community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">{`
          (function() {
            try {
              var stored = JSON.parse(localStorage.getItem('peerrent-theme') || '{}');
              var theme = stored.state && stored.state.theme ? stored.state.theme : 'system';
              if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
              } else {
                document.documentElement.classList.remove('dark');
              }
            } catch(e) {}
          })();
        `}</Script>
      </head>
      <body className="min-h-full flex flex-col bg-bg-background text-text-primary dark:bg-[#121212] dark:text-[#F9FAFB] font-sans">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 pb-24 md:pb-0">{children}</main>
          <BottomNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
