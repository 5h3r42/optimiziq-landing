import { Geist, Geist_Mono } from "next/font/google";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OptimizIQ | Automate Smarter with AI",
  description:
    "OptimizIQ helps modern teams unlock intelligent automation with bespoke AI workflows, chatbots, and data insights.",
  keywords: [
    "AI automation agency",
    "workflow automation",
    "AI chatbots",
    "intelligent automation",
    "OptimizIQ",
  ],
  openGraph: {
    title: "OptimizIQ | Automate Smarter with AI",
    description:
      "We partner with ambitious teams to design intelligent automation that scales faster and smarter.",
    siteName: "OptimizIQ",
    images: [
      {
        url: "/opengraph-image.svg",
        width: 1200,
        height: 630,
        alt: "OptimizIQ - Automate Smarter with AI",
        type: "image/svg+xml",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OptimizIQ | Automate Smarter with AI",
    description:
      "Scale operations with AI-first automation, intelligent chatbots, and data insights from OptimizIQ.",
    creator: "@optimiziq",
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-transparent text-white`}
      >
        {children}
      </body>
    </html>
  );
}
