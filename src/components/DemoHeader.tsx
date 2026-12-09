import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";

interface DemoHeaderProps {
  title: string;
  subtitle: string;
}

export function DemoHeader({ title, subtitle }: DemoHeaderProps) {
  return (
    <div className="bg-architectural-grid border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#concept-demos"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-600 transition-colors hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Concept Demos
          </Link>
          <span className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-zinc-800">
            <Layers className="h-3.5 w-3.5" />
            Self-Initiated Concept Demo
          </span>
        </div>
        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1 text-sm text-zinc-600">{subtitle}</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-[#111214] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800"
          >
            Build Something Similar
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
