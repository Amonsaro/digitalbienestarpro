
import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "./globals.css";

const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pacifico',
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Digital Bienestar Pro - Tecnología, Productividad y Finanzas",
  description: "Contenido evergreen sobre bienestar digital, tecnología y finanzas personales. Tu guía definitiva para dominar el futuro digital con artículos especializados sobre productividad, criptomonedas e innovación tecnológica.",
  keywords: ["tecnología", "productividad", "bienestar digital", "finanzas personales", "criptomonedas", "blockchain", "inteligencia artificial"],
  authors: [{ name: "Digital Bienestar Pro" }],
  creator: "Digital Bienestar Pro",
  publisher: "Digital Bienestar Pro",
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://digitalbienestarpro.com',
    siteName: 'Digital Bienestar Pro',
    title: 'Digital Bienestar Pro - Tecnología, Productividad y Finanzas',
    description: 'Contenido evergreen sobre bienestar digital, tecnología y finanzas personales. Tu guía definitiva para dominar el futuro digital.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Digital Bienestar Pro - Tecnología y Finanzas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Bienestar Pro - Tecnología, Productividad y Finanzas',
    description: 'Contenido evergreen sobre bienestar digital, tecnología y finanzas personales.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code-here',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning={true}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://digitalbienestarpro.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
