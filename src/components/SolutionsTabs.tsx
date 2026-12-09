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
        className="flex flex-wrap gap-3"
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
              className={`cursor-pointer rounded-[12px] border px-5 py-3 font-heading text-sm font-semibold transition-all duration-200 ${
                active
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 shadow-soft-sm hover:border-indigo-200 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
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
          className="mt-8 rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-soft-xl sm:p-8 lg:p-10 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-end dark:border-slate-800">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-semibold uppercase tracking-wider text-orange-500">
                {current.label}
              </p>
              <h2 className="mt-1.5 font-heading text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {current.headline}
              </h2>
              <p className="mt-2 font-body text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {current.description}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-[12px] bg-indigo-600 px-5 py-3 font-heading text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-indigo-700"
            >
              Discuss This Workflow
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3 xl:gap-8">
            {current.workflows.map((wf) => (
              <div
                key={wf.area}
                className="flex flex-col justify-between rounded-[16px] border border-slate-200/60 bg-slate-50/80 p-6 shadow-soft-sm dark:border-slate-700 dark:bg-slate-800/50"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {wf.area}
                  </h3>
                  <div className="mt-4 space-y-3.5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Before
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {wf.before}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        After
                      </p>
                      <p className="mt-0.5 text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                        {wf.after}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-2 border-t border-slate-200/70 pt-3.5 text-xs font-semibold text-emerald-700 dark:border-slate-700 dark:text-emerald-400">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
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
