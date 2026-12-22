import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Manrope, Michroma } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgressBar } from "@/components/motion/MotionPrimitives";
import { ClubDataProvider } from "@/context/ClubDataContext";
import { CLUB_CONFIG } from "@/config/club";

const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-michroma",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#001840",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Oorja — BIT Mesra Patna | Events & Club Showcase",
    template: "%s | Oorja · BIT Mesra Patna",
  },
  description:
    "Official showcase and event announcement hub for Oorja & SPARK at BIT Mesra Off-Campus Patna — flagship innovation fests, creative builds, and campus spotlights.",
  keywords: [
    "Oorja Club",
    "BIT Mesra Patna",
    "SPARK BIT Patna",
    "Oorja Events",
    "Campus Innovation Showcase",
  ],
  openGraph: {
    title: "Oorja — BIT Mesra Patna | Events & Club Showcase",
    description:
      "Power · Innovate · Drive. Interactive 3D showcase, events, and SPARK spotlight for BIT Mesra Patna.",
    type: "website",
    locale: "en_IN",
    siteName: CLUB_CONFIG.formalName,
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
      className={`${michroma.variable} ${archivo.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-studio text-navy antialiased flex flex-col">
        <ClubDataProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-phase-r focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-photon"
          >
            Skip to main content
          </a>
          <ScrollProgressBar />
          <Navbar />
          <main id="main-content" className="relative flex-1 min-w-0 overflow-x-clip">
            {children}
          </main>
          <Footer />
        </ClubDataProvider>
      </body>
    </html>
  );
}
