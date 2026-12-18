import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CLUB_CONFIG } from "@/config/club";
import { withBasePath } from "@/lib/assets";
import { FooterWaveCanvas } from "@/components/layout/FooterWaveCanvas";
import {
  OorjaApertureSvg,
  OorjaWordmarkSvg,
  StarClusterSvg,
} from "@/components/svg/PortalSvgs";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-void pt-12 pb-8 text-photon">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FooterWaveCanvas />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <OorjaApertureSvg className="size-11 sm:size-12 shrink-0" variant="mono-light" />
          <OorjaWordmarkSvg
            className="w-full max-w-[440px] sm:max-w-[680px] h-auto"
            theme="dark"
          />
        </div>

        <div className="mt-10 grid gap-8 border-t border-white/12 pt-10 sm:grid-cols-3 lg:grid-cols-4">
          <div className="space-y-3 text-sm text-mist">
            <p className="font-mono text-xs text-phase-y">EXPLORE</p>
            <ul className="space-y-2">
              <li>
                <Link href="/tracks" className="hover:text-photon transition-colors">
                  Hardware Tracks &amp; Bench
                </Link>
              </li>
              <li>
                <Link href="/#launchpad" className="hover:text-photon transition-colors">
                  3D Stator Launchpad
                </Link>
              </li>
              <li>
                <Link href="/#spark" className="hover:text-photon transition-colors">
                  Wings &amp; SPARK
                </Link>
              </li>
              <li>
                <Link href="/join" className="hover:text-photon transition-colors">
                  Join Oorja Cohort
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
              <li className="pt-1 flex items-center gap-2 font-mono text-[11px] text-mist/80">
                <StarClusterSvg className="h-5 w-6" />
                <span>BUILD INSIDE THE FIELD</span>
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
        className="footer-busbar-glow pointer-events-none h-16 w-full"
      />
    </footer>
  );
}
