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
    <div className="min-h-[80vh] bg-[#FAFAFA] pb-16">
      <DemoHeader
        title="Appointment Booking Platform"
        subtitle="Book a slot below to preview self-serve scheduling and automated client reminders."
      />

      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Self-serve booking card */}
          <form
            onSubmit={handleBook}
            className="rounded-sm border border-zinc-200 bg-white p-6 lg:col-span-7"
          >
            <h2 className="text-base font-bold text-zinc-950">
              Client Self-Serve Booking
            </h2>

            <div className="mt-5">
              <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                1. Choose Service
              </label>
              <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                {SERVICES.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedService(svc.id)}
                    className={`rounded-sm border p-3 text-left transition-all ${
                      selectedService === svc.id
                        ? "border-zinc-950 bg-zinc-950 text-white"
                        : "border-zinc-200 hover:border-zinc-950"
                    }`}
                  >
                    <p className="text-sm font-semibold">{svc.name}</p>
                    <p
                      className={`mt-1 inline-flex items-center gap-1 font-mono text-[11px] ${
                        selectedService === svc.id
                          ? "text-zinc-300"
                          : "text-zinc-500"
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      {svc.duration}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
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
                      className={`rounded-sm border py-2.5 font-mono text-xs font-semibold transition-all ${
                        taken
                          ? "cursor-not-allowed border-zinc-100 bg-zinc-100 text-zinc-400 line-through"
                          : active
                            ? "border-[#111214] bg-[#111214] text-white"
                            : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-950"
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
                  className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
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
                  className="mt-2 w-full rounded-sm border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                />
              </div>

              <div className="flex items-end">
                <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-sm border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-medium text-zinc-800">
                  <input
                    type="checkbox"
                    checked={sendReminder}
                    onChange={(e) => setSendReminder(e.target.checked)}
                    className="h-4 w-4 border-zinc-300 accent-[#111214]"
                  />
                  Auto-send 24h reminder
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={!clientName.trim() || bookedSlots.includes(selectedSlot)}
              className="mt-6 w-full rounded-sm bg-[#111214] py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400"
            >
              Confirm Appointment ({selectedSlot})
            </button>
          </form>

          {/* Staff Schedule View */}
          <div className="rounded-sm border border-zinc-200 bg-white p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-zinc-950">
                <CalendarCheck2 className="h-4 w-4 text-zinc-950" />
                Live Staff Calendar
              </h2>
              <span className="border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-800">
                {bookings.length} BOOKED
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-sm border border-zinc-200 bg-zinc-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950">
                      <User className="h-3.5 w-3.5 text-zinc-500" />
                      {booking.client}
                    </span>
                    <span className="bg-[#111214] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                      {booking.slot}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-600">
                    {booking.service}
                  </p>
                  {booking.reminderQueued && (
                    <p className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-emerald-700">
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
