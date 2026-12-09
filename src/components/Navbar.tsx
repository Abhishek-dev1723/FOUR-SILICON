"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { Logo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const toggleDarkMode = () => {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      setIsDark(false);
    } else {
      root.classList.add("dark");
      setIsDark(true);
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-slate-200/80 bg-white/90 py-3.5 shadow-soft-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B0F19]/90"
          : "border-b border-transparent bg-slate-50/80 py-4 backdrop-blur-sm dark:bg-[#0B0F19]/80"
      }`}
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex items-center justify-between">
          {/* Logo Left */}
          <Link
            href="/"
            className="group flex items-center rounded-[12px] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label="FOUR SILICON Home"
          >
            <Logo className="transition-transform duration-200 group-hover:scale-[1.02]" />
          </Link>

          {/* Center Nav Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-2"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-[12px] px-3.5 py-2 font-body text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "bg-indigo-50/80 font-semibold text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400"
                      : "text-slate-600 hover:bg-slate-100/80 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-indigo-400"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Dark Toggle & CTA */}
          <div className="hidden items-center gap-3 sm:flex">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle Dark Mode"
              className="cursor-pointer rounded-[12px] bg-slate-100 p-2.5 text-slate-700 transition-colors duration-200 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-[12px] bg-indigo-600 px-5 py-2.5 font-heading text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-indigo-700 hover:shadow-indigo-500/25 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              Discuss Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle Dark Mode"
              className="rounded-[12px] bg-slate-100 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Menu"
              className="rounded-[12px] bg-slate-100 p-2 text-slate-700 focus:outline-none dark:bg-slate-800 dark:text-slate-300"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-sm flex-col justify-between overflow-y-auto bg-white p-6 shadow-soft-xl transition-transform dark:bg-[#0F172A]">
            <div>
              <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center"
                >
                  <Logo />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close Menu"
                  className="rounded-[12px] bg-slate-100 p-2 text-slate-700 hover:text-red-500 dark:bg-slate-800 dark:text-slate-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`rounded-[12px] px-4 py-3 font-heading text-base font-semibold transition-colors ${
                        active
                          ? "bg-indigo-600 text-white"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-indigo-600 px-6 py-3.5 font-heading text-base font-semibold text-white shadow-sm hover:bg-indigo-700"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="text-center text-xs text-slate-400 dark:text-slate-500">
                {SITE_CONFIG.shortTagline}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
