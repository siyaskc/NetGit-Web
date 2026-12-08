<div align="center">
  <img src="./assets/banner.svg" width="100%" alt="NetGit Web banner"/>
</div>

<div align="center">
  <a href="https://net-git.pages.dev"><img src="https://img.shields.io/badge/Live_Demo-net--git.pages.dev-0F172A?style=for-the-badge&labelColor=0F172A&logo=cloudflarepages&logoColor=22D3EE" alt="Live demo"/></a>
  <img src="https://img.shields.io/badge/Stack-Next.js_16_·_TypeScript_·_Tailwind_4-0F172A?style=for-the-badge&labelColor=0F172A&logo=nextdotjs&logoColor=22D3EE" alt="Tech stack"/>
  <a href="https://github.com/siyaskc/NetGit"><img src="https://img.shields.io/badge/App-siyaskc%2FNetGit-0F172A?style=for-the-badge&labelColor=0F172A&logo=github&logoColor=22D3EE" alt="Desktop app"/></a>
</div>

<img align="right" src="./assets/readme-hero.svg" width="300" alt="Minimal browser window wireframe with a download button and a SHA-256 verified chip"/>

This is the marketing and download site for **[NetGit](https://github.com/siyaskc/NetGit)**: an offline, read-only network diagnostic and security tool that finds the root cause, then hands you the exact fix command.

<br clear="all"/>

---

<h2 align="center">Features</h2>

- **Live release data:** pulls the latest version, file sizes and checksum link straight from GitHub Releases
- **Integrity first:** the download modal shows copy-ready SHA-256 verification commands
- **Light, dark or system theme:** remembered between visits
- **Support form:** posts to Web3Forms with a honeypot field against bots
- **Fully static:** exported with `next build`, so it deploys anywhere

<h2 align="center">Architecture</h2>

The page is a static Next.js export. In the browser it asks the GitHub Releases API for the latest build and falls back to a built-in release if that fails.

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#0f172a','primaryTextColor':'#e5e7eb','primaryBorderColor':'#22d3ee','secondaryColor':'#0f172a','tertiaryColor':'#0b1220','lineColor':'#64748b','edgeLabelBackground':'#0b1220','clusterBkg':'#0b1220','clusterBorder':'#1f2937','fontFamily':'monospace'}}}%%
flowchart TB
    N["Next.js app<br/>static export"] --> G["GitHub Releases API<br/>latest version, sizes, checksums"]
    N --> FB["Fallback release<br/>lib/release.ts"]
    G --> V["SHA-256 verification<br/>copy-ready commands"]
    FB --> V
    V --> CF["Cloudflare Pages<br/>public/_headers"]
    classDef core fill:#0f172a,stroke:#22d3ee,stroke-width:2px,color:#e5e7eb;
    classDef edge fill:#0b1220,stroke:#334155,stroke-width:1.5px,color:#cbd5e1;
    class V core;
    class N,G,FB,CF edge;
```

---

<br/>

<h2 align="center">Features</h2>

## Page Sections

| **Hero** | One-click full root-cause scan, exact CLI remediation, offline and read-only, SHA-256 verified |
| **Engine pillars** | Multi-thread port scan, proxy and hosts audit, DNS vs raw IP split, VirusTotal / AbuseIPDB lookups, a pure-Python LAN and TLS engine |
| **Showcases** | Offline AI root-cause reasoning, Copy Fix Command, live watch mode with latency spike alerts, report anonymization |
| **Security bento** | Zero telemetry, DPAPI-encrypted API connectors, automatic report anonymization, in-app update notifier |
| **Install and metrics** | Install steps, including what to do about the *"Windows protected your PC"* prompt |
| **Contact** | A support form and a launch banner |

---

## Tech Stack

![Next.js](https://img.shields.io/badge/Next.js_16-0B0F14?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-00E5FF?style=for-the-badge&logo=react&logoColor=0B0F14)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-FF0055?style=for-the-badge&logo=framer&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)
![GitHub Releases](https://img.shields.io/badge/GitHub_Releases_API-181717?style=for-the-badge&logo=github&logoColor=white)

<br/>

<h2 align="center">Setup & Usage</h2>

## Getting Started

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/siyaskc/NetGit-Web.git
cd NetGit-Web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Edit `app/page.tsx` or anything in `components/` and the page updates live.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static export (output goes to `out/`) |
| `npm run lint` | Run ESLint |

### Environment

The support form needs a [Web3Forms](https://web3forms.com) public access key. Copy the example file and fill it in:

```bash
cp .env.example .env.local
```

```bash
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_public_key_here
```

In the Web3Forms dashboard, lock the allowed domain to your production site and turn on bot protection. Without a key the form can't send, but the rest of the site works.

### Deploy

The build is static (`output: "export"`), so any static host works. The live site runs on Cloudflare Pages. The file `public/_headers` is copied into the build and sets these response headers:

- `Content-Security-Policy`, limited to the site itself, Google Fonts, `api.github.com` and `api.web3forms.com`
- `X-Frame-Options: DENY` and `frame-ancestors 'none'`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy`

If you change which services the site calls, update the `connect-src` and `form-action` rules in that file too.

## Project Structure

```text
NetGit-Web/
├── app/
│   ├── layout.tsx            # fonts, SEO metadata, theme init script
│   ├── page.tsx              # page composition
│   └── globals.css           # Tailwind 4 + theme variables
├── components/
│   ├── HeroSection.tsx  EnginePillars.tsx  SplitShowcases.tsx
│   ├── SecurityBento.tsx  InstallAndMetrics.tsx  ContactSection.tsx
│   ├── DownloadModal.tsx  ReleaseProvider.tsx  SupportForm.tsx
│   └── ThemeProvider.tsx  ThemeToggle.tsx  ui/
├── lib/release.ts            # GitHub release parsing + URL sanitizers
├── public/_headers           # security headers for the host
├── assets/readme-hero.svg    # README illustration
└── .env.example              # Web3Forms key placeholder
```

## Author

Built by **Siyas ([@siyaskc](https://github.com/siyaskc))** · [Portfolio](https://siyas.vercel.app/) · [NetGit desktop app](https://github.com/siyaskc/NetGit)
