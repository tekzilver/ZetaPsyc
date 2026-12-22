# ZetaPsyc

**Free, zero-storage psychological self-assessments — powered by Tekzilver.**

ZetaPsyc is a privacy-first static web application offering 12 free, structured self-assessments across 6 psychological categories—including the Holland Occupational Themes (RIASEC) with direct links to matching O*NET OnLine career pages. Every score is calculated strictly inside your browser with zero cookies, zero tracking, zero databases, and zero data retention.

## Features

- **12 Self-Assessments Across 6 Categories**
  - **Career & Aptitude:** Holland Occupational Themes (RIASEC), Career Anchors & Work Values
  - **Personality & Temperament:** Big Five Personality Inventory (OCEAN), Jungian Cognitive Preferences (4-Axis)
  - **Well-Being & Stress:** Perceived Stress Check (PSS-10 Inspired), Workplace Burnout Inventory
  - **Emotional & Social:** Emotional Intelligence Profile (EQ), Adult Attachment Style Inventory
  - **Cognitive & Learning:** Growth vs. Fixed Mindset Scale, Attention & Executive Function Check
  - **Relationships & Values:** Conflict Resolution Styles (5-Mode), Core Personal Values Compass
- **O*NET OnLine Integration:** RIASEC results link directly to matching 3-letter, 2-letter, and individual interest theme pages on O*NET OnLine.
- **Branded Print & PDF Reports:** Clean A4-ready print layouts with custom vector SVG charts (radar, quadrant, spectrum, bar, and gauge), tabular scores, optional ephemeral print name, and educational disclaimers.
- **Focused Test Runner:** Switch between One-by-One (manual Next Question progression + keyboard shortcuts) and Full List views.
- **Built-in Static Translations (7 Languages):** Switch locally between English, Español, Français, Deutsch, Português, हिन्दी, and العربية (with automatic RTL layout), with all 12 assessments (243 items) statically translated—zero external translation calls.
- **Strict Zero-Retention Privacy:** No backend, no accounts, no cookies, no `localStorage`, no `sessionStorage`, no analytics, and `no-referrer` policy. Closing or refreshing the browser clears everything immediately.

## Educational & Informational Disclaimer

All assessments on ZetaPsyc are provided strictly for personal reflection, informational, and educational purposes. They are not diagnostic instruments, medical advice, psychiatric evaluations, or substitutes for professional psychological care.

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

To build for production:

```bash
npm run build
```

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy-pages.yml` for automatic static deployment:

1. Push this project to the `main` branch of your `ZetaPsyc` GitHub repository.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow builds the app with a relative base path (`./`) and publishes it to `https://<your-username>.github.io/ZetaPsyc/`.

## Feedback

Send feedback, suggestions, or bug reports to [zetaserv.online@gmail.com](mailto:zetaserv.online@gmail.com).

## License

**All Rights Reserved — Free to Use, No Copying.** ZetaPsyc is free for individuals to use for personal and educational self-reflection, and the source code is visible for privacy verification. Copying, modifying, redistributing, mirroring, or commercial use is prohibited without written permission from Tekzilver. See [`LICENSE`](./LICENSE) for full terms.
