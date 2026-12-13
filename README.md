<div align="center">
  <img src="./assets/banner.svg" width="100%" alt="NetGit Web banner"/>
</div>

<div align="center">
  <a href="https://net-git.pages.dev"><img src="https://img.shields.io/badge/Live_Portal-net--git.pages.dev-0F172A?style=for-the-badge&labelColor=0F172A&logo=cloudflarepages&logoColor=22D3EE" alt="Live Portal"/></a>
  <a href="https://github.com/siyaskc/NetGit/releases"><img src="https://img.shields.io/badge/Releases-v5.2.2-0F172A?style=for-the-badge&labelColor=0F172A&logo=github&logoColor=22D3EE" alt="GitHub Releases"/></a>
  <a href="https://github.com/siyaskc/NetGit"><img src="https://img.shields.io/badge/Desktop_App-siyaskc%2FNetGit-0F172A?style=for-the-badge&labelColor=0F172A&logo=github&logoColor=22D3EE" alt="Desktop App Repository"/></a>
</div>

**NetGit Web** is the official download portal, integrity verification hub, and browser simulation site for **[NetGit](https://github.com/siyaskc/NetGit)**—an offline, read-only Layer 1–7 network diagnostic and endpoint security workstation for Windows 10/11 and Linux (`x86_64`).

---

## What NetGit Web Provides

- **Automatic Release Synchronization:** Queries the public GitHub Releases API (`siyaskc/NetGit`) with verified URL validation and safe fallback metadata so visitors always receive official installers (`NetGit-Setup-v*.exe`), Windows portable builds (`netgit.exe`), Linux binaries (`netgit-linux-x86_64`), and `SHA256SUMS.txt` links.
- **Cryptographic Verification & Onboarding:** Surfaces copy-ready SHA-256 verification commands (`Get-FileHash`, `certutil`, `sha256sum --ignore-missing -c SHA256SUMS.txt`, and `python cli.py verify`) alongside Windows SmartScreen and Linux execution instructions.
- **Offline Interactive Demo (`/demo`):** Lets IT Support Engineers, Network Engineers, and Security Analysts explore Layer 1–7 root-cause correlation, background endpoint posture workflows, device role classification, and default export anonymization inside the browser without scanning live devices or networks.
- **Privacy-Preserving Support Form:** Routes support inquiries and bug reports through Web3Forms using `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` with input validation, a honeypot field, cooldown throttling, and no personal email addresses stored in client code.
- **Hardened Static Headers:** Ships `public/_headers` with `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy`.

---

## Accessing NetGit

- **Download Portal:** [https://net-git.pages.dev](https://net-git.pages.dev)
- **Interactive Sample Simulation:** [https://net-git.pages.dev/demo](https://net-git.pages.dev/demo)
- **Desktop Source & Checksums:** [https://github.com/siyaskc/NetGit/releases](https://github.com/siyaskc/NetGit/releases)

---

## Local Development & Build

**Prerequisites:** Node.js 20+ and npm.

```bash
git clone https://github.com/siyaskc/NetGit-Web.git
cd NetGit-Web
npm install
npm run dev
```

Open your browser to port `3000` on your local machine to inspect live edits.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Build and export the static bundle into `out/` |
| `npm run lint` | Run ESLint across the codebase |

### Support Form Configuration

To enable the contact form locally or in CI, copy `.env.example` to `.env.local` and supply your public Web3Forms access key:

```bash
cp .env.example .env.local
```

```dotenv
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_public_key_here
```

In the Web3Forms dashboard, lock allowed domains to your production origin (e.g. `https://net-git.pages.dev`) and enable spam protection.

### Static Deployment (Cloudflare Pages)

The project uses `output: "export"` in `next.config.ts` and writes static HTML, CSS, JavaScript, and `public/_headers` into `out/`. Point your static host build command to `npm run build` and publish directory to `out`.

---

## Maintainer

Created and maintained by **Siyas ([@siyaskc](https://github.com/siyaskc))** — Network Security Engineer & SOC Analyst ([Portfolio](https://siyas.vercel.app/) · [NetGit Desktop](https://github.com/siyaskc/NetGit)).
