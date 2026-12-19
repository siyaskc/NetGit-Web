<div align="center">
  <img src="./assets/banner.svg" width="100%" alt="NetGit Web banner"/>
</div>

<div align="center">
  <a href="https://net-git.pages.dev"><img src="https://img.shields.io/badge/Live_Portal-net--git.pages.dev-0F172A?style=for-the-badge&labelColor=0F172A&logo=cloudflarepages&logoColor=22D3EE" alt="Live Portal"/></a>
  <a href="https://github.com/siyaskc/NetGit/releases/tag/v5.2.7"><img src="https://img.shields.io/badge/Releases-v5.2.7-0F172A?style=for-the-badge&labelColor=0F172A&logo=github&logoColor=22D3EE" alt="GitHub Releases"/></a>
  <a href="https://github.com/siyaskc/NetGit"><img src="https://img.shields.io/badge/Desktop_App-siyaskc%2FNetGit-0F172A?style=for-the-badge&labelColor=0F172A&logo=github&logoColor=22D3EE" alt="Desktop App Repository"/></a>
</div>

**NetGit Web** is the official download portal, integrity verification hub, and offline feature preview site for **[NetGit](https://github.com/siyaskc/NetGit)**—an offline, read-only Layer 1–7 network diagnostic and endpoint security workstation for Windows 10/11 and Linux (`x86_64`).

---

## What NetGit Web Provides

- **Standard-User Launch & Privacy Guard:** Documents `asInvoker` standard-user Windows launch with optional on-demand UAC elevation for deep Endpoint Security and privileged Nmap/Wireshark actions, paired with default anonymization across exports and AI prompts.
- **Live v5.2.7 Release Synchronization:** Queries the GitHub Releases API (`siyaskc/NetGit`) with verified URL validation for `NetGit-Setup-v5.2.7.exe`, portable `netgit.exe`, `netgit-linux-x86_64`, `SHA256SUMS.txt`, and WinGet (`winget install siyaskc.NetGit`).
- **Cryptographic Verification & Onboarding:** Provides copy-ready SHA-256 verification commands (`Get-FileHash`, `certutil`, `sha256sum --ignore-missing -c SHA256SUMS.txt`, and `python cli.py verify`) alongside Windows SmartScreen and Linux (`localhost` browser GUI parity) guidance.
- **Interactive Simulation (`/demo`):** Lets IT Support Engineers, Network Engineers, and Security Analysts test all 4 scan categories (`11` modules / `23` core checks), `netdiscover` / `Get-NetNeighbor` peer topology with a **This Device** marker, bilingual AI Assistant (`EN` / `മലയാളം`), Endpoint Security findings with skipped-check reasons, and inline XML/HTML/PDF export previews without touching live OS or network interfaces.
- **Privacy-Preserving Support Relay:** Routes user questions and bug reports through Web3Forms using `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` with input validation, a honeypot field, cooldown throttling, and no personal email addresses exposed in client code.
- **Strict Response Headers:** Ships `public/_headers` with `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `object-src 'none'`, and `Cross-Origin-Opener-Policy`.

---

## Accessing NetGit

- **Download Portal:** [https://net-git.pages.dev](https://net-git.pages.dev)
- **Interactive Sample Simulation:** [https://net-git.pages.dev/demo](https://net-git.pages.dev/demo)
- **Release Binaries & Checksums (`v5.2.7`):** [https://github.com/siyaskc/NetGit/releases/tag/v5.2.7](https://github.com/siyaskc/NetGit/releases/tag/v5.2.7)
- **WinGet Installation (Windows):** `winget install siyaskc.NetGit`

---

## Local Development & Build

**Prerequisites:** Node.js 20+ and npm.

```bash
git clone https://github.com/siyaskc/NetGit-Web.git
cd NetGit-Web
npm install
npm run dev
```

Open port `3000` in your browser to inspect local changes.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Build and export static files into `out/` |
| `npm run lint` | Run static code checks |

### Support Form Configuration

Copy `.env.example` to `.env.local` and set your public Web3Forms access key:

```bash
cp .env.example .env.local
```

```dotenv
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_public_key_here
```

Lock allowed origins in the Web3Forms dashboard (such as `https://net-git.pages.dev`) and enable bot protection.

### Static Deployment (Cloudflare Pages)

`npm run build` exports static HTML, assets, and `public/_headers` directly into `out/`. Configure your static host build command to `npm run build` and output directory to `out`.

---

## Maintainer

Created and maintained by **Siyas ([@siyaskc](https://github.com/siyaskc))** — Network Security Engineer & SOC Analyst ([Portfolio](https://siyas.vercel.app/) · [NetGit Desktop](https://github.com/siyaskc/NetGit)).
