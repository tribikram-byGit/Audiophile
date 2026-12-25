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
  metadataBase: new URL("https://drawsoundly.space"),
  title: "Online Radio | Free Online Music Streaming - Audiophile",
  description:
    "Listen to online radio free with Audiophile. Stream free online music including jazz, country, rock, pop, EDM, and more from France, India, and worldwide. Enjoy music streaming free without registration.",
  keywords: [
    "online radio",
    "online music",
    "free online music",
    "online radio free",
    "music streaming free",
    "free music",
    "free music jazz",
    "free music country",
    "free music france",
    "free music india",
    "free music edm",
    "free music rock",
    "free music pop",
  ],
  openGraph: {
    title: "Online Radio | Free Online Music Streaming - Audiophile",
    description:
      "Listen to online radio free with Audiophile. Stream free online music including jazz, country, rock, pop, EDM, and more from France, India, and worldwide.",
    type: "website",
    url: "https://drawsoundly.space",
    siteName: "Audiophile",
    locale: "en_US",
    images: [
      {
        url: "/audio_icon.svg",
        width: 600,
        height: 600,
        alt: "Audiophile Online Radio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Radio | Free Online Music Streaming - Audiophile",
    description:
      "Listen to online radio free with Audiophile. Stream free online music including jazz, country, rock, pop, EDM, and more from France, India, and worldwide.",
    images: ["/audio_icon.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/audio_icon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: [{ url: "/audio_icon.svg" }],
    other: [{ rel: "shortcut icon", url: "/audio_icon.svg" }],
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
