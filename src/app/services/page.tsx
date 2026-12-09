import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Handshake, Target } from "lucide-react";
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
    <>
      {/* Header */}
      <section className="bg-architectural-grid border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              Services
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
              Practical Software Built Around Your Business
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
              Every service focuses on measurable outcomes: less manual effort,
              fewer errors, and reliable systems your team can run every day.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 4 Core Offerings Breakdown */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {CORE_SERVICES.map((service, index) => (
              <FadeIn
                key={service.id}
                delay={index * 0.05}
                id={service.id}
                className="scroll-mt-24 rounded-sm border border-zinc-200 bg-white p-6 sm:p-8"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-5">
                    <div className="inline-flex h-12 w-12 items-center justify-center bg-[#111214] text-white">
                      <DynamicIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                      0{index + 1} / {service.whoNeedsIt}
                    </p>
                    <h2 className="mt-1.5 text-2xl font-bold text-zinc-950">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {service.summary}
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                    <div className="border border-zinc-200 bg-zinc-50 p-5">
                      <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                        Ideal Use Cases
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {service.idealUseCases.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-zinc-700"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border border-zinc-950 bg-white p-5">
                      <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-950">
                        What You Get
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-zinc-700"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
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
      <section className="border-t border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              Engagement Options
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Two Clear Ways to Work With Us
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Whether you run a business or an agency serving clients, pick the
              model that fits your goals.
            </p>
          </FadeIn>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2">
            {ENGAGEMENT_OPTIONS.map((option, idx) => (
              <StaggerCard
                key={option.name}
                className="flex flex-col justify-between rounded-sm border border-zinc-200 bg-[#FAFAFA] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="border border-zinc-300 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-zinc-800">
                      {option.badge}
                    </span>
                    {idx === 0 ? (
                      <Target className="h-5 w-5 text-zinc-400" />
                    ) : (
                      <Handshake className="h-5 w-5 text-zinc-400" />
                    )}
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-zinc-950">
                    {option.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {option.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {option.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-zinc-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-zinc-200 pt-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#111214] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800"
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
    </>
  );
}
