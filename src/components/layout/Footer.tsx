import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CLUB_CONFIG } from "@/config/club";
import { withBasePath } from "@/lib/assets";
import { FooterWaveCanvas } from "@/components/layout/FooterWaveCanvas";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-void pt-12 pb-8 text-photon">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FooterWaveCanvas />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 select-none"
          aria-hidden="true"
        >
          <span className="font-wide text-4xl tracking-[0.14em] text-studio sm:text-6xl lg:text-[5.25rem]">
            {CLUB_CONFIG.clubName}
          </span>
          <span className="chamfer-card inline-flex bg-studio/85 p-[2px]">
            <span
              className="chamfer-card inline-flex items-center bg-void px-4 py-1 font-wide text-3xl tracking-[0.14em] text-transparent sm:text-5xl lg:text-[4.5rem]"
              style={{ WebkitTextStroke: "2px #EAECEF" }}
            >
              {CLUB_CONFIG.shortTag}
            </span>
          </span>
        </div>

        <div className="mt-10 grid gap-8 border-t border-white/12 pt-10 sm:grid-cols-3 lg:grid-cols-4">
          <div className="space-y-3 text-sm text-mist">
            <p className="font-mono text-xs text-phase-y">EXPLORE</p>
            <ul className="space-y-2">
              <li>
                <Link href="/#launchpad" className="hover:text-photon transition-colors">
                  3D Stator Core
                </Link>
              </li>
              <li>
                <Link href="/#workbench" className="hover:text-photon transition-colors">
                  Signal Bench
                </Link>
              </li>
              <li>
                <Link href="/#spark" className="hover:text-photon transition-colors">
                  Wings &amp; SPARK
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-photon transition-colors">
                  Projects &amp; Team
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm text-mist">
            <p className="font-mono text-xs text-phase-y">INSTITUTE</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={CLUB_CONFIG.bitPatnaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-photon transition-colors"
                >
                  <span>BIT Patna Portal</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CLUB_CONFIG.eeeDeptUrl}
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
                  href={CLUB_CONFIG.githubRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-photon transition-colors"
                >
                  <span>Contributor Repo</span>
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
                  href={`mailto:${CLUB_CONFIG.email}`}
                  className="hover:text-photon transition-colors"
                >
                  {CLUB_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLUB_CONFIG.deptEmail}`}
                  className="hover:text-photon transition-colors"
                >
                  {CLUB_CONFIG.deptEmail}
                </a>
              </li>
              <li>
                <Link href="/join" className="text-phase-y font-semibold hover:underline">
                  Join Oorja Cohort
                </Link>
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
              {CLUB_CONFIG.address}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-10 flex flex-col gap-2 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {CLUB_CONFIG.formalName}. All rights reserved.
          </p>
          <p>
            {CLUB_CONFIG.institute} · {CLUB_CONFIG.department}
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="footer-busbar-glow pointer-events-none h-24 w-full"
      />

      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 pt-2 font-mono text-[11px] text-phase-r sm:px-6 lg:px-8">
        <span>BIT PATNA · CAMPUS 08</span>
        <span>&ldquo;{CLUB_CONFIG.motto}&rdquo;</span>
      </div>
    </footer>
  );
}
