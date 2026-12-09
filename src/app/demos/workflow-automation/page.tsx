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
    <div className="min-h-[80vh] bg-[#FAFAFA] pb-16">
      <DemoHeader
        title="Workflow Automation Engine"
        subtitle="Trigger a simulated client request to watch automatic routing, assignment, and confirmation."
      />

      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Trigger & Pipeline Visualizer */}
          <div className="rounded-sm border border-zinc-200 bg-white p-6 lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-zinc-950">
                <Workflow className="h-4 w-4 text-zinc-950" />
                Automated Pipeline
              </h2>
              <button
                type="button"
                disabled={running}
                onClick={triggerAutomation}
                className="inline-flex items-center gap-2 rounded-sm bg-[#111214] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800 disabled:bg-zinc-400"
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
                    className={`flex items-center justify-between rounded-sm border px-4 py-3.5 transition-all ${
                      completed
                        ? "border-emerald-200 bg-emerald-50/70"
                        : "border-zinc-200 bg-zinc-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-6 w-6 items-center justify-center font-mono text-xs font-bold ${
                          completed
                            ? "bg-emerald-700 text-white"
                            : "bg-zinc-200 text-zinc-700"
                        }`}
                      >
                        {currentStep}
                      </span>
                      <span className="text-sm font-medium text-zinc-950">
                        {label}
                      </span>
                    </div>
                    {completed && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Activity Audit Log */}
          <div className="rounded-sm border border-zinc-200 bg-white p-6 lg:col-span-6">
            <h2 className="text-base font-bold text-zinc-950">
              Automation Activity Log
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Every processed request is tracked with zero manual copy-paste.
            </p>

            <div className="mt-4 space-y-3">
              {logs.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-sm border border-zinc-200 bg-zinc-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-zinc-950">
                      {entry.lead}
                    </p>
                    <span className="border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium uppercase text-emerald-800">
                      {entry.status}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600">
                    <span>
                      Source: {entry.source} → Owner: {entry.assignedTo}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {entry.timestamp}
                    </span>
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
