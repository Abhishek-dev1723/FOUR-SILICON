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
      className={`relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-sm ${bgClass} font-mono text-xl font-bold tracking-tight text-white`}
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
    <>
      {/* Story & Philosophy */}
      <section className="bg-architectural-grid border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              About {SITE_CONFIG.companyName}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
              Clean Engineering Built for Everyday Operations
            </h1>
            <p className="mt-5 text-base leading-relaxed text-zinc-600 sm:text-lg">
              We started {SITE_CONFIG.companyName} with one straightforward
              belief: businesses need software that solves real operational
              bottlenecks—not bloated features, buzzwords, or layers of account
              managers.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              As an early-stage, founder-led studio, we earn trust through
              transparent scope, working concept demos, and direct collaboration
              from kickoff through long-term support.
            </p>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-8">
            <div className="inline-flex items-center gap-2.5 border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-800">
              <ShieldCheck className="h-5 w-5 shrink-0 text-zinc-950" />
              <span>
                No inflated claims or borrowed logos—every system we build is
                scoped honestly and delivered directly by our founders.
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Meet the Founders */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              Leadership
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Meet the Founders
            </h2>
            <p className="mt-2 text-base text-zinc-600">
              You talk directly with the people designing, scoping, and writing
              your software.
            </p>
          </FadeIn>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <StaggerCard
                key={founder.name}
                className="flex flex-col justify-between rounded-sm border border-zinc-200 bg-white p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-5">
                    <FounderAvatar
                      initials={founder.initials}
                      bgClass={founder.avatarBg}
                    />
                    <div>
                      <h3 className="text-xl font-bold text-zinc-950">
                        {founder.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-zinc-500">
                        {founder.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    {founder.bio}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-zinc-100 pt-5">
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-zinc-300 px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  {founder.github && (
                    <a
                      href={founder.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-zinc-300 px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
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
    </>
  );
}
