"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  MessageCircleWarning,
  PackageCheck,
  ReceiptText,
  Sparkles,
} from "lucide-react";

export function HeroChaosToOrder() {
  const [mode, setMode] = useState<"chaos" | "order">("order");

  return (
    <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-white p-6 shadow-soft-xl sm:p-8 dark:border-slate-800 dark:bg-slate-900">
      {/* Top Bar matching reference window preview */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-amber-400" />
          <div className="h-3 w-3 rounded-full bg-emerald-400" />
        </div>

        <div
          role="tablist"
          aria-label="Workflow state comparison"
          className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "chaos"}
            onClick={() => setMode("chaos")}
            className={`cursor-pointer rounded-full px-3 py-1 transition-all ${
              mode === "chaos"
                ? "bg-white font-semibold text-slate-900 shadow-soft-sm dark:bg-slate-700 dark:text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            Manual Chaos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "order"}
            onClick={() => setMode("order")}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 transition-all ${
              mode === "order"
                ? "bg-indigo-600 font-semibold text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Sparkles className="h-3 w-3 text-orange-300" />
            Organized System
          </button>
        </div>
      </div>

      {/* Animated Stage */}
      <div className="min-h-[296px]">
        <AnimatePresence mode="wait">
          {mode === "chaos" ? (
            <motion.div
              key="chaos"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3.5"
            >
              <div className="flex items-center justify-between rounded-[12px] border border-orange-200/80 bg-orange-50/70 px-4 py-3.5 dark:border-orange-900/50 dark:bg-orange-950/30">
                <div className="flex items-center gap-3">
                  <FileSpreadsheet className="h-5 w-5 shrink-0 text-orange-600 dark:text-orange-400" />
                  <div>
                    <p className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                      Stock_Final_v4_OLD.xlsx
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Updated 4 days ago • Counts don&apos;t match shelf
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-semibold text-orange-700 dark:bg-orange-900/60 dark:text-orange-300">
                  Outdated
                </span>
              </div>

              <div className="flex items-center justify-between rounded-[12px] border border-red-200/80 bg-red-50/70 px-4 py-3.5 dark:border-red-900/50 dark:bg-red-950/30">
                <div className="flex items-center gap-3">
                  <MessageCircleWarning className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                  <div>
                    <p className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                      6 Missed Booking Calls
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Manual calendar double-booked at 3:00 PM
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-semibold text-red-700 dark:bg-red-900/60 dark:text-red-300">
                  Delayed
                </span>
              </div>

              <div className="flex items-center justify-between rounded-[12px] border border-slate-200/80 bg-slate-50 px-4 py-3.5 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" />
                  <div>
                    <p className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                      Pending Paper Invoices (14)
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Manual copy-paste required every evening
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <AlertCircle className="h-3.5 w-3.5 text-orange-500" />
                  Manual
                </span>
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setMode("order")}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-heading text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                >
                  See how custom software organizes this
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="order"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3.5"
            >
              {/* Token-styled Metric Bars */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-[12px] border border-slate-200/60 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50">
                  <p className="font-mono text-[11px] text-slate-400">
                    INVENTORY
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-slate-900 dark:text-white">
                    Synced
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    Live Alerts
                  </p>
                </div>
                <div className="rounded-[12px] border border-slate-200/60 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50">
                  <p className="font-mono text-[11px] text-slate-400">
                    BILLING
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-slate-900 dark:text-white">
                    Instant
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                    Tax-Ready
                  </p>
                </div>
                <div className="rounded-[12px] border border-slate-200/60 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50">
                  <p className="font-mono text-[11px] text-slate-400">
                    BOOKINGS
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-slate-900 dark:text-white">
                    24/7
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-orange-500">
                    Auto-Remind
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-[12px] bg-indigo-600 px-4 py-3.5 text-white shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-white/15">
                    <PackageCheck className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold">
                      Stock Updated Automatically
                    </p>
                    <p className="text-xs text-indigo-100">
                      Low-stock reorder alert sent to supplier
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
              </div>

              <div className="flex items-center justify-between rounded-[12px] border border-slate-200/60 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-orange-50 text-orange-500 dark:bg-orange-950/60">
                    <ReceiptText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                      Digital Invoice Sent
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Customer receipt &amp; daily ledger updated
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-200/60 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Automated
                </span>
              </div>

              <div className="flex items-center justify-between rounded-[12px] border border-slate-200/60 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                    <CalendarCheck2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                      Client Slot Confirmed Online
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Calendar synced • Reminder scheduled
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-indigo-200/60 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                  Zero Effort
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 animate-ping rounded-full bg-emerald-500" />
          Interactive Operations Preview
        </span>
        <span className="font-mono text-[11px]">FOUR SILICON</span>
      </div>
    </div>
  );
}
