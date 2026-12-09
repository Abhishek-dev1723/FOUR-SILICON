import type { Metadata } from "next";
import { Clock, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to the FOUR SILICON founders to discuss your software, website, or automation project.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Wide Split Hero */}
      <section className="relative overflow-hidden bg-slate-50 py-16 lg:py-24 dark:bg-[#0B0F19]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/3 top-1/2 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/10 via-orange-500/10 to-purple-500/10 blur-3xl"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <FadeIn className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="mb-5 inline-flex items-center rounded-full border border-indigo-200/60 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-medium tracking-wide text-indigo-700 sm:text-sm dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                Initiate Partnership
              </span>
              <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl dark:text-white">
                Let&apos;s Map Out a{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-orange-500 bg-clip-text text-transparent">
                  Practical Solution
                </span>
                .
              </h1>
            </div>
            <p className="max-w-md font-body text-base leading-relaxed text-slate-600 lg:text-right sm:text-lg dark:text-slate-300">
              Share what you are looking to build or automate. You will hear
              back directly from our founders.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 dark:bg-[#0B0F19]">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 xl:gap-14">
            {/* Left Column: Friction-Free Inquiry Form */}
            <FadeIn className="lg:col-span-7">
              <ContactForm />
            </FadeIn>

            {/* Right Column: Direct Channels */}
            <FadeIn delay={0.1} className="space-y-6 lg:col-span-5">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                <div className="space-y-3 rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    Direct Email
                  </h2>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="block font-body text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div className="space-y-3 rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-orange-50 text-orange-500 dark:bg-orange-950">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    Operating Region
                  </h2>
                  <p className="font-body text-sm text-slate-600 dark:text-slate-300">
                    {SITE_CONFIG.location}
                  </p>
                </div>
              </div>

              <div className="space-y-3 rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-soft-md dark:border-slate-800 dark:bg-slate-900">
                <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-emerald-50 text-emerald-500 dark:bg-emerald-950">
                  <Clock className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  Founder Response Guarantee
                </h2>
                <p className="font-body text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {SITE_CONFIG.responseNote}
                </p>
              </div>

              {/* Social Links */}
              <div className="pt-2">
                <p className="mb-3 font-heading text-xs font-bold uppercase tracking-wider text-slate-400">
                  Connect With Our Studio
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[12px] bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-indigo-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={SITE_CONFIG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[12px] bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-indigo-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
