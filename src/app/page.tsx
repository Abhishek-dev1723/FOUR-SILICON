import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import {
  CORE_SERVICES,
  HOW_WE_WORK,
  PRINCIPLE_PILLARS,
  PROBLEMS_WE_SOLVE,
} from "@/data/site";
import { BottomCtaBanner } from "@/components/BottomCtaBanner";
import { ConceptProjectsSection } from "@/components/ConceptProjectsSection";
import { HeroChaosToOrder } from "@/components/HeroChaosToOrder";
import { DynamicIcon } from "@/components/IconMap";
import { FadeIn, StaggerCard, StaggerGrid } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-50 pb-20 pt-12 md:pb-28 md:pt-20 dark:bg-[#0B0F19]">
        {/* Abstract Gradient Background Blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/4 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-indigo-500/20 via-purple-500/15 to-orange-500/15 blur-3xl sm:w-[1000px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-indigo-600/10 blur-2xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 xl:gap-16">
            {/* Left Content */}
            <FadeIn className="text-center lg:col-span-6 lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50 px-3.5 py-1.5 font-heading text-xs font-semibold text-indigo-700 shadow-soft-sm sm:text-sm dark:border-indigo-800/80 dark:bg-indigo-950/60 dark:text-indigo-300">
                <Sparkles className="h-4 w-4 text-orange-500" />
                <span>Custom Software &amp; Automation Studio</span>
              </div>

              <h1 className="mb-6 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl dark:text-white">
                We Build Software That Helps Businesses{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-orange-500 bg-clip-text text-transparent">
                  Move Forward.
                </span>
              </h1>

              <p className="mx-auto mb-8 max-w-xl font-body text-base leading-relaxed text-slate-600 sm:mb-10 sm:text-lg xl:text-xl lg:mx-0 dark:text-slate-300">
                We help startups, retailers, and growing businesses streamline
                operations through custom software, modern web apps, and smart
                automation.
              </p>

              <div className="mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <Link
                  href="/contact"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-indigo-600 px-7 py-3.5 font-heading text-base font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-indigo-700 hover:shadow-indigo-500/25 active:scale-[0.98] sm:w-auto"
                >
                  Discuss Your Project
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="#concept-demos"
                  className="inline-flex w-full items-center justify-center rounded-[12px] border border-slate-200 bg-white px-7 py-3.5 font-heading text-base font-semibold text-slate-800 shadow-soft-sm transition-all duration-200 hover:scale-[1.02] hover:bg-slate-50 sm:w-auto dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700/80"
                >
                  Explore Concept Demos
                </Link>
              </div>

              {/* Honest Engineering Guarantees below hero */}
              <div className="flex flex-wrap items-center justify-center gap-6 border-t border-slate-200/80 pt-6 text-xs font-medium text-slate-500 sm:text-sm lg:justify-start dark:border-slate-800 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>Direct Founder Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>Milestone-Based Scope</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>100% IP Ownership</span>
                </div>
              </div>
            </FadeIn>

            {/* Right Interactive Preview Card */}
            <FadeIn delay={0.1} className="relative lg:col-span-6">
              <HeroChaosToOrder />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. PROBLEMS WE SOLVE (6-Card Grid) */}
      <section className="bg-white py-20 lg:py-24 dark:bg-[#0B0F19]">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="mb-4 inline-flex items-center rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-indigo-700 sm:text-sm dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                Problems We Solve
              </span>
              <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
                Turn Daily Bottlenecks Into Smooth Workflows
              </h2>
            </div>
            <p className="max-w-md font-body text-base leading-relaxed text-slate-600 lg:text-right dark:text-slate-300">
              Replace error-prone spreadsheets and repetitive chores with simple
              tools built around your day-to-day operations.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-8">
            {PROBLEMS_WE_SOLVE.map((item) => (
              <StaggerCard
                key={item.id}
                className="group rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-soft-xl lg:p-8 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/60"
              >
                <div className="mb-6 flex items-center justify-between gap-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-orange-50 text-orange-500 dark:bg-orange-950/60">
                    <DynamicIcon name={item.beforeIcon} className="h-5 w-5" />
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-indigo-500" />
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-indigo-50 text-indigo-600 transition-transform duration-300 group-hover:scale-110 dark:bg-indigo-950 dark:text-indigo-400">
                    <DynamicIcon name={item.afterIcon} className="h-5 w-5" />
                  </span>
                </div>

                <p className="text-xs font-medium text-slate-400 line-through">
                  {item.before}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-slate-900 dark:text-white">
                  {item.after}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.benefit}
                </p>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. CORE SERVICES OVERVIEW */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-20 lg:py-24 dark:border-slate-800/80 dark:bg-slate-900/40">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <FadeIn className="max-w-2xl">
              <span className="mb-4 inline-flex items-center rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-indigo-700 sm:text-sm dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                What We Do
              </span>
              <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
                Focused Services Built For Real Outcomes
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-2 rounded-[12px] border border-slate-200 bg-white px-5 py-2.5 font-heading text-sm font-semibold text-slate-800 shadow-soft-sm transition-all hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </FadeIn>
          </div>

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-8">
            {CORE_SERVICES.map((service) => (
              <StaggerCard
                key={service.id}
                className="group flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-xl lg:p-7 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[12px] bg-indigo-50 text-indigo-600 transition-transform duration-300 group-hover:scale-110 dark:bg-indigo-950 dark:text-indigo-400">
                    <DynamicIcon name={service.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-orange-500">
                    {service.whoNeedsIt}
                  </p>
                  <p className="mt-3 font-body text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-indigo-600 transition-transform group-hover:translate-x-1 dark:text-indigo-400"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. CONCEPT PROJECTS & TECHNICAL DEMOS */}
      <ConceptProjectsSection />

      {/* 5. HOW WE WORK (5-Step Visual Timeline) */}
      <section className="bg-white py-20 lg:py-24 dark:bg-[#0B0F19]">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="mb-4 inline-flex items-center rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-indigo-700 sm:text-sm dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                Our Process
              </span>
              <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
                Clear Process From Idea to Launch
              </h2>
            </div>
            <p className="max-w-md font-body text-base leading-relaxed text-slate-600 lg:text-right dark:text-slate-300">
              No surprises. You see real progress every week from discovery to
              post-launch support.
            </p>
          </FadeIn>

          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 xl:gap-6">
            {HOW_WE_WORK.map((step) => (
              <StaggerCard
                key={step.step}
                className="flex flex-col rounded-[20px] border border-slate-200/70 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                    {step.step}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                </div>
                <h3 className="mb-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.description}
                </p>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. WHY WORK WITH US (2-Column Reference Layout) */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-20 lg:py-24 dark:border-slate-800/80 dark:bg-slate-900/40">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 xl:gap-16">
            <FadeIn className="lg:col-span-5">
              <span className="mb-4 inline-flex items-center rounded-full border border-orange-200/60 bg-orange-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-orange-700 sm:text-sm dark:border-orange-800/60 dark:bg-orange-950/60 dark:text-orange-300">
                Why Work With Us
              </span>
              <h2 className="mb-6 font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
                Built on Honesty, Clarity, and Craft.
              </h2>
              <p className="mb-8 max-w-lg font-body leading-relaxed text-slate-600 dark:text-slate-300">
                We earn trust by shipping clean, dependable systems—not
                inflated promises. Work directly with the founders building your
                product from kickoff to launch.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-[12px] bg-indigo-600 px-6 py-3 font-heading text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-indigo-700"
              >
                Meet the Founders
                <ArrowRight className="h-4 w-4" />
              </Link>
            </FadeIn>

            <div className="lg:col-span-7">
              <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:gap-7">
                {PRINCIPLE_PILLARS.map((pillar) => (
                  <StaggerCard
                    key={pillar.title}
                    className="rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-sm lg:p-7 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[12px] bg-orange-50 text-orange-500 dark:bg-orange-950/60">
                      <DynamicIcon name={pillar.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {pillar.description}
                    </p>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CONVERSION BANNER */}
      <BottomCtaBanner />
    </div>
  );
}
