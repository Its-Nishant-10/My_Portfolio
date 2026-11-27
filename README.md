# Nishant Nahar — Developer Portfolio

> **B.Tech CSE (3rd Year) @ KIIT · 9.76 CGPA (till 4th Sem)**  
> Automation (UiPath RPA) · Machine Learning · Competitive Programming (C++ / DSA) · Full-Stack Web

[![GitHub](https://img.shields.io/badge/GitHub-Its--Nishant--10-121212?style=for-the-badge&logo=github&logoColor=B8FF01)](https://github.com/Its-Nishant-10)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-nishantnahar2006-3B82F6?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nishantnahar2006)
[![LeetCode](https://img.shields.io/badge/LeetCode-its__nishant-B8FF01?style=for-the-badge&logo=leetcode&logoColor=121212)](https://leetcode.com/u/its_nishant/)
[![Email](https://img.shields.io/badge/Email-nishantnahar2006%40gmail.com-121212?style=for-the-badge&logo=gmail&logoColor=white)](mailto:nishantnahar2006@gmail.com)

---

## Tech Stack & Design System

- **Core**: Vanilla **HTML5**, **CSS3**, and **JavaScript (ES6+)** — zero frameworks or build steps required.
- **Design System**: **Warm Paper & Terminal Lime** Neo-Brutalism
  - Canvas: `#F4F3EE` · Card Surface: `#FFFFFF` · Ink & Terminal Surface: `#121212`
  - Primary Accent: `#B8FF01` (Terminal Lime) · Secondary Accent: `#3B82F6` (Electric Blue)
- **Typography**:
  - **Syne** (Hero Display), **Space Mono** (Headings, Badges & UI Labels), **JetBrains Mono** (Body, Terminal Code & Watermarks)
- **Live Integrations (`js/stats.js`)**:
  - **GitHub**: Public repos, aggregated stars, and contribution graph (`ghchart.rshah.org`)
  - **LeetCode**: Total solved, Easy/Med/Hard breakdown, and global rank (with multi-endpoint fallback)
  - **Codeforces**: Rating, max rating, contests, and difficulty breakdown

---

## Modular Project Architecture

Every section, stylesheet, and script is separated into its own file so updates are fast and isolated:

```text
portfolio/
├── index.html                 # Lightweight entry shell mounting sections/*.html
├── style.css                  # CSS manifest importing css/*.css
├── sections/
│   ├── loader.html            # SSH connecting loader overlay & offline banner
│   ├── hero.html              # Hero intro, profile.json card & terminal ticker
│   ├── skills.html            # Tech stack terminal cards
│   ├── projects.html          # Responsive horizontal project carousel
│   ├── achievements.html      # Responsive horizontal certificate carousel
│   ├── activity.html          # Live GitHub, LeetCode & Codeforces stats
│   ├── about.html             # About Me bio terminal & 9.76 CGPA facts table
│   ├── connect.html           # Directory tree links & send_message.sh form
│   ├── footer.html            # Terminal tree footer & live IST clock
│   └── error.html             # Standalone diagnostics error page (ERR_503 / 404)
├── css/
│   ├── base.css               # Fonts, theme tokens, reset, navbar, hero & blueprint rails
│   ├── sections.css           # Styles for all portfolio sections & footer
│   ├── overlays.css           # SSH loader, ticker, error.html & utilities
│   └── responsive.css         # Tablet (<= 900px) & phone (<= 600px) layouts
├── js/
│   ├── includes.js            # Fetches sections/*.html and initializes UI & Stats
│   ├── ui.js                  # SSH loader, navbar, IST clock, carousels & contact form
│   └── stats.js               # Live API fetchers, retry controls & offline handling
├── fonts/                     # Local Monocraft (.woff2 / .ttf)
└── contents/                  # Favicon (NN), profile photo, project images & resume PDF
```

## Image Sizes

Use these export sizes for sharp images on desktop and phones:

| Image               | Recommended size              | Display behavior                                                                           |
| ------------------- | ----------------------------- | ------------------------------------------------------------------------------------------ |
| Project screenshots | **1200 × 800 px** (3:2)       | Fit inside a full-width frame with a 10 px white inset; the full screenshot stays visible. |
| Certificates        | **1200 × 1600 px** (portrait) | Entire image stays visible inside the preview.                                             |
| Profile photos      | **1000 × 1000 px** (square)   | Cropped to fill a square frame; keep your face centered.                                   |

Save project screenshots in `contents/` and use the exact path in `sections/projects.html`. If a project has no screenshot, use the white `.repo-preview` card pattern instead and update its repository URL, title, description, and technology tags. For certificates, copy a complete card in `sections/achievements.html`, add the image path and descriptive `alt` text, then update the issuer, type, and View URL. The page scales images down automatically; larger source images work, but the recommended sizes keep uploads reasonably sized.

## Updating Projects and Certificates

- Add project cards inside `#projects-grid` in `sections/projects.html`; add certificates inside `#cert-track` in `sections/achievements.html`.
- Both section files include commented copy-ready HTML templates near the bottom, with image and no-image examples.
- Keep each card's existing class structure. The section styles in `css/sections.css` define the card, image frame, and white GitHub share-card appearance.
- `css/responsive.css` controls how many cards fit at tablet and phone widths. `js/ui.js` connects the previous/next buttons to each track, so preserve the track and button IDs.
- For projects, keep `data-category` as space-separated terms and include `all`. Update it if you use or add category filter buttons.

---

## Running Locally

Because `js/includes.js` loads `sections/*.html` using `fetch()`, run the site over a local HTTP server (instead of opening `file://` directly):

```bash
# Option 1: Node
npx serve .

# Option 2: Python
python -m http.server 8000
```
