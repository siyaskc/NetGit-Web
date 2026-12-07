<img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=0:0B0F14,45:0891B2,100:00E5FF&text=NetGit%20Web&fontColor=ffffff&fontSize=62&fontAlignY=38&animation=fadeIn&desc=Turn%20network%20chaos%20into%20instant%20clarity&descColor=E0FBFF&descSize=20&descAlignY=60" width="100%" alt="Charcoal to cyan gradient wave header reading NetGit Web"/>

<img align="right" src="./assets/readme-hero.svg" width="340" alt="Cyan and charcoal NetGit diagnostic window with a scanning radar and passing checks"/>

# 🛰️ NetGit Web

### The landing site for NetGit, the 360° Windows network diagnostic workstation.

This is the marketing and download site for **[NetGit](https://github.com/siyaskc/NetGit)**: an offline, read-only network diagnostic and security tool that finds the root cause, then hands you the exact fix command.

- ⚡ **Live release data:** pulls the latest version, file sizes and checksum link straight from GitHub Releases
- 🔐 **Integrity first:** the download modal shows copy-ready SHA-256 verification commands
- 🌗 **Light, dark or system theme:** remembered between visits
- 📬 **Support form:** posts to Web3Forms with a honeypot field against bots
- 🧊 **Fully static:** exported with `next build`, so it deploys anywhere

<p>
  <a href="https://net-git.pages.dev"><img src="https://img.shields.io/badge/LIVE_SITE-net--git.pages.dev-00E5FF?style=for-the-badge&logo=cloudflarepages&logoColor=0B0F14" alt="Live site"/></a>
  <a href="https://github.com/siyaskc/NetGit"><img src="https://img.shields.io/badge/DESKTOP_APP-siyaskc%2FNetGit-0B0F14?style=for-the-badge&logo=github&logoColor=00E5FF" alt="NetGit desktop app repository"/></a>
</p>

<br clear="all"/>

<div align="center">
<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=21&duration=3000&pause=900&color=00E5FF&background=0B0F14&center=true&vCenter=true&width=760&height=56&lines=Diagnose+Layer+1-7+failures+in+one+click;100%25+offline.+Read-only.+Zero+telemetry;Verify+every+download+with+SHA-256" alt="Animated typing text about one-click Layer 1 to 7 diagnostics"/>
</div>

---

## 🧭 How It Works

A static site exported at build time, with two small runtime calls from the browser: one to GitHub for release info, one to Web3Forms for support messages.

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#10151c','primaryTextColor':'#E0FBFF','primaryBorderColor':'#00E5FF','lineColor':'#00E5FF','tertiaryColor':'#0B0F14','fontFamily':'monospace'}}}%%
flowchart TB
    subgraph BUILD["🏗️ Build and deploy"]
        direction LR
        SRC["📝 Next.js 16 + React 19<br/>TypeScript + Tailwind 4"] -->|"next build<br/>output: export"| OUT["📦 Static files"]
        OUT -->|"push"| HOST["☁️ net-git.pages.dev<br/>_headers: CSP, X-Frame, COOP"]
    end

    subgraph RUN["🌐 In the visitor's browser"]
        direction TB
        USER(["👤 Visitor"]) --> PAGE["🖥️ Landing page<br/>Hero, Engine, Showcases,<br/>Security, Install, Contact"]
        PAGE --> REL["🔄 ReleaseProvider"]
        REL -->|"GET releases/latest"| GH[("🐙 GitHub Releases API<br/>siyaskc/NetGit")]
        GH -->|"tag, assets, sizes"| SAN{"🧼 URL and version<br/>sanitizers"}
        GH -. "rate limit or offline" .-> FB["🛟 Built-in fallback release"]
        SAN --> DL["⬇️ Download modal"]
        FB --> DL
        DL --> VER["🔐 SHA-256 commands<br/>plus SHA256SUMS.txt"]
        PAGE --> FORM["✉️ Support form<br/>honeypot field"]
        FORM -->|"POST"| W3F[("📨 Web3Forms")]
    end

    HOST --> PAGE

    classDef cyan fill:#00E5FF,stroke:#0B0F14,color:#0B0F14,stroke-width:2px;
    classDef dark fill:#10151c,stroke:#00E5FF,color:#E0FBFF,stroke-width:2px;
    classDef green fill:#39FF14,stroke:#0B0F14,color:#0B0F14,stroke-width:2px;
    classDef amber fill:#FFD166,stroke:#0B0F14,color:#0B0F14,stroke-width:2px;
    class USER,HOST,GH,W3F cyan;
    class SRC,OUT,PAGE,REL,FORM dark;
    class SAN,DL,VER green;
    class FB amber;
```

**Why the sanitizers matter:** `lib/release.ts` only accepts download URLs on `https://github.com/siyaskc/NetGit/`, only accepts version tags that look like `v1.2.3`, and only accepts plain asset file names. Anything else falls back to the built-in release, so a bad API response can't point the download button somewhere else.

---

## ✨ Page Sections

| Section | What visitors see |
|---|---|
| 🏠 **Hero** | One-click full root-cause scan, exact CLI remediation, offline and read-only, SHA-256 verified |
| ⚙️ **Engine pillars** | Multi-thread port scan, proxy and hosts audit, DNS vs raw IP split, VirusTotal / AbuseIPDB lookups, a pure-Python LAN and TLS engine |
| 🪟 **Showcases** | Offline AI root-cause reasoning, Copy Fix Command, live watch mode with latency spike alerts, report anonymization |
| 🛡️ **Security bento** | Zero telemetry, DPAPI-encrypted API connectors, automatic report anonymization, in-app update notifier |
| 📥 **Install and metrics** | Install steps, including what to do about the *"Windows protected your PC"* prompt |
| 📬 **Contact** | A support form and a launch banner |

---

## 🧰 Tech Stack

![Next.js](https://img.shields.io/badge/Next.js_16-0B0F14?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-00E5FF?style=for-the-badge&logo=react&logoColor=0B0F14)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-FF0055?style=for-the-badge&logo=framer&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)
![GitHub Releases](https://img.shields.io/badge/GitHub_Releases_API-181717?style=for-the-badge&logo=github&logoColor=white)

---

## 🚀 Getting Started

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

### 🔑 Environment

The support form needs a [Web3Forms](https://web3forms.com) public access key. Copy the example file and fill it in:

```bash
cp .env.example .env.local
```

```bash
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_public_key_here
```

In the Web3Forms dashboard, lock the allowed domain to your production site and turn on bot protection. Without a key the form can't send, but the rest of the site works.

### ☁️ Deploy

The build is static (`output: "export"`), so any static host works. The live site runs on Cloudflare Pages. The file `public/_headers` is copied into the build and sets these response headers:

- `Content-Security-Policy`, limited to the site itself, Google Fonts, `api.github.com` and `api.web3forms.com`
- `X-Frame-Options: DENY` and `frame-ancestors 'none'`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy`

If you change which services the site calls, update the `connect-src` and `form-action` rules in that file too.

---

## 📁 Project Structure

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

---

## 📊 Repo Vibes

<div align="center">

<img src="https://github-readme-stats.vercel.app/api/pin/?username=siyaskc&repo=NetGit-Web&title_color=00E5FF&text_color=E0FBFF&icon_color=39FF14&bg_color=0B0F14&border_color=00E5FF" alt="Repository card for NetGit-Web"/>
<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=siyaskc&layout=compact&langs_count=6&title_color=00E5FF&text_color=E0FBFF&bg_color=0B0F14&border_color=00E5FF" alt="Top languages card"/>

![Last commit](https://img.shields.io/github/last-commit/siyaskc/NetGit-Web?style=for-the-badge&color=00E5FF&labelColor=0B0F14)
![Repo size](https://img.shields.io/github/repo-size/siyaskc/NetGit-Web?style=for-the-badge&color=39FF14&labelColor=0B0F14)
![Top language](https://img.shields.io/github/languages/top/siyaskc/NetGit-Web?style=for-the-badge&color=06B6D4&labelColor=0B0F14)

</div>

## 👋 Made By

Built by **Siyas ([@siyaskc](https://github.com/siyaskc))** · [Portfolio](https://siyas.vercel.app/) · [NetGit desktop app](https://github.com/siyaskc/NetGit)

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=120&color=0:00E5FF,55:0891B2,100:0B0F14" width="100%" alt="Cyan to charcoal gradient wave footer"/>
