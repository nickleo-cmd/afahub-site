import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";
const interFont = Inter({
  variable: "--inter-font",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata:Metadata = {
  title: 'African Agro Hub | High-quality Agro Products with Traceability and Trust',
  description:
    'African Agro Hub connects African farmlands to international buyers with high-quality agro products powered by technology, traceability, and trust.',
  keywords: [
    'African Agro Hub',
    'Agro Products Africa',
    'Traceable Agro Exports',
    'Agricultural Technology',
    'African Farmers',
    'Agro Trade',
    'Farm to Market Africa',
    'Agro supply chain'
  ],
  authors: [{ name: 'African Agro Hub Team', url: 'https://www.africanagrohub.com' }],
  creator: 'African Agro Hub',
  metadataBase: new URL('https://www.africanagrohub.com'),
  openGraph: {
    title: 'African Agro Hub | Connecting African Farms to the World',
    description:
      'From the heart of African farmlands to global markets, AFA Hub delivers traceable agro products with innovation and integrity.',
    url: 'https://www.africanagrohub.com',
    siteName: 'African Agro Hub',
    images: [
      {
        url: '/og-image.png', // Replace with your real image URL
        width: 1200,
        height: 630,
        alt: 'African businessman in farmland - AFA Hub',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'African Agro Hub | Traceable Agro Products for Global Trade',
    description:
      'Empowering African farmers and agribusinesses with traceable, high-quality products. Built on trust, tech, and transformation.',
    images: ['/og-image.png'], // Replace with your OG image
    creator: '@AFAHub', // Replace with your Twitter handle if available
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="scroll-smooth" lang="en">
      <body
        className={cn(
          interFont.className,
          interFont.variable,
          geistMono.variable,
          "antialiased"
        )}
      >
        {children}
      </body>
    </html>
  );
}
