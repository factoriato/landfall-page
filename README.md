<p align="center">
  <img src="assets/icons/icon-512.webp" width="96" alt="Landfall icon">
</p>

<h1 align="center">Landfall</h1>

<p align="center"><strong>Every project, one goal in sight.</strong><br>
Task management for teams that plan in milestones. Each project works toward its current milestone: a goal, a date, and a track that shows how close it is. What isn't finished moves to the backlog.</p>

<p align="center">
  <a href="https://factoriato.com/landfall/"><strong>Website</strong></a>
</p>

---

> ### ⬇️ [Download Landfall for Mac](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall.dmg) · [Open in your browser](https://landfall.factoriato.com/)
> Free for teams up to 10. The Mac app needs macOS 13 or later (Apple Silicon and Intel) and isn't notarized by Apple yet: the first time you open it, allow it in **System Settings › Privacy & Security › Open Anyway**. Windows and Linux come later.

---

<p align="center">
  <img src="assets/screens/board.png" alt="Landfall's board for the active milestone Beta launch: the goal on top with 9 days left and 14 of 23 tasks done, and one row per task with a bar that grows toward Done" width="900">
</p>

## What Landfall does

- **One current milestone per project.** Each project works toward its current milestone, with a name, a one-sentence goal and usually a date, and its board shows only that milestone's tasks. Several projects run their milestones side by side.
- **A progress track, not card columns.** Every task is a row with a bar that grows from the first state toward Done, with the assignee's avatar at its end. States are the team's own.
- **A clean close.** Closing a milestone keeps the done work with it in History and moves everything unfinished to the backlog, with a "carried over" count on each task.
- **Backlog and planning.** A ranked backlog per project, and a planning view with the backlog on one side and the next milestone on the other.
- **Together, live.** Google sign-in, invitations by email or link, real-time updates, comments with @mentions, a calendar and due-date alerts. Attachments stay in the Google Drive of the person who adds them.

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

| Close a milestone | Plan the next one |
|---|---|
| ![Close milestone dialog](assets/screens/close-crop.png) | ![Planning view](assets/screens/planning-crop.png) |
| **Insights (Team)** | **Team pace and workload (Team)** |
| ![Insights](assets/screens/insights-crop.png) | ![Team](assets/screens/team-crop.png) |

## Status and platforms

- **Web:** [landfall.factoriato.com](https://landfall.factoriato.com/).
- **macOS:** 13 or later, Apple Silicon and Intel ([download](https://github.com/factoriato/landfall-page/releases/latest/download/Landfall.dmg)).
- **Windows and Linux:** later.

## About this repository

This repository hosts Landfall's public website, served at [factoriato.com/landfall](https://factoriato.com/landfall/) (the factoriato.com server's deploy script copies the files collected by `tools/build_site.sh` into its site) and also published by GitHub Pages, whose copy redirects to factoriato.com. Only the page itself is published (`index.html`, `styles.css`, `main.js`, `assets/` and `download/`). The desktop app's releases (the DMG and the auto-update files) are published as [releases of this repository](https://github.com/factoriato/landfall-page/releases) so they can be downloaded publicly. The app itself is developed in a separate repository. The screenshots show the app's built-in demo project; `tools/` holds the scripts that capture and prepare them.

© 2026 Factoriato. All rights reserved.
