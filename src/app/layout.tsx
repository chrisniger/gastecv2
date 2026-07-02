import type { Metadata } from "next";
import { Space_Grotesk, Inter, Orbitron } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gastec Group of Companies | Energy, AI & Engineering Excellence",
  description:
    "Gastec delivers intelligent solutions across Oil & Gas, Energy, Mining, Marine, Environmental and Industrial sectors by combining engineering excellence with Artificial Intelligence, digital transformation and next-generation technologies.",
  keywords: [
    "Gastec",
    "Energy",
    "AI",
    "Oil & Gas",
    "Engineering",
    "Mining",
    "Marine",
    "Innovation",
    "Digital Transformation",
  ],
  openGraph: {
    title: "Gastec Group of Companies | Energy, AI & Engineering Excellence",
    description:
      "Powering the Future of Energy through Artificial Intelligence, Engineering & Innovation.",
    type: "website",
    locale: "en_US",
    siteName: "Gastec Group of Companies",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gastec Group of Companies",
    description:
      "Powering the Future of Energy through Artificial Intelligence, Engineering & Innovation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${orbitron.variable}`}
    >
      <body className="min-h-screen bg-[#050505] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
