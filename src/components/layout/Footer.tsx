import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAMPUS_PROFILE } from "@/data/campus";
import { withBasePath } from "@/lib/assets";
import { FooterWaveCanvas } from "@/components/layout/FooterWaveCanvas";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-void pt-12 pb-8 text-photon">
      {/* Standing 3-Phase Harmonic Wave */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FooterWaveCanvas />
      </div>

      {/* Edge-to-Edge Wide Architectural Wordmark (PortalGL Solid + Outline motif) */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 select-none"
          aria-hidden="true"
        >
          <span className="font-wide text-4xl tracking-[0.14em] text-studio sm:text-6xl lg:text-[5.25rem]">
            OORJA
          </span>
          <span className="chamfer-card inline-flex bg-studio/85 p-[2px]">
            <span
              className="chamfer-card inline-flex items-center bg-void px-4 py-1 font-wide text-3xl tracking-[0.14em] text-transparent sm:text-5xl lg:text-[4.5rem]"
              style={{ WebkitTextStroke: "2px #EAECEF" }}
            >
              EEE
            </span>
          </span>
        </div>

        {/* 3-Column PortalGL Link Grid */}
        <div className="mt-10 grid gap-8 border-t border-white/12 pt-10 sm:grid-cols-3 lg:grid-cols-4">
          <div className="space-y-3 text-sm text-mist">
            <p className="font-mono text-xs text-phase-y">PLATFORM</p>
            <ul className="space-y-2">
              <li>
                <Link href="/#workbench" className="hover:text-photon transition-colors">
                  Signal Bench
                </Link>
              </li>
              <li>
                <Link href="/labs" className="hover:text-photon transition-colors">
                  Labs &amp; Faculty
                </Link>
              </li>
              <li>
                <Link href="/curriculum" className="hover:text-photon transition-colors">
                  NEP-2020 Syllabus
                </Link>
              </li>
              <li>
                <Link href="/join" className="hover:text-photon transition-colors">
                  Join / Pitch Build
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm text-mist">
            <p className="font-mono text-xs text-phase-y">BIT PATNA HUBS</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={CAMPUS_PROFILE.contacts.portalHomeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-photon transition-colors"
                >
                  <span>Patna Campus Portal</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CAMPUS_PROFILE.contacts.eeeDeptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-photon transition-colors"
                >
                  <span>Dept. of EEE</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CAMPUS_PROFILE.contacts.erpPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-photon transition-colors"
                >
                  <span>Student ERP</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CAMPUS_PROFILE.campusResources[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-photon transition-colors"
                >
                  <span>MATLAB TAH</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm text-mist">
            <p className="font-mono text-xs text-phase-y">CONNECT</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${CAMPUS_PROFILE.contacts.clubEmail}`}
                  className="hover:text-photon transition-colors"
                >
                  {CAMPUS_PROFILE.contacts.clubEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CAMPUS_PROFILE.contacts.deptEmail}`}
                  className="hover:text-photon transition-colors"
                >
                  {CAMPUS_PROFILE.contacts.deptEmail}
                </a>
              </li>
              <li>
                <a
                  href={CAMPUS_PROFILE.contacts.githubOrgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-photon transition-colors"
                >
                  <span>github.com/oorja-club</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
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
                className="size-11 rounded-full bg-white p-0.5 object-cover"
              />
              <Image
                src={withBasePath("/brand/bit-mesra-seal.webp")}
                alt="BIT Mesra official seal"
                width={44}
                height={44}
                className="size-11 rounded-full object-cover"
              />
            </div>
            <p className="text-xs leading-relaxed text-mist/85 lg:text-right">
              {CAMPUS_PROFILE.address.full}
            </p>
          </div>
        </div>

        {/* Bottom Copyright + Studio Credit */}
        <div className="relative z-10 mt-10 flex flex-col gap-2 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {CAMPUS_PROFILE.formalSocietyName}. All rights reserved.
          </p>
          <p>BIT Mesra — Patna Off-Campus · Dept. of EEE</p>
        </div>
      </div>

      {/* Dithered Signal-Red Busbar Glow Curtain */}
      <div
        aria-hidden="true"
        className="footer-busbar-glow pointer-events-none h-24 w-full"
      />

      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 pt-2 font-mono text-[11px] text-phase-r sm:px-6 lg:px-8">
        <span>CAMPUS ID 08 · NEP-2020</span>
        <span>&ldquo;{CAMPUS_PROFILE.motto}&rdquo;</span>
      </div>
    </footer>
  );
}
