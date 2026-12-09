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
    <>
      <section className="bg-architectural-grid border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              Industry Solutions
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
              Workflows Tailored to How Your Industry Operates
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
              Select your sector below to see the exact manual bottlenecks we
              replace and the daily time you get back.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SolutionsTabs />
        </div>
      </section>

      <BottomCtaBanner />
    </>
  );
}
