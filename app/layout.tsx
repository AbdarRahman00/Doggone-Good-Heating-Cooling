import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { generateLocalSEO, getLocalBusinessSchema } from "@/lib/seo";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = generateLocalSEO({
  title: "Fast, Reliable HVAC Repair in Baton Rouge | 24/7 Service",
  description: "Doggone Good Heating & Cooling is Baton Rouge's most dependable local HVAC emergency response team. Fast AC repair, furnace tuning, and systems installations with 4.9★ reputation.",
  path: "/"
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = getLocalBusinessSchema();

  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        {/* Injecting Local Business JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={schema}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased text-slate-800 bg-slate-50/50">
        <Navbar />
        
        <main className="flex-grow">
          {children}
        </main>
        
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
