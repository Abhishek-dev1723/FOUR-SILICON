import type { Metadata } from "next";
import { Github, Linkedin, ShieldCheck } from "lucide-react";
import { FOUNDERS, SITE_CONFIG } from "@/data/site";
import { BottomCtaBanner } from "@/components/BottomCtaBanner";
import { FadeIn, StaggerCard, StaggerGrid } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the founders of FOUR SILICON and learn why we build practical custom software and automations.",
};

function FounderAvatar({
  initials,
  bgClass,
}: {
  initials: string;
  bgClass: string;
}) {
  return (
    <div
      className={`relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[16px] ${bgClass} font-heading text-xl font-bold tracking-tight text-white shadow-soft-md`}
      aria-hidden="true"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
        viewBox="0 0 80 80"
        fill="none"
      >
        <circle cx="40" cy="28" r="14" fill="white" />
        <path
          d="M16 72C16 58.7452 26.7452 48 40 48C53.2548 48 64 58.7452 64 72"
          fill="white"
        />
      </svg>
      <span className="relative">{initials}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Wide Split Hero & Honesty Pledge */}
      <section className="relative overflow-hidden bg-slate-50 py-16 lg:py-24 dark:bg-[#0B0F19]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/4 top-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 xl:gap-14">
            <FadeIn className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-indigo-700 sm:text-sm dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                About {SITE_CONFIG.companyName}
              </span>
              <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl dark:text-white">
                Clean Engineering Built for{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-orange-500 bg-clip-text text-transparent">
                  Everyday Operations
                </span>
                .
              </h1>
              <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">
                We started {SITE_CONFIG.companyName} with one straightforward
                belief: businesses need software that solves real operational
                bottlenecks—not bloated features, buzzwords, or layers of
                account managers.
              </p>
            </FadeIn>

            <FadeIn
              delay={0.08}
              className="rounded-[20px] border border-slate-200/80 bg-white p-7 shadow-soft-xl lg:col-span-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[12px] bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                Built on Radical Honesty
              </h2>
              <p className="mt-2 font-body text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                As an early-stage, founder-led studio, we earn trust through
                transparent scope, working concept demos, and direct
                collaboration—never inflated metrics or borrowed logos.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Meet the Founders */}
      <section className="border-t border-slate-200/80 bg-white py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#0B0F19]">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="mb-4 inline-flex items-center rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-indigo-700 sm:text-sm dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                Leadership
              </span>
              <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
                Meet the Founders
              </h2>
            </div>
            <p className="max-w-md font-body text-base text-slate-600 lg:text-right sm:text-lg dark:text-slate-300">
              You talk directly with the people designing, scoping, and writing
              your software.
            </p>
          </FadeIn>

          <StaggerGrid className="grid gap-8 md:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <StaggerCard
                key={founder.name}
                className="flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-xl sm:p-8 lg:p-10 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center gap-5">
                    <FounderAvatar
                      initials={founder.initials}
                      bgClass={founder.avatarBg}
                    />
                    <div>
                      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                        {founder.name}
                      </h3>
                      <p className="mt-1 font-heading text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        {founder.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 max-w-xl font-body text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {founder.bio}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[12px] bg-slate-100 px-4 py-2 font-heading text-xs font-semibold text-slate-700 transition-colors hover:bg-indigo-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  {founder.github && (
                    <a
                      href={founder.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[12px] bg-slate-100 px-4 py-2 font-heading text-xs font-semibold text-slate-700 transition-colors hover:bg-indigo-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                  )}
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <BottomCtaBanner />
    </div>
  );
}
