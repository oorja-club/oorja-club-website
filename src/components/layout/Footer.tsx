import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { CAMPUS_PROFILE } from "@/data/campus";
import { withBasePath } from "@/lib/assets";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full border border-cyan/35 bg-white/95 p-0.5">
                <Image
                  src={withBasePath("/brand/oorja-emblem.webp")}
                  alt="Oorja Club emblem"
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-photon">
                  {CAMPUS_PROFILE.formalSocietyName}
                </p>
                <p className="font-mono text-xs text-amber">{CAMPUS_PROFILE.motto}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted max-w-sm">
              Student-driven Electrical &amp; Electronics Engineering society at Birla Institute of
              Technology, Mesra — Patna Off-Campus. Powering ideas across grids, EV drives, solar
              PV, and real-time embedded control.
            </p>
            <div className="flex items-start gap-2.5 text-xs text-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
              <span>{CAMPUS_PROFILE.address.full}</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-bold text-photon">Platform</h2>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/#workbench" className="hover:text-cyan transition-colors">
                  3-Phase Signal Bench
                </Link>
              </li>
              <li>
                <Link href="/#spark" className="hover:text-cyan transition-colors">
                  Wings &amp; SPARK
                </Link>
              </li>
              <li>
                <Link href="/labs" className="hover:text-cyan transition-colors">
                  EEE Labs &amp; Faculty
                </Link>
              </li>
              <li>
                <Link href="/curriculum" className="hover:text-cyan transition-colors">
                  NEP-2020 Syllabus
                </Link>
              </li>
              <li>
                <Link href="/join" className="hover:text-cyan transition-colors">
                  Join / Pitch Build
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-bold text-photon">BIT Patna Official Hubs</h2>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href={CAMPUS_PROFILE.contacts.portalHomeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan transition-colors"
                >
                  <span>BIT Mesra Patna Campus</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CAMPUS_PROFILE.contacts.eeeDeptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan transition-colors"
                >
                  <span>Dept. of EEE (Patna)</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CAMPUS_PROFILE.contacts.erpPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan transition-colors"
                >
                  <span>Student ERP Portal</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CAMPUS_PROFILE.campusResources[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan transition-colors"
                >
                  <span>MATLAB Campus TAH</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-bold text-photon">Connect</h2>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${CAMPUS_PROFILE.contacts.clubEmail}`}
                  className="inline-flex items-center gap-2 hover:text-cyan transition-colors"
                >
                  <Mail className="size-4 text-cyan" aria-hidden="true" />
                  <span>{CAMPUS_PROFILE.contacts.clubEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CAMPUS_PROFILE.contacts.deptEmail}`}
                  className="inline-flex items-center gap-2 hover:text-cyan transition-colors"
                >
                  <Mail className="size-4 text-amber" aria-hidden="true" />
                  <span>{CAMPUS_PROFILE.contacts.deptEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={CAMPUS_PROFILE.contacts.githubOrgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-cyan transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4 fill-current text-photon"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>github.com/oorja-club</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-xs text-subtle">
                <Phone className="size-3.5" aria-hidden="true" />
                <span className="font-mono tabular-nums">{CAMPUS_PROFILE.contacts.campusPhone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {CAMPUS_PROFILE.formalSocietyName} ·{" "}
            {CAMPUS_PROFILE.shortInstitute}.
          </p>
          <p>
            Academic structure, labs &amp; faculty anchored in official{" "}
            <a
              href={CAMPUS_PROFILE.contacts.eeeDeptUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted underline underline-offset-4 hover:text-cyan"
            >
              BIT Mesra Patna EEE
            </a>{" "}
            records.
          </p>
        </div>
      </div>
    </footer>
  );
}
