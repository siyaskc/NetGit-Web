import type { Metadata } from "next";
import { Geist_Mono, Inter, Outfit } from "next/font/google";
import { ReleaseProvider } from "@/components/ReleaseProvider";
import { ContactProvider } from "@/components/ContactProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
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
  metadataBase: new URL("https://net-git.pages.dev"),
  title: "NetGit — 360° Windows Network Diagnostic & Security Workstation",
  description:
    "Turn Network Chaos Into Instant Clarity. Diagnose Layer 1–7 failures, port blocks, and TLS anomalies in one click — powered by 100% offline, read-only diagnostics.",
  authors: [{ name: "Siyas (siyaskc)", url: "https://siyas.vercel.app/" }],
  creator: "Siyas (siyaskc)",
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
    url: "https://net-git.pages.dev",
    type: "website",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('netgit-theme');var m=(t==='light'||t==='dark'||t==='system')?t:'system';var d=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0B1120] font-sans dark:bg-[#050814] dark:text-[#F8FAFC]">
        <ThemeProvider>
          <ReleaseProvider>
            <ContactProvider>{children}</ContactProvider>
          </ReleaseProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
