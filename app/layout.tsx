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
    "NetGit v5.2.7 — 360° Windows & Linux Network & Endpoint Security Workstation",
  description:
    "Read-only Windows (asInvoker) and Linux network diagnostics, netdiscover topology mapping, Endpoint Security auditing, bilingual AI Assistant (EN / മലയാളം), Nmap & Wireshark tools, and XML/HTML/PDF reports with Privacy Guard default anonymization.",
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
    "NetGit v5.2.7",
    "Windows Network Diagnostics",
    "Linux Network Diagnostics",
    "netdiscover Topology Map",
    "Endpoint Security Audit",
    "XML HTML PDF Network Reports",
    "SHA-256 Verified Diagnostics",
    "WinGet siyaskc.NetGit",
  ],
  openGraph: {
    title: "NetGit v5.2.7 — Turn Network Chaos Into Instant Clarity",
    description:
      "Standard-user Windows & Linux launch with optional UAC elevation, fast host discovery, netdiscover peer topology, bilingual EN/Malayalam AI Assistant, Nmap/TShark integration, and XML/HTML/PDF exports.",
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
