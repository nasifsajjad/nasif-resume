import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nasif Sajjad — Full-Stack AI Developer",
  description: "Portfolio of Nasif Sajjad — 17-year-old student builder and entrepreneur. Shipped 4 full-stack AI applications to production. Seeking AI/Business Internships 2026.",
  keywords: ["Nasif Sajjad", "AI Developer", "Full-Stack", "RAG", "Claude API", "Bahrain"],
  authors: [{ name: "Nasif Sajjad" }],
  openGraph: {
    title: "Nasif Sajjad — Full-Stack AI Developer",
    description: "Shipped 4 AI products to production. Seeking AI/Business Internships 2026.",
    type: "website",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
