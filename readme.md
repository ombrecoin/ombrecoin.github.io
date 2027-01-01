# Ombre "Phoenix" v2.0.0 — Official Website (`ombre.cash`)

This repository hosts **only** the static website for **Ombre ("Phoenix" v2.0.0)**, published at [https://ombre.cash/](https://ombre.cash/) via GitHub Pages.

All Ombre v2.0.0 source code, build scripts, and consensus repositories are hosted on **SourceForge** — not in this repository.

> **Why `readme.md` instead of `readme.rst`:** GitHub natively renders Mermaid diagrams inside Markdown files (`readme.md`), whereas `.rst` files do not support inline Mermaid rendering on GitHub.

---

## Community, History & Long-Term Vision

Originally created in **2018** (over eight years ago), Ombre is not a new coin—it has had a long and difficult journey over the years. We have not always had a bright past, and as a community we have no interest in hiding any part of it.

* **Full, open history in Telegram:** The [main Ombre Telegram group](https://t.me/joinchat/GS1FBBHCq6u-LdMIUoCjOw) (community-owned; not owned by the developer) preserves the complete, unedited history of the coin and its challenges.
* **Resilient long-term members first:** Over the years, many people have come and gone. The long-term members who stayed through every difficulty are the most valuable asset Ombre has—which is why legacy 1.5 migration prioritizes long-standing pre-2026 group members (the pre-2026 member list has already been extracted, so no new user will be considered eligible for migration).
* **Focused, noise-free, AI-auditable record:** Our Telegram group stays strictly focused on Ombre. We do not discuss or compare other coins and do not allow unrelated chatter. Because the message history is concise and focused, anyone—or their favorite AI tool—can read and verify the full history quickly.
* **You can fork code in a day, not a community:** Anyone can launch a new coin today, and anyone can verify open-source code with AI tools. What cannot be created overnight is a resilient, long-term community forged through years of real-world difficulties.

---

## Key Project Commitments

* **No Development Fund:** Ombre `v2.0.0` has **no development fund** anymore (`0%` dev fee; 100% of mined block rewards go directly to miners).
* **No Legacy Dev-Fund Migration:** **No development-fund addresses** from the legacy 1.x blockchain are included in the new Ombre 2.0 blockchain.
* **Monero `v0.18.5.5` Foundation:** Clean rebuild from Monero `v0.18.5.4` with all `v0.18.5.5` updates integrated, domain-separated RandomX v1 (`"OmbreRX1"`), and Monero-compatible decentralized atomic swaps supported at the protocol level.
* **Why Monero (`why-monero.html`):** Explains why Ombre (created in 2018) evaluated post-quantum schemes (including immature/unscrutinized lattice designs), Bitcoin forks, Zcash (whose initial PQ upgrade is transparent), Particl/PoS, and Beam before selecting Monero `v0.18.5.5`, while keeping future PoS or privacy-direction decisions subject to open Telegram community discussion.
* **Open & AI-Verifiable Code:** Do not blindly trust any expert—clone the open SourceForge codebase and verify the consensus rules, emission math, and migration scripts independently or with your favorite AI assistant.

---

## Multi-Century Emission Curve (Illustrative 100M Block 1)

Ombre's consensus emission formula is designed to run smoothly for **centuries** with a `1,000,000,000 OMB` hard cap, zero tail emission, and a ~65.94-year mining half-life:

```text
Block 0 (Genesis):       20 OMB
Block 1 (Legacy Claims): A_1 (verified eligible pre-2026 legacy 1.5 funds; zero legacy dev-fund addresses)
Block n >= 2 (Mining):   R(n) = floor((10^18 - already_generated_coins) / 50,000,000)  [atomic units]
```

> **Illustrative Estimate Only:** The final emission curve will be locked once verified migrated legacy funds (`A_1`) are finalized. The Mermaid charts below model an illustrative estimate of **`100,000,000 OMB`** migrated in Block 1 (at `525,600` blocks/year, 60-second block target). See [docs.html#emission](https://ombre.cash/docs.html#emission) for the full centuries table and a copy-paste Google Sheets / LibreOffice Calc / Excel formula to model any migrated total.

```mermaid
xychart-beta
    title "Ombre (OMB) Total Circulating Supply Over 500 Years (Illustrative 100M Block 1)"
    x-axis "Years Since Launch" ["0", "1", "5", "10", "20", "30", "50", "66", "100", "150", "200", "300", "400", "500"]
    y-axis "Total Supply (Millions OMB)" 0 --> 1000
    bar [100.0, 109.4, 146.1, 189.8, 270.6, 343.4, 467.9, 550.3, 685.4, 814.0, 890.1, 961.6, 986.6, 995.3]
    line [100.0, 109.4, 146.1, 189.8, 270.6, 343.4, 467.9, 550.3, 685.4, 814.0, 890.1, 961.6, 986.6, 995.3]
```

```mermaid
xychart-beta
    title "Ombre (OMB) Base Block Reward Over 500 Years (Illustrative 100M Block 1)"
    x-axis "Years Since Launch" ["0", "1", "5", "10", "20", "30", "50", "66", "100", "150", "200", "300", "400", "500"]
    y-axis "Base Block Reward (OMB / block)" 0 --> 20
    bar [18.00, 17.81, 17.08, 16.20, 14.59, 13.13, 10.64, 8.99, 6.29, 3.72, 2.20, 0.77, 0.27, 0.09]
    line [18.00, 17.81, 17.08, 16.20, 14.59, 13.13, 10.64, 8.99, 6.29, 3.72, 2.20, 0.77, 0.27, 0.09]
```

Anyone can participate in mining Ombre at any time across decades and centuries. However, as network difficulty typically rises over time and rewards are divided among more miners while base rewards gradually taper, joining mining sooner is generally advantageous.

*(Static high-resolution fallback chart: `images/emission.png`)*

---

## Project Repositories & External Links

All active repositories (except `exchange`, on SourceForge for now) are dual-pushed to both **SourceForge** and **`https://github.com/ombre-project/`**. MainNet is not live yet (Public TestNet launches **January 3, 2027 at 10:00:00 UTC** on `v2.0.0-p3`), and all components are active development builds that have not yet undergone an external third-party security audit.

* **Core (`ombre`, Phoenix `v2.0.0-p3` — Commit `35b41fcef`, TestNet 2027-01-03 10:00 UTC):** [SourceForge Code](https://sourceforge.net/p/ombre/code/) | [GitHub (`ombre-project/ombre`)](https://github.com/ombre-project/ombre) | [`v2.0.0-p3` SourceForge Folder](https://sourceforge.net/projects/ombre/files/ombre/2.0.0-p3/) *(Linux now; Windows/macOS & GitHub mirror shortly)* | [All Core Releases](https://sourceforge.net/projects/ombre/files/ombre/)
* **Legacy Core 1.x & `ombre-toolkit:v2` (`v1.5.0.2`, Archived):** [SourceForge Download](https://sourceforge.net/projects/ombre/files/ombre/1.5.1-docker-legacy/docker_ombre_toolkit_v2.tar.gz/download) | [GitHub `v1.5.0.2`](https://github.com/ombre-project/ombre-legacy/releases/tag/v1.5.0.2) | [Archived Repo](https://github.com/ombre-project/ombre-legacy)
* **Desktop Wallet (`desktop-wallet` — `v0.1.2` / `ed8093fb3`, 3-Clause BSD):** [SourceForge](https://sourceforge.net/p/ombre/desktop-wallet/) | [GitHub](https://github.com/ombre-project/desktop-wallet)
* **Web Wallet (`web-wallet` — Commit `4.9` / `e9c1b8f3`):** [SourceForge](https://sourceforge.net/p/ombre/web-wallet/) | [GitHub](https://github.com/ombre-project/web-wallet)
* **Android Wallet (`android-wallet` — Commit `2` / `c9c368a`, 3-Clause BSD):** [SourceForge](https://sourceforge.net/p/ombre/android-wallet/) | [GitHub](https://github.com/ombre-project/android-wallet)
* **Blockchain Explorer (`explorer` / `ombblocks` — `f800da45`):** [SourceForge](https://sourceforge.net/p/ombre/explorer/) | [GitHub](https://github.com/ombre-project/explorer)
* **CPU Miner (`xmrig` / `ombre-xmrig` — `2c97d81f`, 0% Donation):** [SourceForge](https://sourceforge.net/p/ombre/xmrig/) | [GitHub](https://github.com/ombre-project/xmrig)
* **Decentralized Pool (`p2pool` / `ombre-p2pool` — `c5e74806`, 0% Fee):** [SourceForge](https://sourceforge.net/p/ombre/p2pool/) | [GitHub](https://github.com/ombre-project/p2pool)
* **Atomic Swap Exchange (`exchange` — Commit `3` / `5e52862d`, Cannot Swap Yet):** [SourceForge](https://sourceforge.net/p/ombre/exchange/)
* **Official Website Repository (this repo, GitHub Pages only):** [https://github.com/ombrecoin/ombrecoin.github.io](https://github.com/ombrecoin/ombrecoin.github.io)
* **Main Community Telegram Group:** [Join Telegram Chat](https://t.me/joinchat/GS1FBBHCq6u-LdMIUoCjOw) *(community-owned; not owned by the developer)*
* **BitcoinTalk Community Thread:** [https://bitcointalk.org/index.php?topic=3063727.340](https://bitcointalk.org/index.php?topic=3063727.340)
* **Market Trackers:** [LiveCoinWatch](https://www.livecoinwatch.com/price/Ombre-OMB) | [Coinranking](https://coinranking.com/coin/1T83QQfq5+ombre-omb)

---

## Website Architecture & Files

Written in **pure HTML, one CSS file, and one vanilla JavaScript file** with zero build tools, zero third-party CDNs, zero analytics, and full usability with JavaScript disabled or over Tor. Code blocks feature non-selectable line numbers and one-click Copy buttons.

```text
.
├── index.html                 # Overview (est. 2018), community & history, v2.0.0 specs, emission preview & links
├── why-monero.html            # Base-tech selection (PQ, Bitcoin forks, Zcash, PoS, privacy & Monero v0.18.5.5)
├── devlog.html                # Development Journey (through Jan 1, 2027: v2.0.0-p3, TestNet Jan 3, Legacy Toolkit v2 & ecosystem)
├── migration.html             # Offline v2 address + ombre-toolkit:v2 reserve-proof guide, canonical data.mdb & verification rules
├── docs.html                  # Specs, centuries emission + Sheets formula, static build, atomic swaps, AI verify
├── tools.html                 # Other Tools hub: Web/Desktop/Android wallets, Ombre Exchange, Explorer, Miner & P2Pool
├── explorer.html              # Onion Block Explorer (ombblocks) build, CLI options, reverse proxy & Tor guide
├── miner.html                 # Dedicated CPU Miner (ombre-xmrig 6.27.0-ombre.1, 0% donation) build & tuning guide
├── p2pool.html                # Decentralized Pool (ombre-p2pool v4.18.1-ombre.1) build, sidechains & stack guide
├── roadmap.html               # Phases 1–6 plan, TestNet Jan 3, 2027, v2.0.0-p3 folder, legacy toolkit v2 & ecosystem tracks
├── style.css                  # Full-width layout, light/dark mode, zero-JS Other Tools dropdown, charts & code blocks
├── app.js                     # Theme toggle, mobile nav, dropdown outside-click/Esc close, code line numbers & copy
├── favicon.ico                # Multi-size Ombre favicon (16/32/48px)
├── images/
│   ├── ombre-logo.png         # 256x256 transparent Ombre header mark (auto-inverts in dark mode)
│   ├── emission.png           # Multi-century emission chart (illustrative 100M Block 1)
│   ├── favicon-32x32.png      # 32x32 PNG favicon
│   ├── favicon-16x16.png      # 16x16 PNG favicon
│   └── apple-touch-icon.png   # 180x180 touch icon
└── readme.md                  # This file (with GitHub Mermaid emission charts)
```

### Local Preview

```bash
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000/` in Firefox, Chrome, or Opera.

---

## Community Coordination & Governance

* **Established:** Created in 2018 (8+ years of history)
* **Main Community Telegram Group:** [Join Telegram Chat](https://t.me/joinchat/GS1FBBHCq6u-LdMIUoCjOw) *(community-owned; not owned by the developer)*
* **Eligible Large Claims (`>= 70,000 OMB`):** Contact the lead developer directly inside the main Ombre Telegram group.
* **Core Direction:** Ombre intends to remain privacy-focused; major protocol decisions (such as any future Proof-of-Stake discussion once post-migration supply is clear) must be discussed in the main Telegram group and are not decided by the lead developer alone.

## License

See `LICENSE.txt` in this repository.
