import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Handshake, Target } from "lucide-react";
import { CORE_SERVICES, ENGAGEMENT_OPTIONS } from "@/data/site";
import { BottomCtaBanner } from "@/components/BottomCtaBanner";
import { DynamicIcon } from "@/components/IconMap";
import { FadeIn, StaggerCard, StaggerGrid } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, custom software, process automation, and practical AI integration for businesses and agency partners.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Wide Split Hero */}
      <section className="relative overflow-hidden bg-slate-50 py-16 lg:py-24 dark:bg-[#0B0F19]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/3 top-1/2 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/10 via-orange-500/10 to-purple-500/10 blur-3xl"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <FadeIn className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-indigo-700 sm:text-sm dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                Our Capabilities
              </span>
              <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl dark:text-white">
                Practical Software.{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-orange-500 bg-clip-text text-transparent">
                  Measurable
                </span>{" "}
                Outcomes.
              </h1>
              <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">
                Every service focuses on saving time, eliminating manual
                errors, and giving your team systems that are simple to run
                every day.
              </p>
            </FadeIn>

            <FadeIn
              delay={0.08}
              className="rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md lg:col-span-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="mb-3 font-heading text-xs font-bold uppercase tracking-wider text-slate-400">
                Quick Jump
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {CORE_SERVICES.map((svc) => (
                  <Link
                    key={svc.id}
                    href={`#${svc.id}`}
                    className="flex items-center justify-between rounded-[12px] border border-slate-200/70 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <span>{svc.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4 Core Offerings Breakdown */}
      <section className="bg-white py-16 lg:py-24 dark:bg-[#0B0F19]">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="space-y-8">
            {CORE_SERVICES.map((service, index) => (
              <FadeIn
                key={service.id}
                delay={index * 0.05}
                id={service.id}
                className="scroll-mt-24 rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md sm:p-8 lg:p-10 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                      <DynamicIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <p className="mt-4 font-heading text-xs font-semibold uppercase tracking-wider text-orange-500">
                      {service.whoNeedsIt}
                    </p>
                    <h2 className="mt-1.5 font-heading text-2xl font-bold text-slate-900 dark:text-white">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 max-w-md font-body text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.summary}
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                    <div className="rounded-[16px] border border-slate-200/60 bg-slate-50/80 p-6 dark:border-slate-700 dark:bg-slate-800/50">
                      <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Ideal Use Cases
                      </h3>
                      <ul className="mt-3.5 space-y-3">
                        {service.idealUseCases.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-[16px] border border-indigo-200/60 bg-indigo-50/50 p-6 dark:border-indigo-800/60 dark:bg-indigo-950/30">
                      <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        What You Get
                      </h3>
                      <ul className="mt-3.5 space-y-3">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Options */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-20 lg:py-24 dark:border-slate-800/80 dark:bg-slate-900/40">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="mb-4 inline-flex items-center rounded-full border border-orange-200/60 bg-orange-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-orange-700 sm:text-sm dark:border-orange-800/60 dark:bg-orange-950/60 dark:text-orange-300">
                Engagement Options
              </span>
              <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Two Clear Ways to Work With Us
              </h2>
            </div>
            <p className="max-w-md font-body text-base text-slate-600 lg:text-right dark:text-slate-300">
              Whether you run a business or an agency serving clients, pick the
              model that fits your goals.
            </p>
          </FadeIn>

          <StaggerGrid className="grid gap-8 md:grid-cols-2">
            {ENGAGEMENT_OPTIONS.map((option, idx) => (
              <StaggerCard
                key={option.name}
                className="flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-7 shadow-soft-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-xl lg:p-9 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-indigo-200/60 bg-indigo-50 px-3 py-1 font-heading text-xs font-semibold text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                      {option.badge}
                    </span>
                    {idx === 0 ? (
                      <Target className="h-5 w-5 text-indigo-500" />
                    ) : (
                      <Handshake className="h-5 w-5 text-orange-500" />
                    )}
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-slate-900 dark:text-white">
                    {option.name}
                  </h3>
                  <p className="mt-2 max-w-lg font-body text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {option.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {option.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-[12px] bg-indigo-600 px-6 py-3 font-heading text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-indigo-700"
                  >
                    {option.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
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
