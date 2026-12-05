import type { Metadata } from "next";
import { Geist_Mono, Inter, Outfit } from "next/font/google";
import { ReleaseProvider } from "@/components/ReleaseProvider";
import { ContactProvider } from "@/components/ContactProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NetGit — 360° Windows Network Diagnostic & Security Workstation",
  description:
    "Turn Network Chaos Into Instant Clarity. Diagnose Layer 1–7 failures, port blocks, and TLS anomalies in one click — powered by 100% offline, read-only diagnostics.",
  keywords: [
    "NetGit",
    "Windows Network Diagnostics",
    "Offline AI Root Cause",
    "Port Scanner",
    "TLS Security Audit",
    "IT Support Workstation",
  ],
  openGraph: {
    title: "NetGit — Turn Network Chaos Into Instant Clarity",
    description:
      "Now with Offline AI Root-Cause Engine · Windows 10 & 11. 25+ Layer 1–7 checks, built-in port & TLS audits, and live watch mode.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0B1120] font-sans">
        <ReleaseProvider>
          <ContactProvider>{children}</ContactProvider>
        </ReleaseProvider>
      </body>
    </html>
  );
}
