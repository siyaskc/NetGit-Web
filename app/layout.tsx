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
  metadataBase: new URL("https://net-git.pages.dev"),
  title:
    "NetGit v5.2.2 — 360° Windows & Linux Network & Endpoint Security Workstation",
  description:
    "Turn Network Chaos Into Instant Clarity. Matte Charcoal & Electric Violet skeuomorphic workstation featuring background Endpoint Security suites, interactive bottom-rail AI assistant bot, structural pictorial SVG topology, Watch throughput telemetry, and dark-and-violet interactive PDF reports.",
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
    "NetGit v5.2.2",
    "Windows Network Diagnostics",
    "Linux Network Diagnostics",
    "Endpoint Security Suite",
    "Structural Network Topology",
    "AI Network Troubleshooting Assistant",
    "SHA-256 Verified Diagnostics",
  ],
  openGraph: {
    title: "NetGit v5.2.2 — Turn Network Chaos Into Instant Clarity",
    description:
      "Windows 10/11 & Linux x86_64. Background EndpointCheck suite, interactive AI Violet Bot, structural pictorial topology, Watch Mbps telemetry, and clickable dark-and-violet PDF reports.",
    url: "https://net-git.pages.dev",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#141519] text-[#F3F4F6] font-sans">
        <ReleaseProvider>
          <ContactProvider>{children}</ContactProvider>
        </ReleaseProvider>
      </body>
    </html>
  );
}
