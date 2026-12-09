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
      <div className="border border-zinc-200 bg-zinc-50 p-3.5 text-xs">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900">
            <ShoppingBag className="h-3.5 w-3.5 text-zinc-950" />
            Counter &amp; Stock
          </span>
          <span className="border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700">
            LIVE SYNC
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="flex items-center justify-between border border-zinc-200/70 bg-white px-2.5 py-1.5">
            <span className="text-zinc-700">Wireless Scanner</span>
            <span className="font-mono font-semibold text-zinc-950">
              18 in stock
            </span>
          </div>
          <div className="flex items-center justify-between border border-zinc-200/70 bg-white px-2.5 py-1.5">
            <span className="text-zinc-700">Thermal Paper Roll</span>
            <span className="border border-amber-200 bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
              LOW: 3 LEFT
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "booking") {
    return (
      <div className="border border-zinc-200 bg-zinc-50 p-3.5 text-xs">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900">
            <Calendar className="h-3.5 w-3.5 text-zinc-950" />
            Self-Serve Slots
          </span>
          <span className="border border-zinc-300 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-800">
            AUTO-REMIND
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 font-mono text-[11px]">
          <div className="border border-zinc-200 bg-white py-1.5 text-center text-zinc-400 line-through">
            10:00 AM
          </div>
          <div className="bg-[#111214] py-1.5 text-center font-semibold text-white">
            11:30 AM
          </div>
          <div className="border border-zinc-200 bg-white py-1.5 text-center font-medium text-zinc-800">
            02:00 PM
          </div>
        </div>
        <p className="mt-2 font-mono text-[10px] text-zinc-500">
          Reminder queued 24h before visit
        </p>
      </div>
    );
  }

  return (
    <div className="border border-zinc-200 bg-zinc-50 p-3.5 text-xs">
      <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
        <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900">
          <Workflow className="h-3.5 w-3.5 text-zinc-950" />
          Routing Pipeline
        </span>
        <span className="border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700">
          ACTIVE
        </span>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-1 font-mono text-[10px]">
        <span className="border border-zinc-200 bg-white px-2 py-1.5 font-medium text-zinc-800">
          New Lead
        </span>
        <ArrowRight className="h-3 w-3 shrink-0 text-zinc-400" />
        <span className="border border-zinc-200 bg-white px-2 py-1.5 font-medium text-zinc-800">
          Assign
        </span>
        <ArrowRight className="h-3 w-3 shrink-0 text-zinc-400" />
        <span className="bg-[#111214] px-2 py-1.5 font-semibold text-white">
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
      className="border-y border-zinc-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-2xl">
          <div className="inline-flex items-center gap-2 border border-zinc-300 bg-zinc-50 px-3 py-1 font-mono text-[11px] font-semibold text-zinc-800">
            <Layers className="h-3.5 w-3.5" />
            Self-Initiated Concept Demos — Built to showcase our engineering quality.
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Working Demos You Can Test Today
          </h2>
          <p className="mt-3 text-base text-zinc-600">
            Instead of borrowing logos, we built interactive concept systems so
            you can inspect our product thinking firsthand.
          </p>
        </FadeIn>

        <StaggerGrid className="mt-10 grid gap-6 lg:grid-cols-3">
          {CONCEPT_PROJECTS.map((project, idx) => (
            <StaggerCard
              key={project.id}
              className="flex flex-col justify-between rounded-sm border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-950"
            >
              <div>
                <ProjectMiniPreview type={project.previewType} />
                <div className="mt-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  <span>{project.category}</span>
                  <span>0{idx + 1}</span>
                </div>
                <h3 className="mt-1.5 text-xl font-bold text-zinc-950">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-zinc-100 pt-4">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex flex-1 items-center justify-center rounded-sm border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-50"
                >
                  Inspect Details
                </button>
                <Link
                  href={project.demoHref}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#111214] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="concept-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-sm border border-zinc-300 bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-transparent text-zinc-500 transition-colors hover:border-zinc-200 hover:bg-zinc-50 hover:text-zinc-950"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                {selected.category}
              </p>
              <h3
                id="concept-modal-title"
                className="mt-1 text-2xl font-bold text-zinc-950"
              >
                {selected.title}
              </h3>

              <div className="mt-5 space-y-4">
                <div className="border border-zinc-200 bg-zinc-50 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    The Problem
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-700">
                    {selected.problem}
                  </p>
                </div>

                <div className="border border-zinc-950 bg-zinc-950 p-4 text-white">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Our Solution
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                    {selected.solution}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    Key Features
                  </p>
                  <ul className="mt-2 space-y-2">
                    {selected.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-zinc-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack confined strictly to expandable modal details */}
                <div className="border-t border-zinc-100 pt-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Technical Architecture
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-100 pt-4">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-sm border border-zinc-300 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-700 hover:bg-zinc-50"
                >
                  Close
                </button>
                <Link
                  href={selected.demoHref}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#111214] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800"
                >
                  Open Interactive Demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
