import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
import { LogoMark } from "@/components/Logo";
import { FadeIn, StaggerCard, StaggerGrid } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="bg-architectural-grid relative overflow-hidden border-b border-zinc-200 bg-white py-16 sm:py-24">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-800">
                <LogoMark className="h-3.5 w-3.5" />
                Software &amp; Automation Studio
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:leading-[1.08]">
                We Build Software That Helps Businesses Move Forward.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                We help startups, retailers, and growing businesses streamline
                operations through custom software, modern web apps, and smart
                automation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#111214] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#concept-demos"
                  className="inline-flex items-center gap-2 rounded-sm border border-zinc-300 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-zinc-900 transition-colors hover:border-zinc-950 hover:bg-zinc-50"
                >
                  Explore Concept Demos
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.12} className="lg:col-span-6">
              <HeroChaosToOrder />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. Problems We Solve (Interactive 6-Card Grid) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              01 / Problems We Solve
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Turn Daily Bottlenecks Into Smooth Workflows
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Replace error-prone spreadsheets and repetitive chores with simple
              tools built around your day-to-day operations.
            </p>
          </FadeIn>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROBLEMS_WE_SOLVE.map((item) => (
              <StaggerCard
                key={item.id}
                className="group rounded-sm border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-zinc-950"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-500 transition-colors group-hover:bg-zinc-100">
                    <DynamicIcon name={item.beforeIcon} className="h-5 w-5" />
                  </span>
                  <ArrowRight className="h-4 w-4 text-zinc-300 transition-colors group-hover:text-zinc-950" />
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-[#111214] text-white transition-colors">
                    <DynamicIcon name={item.afterIcon} className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  <p className="text-xs font-medium text-zinc-400 line-through decoration-zinc-300">
                    {item.before}
                  </p>
                  <h3 className="text-base font-bold text-zinc-950">
                    {item.after}
                  </h3>
                  <p className="text-sm text-zinc-600">{item.benefit}</p>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Core Services Overview (4 Clean Cards) */}
      <section className="border-t border-zinc-200 bg-[#F4F4F5] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <FadeIn className="max-w-xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                02 / Core Services
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Focused Services Built For Real Outcomes
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
              >
                Compare services &amp; partnerships
                <ArrowRight className="h-4 w-4" />
              </Link>
            </FadeIn>
          </div>

          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((service) => (
              <StaggerCard
                key={service.id}
                className="flex flex-col justify-between rounded-sm border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-950"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center bg-[#111214] text-white">
                    <DynamicIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-zinc-950">
                    {service.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-semibold text-zinc-500">
                    {service.whoNeedsIt}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {service.summary}
                  </p>
                </div>
                <Link
                  href={`/services#${service.id}`}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:text-zinc-600"
                >
                  See deliverables
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Concept Projects & Technical Demos */}
      <ConceptProjectsSection />

      {/* 5. How We Work (5-Step Visual Timeline) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              04 / How We Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Clear Process From Idea to Launch
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              No surprises. You see real progress every week from discovery to
              post-launch support.
            </p>
          </FadeIn>

          <StaggerGrid className="relative mt-12 grid gap-6 md:grid-cols-5">
            {/* Desktop connecting line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px bg-zinc-300 md:block"
            />
            {HOW_WE_WORK.map((step) => (
              <StaggerCard
                key={step.step}
                className="relative flex items-start gap-4 rounded-sm border border-zinc-200 bg-white p-5 md:block md:border-transparent md:bg-transparent md:p-0"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border border-zinc-950 bg-white font-mono text-sm font-bold text-zinc-950">
                  {step.step}
                </div>
                <div className="md:mt-4">
                  <h3 className="text-base font-bold text-zinc-950">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    {step.description}
                  </p>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. Why Work With Us (4 Principle Pillars) */}
      <section className="border-t border-zinc-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              05 / Why Work With Us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Built on Honesty and Craft
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              We earn trust by shipping clean, dependable systems—not inflated
              promises.
            </p>
          </FadeIn>

          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2">
            {PRINCIPLE_PILLARS.map((pillar) => (
              <StaggerCard
                key={pillar.title}
                className="flex gap-4 rounded-sm border border-zinc-200 bg-[#FAFAFA] p-6"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-zinc-300 bg-white text-zinc-950">
                  <DynamicIcon name={pillar.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-zinc-950">
                    {pillar.title}
                    <CheckCircle2 className="h-4 w-4 text-zinc-950" />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    {pillar.description}
                  </p>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. Bottom Conversion Banner */}
      <BottomCtaBanner />
    </>
  );
}
