"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { withBasePath } from "@/lib/assets";
import { useClubData } from "@/context/ClubDataContext";
import { FooterWaveCanvas } from "@/components/layout/FooterWaveCanvas";
import {
  OorjaApertureSvg,
  OorjaWordmarkSvg,
} from "@/components/svg/PortalSvgs";

export function Footer() {
  const pathname = usePathname();
  const { data } = useClubData();
  const siteConfig = data.siteConfig;
  const sections = siteConfig.sections;

  if (pathname?.startsWith("/admin")) return null;

  const navLinks = [
    { href: "/", label: "Home", show: true },
    {
      href: "/#announcements",
      label: "Announcements",
      show: sections?.announcements?.visible !== false,
    },
    {
      href: "/#achievements",
      label: "Achievements",
      show: sections?.achievements?.visible !== false,
    },
    {
      href: "/#magazine",
      label: "SPARK Magazine",
      show: sections?.magazine?.visible !== false,
    },
    {
      href: "/#core-team",
      label: "Core Team",
      show: sections?.coreTeam?.visible !== false,
    },
    {
      href: "/#members",
      label: "Members",
      show: sections?.members?.visible !== false,
    },
    {
      href: "/#connect",
      label: "Connect",
      show: sections?.connect?.visible !== false,
    },
  ].filter((item) => item.show);

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-void pt-6 pb-4 text-photon sm:pt-10 sm:pb-6"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FooterWaveCanvas />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
          <OorjaApertureSvg
            className="size-8 shrink-0 animate-spin-slow sm:size-11"
            variant="mono-light"
          />
          <OorjaWordmarkSvg
            className="h-auto w-full max-w-[260px] sm:max-w-[520px]"
            theme="dark"
          />
        </div>

        <div className="mt-6 grid gap-6 border-t border-white/12 pt-6 sm:mt-8 sm:grid-cols-3 sm:gap-8 sm:pt-8 lg:grid-cols-4">
          <div className="space-y-2.5 text-sm text-mist">
            <p className="font-mono text-[11px] font-semibold text-phase-y">Sections</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:block sm:space-y-1.5">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-photon">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 text-sm text-mist">
            <p className="font-mono text-[11px] font-semibold text-phase-y">Campus</p>
            <ul className="space-y-1.5">
              <li>
                <a
                  href={siteConfig.bitPatnaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-photon"
                >
                  <span>BIT Mesra Patna</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <p className="text-xs leading-relaxed text-mist/80">{siteConfig.address}</p>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm text-mist">
            <p className="font-mono text-[11px] font-semibold text-phase-y">Connect</p>
            <ul className="space-y-1.5">
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-photon transition-colors hover:text-phase-y"
                >
                  <span>{siteConfig.instagramHandle}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-photon"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/admin/"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-mist/85 transition-colors hover:text-phase-y"
                >
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  <span>Admin</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-3 sm:col-span-3 lg:col-span-1 lg:items-start lg:justify-end">
            <Image
              src={withBasePath("/brand/oorja-emblem.webp")}
              alt="Oorja Club circular emblem"
              width={40}
              height={40}
              loading="eager"
              className="size-10 rounded-full bg-white p-0.5 object-cover"
            />
            <Image
              src={withBasePath("/brand/bit-mesra-seal.webp")}
              alt="BIT Mesra official seal"
              width={40}
              height={40}
              loading="eager"
              className="size-10 rounded-full object-cover"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-1.5 border-t border-white/10 pt-4 text-xs text-mist/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.formalName}
          </p>
          <p>{siteConfig.footerBlurb || siteConfig.institute}</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="footer-busbar-glow pointer-events-none relative mt-2 h-10 w-full sm:h-12"
      />
    </footer>
  );
}
