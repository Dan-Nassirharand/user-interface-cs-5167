# Requirements Mapping

This document maps the project's requirements to what was built, in three parts: the
requirements from our interviews, the Project 3 assignment, and the evaluation criteria.

Status: ✅ done · 🔄 in progress · ⬜ not started

## Interview Requirements

Requirement numbers come from [Interview Results](../design/InterviewResults.md). Which ones
are in the MVP was decided in [Sketching](../design/sketching.md#requirements-in-the-final-sketches).

### Included in the MVP

| # | Requirement | What was built | Screen | Owner | Status |
| -------- | -------- | -------- | -------- | -------- | -------- |
| 1, 9 | Save the state of a feed and swap between named algorithms | Saved algorithms are tiles on Home; tapping one selects it, and the selection is remembered | Home | Person 1 | ✅ |
| 1, 9 | | Confirm saves an algorithm's name and settings | Per-algorithm | Person 2 | ✅ |
| 11 | Manage saved algorithms | Create and Customize buttons on Home | Home | Person 1 | ✅ |
| 11 | | Edit the title, description and icon with a live preview; delete with a confirmation popup | Per-algorithm | Person 2 | ✅ |
| 3, 7 | Edit interests and filter content out | Topics bottom sheet with eight bound sliders from −100 (filter out) to +100 (prefer) | Per-algorithm | Person 3 | ✅ |
| 2 | Manage new vs. familiar content | Interactive *New* radar axis with pointer and keyboard controls | Per-algorithm | Person 3 | ✅ |
| 995 (soft) | Block AI content | *AI* topic can be set to −100 in the saved configuration | Per-algorithm | Person 3 | ✅ |
| 996 (soft) | Change how long content is | Interactive *Long* radar axis | Per-algorithm | Person 3 | ✅ |

### Cut for the MVP

| # | Requirement | Where it is noted |
| -------- | -------- | -------- |
| 8 | Repeats | [Sketching](../design/sketching.md#cut-for-the-mvp), README Future Work |
| 4, 5 | See and manage what changes the algorithm | [Sketching](../design/sketching.md#cut-for-the-mvp), README Future Work |
| 6 | Share algorithms | [Sketching](../design/sketching.md#cut-for-the-mvp), README Future Work |
| 10 | Create an algorithm from a prompt | [Sketching](../design/sketching.md#cut-for-the-mvp), README Future Work. The Home prompt is static text. |

## Assignment Requirements

| Requirement | How we meet it | Where | Owner | Status |
| -------- | -------- | -------- | -------- | -------- |
| Pick an important problem | Users have little visibility into or control over their social media feed algorithms | [Problem Statement](../design/problem-statement.md) | Team | ✅ |
| Design and develop a prototype | A Svelte web app with a home screen and a per-algorithm screen | `myAlgorithm/` | Everyone | ✅ |
| Served publicly on the web | GitHub Pages app opened successfully and displayed Home, the editor, and Topics on December 8, 2026 | [Deployment](./HomeScreenDocs.md#deployment), [Live application](https://dan-nassirharand.github.io/user-interface-cs-5167/project-3/) | Person 1 | ✅ |
| Text descriptions of how the UI works | Home, per-algorithm editor, and content customization documents linked from the README | `documentation/`, [Content Customization](./ContentCustomization.md) | Everyone | ✅ |
| Screenshots | Taken from the running app, including the radar and all eight topic sliders | `documentation/images/`, [Content Customization](./ContentCustomization.md) | Everyone | ✅ |
| Demo video | To be recorded by Person 3, then linked in the README | README | Person 3 | ✅ |
| Same format as earlier projects, including AI use | README follows Project 2's sections; AI disclosure in the README and each screen's document | README | Person 2 | ✅ |
| Describe why the problem is important | Why It Matters, Who Is Affected, Current and Future Impact | [Problem Statement](../design/problem-statement.md) | Team | ✅ |
| Explain how the UI addresses the problem | Opportunity section, plus the interview requirements table above | [Problem Statement](../design/problem-statement.md#opportunity) | Team | ✅ |
| The work must be new | My Algorithm is a new app, not adapted from an earlier project | | | ✅ |

## Evaluation Criteria

| Criterion | Evidence |
| -------- | -------- |
| 1. Selecting and articulating an important problem | [Problem Statement](../design/problem-statement.md) with sources; [Interview Results](../design/InterviewResults.md) |
| 2. Potential of the UI to impact the problem | [Opportunity](../design/problem-statement.md#opportunity); each interview requirement traced to a feature (above) |
| 3. Quality of the UI: a good selection of features | Requirements chosen and cut for the MVP in [Sketching](../design/sketching.md#requirements-in-the-final-sketches) |
| 3. Quality of the UI: following design principles | See below |
| 4. Clarity of the documentation | README, screen documentation, [Content Customization](./ContentCustomization.md), this mapping and screenshots; demo video |

### Design Principles

| Principle | Where it is applied |
| -------- | -------- |
| Consistency | Same header on every screen, with one action on the right; shared colors, tiles and buttons (`app.css`) |
| External consistency | Swiping through pages with dots, check marks for selection and a confirmation popup for delete are familiar phone app patterns |
| Simplicity | The home screen asks one question and has two buttons; features were cut to keep the MVP focused |
| Visibility of system status | The selected tile has a border and a check mark and is named in text; the dots show the current page; the live preview shows edits as they happen |
| Error prevention | Selecting does not change an algorithm; Customize is disabled with nothing selected; Home leaves without saving; delete asks for confirmation |
| Accessibility | Text labels on icon-only buttons, visible keyboard focus, arrow keys to change pages, selection not shown by color alone, named radar sliders with values, labeled topic sliders, Topics focus handling and Escape dismissal, alt text on screenshots |
| Based on user research | Every included feature traces back to an interview requirement (above) |

## Deadlines

| Date | Deliverable |
| -------- | -------- |
| Monday of finals week | Application (deployed) |
| Tuesday of finals week | Documentation |
| Wednesday of finals week | Showcase |
