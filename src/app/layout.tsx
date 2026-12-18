import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Manrope, Michroma } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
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
    default: "Oorja — Electrical & Electronics Engineering Club | BIT Mesra Patna",
    template: "%s | Oorja · BIT Mesra Patna",
  },
  description:
    "Official digital headquarters of Oorja Electrical Engineering Society and SPARK at BIT Mesra Off-Campus Patna. Three-phase power systems, EV wireless charging, embedded HIL control, solar MPPT, and hands-on student hardware builds.",
  keywords: [
    "Oorja Club",
    "BIT Mesra Patna",
    "BIT Patna EEE",
    "Electrical and Electronics Engineering",
    "SPARK BIT Patna",
    "Power Electronics",
    "EV Wireless Charging",
    "Oorja Hardware Tracks",
  ],
  openGraph: {
    title: "Oorja — Electrical & Electronics Engineering Club | BIT Mesra Patna",
    description:
      "Power · Innovate · Drive. PortalGL-inspired scroll-synchronized 3D electrical club hub for BIT Patna EEE.",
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-phase-r focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-photon"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="relative flex-1 min-w-0 overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
