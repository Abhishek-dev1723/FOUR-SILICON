import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";

interface DemoHeaderProps {
  title: string;
  subtitle: string;
}

export function DemoHeader({ title, subtitle }: DemoHeaderProps) {
  return (
    <div className="border-b border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#concept-demos"
            className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Concept Demos
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/60 bg-indigo-50 px-3 py-1 font-heading text-xs font-semibold text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
            <Layers className="h-3.5 w-3.5 text-orange-500" />
            Self-Initiated Concept Demo
          </span>
        </div>
        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {title}
            </h1>
            <p className="mt-1 font-body text-sm text-slate-600 dark:text-slate-300">
              {subtitle}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[12px] bg-indigo-600 px-5 py-2.5 font-heading text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-700"
          >
            Build Something Similar
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
