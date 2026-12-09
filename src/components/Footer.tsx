import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { CORE_SERVICES, NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 pb-12 pt-16 text-slate-100 lg:pt-20">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand & Direct Contact - 2 cols */}
          <div className="flex flex-col justify-between pr-0 lg:col-span-2 lg:pr-6">
            <div>
              <Link href="/" className="group mb-4 inline-flex items-center">
                <Logo inverted className="transition-transform duration-200 group-hover:scale-[1.02]" />
              </Link>
              <p className="mb-6 max-w-sm font-body text-sm leading-relaxed text-slate-400">
                {SITE_CONFIG.shortTagline}
              </p>
              <div className="mb-6 flex flex-col gap-3 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-indigo-400" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-indigo-400" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="transition-colors hover:text-indigo-400"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-2 flex items-center gap-3">
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FOUR SILICON on LinkedIn"
                className="rounded-[12px] bg-slate-800/80 p-2.5 text-slate-300 transition-colors hover:bg-indigo-600 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FOUR SILICON on GitHub"
                className="rounded-[12px] bg-slate-800/80 p-2.5 text-slate-300 transition-colors hover:bg-indigo-600 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="flex flex-col">
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-slate-200">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block font-body text-sm text-slate-400 transition-colors hover:text-indigo-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="flex flex-col">
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-slate-200">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {CORE_SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services#${svc.id}`}
                    className="inline-block font-body text-sm text-slate-400 transition-colors hover:text-indigo-400"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Concept Demos */}
          <div className="flex flex-col">
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-slate-200">
              Concept Demos
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/demos/retail-management"
                  className="inline-block font-body text-sm text-slate-400 transition-colors hover:text-indigo-400"
                >
                  Retail Management
                </Link>
              </li>
              <li>
                <Link
                  href="/demos/appointment-booking"
                  className="inline-block font-body text-sm text-slate-400 transition-colors hover:text-indigo-400"
                >
                  Appointment Booking
                </Link>
              </li>
              <li>
                <Link
                  href="/demos/workflow-automation"
                  className="inline-block font-body text-sm text-slate-400 transition-colors hover:text-indigo-400"
                >
                  Workflow Automation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights reserved.</p>
          <p>Built cleanly in-house. No inflated metrics or fake logos.</p>
        </div>
      </div>
    </footer>
  );
}
