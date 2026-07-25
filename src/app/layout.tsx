import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CommandMenu } from "@/components/command-menu";
import { CursorPet } from "@/components/cursor-pet";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/config/meta";
import { PersonJsonLd } from "@/components/person-json-ld";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: "/assets/ascii-art (1).png",
    apple: "/assets/ascii-art (1).png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans antialiased`}
        suppressHydrationWarning
      >
        <PersonJsonLd />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <TooltipProvider>
            <div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
              {/* Background Grid */}
              <div 
                className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(250,204,21,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(250,204,21,0.15)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(250,204,21,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(250,204,21,0.1)_1px,transparent_1px)] bg-[size:20px_30px]"
                style={{
                  maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)'
                }}
              />
              
              {/* Global Bloom Effect */}
              <div className="pointer-events-none fixed left-1/2 top-1/3 z-0 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/10 blur-[120px]" />
              
              <SiteHeader />
              <main className="page-content flex-1 relative z-10">{children}</main>
              <SiteFooter />
              <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-[60px] bg-gradient-to-t from-background/80 to-transparent [mask-image:linear-gradient(to_top,black_50%,transparent)]" />
              <CommandMenu />
              <CursorPet />
            </div>
            <Analytics />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
