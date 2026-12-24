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

* **Ombre Core Source Code (SourceForge):** [https://sourceforge.net/p/ombre/code/](https://sourceforge.net/p/ombre/code/) (`git clone https://git.code.sf.net/p/ombre/code ombre`)
* **Block Explorer — `ombblocks` (SourceForge, Phase 4.1–4.2 Complete):** [https://sourceforge.net/p/ombre/explorer/](https://sourceforge.net/p/ombre/explorer/) (`git clone https://git.code.sf.net/p/ombre/explorer explorer`)
* **CPU Miner — `ombre-xmrig` (SourceForge, Phase 4.3 Complete, 0% Donation):** [https://sourceforge.net/p/ombre/xmrig/](https://sourceforge.net/p/ombre/xmrig/) (`git clone https://git.code.sf.net/p/ombre/xmrig ombre-xmrig`)
* **Decentralized Pool — `ombre-p2pool` (SourceForge, Phase 4.4 Complete, 0% Fee):** [https://sourceforge.net/p/ombre/p2pool/](https://sourceforge.net/p/ombre/p2pool/) (`git clone https://git.code.sf.net/p/ombre/p2pool ombre-p2pool` — clone without `--recursive`)
* **Web Wallet — `web-wallet` (SourceForge, Commit 4.8 Verified — In Development / Unaudited):** [https://sourceforge.net/p/ombre/web-wallet/](https://sourceforge.net/p/ombre/web-wallet/) (`git clone https://git.code.sf.net/p/ombre/web-wallet web-wallet` — non-custodial browser WASM wallet, no COOP/COEP, watch-only, proofs, encrypted backups)
* **Ombre Exchange — `exchange` (SourceForge, Commit 1 Verified — Cannot Swap Yet / Unaudited):** [https://sourceforge.net/p/ombre/exchange/](https://sourceforge.net/p/ombre/exchange/) (`git clone https://git.code.sf.net/p/ombre/exchange exchange` — local P2P atomic swaps, 3-Clause BSD, Rust `crates/swap-keys` + Arbitrum One v1 protocol spec)
* **Android Wallet — `android-wallet` (SourceForge, Commit 1 Underway — Unaudited):** [https://sourceforge.net/p/ombre/android-wallet/](https://sourceforge.net/p/ombre/android-wallet/) (`git clone https://git.code.sf.net/p/ombre/android-wallet android-wallet` — native Kotlin/Compose M3 wallet, zero Google Play Services, F-Droid reproducible APK target)
* **Desktop Wallet — `desktop-wallet` (In Development / Unaudited):** Tracked alongside Web Wallet and Android Wallet under [https://sourceforge.net/p/ombre/](https://sourceforge.net/p/ombre/)
* **Ombre SourceForge Project Hub:** [https://sourceforge.net/p/ombre/](https://sourceforge.net/p/ombre/)
* **Legacy Ombre 1.x GitHub Releases (offline 1.5 reserve signing):** [https://github.com/ombre-project/ombre/releases](https://github.com/ombre-project/ombre/releases)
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
├── devlog.html                # Development Journey (through Dec 24, 2026: Core 3.17, Web Wallet 4.8, Exchange & Android Wallet)
├── migration.html             # Full migration guide: eligibility, Docker install, offline signing, Telegram DM, Block 1 & claiming
├── docs.html                  # Specs, centuries emission + Sheets formula, static build, atomic swaps, AI verify
├── tools.html                 # Other Tools hub: Web/Desktop/Android wallets, Ombre Exchange, Explorer, Miner & P2Pool
├── explorer.html              # Onion Block Explorer (ombblocks) build, CLI options, reverse proxy & Tor guide
├── miner.html                 # Dedicated CPU Miner (ombre-xmrig 6.27.0-ombre.1, 0% donation) build & tuning guide
├── p2pool.html                # Decentralized Pool (ombre-p2pool v4.18.1-ombre.1) build, sidechains & stack guide
├── roadmap.html               # Phases 1–6 plan, Dec 24, 2026 tracks (Core 3.17, Web 4.8, Exchange, Android, Desktop) & repos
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
