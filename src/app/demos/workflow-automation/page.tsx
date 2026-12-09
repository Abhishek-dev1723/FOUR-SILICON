"use client";

import React, { useState } from "react";
import { CheckCircle2, Play, RotateCw, Workflow } from "lucide-react";
import { DemoHeader } from "@/components/DemoHeader";

interface RunEvent {
  id: string;
  lead: string;
  source: string;
  assignedTo: string;
  status: string;
  timestamp: string;
}

const SAMPLE_TRIGGERS = [
  { lead: "Northstar Dental Clinic", source: "Website Inquiry" },
  { lead: "Metro Fresh Mart", source: "Partner Referral" },
  { lead: "Apex Logistics Co.", source: "Quote Form" },
];

export default function WorkflowAutomationDemoPage() {
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);
  const [triggerCursor, setTriggerCursor] = useState<number>(0);
  const [logs, setLogs] = useState<RunEvent[]>([
    {
      id: "init-1",
      lead: "Greenleaf Pharmacy",
      source: "Website Inquiry",
      assignedTo: "Operations Lead",
      status: "Routed & Confirmed",
      timestamp: "Just now",
    },
  ]);

  const pipelineSteps = [
    "Capture incoming request",
    "Validate & enrich record",
    "Assign team owner",
    "Send instant confirmation",
  ];

  const triggerAutomation = () => {
    if (running) return;
    setRunning(true);
    setStepIndex(1);

    const sample = SAMPLE_TRIGGERS[triggerCursor % SAMPLE_TRIGGERS.length];
    setTriggerCursor((c) => c + 1);

    setTimeout(() => setStepIndex(2), 350);
    setTimeout(() => setStepIndex(3), 700);
    setTimeout(() => {
      setStepIndex(4);
      setLogs((prev) => [
        {
          id: String(Date.now()),
          lead: sample.lead,
          source: sample.source,
          assignedTo:
            sample.source === "Partner Referral"
              ? "Partner Desk"
              : "Founder Inbox",
          status: "Routed & Confirmed",
          timestamp: "Completed in 1.1s",
        },
        ...prev,
      ]);
      setRunning(false);
    }, 1050);
  };

  return (
    <div className="min-h-[80vh] bg-slate-50 pb-16 dark:bg-[#0B0F19]">
      <DemoHeader
        title="Workflow Automation Engine"
        subtitle="Trigger a simulated client request to watch automatic routing, assignment, and confirmation."
      />

      <div className="mx-auto mt-8 w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-heading text-base font-bold text-slate-900 dark:text-white">
                <Workflow className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Automated Pipeline
              </h2>
              <button
                type="button"
                disabled={running}
                onClick={triggerAutomation}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[12px] bg-orange-500 px-4 py-2 font-heading text-xs font-semibold text-white shadow-sm transition-colors hover:bg-orange-600 disabled:bg-orange-300"
              >
                {running ? (
                  <>
                    <RotateCw className="h-3.5 w-3.5 animate-spin" />
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Simulate New Inquiry
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {pipelineSteps.map((label, idx) => {
                const currentStep = idx + 1;
                const completed = stepIndex >= currentStep;
                return (
                  <div
                    key={label}
                    className={`flex items-center justify-between rounded-[12px] border px-4 py-3.5 transition-all ${
                      completed
                        ? "border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/60 dark:bg-emerald-950/40"
                        : "border-slate-200/70 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-xs font-bold ${
                          completed
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {currentStep}
                      </span>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        {label}
                      </span>
                    </div>
                    {completed && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
              Automation Activity Log
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Every processed request is tracked with zero manual copy-paste.
            </p>

            <div className="mt-4 space-y-3">
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-[12px] border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                      {entry.lead}
                    </p>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {entry.status}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <span>
                      Source: {entry.source} → Owner: {entry.assignedTo}
                    </span>
                    <span className="text-slate-400">{entry.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
