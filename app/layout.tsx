import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://aryan-arora-dev.vercel.app";

export const metadata: Metadata = {
  title: "Aryan Arora | Software Engineer — Flutter & Full-Stack Developer",
  description:
    "Aryan Arora is a Software Engineer in Jaipur, India with 3 years of experience building Flutter mobile applications, Python FastAPI backends, React/Next.js web platforms, and AI-powered products.",
  metadataBase: new URL(siteUrl),
  keywords: [
    "Aryan Arora",
    "Software Engineer",
    "Flutter Developer",
    "Flutter Developer in Jaipur",
    "Full Stack Developer",
    "Python FastAPI Developer",
    "React Next.js Developer",
    "Mobile Application Developer",
    "AI Engineering",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Aryan Arora | Software Engineer — Flutter & Full-Stack Developer",
    description:
      "Building digital products from mobile to backend: cross-platform Flutter apps, FastAPI APIs, Next.js web platforms, and AI-enabled systems.",
    siteName: "Aryan Arora Portfolio",
    type: "website",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Arora | Software Engineer — Flutter & Full-Stack Developer",
    description:
      "3 years of experience building Flutter mobile apps, Python FastAPI backends, Next.js platforms, and AI-powered products.",
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col bg-[#0B0C0F] text-[#F3F4F6] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Aryan Arora",
              url: siteUrl,
              jobTitle: "Software Engineer | Flutter & Full-Stack Developer",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Jaipur",
                addressRegion: "Rajasthan",
                addressCountry: "IN",
              },
              email: "mailto:aroraaryan512@gmail.com",
              sameAs: [
                "https://github.com/AryanArora512",
                "https://www.linkedin.com/in/aryan-arora-4615b21ab/",
              ],
            }),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
