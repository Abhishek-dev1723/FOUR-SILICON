"use client";

import React, { useState } from "react";
import { Bell, CalendarCheck2, Clock, User } from "lucide-react";
import { DemoHeader } from "@/components/DemoHeader";

const SERVICES = [
  { id: "consult", name: "Initial Consultation", duration: "30 mins" },
  { id: "followup", name: "Follow-Up Visit", duration: "20 mins" },
  { id: "assessment", name: "Full Assessment", duration: "45 mins" },
];

const INITIAL_SLOTS = [
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
];

interface BookingRecord {
  id: string;
  client: string;
  service: string;
  slot: string;
  reminderQueued: boolean;
}

export default function AppointmentBookingDemoPage() {
  const [selectedService, setSelectedService] = useState(SERVICES[0].id);
  const [selectedSlot, setSelectedSlot] = useState("11:30 AM");
  const [clientName, setClientName] = useState("");
  const [sendReminder, setSendReminder] = useState(true);
  const [bookings, setBookings] = useState<BookingRecord[]>([
    {
      id: "b1",
      client: "Maya Patel",
      service: "Initial Consultation",
      slot: "10:30 AM",
      reminderQueued: true,
    },
  ]);

  const bookedSlots = bookings.map((b) => b.slot);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || bookedSlots.includes(selectedSlot)) return;
    const serviceObj = SERVICES.find((s) => s.id === selectedService);
    setBookings((prev) => [
      {
        id: String(Date.now()),
        client: clientName.trim(),
        service: serviceObj?.name || "Consultation",
        slot: selectedSlot,
        reminderQueued: sendReminder,
      },
      ...prev,
    ]);
    setClientName("");
    const nextAvailable = INITIAL_SLOTS.find(
      (s) => s !== selectedSlot && !bookedSlots.includes(s)
    );
    if (nextAvailable) setSelectedSlot(nextAvailable);
  };

  return (
    <div className="min-h-[80vh] bg-slate-50 pb-16 dark:bg-[#0B0F19]">
      <DemoHeader
        title="Appointment Booking Platform"
        subtitle="Book a slot below to preview self-serve scheduling and automated client reminders."
      />

      <div className="mx-auto mt-8 w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleBook}
            className="rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md lg:col-span-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
              Client Self-Serve Booking
            </h2>

            <div className="mt-5">
              <label className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                1. Choose Service
              </label>
              <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                {SERVICES.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedService(svc.id)}
                    className={`cursor-pointer rounded-[12px] border p-3 text-left transition-all ${
                      selectedService === svc.id
                        ? "border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600 dark:bg-indigo-950/60"
                        : "border-slate-200 hover:border-slate-300 dark:border-slate-700"
                    }`}
                  >
                    <p className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                      {svc.name}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <Clock className="h-3 w-3" />
                      {svc.duration}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Select Open Time Slot
              </label>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {INITIAL_SLOTS.map((slot) => {
                  const taken = bookedSlots.includes(slot);
                  const active = selectedSlot === slot && !taken;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={taken}
                      onClick={() => setSelectedSlot(slot)}
                      className={`cursor-pointer rounded-[12px] border py-2.5 font-mono text-xs font-semibold transition-all ${
                        taken
                          ? "cursor-not-allowed border-slate-100 bg-slate-100 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-800"
                          : active
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="demo-client-name"
                  className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  3. Client Name
                </label>
                <input
                  id="demo-client-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Priya Nair"
                  className="mt-2 w-full rounded-[12px] border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex items-end">
                <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-[12px] border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={sendReminder}
                    onChange={(e) => setSendReminder(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
                  />
                  Auto-send 24h reminder
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={!clientName.trim() || bookedSlots.includes(selectedSlot)}
              className="mt-6 w-full cursor-pointer rounded-[12px] bg-indigo-600 py-3 font-heading text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800"
            >
              Confirm Appointment ({selectedSlot})
            </button>
          </form>

          <div className="rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-heading text-base font-bold text-slate-900 dark:text-white">
                <CalendarCheck2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Live Staff Calendar
              </h2>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {bookings.length} booked
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-[12px] border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-slate-900 dark:text-white">
                      <User className="h-3.5 w-3.5 text-slate-500" />
                      {booking.client}
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {booking.slot}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {booking.service}
                  </p>
                  {booking.reminderQueued && (
                    <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      <Bell className="h-3 w-3" />
                      24h automated reminder scheduled
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
