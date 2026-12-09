import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.companyName} | Custom Software & Business Automation Agency`,
    template: `%s | ${SITE_CONFIG.companyName}`,
  },
  description:
    "We help startups, retailers, and growing businesses streamline operations through custom software, modern web apps, and smart automation.",
  openGraph: {
    title: `${SITE_CONFIG.companyName} | Custom Software & Automation`,
    description:
      "Custom software, modern web apps, and smart automation built to save time and scale operations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-white text-slate-900 transition-colors duration-200 dark:bg-[#0B0F19] dark:text-slate-100">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
