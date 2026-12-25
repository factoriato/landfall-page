<p align="center">
  <img src="assets/icons/icon-512.webp" width="96" alt="Landfall icon">
</p>

<h1 align="center">Landfall</h1>

<p align="center"><strong>Every project, one goal in sight.</strong><br>
Milestone-based task management for teams: clear goals, firm dates and real-time progress across every project.</p>

<p align="center">
  <a href="https://factoriato.com/landfall/"><strong>Website</strong></a>
</p>

---

> ### ⬇️ Download for [Mac](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall.dmg) · [Windows](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall-Setup-x64.exe) · [Linux](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall-x86_64.AppImage) · [Open in your browser](https://landfall.factoriato.com/)
> Free for teams up to 10. The apps aren't signed by Apple or Microsoft yet: the first time you open Landfall, allow it in **System Settings › Privacy & Security › Open Anyway** on a Mac, or click **More info › Run anyway** on Windows. All downloads and the first-launch steps: [factoriato.com/landfall/download](https://factoriato.com/landfall/download/).

---

<p align="center">
  <img src="assets/screens/board.png" alt="Landfall's board for the active milestone Beta launch: the goal on top with 9 days left and 14 of 23 tasks done, and one row per task with a bar that grows toward Done" width="900">
</p>

## Why Landfall

- **Free for teams up to 10, with no time limit.** It isn't a trial: every view, live updates, comments and @mentions for up to 10 people, for as long as you want.
- **Never per person.** The Team plan covers up to 25 people for one price. Adding a teammate doesn't change the bill.
- **Every view is free.** The progress track, calendar, backlog and planning come with the free plan.
- **Your files stay in your own Google Drive.** Attachments of any size are stored in the Drive of the person who adds them; Landfall keeps a link, not the file.
- **Works with your AI agent (Team).** A local MCP server in the Landfall app lets your own agent keep tasks up to date. It acts as you, and every change is marked "via agent".
- **Help with the plan (Team).** Planning insights from closed milestones, team pace and workload, and Slack, Google Calendar and GitHub.
- **Nothing deleted if the plan ends.** Nobody is removed and the data stays readable.

### One price for the whole team

Landfall never charges per person: the person who owns the projects pays once, and everyone in them gets the Team features. Your team is everyone in the projects you own, each person counted once.

| | Free | Team |
|---|:---:|:---:|
| People in your team | 10 | 25 |
| Price per extra person | $0 | $0 |
| Milestones, progress track and the close flow | ✓ | ✓ |
| Backlog, planning and calendar | ✓ | ✓ |
| Real-time collaboration, comments and mentions | ✓ | ✓ |
| Attachments of any size, kept in your Google Drive | ✓ | ✓ |
| Active projects you own | 2 | Unlimited |
| History of closed milestones | Last 3 | Full |
| **Planning insights** from closed milestones | | ✓ |
| **Team pace and workload**, about the plan rather than the people | | ✓ |
| **Integrations:** Slack, Google Calendar, GitHub | | ✓ |
| **Local agent API (MCP)** for your own AI agent | | ✓ |
| **Price** | Free | **$59 / year or $6 / month**, for the whole team |

The project owner buys the Team plan in Landfall under Settings › Plan (checkout by Paddle). Prices are in US dollars; sales tax or VAT is worked out at checkout where it applies. When the plan ends, nothing is deleted and nobody is removed: Team features pause and the data stays readable. A plan for larger teams comes later.

## Screenshots

| Planning (free) | Calendar (free) |
|---|---|
| ![Planning view](assets/screens/planning-crop.png) | ![Calendar](assets/screens/calendar-crop.png) |
| **Insights (Team)** | **Team pace and workload (Team)** |
| ![Insights](assets/screens/insights-crop.png) | ![Team](assets/screens/team-crop.png) |

## Status and platforms

- **Web:** [landfall.factoriato.com](https://landfall.factoriato.com/).
- **macOS:** 13 or later, Apple Silicon and Intel ([download](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall.dmg)).
- **Windows:** 10 or 11, 64-bit ([installer](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall-Setup-x64.exe), [.msi](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall-x64.msi)).
- **Linux:** 64-bit with WebKitGTK 4.1, such as Ubuntu 22.04, Debian 12, Fedora 39 or newer ([AppImage](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall-x86_64.AppImage), updates itself; [.deb](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall-amd64.deb)).

## About this repository

This repository hosts Landfall's public website, served at [factoriato.com/landfall](https://factoriato.com/landfall/) (the factoriato.com server's deploy script copies the files collected by `tools/build_site.sh` into its site) and also published by GitHub Pages, whose copy redirects to factoriato.com. Only the page itself is published (`index.html`, `styles.css`, `main.js`, `assets/` and `download/`). The desktop app's releases (the DMG and the auto-update files) are published as [releases of this repository](https://github.com/factoriato/landfall-page/releases) so they can be downloaded publicly. The app itself is developed in a separate repository. The screenshots show the app's built-in demo project; `tools/` holds the scripts that capture and prepare them.

© 2026 Factoriato. All rights reserved.
