=========================================
Ombre "Phoenix" v2.0.0 — Official Website
=========================================

This repository hosts **only** the static website for **Ombre ("Phoenix" v2.0.0)**,
published at `https://ombre.cash/ <https://ombre.cash/>`_ via GitHub Pages.

All Ombre source code, build scripts, and consensus repositories are hosted on
**SourceForge** — not in this repository.

Project Repositories
====================

* **Ombre Core Source Code (SourceForge):**
  `https://sourceforge.net/p/ombre/code/ <https://sourceforge.net/p/ombre/code/>`_
  (``git clone https://git.code.sf.net/p/ombre/code ombre``)
* **Ombre SourceForge Project Hub:**
  `https://sourceforge.net/p/ombre/ <https://sourceforge.net/p/ombre/>`_
* **Legacy Ombre 1.x GitHub Releases (for offline 1.5 reserve signing):**
  `https://github.com/ombre-project/ombre/releases <https://github.com/ombre-project/ombre/releases>`_
* **Official Website Repository (this repo, GitHub Pages only):**
  `https://github.com/ombrecoin/ombrecoin.github.io <https://github.com/ombrecoin/ombrecoin.github.io>`_

Website Architecture
====================

This site is intentionally written in **pure HTML, one CSS file, and one vanilla
JavaScript file** with zero build tools, zero third-party CDNs, zero analytics,
and full usability with JavaScript disabled or over Tor.

.. code-block:: text

   .
   ├── index.html      # Project overview, v2.0.0 specs, current status, maintainer info
   ├── devlog.html     # Development Journey (Phase 1–3 engineering chronicle & updates)
   ├── migration.html  # Legacy 1.5 eligibility, TradeOgre context, Oct 2026 snapshot & claims
   ├── docs.html       # Specs, static Linux release build guide, node/mining, atomic swaps
   ├── roadmap.html    # Phases 1–6 release plan, SourceForge repos & future downloads
   ├── style.css       # Full-width responsive layout + light/dark mode variables
   ├── app.js          # Theme toggle + mobile menu toggle (progressive enhancement)
   ├── CNAME           # Custom domain binding (ombre.cash)
   ├── .nojekyll       # Serves static files directly without Jekyll processing
   └── README.rst      # This file

Local Preview
=============

No build step or package manager is required. Run any static file server from the
repository root:

.. code-block:: bash

   python3 -m http.server 8000

Then open ``http://127.0.0.1:8000/`` in Firefox, Chrome, or Opera.

Maintainer & Contact
====================

* **Maintainer:** Ahmad Yoosofan
* **Main Telegram Group:** `https://t.me/REPLACE_WITH_OMBRE_GROUP <https://t.me/REPLACE_WITH_OMBRE_GROUP>`_
* **Telegram:** `@yoosofan <https://t.me/yoosofan>`_
* **GitHub:** `yoosofan <https://github.com/yoosofan>`_
* **SourceForge:** `yoosofan <https://sourceforge.net/u/yoosofan/>`_
* **Bitbucket:** `yoosofan <https://bitbucket.org/yoosofan/>`_
* **Public Email:** ``yoosofan@gmx.com``

License
=======

See ``LICENSE.txt`` in this repository.



