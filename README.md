# VeriPause — Digital Resilience UI/UX Design & Clickable Prototype

**Selected Track:** Think Before You Click — Spotting Fake News and Scams  
**Theme:** Digital Resilience  
**Tagline:** *Pause. Verify. Click Safely.*

## What's Inside This Submission

| File | Description |
| --- | --- |
| `VeriPause_Project_Proposal_and_UI_UX_Designs.pdf` | **Single PDF deliverable** (7 A4 landscape pages): Cover, Problem Statement & Persona, Proposed Solution & User Flow Diagram, Design System, and all 8 annotated high-resolution UI/UX screens. |
| `index.html` + `styles.css` + `app.js` | **Interactive, clickable 8-screen mobile prototype** with live presenter sidebar, simulated scanning flow, inline red-flag highlights, expandable clue cards, interactive Scam Lab quiz (with XP & Resilience Score updates), family alerts, and privacy settings toggles. |
| `proposal.html` | Source HTML used to generate the PDF proposal (re-printable anytime). |
| `assets/screens/` | High-resolution (2x) PNG captures of all 8 key screens. |

## 8 Key UI/UX Screens

1. **Welcome & Onboarding** — Value proposition, shield-pause brand mark, and privacy promise.
2. **Shield Dashboard** — Digital Resilience Score ring, daily streak, Quick Check tiles, trending alert banner, and recent checks.
3. **Quick Scan** — Segmented input (`Paste Text` / `Link URL` / `Screenshot`), 3 clickable realistic samples, and offline-privacy bar.
4. **Safety Verdict** — Color-coded risk card (`92/100`), inline red-flag highlights, expandable explanation cards, and decisive actions.
5. **Red-Flag Breakdown** — Side-by-side domain comparison, Psychological Trigger Meter, "Why scammers do this" insight, and 3-Step Safe Habit.
6. **Scam Lab Challenge** — Duolingo-style "Real or Scam?" daily micro-quiz with instant coaching and XP rewards.
7. **Community Alerts & Family Circle** — Local trending scam feed with one-tap "Warn Family Circle" action.
8. **Progress & Settings** — Streak calendar, earned badges, accuracy stats, and transparent on-device privacy toggles.

## How to Run the Clickable Prototype Locally

Double-click `index.html` to open it in any browser (Chrome, Edge, Safari, Firefox).
- Click directly inside the phone mockup to experience the full navigation flow.
- Use the left **Presenter Sidebar** (or `←` / `→` arrow keys) to jump between any of the 8 screens.

## How to Get a Shareable Public Link (60 Seconds)

To submit a clickable URL alongside your PDF:
- **Option 1 (Fastest — Netlify Drop):** Go to https://app.netlify.com/drop and drag the `UI` folder (`index.html`, `styles.css`, `app.js`) onto the page. You get a shareable HTTPS link instantly.
- **Option 2 (GitHub Pages):** Push this folder to a public GitHub repo → *Settings* → *Pages* → *Deploy from branch (`main` / root)*.
- **Option 3 (Vercel):** Run `npx vercel --prod` inside this folder.
