"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Check,
  ExternalLink,
  Layers,
  ShoppingBag,
  Workflow,
  X,
} from "lucide-react";
import { CONCEPT_PROJECTS, type ConceptProject } from "@/data/site";
import { FadeIn, StaggerCard, StaggerGrid } from "./MotionPrimitives";

function ProjectMiniPreview({ type }: { type: ConceptProject["previewType"] }) {
  if (type === "retail") {
    return (
      <div className="rounded-[12px] border border-slate-200/60 bg-slate-50/80 p-4 text-xs dark:border-slate-700 dark:bg-slate-800/50">
        <div className="flex items-center justify-between border-b border-slate-200/60 pb-2.5 dark:border-slate-700">
          <span className="inline-flex items-center gap-1.5 font-heading font-semibold text-slate-800 dark:text-slate-100">
            <ShoppingBag className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            Counter &amp; Stock
          </span>
          <span className="rounded-full border border-emerald-200/60 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300">
            Live Sync
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-[10px] bg-white px-3 py-2 shadow-soft-sm dark:bg-slate-900">
            <span className="text-slate-700 dark:text-slate-300">
              Wireless Scanner
            </span>
            <span className="font-mono font-semibold text-slate-900 dark:text-white">
              18 in stock
            </span>
          </div>
          <div className="flex items-center justify-between rounded-[10px] bg-white px-3 py-2 shadow-soft-sm dark:bg-slate-900">
            <span className="text-slate-700 dark:text-slate-300">
              Thermal Paper Roll
            </span>
            <span className="rounded-full bg-orange-50 px-2 py-0.5 font-semibold text-orange-700 dark:bg-orange-950/60 dark:text-orange-300">
              Low: 3 left
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "booking") {
    return (
      <div className="rounded-[12px] border border-slate-200/60 bg-slate-50/80 p-4 text-xs dark:border-slate-700 dark:bg-slate-800/50">
        <div className="flex items-center justify-between border-b border-slate-200/60 pb-2.5 dark:border-slate-700">
          <span className="inline-flex items-center gap-1.5 font-heading font-semibold text-slate-800 dark:text-slate-100">
            <Calendar className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            Self-Serve Slots
          </span>
          <span className="rounded-full border border-indigo-200/60 bg-indigo-50 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
            Auto-Remind
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[11px]">
          <div className="rounded-[8px] bg-white py-2 text-center text-slate-400 line-through shadow-soft-sm dark:bg-slate-900">
            10:00 AM
          </div>
          <div className="rounded-[8px] bg-indigo-600 py-2 text-center font-semibold text-white shadow-sm">
            11:30 AM
          </div>
          <div className="rounded-[8px] bg-white py-2 text-center font-medium text-slate-700 shadow-soft-sm dark:bg-slate-900 dark:text-slate-200">
            02:00 PM
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
          Reminder queued 24h before visit
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[12px] border border-slate-200/60 bg-slate-50/80 p-4 text-xs dark:border-slate-700 dark:bg-slate-800/50">
      <div className="flex items-center justify-between border-b border-slate-200/60 pb-2.5 dark:border-slate-700">
        <span className="inline-flex items-center gap-1.5 font-heading font-semibold text-slate-800 dark:text-slate-100">
          <Workflow className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
          Routing Pipeline
        </span>
        <span className="rounded-full border border-emerald-200/60 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300">
          Active
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-1 text-[11px]">
        <span className="rounded-[8px] bg-white px-2.5 py-2 font-medium text-slate-700 shadow-soft-sm dark:bg-slate-900 dark:text-slate-200">
          New Lead
        </span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
        <span className="rounded-[8px] bg-white px-2.5 py-2 font-medium text-slate-700 shadow-soft-sm dark:bg-slate-900 dark:text-slate-200">
          Assign
        </span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
        <span className="rounded-[8px] bg-orange-500 px-2.5 py-2 font-semibold text-white shadow-sm">
          Notify
        </span>
      </div>
    </div>
  );
}

export function ConceptProjectsSection() {
  const [selected, setSelected] = useState<ConceptProject | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="concept-demos"
      className="border-y border-slate-200/80 bg-slate-50 py-20 lg:py-24 dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <FadeIn className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-indigo-700 sm:text-sm dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Layers className="h-3.5 w-3.5 text-orange-500" />
              Self-Initiated Concept Demos — Built to showcase our engineering quality.
            </div>
            <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              Working Demos You Can Test Today
            </h2>
          </div>
          <p className="max-w-md font-body text-base leading-relaxed text-slate-600 lg:text-right dark:text-slate-300">
            Instead of borrowing logos, we built interactive concept systems so
            you can inspect our product thinking firsthand.
          </p>
        </FadeIn>

        <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3 xl:gap-8">
          {CONCEPT_PROJECTS.map((project) => (
            <StaggerCard
              key={project.id}
              className="group flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-soft-xl lg:p-7 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900/60"
            >
              <div>
                <ProjectMiniPreview type={project.previewType} />
                <p className="mt-5 font-heading text-xs font-semibold uppercase tracking-wider text-orange-500">
                  {project.category}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-[12px] border border-slate-200 bg-white px-4 py-2.5 font-heading text-xs font-semibold text-slate-800 shadow-soft-sm transition-all hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700/80"
                >
                  Inspect Details
                </button>
                <Link
                  href={project.demoHref}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[12px] bg-indigo-600 px-4 py-2.5 font-heading text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-700"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>

      {/* Expandable Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="concept-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[24px] border border-slate-200 bg-white p-6 shadow-soft-xl sm:p-8 dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[12px] bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="font-heading text-xs font-semibold uppercase tracking-wider text-orange-500">
                {selected.category}
              </p>
              <h3
                id="concept-modal-title"
                className="mt-1 font-heading text-2xl font-bold text-slate-900 dark:text-white"
              >
                {selected.title}
              </h3>

              <div className="mt-5 space-y-4">
                <div className="rounded-[12px] border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    The Problem
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selected.problem}
                  </p>
                </div>

                <div className="rounded-[12px] border border-indigo-200/60 bg-indigo-50/70 p-4 dark:border-indigo-800/60 dark:bg-indigo-950/40">
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    Our Solution
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {selected.solution}
                  </p>
                </div>

                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Features
                  </p>
                  <ul className="mt-2 space-y-2">
                    {selected.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack confined strictly to expandable modal details */}
                <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="font-heading text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Technical Architecture
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-indigo-50 px-2.5 py-1 font-mono text-xs text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="cursor-pointer rounded-[12px] border border-slate-200 px-4 py-2.5 font-heading text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Close
                </button>
                <Link
                  href={selected.demoHref}
                  className="inline-flex items-center gap-2 rounded-[12px] bg-indigo-600 px-5 py-2.5 font-heading text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
                >
                  Open Interactive Demo
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
