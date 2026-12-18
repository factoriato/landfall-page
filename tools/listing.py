"""Writes store/listing.txt: the Mac App Store listing draft, with every field's length computed and checked.

    python3 tools/listing.py

Limits from App Store Connect help (checked December 2026): app name and subtitle 30 characters, promotional text 170,
description 4000, keywords 100 bytes; in-app purchase (subscription) display name 30 and description 45.
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "store" / "listing.txt"

BUNDLE_ID = "com.monkiato.landfall"
PRODUCTS = {"monthly": "com.monkiato.landfall.pro.monthly", "yearly": "com.monkiato.landfall.pro.yearly"}

DESCRIPTION = """Landfall is task management for teams that plan in milestones. Each project works toward its current milestone: a goal, a date, and a track that shows how close it is. What isn't finished moves to the backlog. Run several projects, and their milestones move side by side.

A BOARD THAT SHOWS PROGRESS
Every task is a row with a bar that grows from the first state toward Done, and the assignee's avatar marks where it stands. Long bars are nearly done, short ones have not started. A goal header keeps the goal, the days left and the progress on screen. States are the team's own: add, rename, recolor and reorder them.

A CLEAN CLOSE
Closing a milestone is one short flow: a summary, the unfinished tasks, a confirmation. Done work stays with the milestone in History. Everything unfinished moves to the backlog, or on to the next planned milestone, and each moved task shows how many times it was carried over.

BACKLOG AND PLANNING
Each project has one ranked backlog for everything not committed to a milestone. The planning view puts the backlog on one side and the next milestone on the other: drag tasks across, or select them and press M.

TOGETHER, LIVE
Sign in with Google, invite people by email or link, and see changes as they happen. Tasks have descriptions, checklists, comments with @mentions and an activity log. A calendar shows milestones and dated tasks, with alerts before a date arrives. Attachments stay in the Google Drive of the person who adds them.

LANDFALL PRO
- Planning insights: how many tasks the team usually finishes, how much work rolls over and how much is added mid-milestone, written as plain sentences.
- Team pace and workload: what each person was given and finished, compared only with their own usual, with a planning suggestion for every number.
- Integrations: Slack, Google Calendar and GitHub.
- A local agent API (MCP), so your own AI agent can read projects and keep tasks up to date. It runs only on your Mac and works with tokens you create.
- Unlimited projects and the full history of closed milestones.

The free plan includes the whole milestone loop: milestones, the progress track, the close flow, the backlog, planning, the calendar and real-time collaboration, for up to 2 active projects you own and the last 3 closed milestones. When Pro ends, nothing is deleted.

SUBSCRIPTION
Landfall Pro is an auto-renewing subscription, billed monthly or yearly per person. Payment is charged to your Apple Account at confirmation of purchase. The subscription renews automatically unless it is cancelled at least 24 hours before the end of the current period. Manage or cancel it in your Apple Account settings.

Terms of Use: [TERMS URL]
Privacy Policy: [PRIVACY URL]"""

# (label, value, limit, unit)
FIELDS = [
    ("Name", "Landfall", 30, "characters"),
    ("Subtitle", "Plan projects in milestones", 30, "characters"),
    ("Promotional text", "Each project works toward its current milestone: a goal, a date, and a track that shows how close it is. What isn't finished moves to the backlog.", 170, "characters"),
    ("Description", DESCRIPTION, 4000, "characters"),
    ("Keywords", "tasks,milestones,project,planner,backlog,team,goals,todo,progress,roadmap,deadline,planning,mcp", 100, "bytes"),
    (f"Subscription {PRODUCTS['monthly']}: display name", "Landfall Pro Monthly", 30, "characters"),
    (f"Subscription {PRODUCTS['monthly']}: description", "Insights, integrations and the agent API", 45, "characters"),
    (f"Subscription {PRODUCTS['yearly']}: display name", "Landfall Pro Yearly", 30, "characters"),
    (f"Subscription {PRODUCTS['yearly']}: description", "Landfall Pro for a year, at a lower price", 45, "characters"),
]

SCREENSHOTS = [
    ("1-board.png", "Every project, one goal in sight."),
    ("2-close.png", "Close the milestone, keep the board clean."),
    ("3-plan.png", "Plan the next milestone."),
    ("4-insights.png", "Plan from your own history."),
    ("5-together.png", "Work together, live."),
]


def main() -> None:
    lines = [
        "Landfall — Mac App Store listing draft",
        f"Bundle id: {BUNDLE_ID}",
        f"Subscription group: Landfall Pro · products {PRODUCTS['monthly']} ($4.99 per month) and {PRODUCTS['yearly']} ($49.99 per year), per person",
        "Limits from App Store Connect help (checked December 2026). Counts below are computed by tools/listing.py.",
        "Replace [TERMS URL] and [PRIVACY URL] before submitting.",
        "",
    ]
    for label, value, limit, unit in FIELDS:
        size = len(value.encode()) if unit == "bytes" else len(value)
        assert size <= limit, f"{label}: {size} {unit} > {limit}"
        lines += [f"## {label}: {size} of {limit} {unit}", value, ""]
    lines.append("## Screenshots (store/*.png, 2880x1800, light mode, in this order)")
    lines += [f"- {f}: {t}" for f, t in SCREENSHOTS]
    OUT.write_text("\n".join(lines) + "\n")
    for label, value, limit, unit in FIELDS:
        print(f"{label}: {len(value.encode()) if unit == 'bytes' else len(value)} / {limit} {unit}")


if __name__ == "__main__":
    main()
