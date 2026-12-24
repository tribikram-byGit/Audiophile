import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Analytics } from "@vercel/analytics/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Audiophile — Stream Popular Radio Stations Worldwide",
  description:
    "Discover and stream popular live radio stations from around the world. Listen to music, news, and talk radio directly in your browser with Audiophile.",
  keywords: [
    "audiophile",
    "live radio",
    "online radio",
    "internet radio",
    "radio stations",
    "music streaming",
    "world radio",
  ],
  openGraph: {
    title: "Audiophile — Stream Popular Radio Stations Worldwide",
    description:
      "Discover and stream popular live radio stations from around the world directly in your browser.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audiophile — Stream Popular Radio Stations Worldwide",
    description:
      "Discover and stream popular live radio stations from around the world directly in your browser.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        {children}
        <Footer/>
        <Analytics/>
      </body>
    </html>
  );
}
