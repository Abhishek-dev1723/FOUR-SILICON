import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "./Logo";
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
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-sm border border-zinc-900 bg-[#111214] px-6 py-12 text-white sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-10 opacity-[0.06]"
            >
              <LogoMark className="h-56 w-56" inverted />
            </div>
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                  Start a Conversation
                </p>
                <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {prompt}
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#111214] transition-all hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111214]"
              >
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
