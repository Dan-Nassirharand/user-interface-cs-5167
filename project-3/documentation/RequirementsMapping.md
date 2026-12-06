# Requirements Mapping

This document maps each requirement of Project 3 (UI for Good) and each evaluation criterion to
the parts of MyAlgorithm and the documents that address them.

Status: ✅ done · 🔄 in progress · ⬜ not started

## Project Requirements

| Requirement | How MyAlgorithm meets it | Where | Owner | Status |
| -------- | -------- | -------- | -------- | -------- |
| 1. Pick an important problem in the world | Social media algorithms affect users' mental health: feeds that hurt their mood, echo chambers, ragebait, unwanted AI content, and very little control over what they see. The assignment lists both **AI impacts** and **mental illness** as example problems, and it relates to [UN SDG 3: Good Health and Well-being](https://sdgs.un.org/goals/goal3). | README, Project Description | Person 2 | ⬜ |
| 2. Design and develop a prototype | A Svelte web app that lets users build, save and switch between their own feed algorithms | `myAlgorithm/` | Everyone | 🔄 |
| 2. Served publicly on the web | Built and published by GitHub Actions to GitHub Pages | [Deployment](./HomeNavigationDataDocs.md#deployment) | Person 1 | ✅ (live after merge to `main`) |
| 3. Text descriptions of how the UI works | One document per feature, collected in the README | `documentation/` | Everyone | 🔄 |
| 3. Screenshots | Taken from the running app | `documentation/images/` | Everyone | 🔄 |
| 3. Demo video | | README | Person 3 | ⬜ |
| 3. Same format as earlier projects, including AI use | README with the same sections as project 2; AI disclosure in each feature document | README | Person 2 | ⬜ |
| 3. **Describe why the problem is important** | Interview findings and the problem statement | README | Person 2 | ⬜ |
| 3. **Explain how the UI addresses the problem** | See the table under criterion 2 below | README | Person 2 | ⬜ |
| The work must be new | MyAlgorithm is a new app, not adapted from an earlier project | | | ✅ |

## Evaluation Criteria

### 1. Selecting and articulating an important problem

| Evidence | Where |
| -------- | -------- |
| Interview questions and results from 3 participants | [InterviewQuestions.md](../design/InterviewQuestions.md), [InterviewResults.md](../design/InterviewResults.md) |
| Problem statement and why it matters | README (Person 2) |

### 2. Potential of the UI to impact the problem

Each problem raised in the interviews and the feature that addresses it:

| Interview finding | Feature | Owner | Status |
| -------- | -------- | -------- | -------- |
| Feeds affect mood; participants wanted an algorithm that "knows my mood" and to "ask for what you are in the mood for" | "What do you want to see?" prompt on the home page; *Mood* setting | Person 1 / Person 2 | ✅ / 🔄 |
| Feeds get repetitive and become an echo chamber | *Novelty* setting (familiar to new) | Person 2 | 🔄 |
| Participants want no AI-generated content | *Block AI content* switch, on by default, with a **No AI** badge on cards | Person 1 / Person 2 | ✅ / 🔄 |
| Participants want to control humor, video length and topics | *Humor*, *Length* and *Education* settings; topics | Person 2 / Person 3 | 🔄 |
| Changing the algorithm is hard, imprecise and does not last | Settings saved per algorithm and kept in the browser | Person 1 / Person 2 | ✅ / 🔄 |
| Participants want to keep a feed that is "on a generational run" | Save several algorithms and switch between them from the home page | Person 1 / Person 2 | ✅ / 🔄 |
| Participants did not know how their algorithm works | Radar chart that shows an algorithm's settings at a glance; live preview of the resulting feed | Person 3 / Person 2 | 🔄 |

### 3. Quality of the UI

**A good selection of features**

| Feature | Owner | Status |
| -------- | -------- | -------- |
| Home page with prompt, suggestions and saved algorithms in three card sizes | Person 1 | ✅ |
| Navigation: header and bottom bar on every page | Person 1 | ✅ |
| Per-algorithm page with settings, live preview, save and delete | Person 2 | 🔄 |
| Interactive radar chart and topic filters | Person 3 | 🔄 |

**Following design principles**

| Principle | Where it is applied |
| -------- | -------- |
| Consistency | Same header, bottom bar, colors and card style on every page (`app.css`) |
| Recognition rather than recall | Suggestion chips under the prompt; large cards show each algorithm's settings without opening it |
| Flexibility and efficiency | Three card sizes for users with few or many algorithms; prompt for quick creation, settings for fine control |
| Error prevention | The create button is disabled while the prompt is empty; resetting data asks for confirmation |
| Visibility of system status | The current page is highlighted in the bottom bar; the count of saved algorithms is shown |
| Aesthetic and minimalist design | The home page asks one question; the header hides while scrolling |
| Accessibility | Text labels on icon-only buttons, visible keyboard focus, alt text on screenshots |
| Based on user research | Every feature above traces back to an interview finding (criterion 2) |
| Based on sketches | The layout follows the [10+10 sketches](../design/10Plus10/) |

### 4. Clarity of the documentation

| Item | Where | Owner | Status |
| -------- | -------- | -------- | -------- |
| README with project description, design, interface, implementation, AI use, video and links | `project-3/README.md` | Person 2 | ⬜ |
| Home page, navigation, data and deployment | [HomeNavigationDataDocs.md](./HomeNavigationDataDocs.md) | Person 1 | ✅ |
| Per-algorithm page | `documentation/` | Person 2 | ⬜ |
| Radar chart and filters | `documentation/` | Person 3 | ⬜ |
| Shared data format | [data-model.md](../design/data-model.md) | Person 1 | ✅ |
| This requirements mapping | [RequirementsMapping.md](./RequirementsMapping.md) | Person 1 | ✅ |

## Deadlines

| Date | Deliverable |
| -------- | -------- |
| Monday of finals week | Application (deployed) |
| Tuesday of finals week | Documentation |
| Wednesday of finals week | Showcase |
