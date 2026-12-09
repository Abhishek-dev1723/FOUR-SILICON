import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-600">
              {SITE_CONFIG.shortTagline}
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-zinc-400" />
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-950">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-950">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-sm text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  <Mail className="h-4 w-4 text-zinc-400" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 pt-1">
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="FOUR SILICON on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="FOUR SILICON on GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-100 pt-6 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights reserved.</p>
          <p>Engineered cleanly in-house. Zero fabricated metrics.</p>
        </div>
      </div>
    </footer>
  );
}
