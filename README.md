# federicorossi.com.ar

Personal landing page and tactical command-console dossier for **Federico Daniel Rossi Mescolatti** — Electronic Engineer, DevOps & Infrastructure Engineer, and ROS Infrastructure PMC Committer.

- **Live:** [https://federicorossi.com.ar](https://federicorossi.com.ar)
- **Full Resume (HTML + EN/ES PDFs):** [https://cv.federicorossi.com.ar](https://cv.federicorossi.com.ar) (`KmoM88/Resume`)
- **Engineering Blog:** [https://blog.federicorossi.com.ar](https://blog.federicorossi.com.ar) (`KmoM88/blog-federicorossi`)

---

## Design & Features

Styled after 1990s *Neon Genesis Evangelion* NERV / MAGI telemetry displays (inspired by `ff.bio/ui/evangelion`), built with **zero runtime dependencies and zero build step** (semantic HTML5, modern CSS, vanilla ES modules):

- **MAGI Triad Consensus & Synch Ratio Waveform:** Animated SVG tactical readouts (`MELCHIOR-1`, `BALTHASAR-2`, `CASPER-3`), phase-locked harmonic waves, and 3-Angel pattern monitor (`SACHIEL`, `RAMIEL`, `SHAMSHEL`) with automatic `prefers-reduced-motion` support.
- **Bilingual (`EN` / `ES`):** Auto-detects the visitor's browser language on first visit (`es*` → Spanish, otherwise English), persists manual toggles in `localStorage`, and dynamically localizes both live CV and PDF links.
- **Live Córdoba Clock:** Real-time `America/Argentina/Cordoba` (`UTC-3`) clock in 12h AM/PM format.
- **NERV Comm-Link Contact Form:** Protected by **Cloudflare Turnstile** + honeypot, delivering messages via the shared `infra-hub-forms-gateway` Cloudflare Worker (native Cloudflare `send_email` + PII-free `ntfy` alert) with `:user-invalid` / `aria-invalid` accessible validation.
- **Mobile-First Tactical Layout:** Single-row sticky header, above-the-fold CTAs, swipeable 3-Angel carousel, and 16px inputs to prevent iOS Safari zoom.
- **Rich Social Previews:** Full Open Graph (`og:*`), Twitter Card (`summary_large_image`), and custom 1200×630 `og-image.png`.

---

## Local Preview & Deployment

- **Hosting:** Deployed automatically from `main` via **GitHub Pages** behind Cloudflare proxy (`CNAME: federicorossi.com.ar`).
- **Local Preview:** Serve directly with any static HTTP server, or via the parent control plane (`KmoM88/infra-hub`):
  ```bash
  # From infra-hub
  npm run staging
  ```
- **Maintenance:** Automated weekly `github-actions` dependency updates via [`.github/dependabot.yml`](.github/dependabot.yml).
