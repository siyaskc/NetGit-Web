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
  title:
    "NetGit v4.1.0 — 360° Windows & Linux Network Diagnostic Workstation",
  description:
    "Turn Network Chaos Into Instant Clarity. Diagnose Layer 1–7 failures, port blocks, and TLS anomalies in one click with NetGit's offline AI Network Troubleshooting Assistant, frosted glass UI, and SHA-256 verified Windows & Linux builds.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  authors: [{ name: "Siyas (siyaskc)", url: "https://siyas.vercel.app/" }],
  creator: "Siyas (siyaskc)",
  keywords: [
    "NetGit",
    "NetGit v4.1.0",
    "Windows Network Diagnostics",
    "Linux Network Diagnostics",
    "AI Network Troubleshooting Assistant",
    "Port Scanner",
    "TLS Security Audit",
    "SHA-256 Verified Diagnostics",
  ],
  openGraph: {
    title: "NetGit v4.1.0 — Turn Network Chaos Into Instant Clarity",
    description:
      "Windows 10/11 & Linux x86_64. Built-in AI Network Troubleshooting Assistant (offline + redacted BYOK), sub-second startup, Full 360° Scan ring, and 100% read-only diagnostics.",
    url: "https://net-git.pages.dev",
    type: "website",
  },
};

// Default strictly to Light Mode on initial load; only enable Dark Mode when explicitly stored by user toggle.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('netgit-theme');var d=(t==='dark');document.documentElement.classList.toggle('dark',d);document.documentElement.dataset.themeMode=d?'dark':'light';}catch(e){}})();`;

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
