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
} from "lucide-react";

export function HeroChaosToOrder() {
  const [mode, setMode] = useState<"chaos" | "order">("order");

  return (
    <div className="relative rounded-sm border border-zinc-300 bg-white p-4 shadow-xs sm:p-6">
      {/* Top Bar + Interactive Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 bg-zinc-950" />
          <span className="h-2 w-2 bg-zinc-400" />
          <span className="h-2 w-2 bg-zinc-200" />
          <span className="ml-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            System View
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Workflow state comparison"
          className="inline-flex border border-zinc-200 bg-zinc-100 p-0.5 text-xs font-medium"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "chaos"}
            onClick={() => setMode("chaos")}
            className={`px-3 py-1.5 transition-all ${
              mode === "chaos"
                ? "bg-white font-semibold text-zinc-950 shadow-2xs"
                : "text-zinc-500 hover:text-zinc-950"
            }`}
          >
            Manual Chaos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "order"}
            onClick={() => setMode("order")}
            className={`px-3 py-1.5 transition-all ${
              mode === "order"
                ? "bg-[#111214] font-semibold text-white"
                : "text-zinc-500 hover:text-zinc-950"
            }`}
          >
            Organized System
          </button>
        </div>
      </div>

      {/* Animated Stage */}
      <div className="mt-5 min-h-[290px]">
        <AnimatePresence mode="wait">
          {mode === "chaos" ? (
            <motion.div
              key="chaos"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between border border-amber-200 bg-amber-50/60 px-4 py-3">
                <div className="flex items-center gap-3">
                  <FileSpreadsheet className="h-5 w-5 shrink-0 text-amber-700" />
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">
                      Stock_Final_v4_OLD.xlsx
                    </p>
                    <p className="text-xs text-zinc-600">
                      Updated 4 days ago • Counts don&apos;t match shelf
                    </p>
                  </div>
                </div>
                <span className="border border-amber-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-amber-800">
                  Outdated
                </span>
              </div>

              <div className="flex items-center justify-between border border-rose-200 bg-rose-50/50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <MessageCircleWarning className="h-5 w-5 shrink-0 text-rose-700" />
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">
                      6 Missed Booking Calls
                    </p>
                    <p className="text-xs text-zinc-600">
                      Manual calendar double-booked at 3:00 PM
                    </p>
                  </div>
                </div>
                <span className="border border-rose-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-rose-800">
                  Delayed
                </span>
              </div>

              <div className="flex items-center justify-between border border-zinc-200 bg-zinc-50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-zinc-500" />
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">
                      Pending Paper Invoices (14)
                    </p>
                    <p className="text-xs text-zinc-600">
                      Manual copy-paste required every evening
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-zinc-600">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                  Manual
                </span>
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setMode("order")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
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
              className="space-y-3"
            >
              {/* Clean KPI Row */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="border border-zinc-200 bg-zinc-50 p-3">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                    Inventory
                  </p>
                  <p className="mt-1 text-lg font-bold text-zinc-950">
                    Synced
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-emerald-700">
                    Live Alerts On
                  </p>
                </div>
                <div className="border border-zinc-200 bg-zinc-50 p-3">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                    Invoicing
                  </p>
                  <p className="mt-1 text-lg font-bold text-zinc-950">
                    Instant
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-zinc-700">
                    Tax-Ready PDF
                  </p>
                </div>
                <div className="border border-zinc-200 bg-zinc-50 p-3">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                    Bookings
                  </p>
                  <p className="mt-1 text-lg font-bold text-zinc-950">
                    24/7
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-emerald-700">
                    Auto-Reminders
                  </p>
                </div>
              </div>

              {/* Clean Live Feed Items */}
              <div className="flex items-center justify-between border border-zinc-300 bg-zinc-50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center bg-[#111214] text-white">
                    <PackageCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">
                      Stock Updated Automatically
                    </p>
                    <p className="text-xs text-zinc-600">
                      Low-stock reorder alert sent to supplier
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              </div>

              <div className="flex items-center justify-between border border-zinc-200 bg-white px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center border border-zinc-200 bg-zinc-100 text-zinc-900">
                    <ReceiptText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">
                      Digital Invoice Sent
                    </p>
                    <p className="text-xs text-zinc-600">
                      Customer receipt &amp; daily ledger updated
                    </p>
                  </div>
                </div>
                <span className="border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-emerald-800">
                  Automated
                </span>
              </div>

              <div className="flex items-center justify-between border border-zinc-200 bg-white px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center border border-zinc-200 bg-zinc-100 text-zinc-900">
                    <CalendarCheck2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">
                      Client Slot Confirmed Online
                    </p>
                    <p className="text-xs text-zinc-600">
                      Calendar synced • Reminder scheduled
                    </p>
                  </div>
                </div>
                <span className="border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-zinc-800">
                  Zero Effort
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
