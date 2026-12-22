"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { withBasePath } from "@/lib/assets";
import { useClubData } from "@/context/ClubDataContext";
import { FooterWaveCanvas } from "@/components/layout/FooterWaveCanvas";
import {
  OorjaApertureSvg,
  OorjaWordmarkSvg,
  StarClusterSvg,
} from "@/components/svg/PortalSvgs";

export function Footer() {
  const { data } = useClubData();
  const siteConfig = data.siteConfig;

  return (
    <footer id="footer" className="relative overflow-hidden bg-void pt-8 pb-6 text-photon sm:pt-12 sm:pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FooterWaveCanvas />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-5 sm:py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
          <OorjaApertureSvg className="size-9 sm:size-12 shrink-0 animate-spin-slow" variant="mono-light" />
          <OorjaWordmarkSvg
            className="w-full max-w-[300px] sm:max-w-[640px] h-auto"
            theme="dark"
          />
        </div>

        <div className="mt-6 grid gap-6 border-t border-white/12 pt-6 sm:mt-10 sm:gap-8 sm:pt-10 sm:grid-cols-3 lg:grid-cols-4">
          <div className="space-y-2.5 text-sm text-mist sm:space-y-3">
            <p className="font-mono text-xs text-phase-y">SECTIONS</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:block sm:space-y-2">
              <li>
                <Link href="/" className="hover:text-photon transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#achievements" className="hover:text-photon transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link href="/#magazine" className="hover:text-photon transition-colors">
                  Club Magazine
                </Link>
              </li>
              <li>
                <Link href="/#core-team" className="hover:text-photon transition-colors">
                  Core Team
                </Link>
              </li>
              <li>
                <Link href="/#members" className="hover:text-photon transition-colors">
                  Batch Members
                </Link>
              </li>
              <li>
                <Link href="/#connect" className="hover:text-photon transition-colors">
                  Social &amp; Connect
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm text-mist">
            <p className="font-mono text-xs text-phase-y">CAMPUS</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={siteConfig.bitPatnaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-photon transition-colors"
                >
                  <span>BIT Mesra Patna</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <p className="text-xs text-mist/85">
                  {siteConfig.address}
                </p>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm text-mist">
            <p className="font-mono text-xs text-phase-y">CONNECT</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-photon hover:text-phase-y transition-colors"
                >
                  <span>Instagram {siteConfig.instagramHandle}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-photon transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <Link
                  href="/admin/"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-phase-y/90 hover:text-phase-y transition-colors"
                >
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  <span>Admin Panel</span>
                </Link>
              </li>
              <li className="pt-1 flex items-center gap-2 font-mono text-[11px] text-mist/85">
                <StarClusterSvg className="h-5 w-6" />
                <span>{siteConfig.motto.toUpperCase()}</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:col-span-3 lg:col-span-1 lg:items-end">
            <div className="flex items-center gap-3">
              <Image
                src={withBasePath("/brand/oorja-emblem.webp")}
                alt="Oorja Club circular emblem"
                width={44}
                height={44}
                loading="eager"
                className="size-11 rounded-full bg-white p-0.5 object-cover"
              />
              <Image
                src={withBasePath("/brand/bit-mesra-seal.webp")}
                alt="BIT Mesra official seal"
                width={44}
                height={44}
                loading="eager"
                className="size-11 rounded-full object-cover"
              />
            </div>
            <p className="text-xs text-mist/75 lg:text-right">
              {siteConfig.institute}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-xs text-mist/75 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Oorja Club — BIT Patna.</p>
          <p>BIT Mesra — Patna Off-Campus</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="footer-busbar-glow pointer-events-none relative mt-2 h-14 w-full"
      />
    </footer>
  );
}
