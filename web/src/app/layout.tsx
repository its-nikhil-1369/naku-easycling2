import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { LoadingScreen } from '@/components/ui/LoadingScreen';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NAKU Easy Cleaning Solution Services | Professional Cleaning for Businesses",
  description: "Leading provider of professional cleaning workers, premium equipment, and state-of-the-art machines for businesses. Trusted by the biggest companies.",
  keywords: "cleaning services, professional cleaners, cleaning equipment, cleaning machines, business cleaning",
  openGraph: {
    title: "NAKU Easy Cleaning Solution Services",
    description: "Professional cleaning solutions for businesses",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 text-gray-900 antialiased`}>
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
