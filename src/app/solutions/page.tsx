import type { Metadata } from "next";
import { BottomCtaBanner } from "@/components/BottomCtaBanner";
import { FadeIn } from "@/components/MotionPrimitives";
import { SolutionsTabs } from "@/components/SolutionsTabs";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Operational workflows streamlined for retail, startups, SaaS teams, clinics, and local service businesses.",
};

export default function SolutionsPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-slate-50 py-16 lg:py-24 dark:bg-[#0B0F19]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/3 top-1/2 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/10 via-orange-500/10 to-purple-500/10 blur-3xl"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="mb-5 inline-flex items-center rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-indigo-700 sm:text-sm dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                Industry Solutions
              </span>
              <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl dark:text-white">
                Workflows Tailored to{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-orange-500 bg-clip-text text-transparent">
                  Your Industry
                </span>
              </h1>
            </div>
            <p className="max-w-md font-body text-base leading-relaxed text-slate-600 lg:text-right sm:text-lg dark:text-slate-300">
              Select your sector below to see the exact manual bottlenecks we
              replace and the daily time you get back.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 dark:bg-[#0B0F19]">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <SolutionsTabs />
        </div>
      </section>

      <BottomCtaBanner />
    </div>
  );
}
