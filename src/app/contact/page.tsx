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
    <>
      <section className="bg-architectural-grid border-b border-zinc-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              Contact Us
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
              Let&apos;s Map Out a Practical Solution
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
              Share what you are looking to build or automate. You will hear
              back directly from our founders.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Column: Friction-Free Inquiry Form */}
            <FadeIn className="lg:col-span-7">
              <ContactForm />
            </FadeIn>

            {/* Right Column: Direct Channels */}
            <FadeIn delay={0.1} className="lg:col-span-5">
              <div className="rounded-sm border border-zinc-200 bg-white p-6 sm:p-8">
                <h2 className="text-lg font-bold text-zinc-950">
                  Direct Channels
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  Prefer email or want to check our work directly?
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#111214] text-white">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-0.5 block text-sm font-semibold text-zinc-950 hover:underline"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-800">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                        Operating Region
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-zinc-950">
                        {SITE_CONFIG.location}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-zinc-100 pt-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                      Social Links
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <a
                        href={SITE_CONFIG.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-sm border border-zinc-300 px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </a>
                      <a
                        href={SITE_CONFIG.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-sm border border-zinc-300 px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex items-start gap-3 border border-zinc-300 bg-zinc-50 p-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-950" />
                  <p className="text-xs font-medium leading-relaxed text-zinc-700">
                    {SITE_CONFIG.responseNote}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
