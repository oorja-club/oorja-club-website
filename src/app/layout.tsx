import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Manrope, Michroma } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CAMPUS_PROFILE } from "@/data/campus";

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
    "Official digital headquarters of Oorja Electrical Engineering Society and SPARK at BIT Mesra Off-Campus Patna. Power systems, EV wireless charging, dSPACE HIL control, solar MPPT, and the 168-credit NEP-2020 EEE hub.",
  keywords: [
    "Oorja Club",
    "BIT Mesra Patna",
    "BIT Patna EEE",
    "Electrical and Electronics Engineering",
    "SPARK BIT Patna",
    "dSPACE DS1104",
    "EV Wireless Charging",
    "NEP-2020 EEE Curriculum",
  ],
  openGraph: {
    title: "Oorja — Electrical & Electronics Engineering Club | BIT Mesra Patna",
    description:
      "Power · Innovate · Drive. Explore BIT Patna EEE labs, DOM-synced 3D electrical assemblies, 3-phase waveforms, and NEP-2020 curriculum tracks.",
    type: "website",
    locale: "en_IN",
    siteName: CAMPUS_PROFILE.formalSocietyName,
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
