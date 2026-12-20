<p align="center">
  <img src="assets/icons/icon-512.webp" width="96" alt="Landfall icon">
</p>

<h1 align="center">Landfall</h1>

<p align="center"><strong>Every project, one goal in sight.</strong><br>
Task management for teams that plan in milestones. Each project works toward its current milestone: a goal, a date, and a track that shows how close it is. What isn't finished moves to the backlog.</p>

<p align="center">
  <a href="https://factoriato.github.io/landfall-page/"><strong>Website</strong></a>
</p>

---

> ### 🚧 In development, coming soon to the Mac App Store
> Landfall isn't available for download yet. The first release is being prepared for the **Mac App Store**. Windows and Linux versions will follow later.
> This page will link to the App Store as soon as Landfall is published.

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

### Landfall Pro

| | Free | Pro |
|---|:---:|:---:|
| Milestones, progress track and the close flow | ✓ | ✓ |
| Backlog, planning and calendar | ✓ | ✓ |
| Real-time collaboration, comments and mentions | ✓ | ✓ |
| Attachments kept in your Google Drive | ✓ | ✓ |
| Active projects you own | 2 | Unlimited |
| History of closed milestones | Last 3 | Full |
| **Planning insights** from closed milestones | | ✓ |
| **Team pace and workload**, about the plan rather than the people | | ✓ |
| **Integrations:** Slack, Google Calendar, GitHub | | ✓ |
| **Local agent API (MCP)** for your own AI agent | | ✓ |
| **Price** | Free | **$4.99 / month or $49.99 / year**, per person |

Pro is an auto-renewing subscription sold through the Mac App Store. The final price is set in the App Store and may vary by country. When Pro ends, nothing is deleted: Pro features pause and the data stays readable.

## Screenshots

| Close a milestone | Plan the next one |
|---|---|
| ![Close milestone dialog](assets/screens/close-crop.png) | ![Planning view](assets/screens/planning-crop.png) |
| **Insights (Pro)** | **Team pace and workload (Pro)** |
| ![Insights](assets/screens/insights-crop.png) | ![Team](assets/screens/team-crop.png) |

## Status and platforms

- **macOS:** in development, coming soon to the Mac App Store.
- **Windows and Linux:** planned for later.

## About this repository

This repository hosts Landfall's public website ([factoriato.github.io/landfall-page](https://factoriato.github.io/landfall-page/)), deployed with GitHub Pages. Only the page itself is published (`index.html`, `styles.css`, `main.js` and `assets/`, collected by `tools/build_site.sh`). The app itself is developed in a separate repository. The screenshots show the app's built-in demo project; `tools/` holds the scripts that capture and prepare them.

© 2026 Monkiato. All rights reserved.
