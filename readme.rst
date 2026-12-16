=========================================
Ombre "Phoenix" v2.0.0 — Official Website
=========================================

This repository hosts **only** the static website for **Ombre ("Phoenix" v2.0.0)**,
published at `https://ombre.cash/ <https://ombre.cash/>`_ via GitHub Pages.

All Ombre v2.0.0 source code, build scripts, and consensus repositories are hosted on
**SourceForge** — not in this repository.

Key Project Commitments
=======================

* **No Development Fund:** Ombre ``v2.0.0`` has **no development fund** anymore (0% dev
  fee; 100% of mined block rewards go to miners).
* **No Legacy Dev-Fund Migration:** **No development-fund addresses** from the legacy 1.x
  blockchain are included in the new Ombre 2.0 blockchain.
* **Pre-2026 Telegram Migration Cutoff:** Only users who were members of the main Ombre
  Telegram group **before 2026** are eligible for legacy 1.5 migration. The member list
  has **already been extracted**, so no new user will be considered eligible.
* **Open & AI-Verifiable Code:** Users do not need to blindly trust any expert—anyone can
  clone the open SourceForge codebase and verify consensus rules, emission math, and
  implementation details independently or with their favorite AI assistant.

Project Repositories & External Links
=====================================

* **Ombre Core Source Code (SourceForge):**
  `https://sourceforge.net/p/ombre/code/ <https://sourceforge.net/p/ombre/code/>`_
  (``git clone https://git.code.sf.net/p/ombre/code ombre``)
* **Ombre SourceForge Project Hub:**
  `https://sourceforge.net/p/ombre/ <https://sourceforge.net/p/ombre/>`_
* **Legacy Ombre 1.x GitHub Releases (for offline 1.5 reserve signing):**
  `https://github.com/ombre-project/ombre/releases <https://github.com/ombre-project/ombre/releases>`_
* **Official Website Repository (this repo, GitHub Pages only):**
  `https://github.com/ombrecoin/ombrecoin.github.io <https://github.com/ombrecoin/ombrecoin.github.io>`_
* **BitcoinTalk Community Thread:**
  `https://bitcointalk.org/index.php?topic=3063727.340 <https://bitcointalk.org/index.php?topic=3063727.340>`_
* **Market Trackers:**
  `LiveCoinWatch <https://www.livecoinwatch.com/price/Ombre-OMB>`_ |
  `Coinranking <https://coinranking.com/coin/1T83QQfq5+ombre-omb>`_

Website Files
=============

Written in **pure HTML, one CSS file, and one vanilla JavaScript file** with zero build
tools, zero third-party CDNs, zero analytics, and full usability with JavaScript disabled
or over Tor. Code blocks feature non-selectable line numbers and one-click Copy buttons.

.. code-block:: text

   .
   ├── index.html                 # Overview, v2.0.0 specs, emission preview, AI verification & links
   ├── devlog.html                # Development Journey (Phase 1–3 engineering log)
   ├── migration.html             # Pre-2026 eligibility, no dev-fund rule, TradeOgre & Oct 2026 snapshot
   ├── docs.html                  # Specs, centuries emission + Sheets formula, static build, atomic swaps
   ├── roadmap.html               # Phases 1–6 plan, SourceForge repos & future downloads
   ├── style.css                  # Full-width layout, light/dark mode, charts & code block styling
   ├── app.js                     # Theme toggle, mobile nav, code line numbers & copy button
   ├── favicon.ico                # Multi-size Ombre favicon (16/32/48px)
   ├── images/
   │   ├── ombre-logo.png         # 256x256 transparent Ombre header mark (auto-inverts in dark mode)
   │   ├── emission.png           # Multi-century emission chart (illustrative 100M Block 1)
   │   ├── favicon-32x32.png      # 32x32 PNG favicon
   │   ├── favicon-16x16.png      # 16x16 PNG favicon
   │   └── apple-touch-icon.png   # 180x180 touch icon
   └── README.rst                 # This file

Local Preview
=============

.. code-block:: bash

   python3 -m http.server 8000

Then open ``http://127.0.0.1:8000/`` in Firefox, Chrome, or Opera.

Maintainer & Community
======================

* **Lead Developer & Maintainer:** Ahmad Yoosofan
* **Main Community Telegram Group (community-owned; not owned by Ahmad Yoosofan):**
  `https://t.me/joinchat/GS1FBBHCq6u-LdMIUoCjOw <https://t.me/joinchat/GS1FBBHCq6u-LdMIUoCjOw>`_
* **Direct Telegram:** `@yoosofan <https://t.me/yoosofan>`_
* **GitHub:** `yoosofan <https://github.com/yoosofan>`_
* **SourceForge:** `yoosofan <https://sourceforge.net/u/yoosofan/>`_
* **Bitbucket:** `yoosofan <https://bitbucket.org/yoosofan/>`_
* **Public Email:** ``yoosofan@gmx.com``

License
=======

See ``LICENSE.txt`` in this repository.
