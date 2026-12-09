import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";

interface BottomCtaBannerProps {
  prompt?: string;
  ctaLabel?: string;
}

export function BottomCtaBanner({
  prompt = "Have a manual bottleneck or software idea? Let’s map out a practical solution.",
  ctaLabel = "Get a Quote",
}: BottomCtaBannerProps) {
  return (
    <section className="bg-slate-50 py-16 md:py-20 dark:bg-[#0B0F19]">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[20px] border border-indigo-500/20 bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 p-8 shadow-soft-xl sm:p-12 lg:p-16 dark:from-indigo-950 dark:via-indigo-900 dark:to-slate-950">
            {/* Decorative Background Glows */}
            <div className="pointer-events-none absolute right-0 top-0 -mr-12 -mt-12 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-0 -mb-12 -ml-12 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-12">
              <div className="max-w-2xl text-center lg:text-left">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-200">
                  <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                  <span>Start a Conversation</span>
                </div>
                <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  {prompt}
                </h2>
              </div>

              <div className="flex w-full shrink-0 flex-col items-center gap-4 sm:w-auto sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-orange-500 px-7 py-3.5 font-heading text-base font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-orange-600 hover:shadow-orange-500/25 active:scale-[0.98] sm:w-auto"
                >
                  {ctaLabel}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/#concept-demos"
                  className="inline-flex w-full items-center justify-center rounded-[12px] border border-slate-200 bg-white px-7 py-3.5 font-heading text-base font-semibold text-slate-800 shadow-soft-sm transition-all duration-200 hover:scale-[1.02] hover:bg-slate-50 sm:w-auto dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  Explore Demos
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
