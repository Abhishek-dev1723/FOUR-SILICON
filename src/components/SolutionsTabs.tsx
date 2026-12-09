"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { INDUSTRY_SOLUTIONS } from "@/data/site";

export function SolutionsTabs() {
  const [activeId, setActiveId] = useState(INDUSTRY_SOLUTIONS[0].id);
  const current =
    INDUSTRY_SOLUTIONS.find((item) => item.id === activeId) ||
    INDUSTRY_SOLUTIONS[0];

  return (
    <div>
      {/* Filterable Industry Tabs */}
      <div
        role="tablist"
        aria-label="Target Industries"
        className="flex flex-wrap gap-2.5"
      >
        {INDUSTRY_SOLUTIONS.map((industry) => {
          const active = industry.id === activeId;
          return (
            <button
              key={industry.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(industry.id)}
              className={`rounded-sm border px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all ${
                active
                  ? "border-[#111214] bg-[#111214] text-white"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-950 hover:text-zinc-950"
              }`}
            >
              {industry.label}
            </button>
          );
        })}
      </div>

      {/* Active Solution Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22 }}
          className="mt-8 rounded-sm border border-zinc-200 bg-white p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                {current.label}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-zinc-950 sm:text-3xl">
                {current.headline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
                {current.description}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#111214] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800"
            >
              Discuss This Workflow
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {current.workflows.map((wf) => (
              <div
                key={wf.area}
                className="flex flex-col justify-between border border-zinc-200 bg-[#FAFAFA] p-5"
              >
                <div>
                  <h3 className="text-base font-bold text-zinc-950">
                    {wf.area}
                  </h3>
                  <div className="mt-4 space-y-3">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                        Before
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                        {wf.before}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-950">
                        After
                      </p>
                      <p className="mt-0.5 text-sm font-medium leading-relaxed text-zinc-800">
                        {wf.after}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2 border-t border-zinc-200 pt-3 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{wf.outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
