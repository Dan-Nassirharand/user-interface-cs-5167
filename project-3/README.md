# Project 3: My Algorithm

| Table of Contents |
| -------- |
| [Project Description](#project-description) |
| [Design](#design) |
| [Describing The Interface](#describing-the-interface) |
| [Implementation](#implementation) |
| [Future Work](#future-work) |
| [AI Use Documentation](#ai-use-documentation) |
| [Demo Video](#demo-video) |
| [Link to Repo and Hosted Application](#link-to-repo-and-hosted-application) |

## Project Description

The focus of this project is to choose an important problem and design a new interface that addresses it. We chose the problem of **users having little control over their social media feed algorithm**.

Users cannot see or easily change the algorithms that decide what they see, which is part of a larger issue of trust between users, companies, and governments. See the [Problem Statement](./design/problem-statement.md) for the research.

**My Algorithm** is a mobile interface for the first version (MVP) of a tool that lets users:

- Save, create, edit, and delete named versions of their algorithm, shown as tiles
- Prefer or filter out topics, such as "Political", "AI", and "18+"
- Adjust tags such as "Funny", "Long", and "New" on a radar chart
- Edit an algorithm's title, description, and icon, with a live preview

The prototype is a browser app with sample data and does not connect to a real social media platform.

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## Design

### 1. Choosing the Problem

Researched on its own, before any interviews or sketches.

[Problem Statement and Research](./design/problem-statement.md)

### 2. Needs Finding

Interviews to learn what users need, based on the problem above.

[Interview Questions](./design/InterviewQuestions.md)

[Interview Results and Requirements](./design/InterviewResults.md)

### 3. Sketching

10+10 sketches of the home and per-algorithm screens, then one final sketch of each. The final sketches include some requirements and cut others for the MVP.

[Sketching](./design/sketching.md)

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## Describing The Interface

### Home Screen

<img src="./documentation/images/home-selected.png" alt="The home screen with six algorithm tiles in two columns. Study Mode is selected and has a colored border and a check mark." width="300" />

Home shows the selection above a three-row, two-column grid. Tap a tile to select it and tap it again to clear the selection. Press and hold a tile, then drag it to a new position to reorder the grid. The browser remembers both the selection and tile order. Swipe or use the dots above **Customize** to move between pages. In the desktop phone frame, the island displays the selected algorithm's icon. **Create** starts a new algorithm, and **Customize** opens the selected algorithm.

More details: [Home Screen Documentation](./documentation/HomeScreenDocs.md)

### Per-Algorithm Screen

| Editor and radar chart | Topic filters |
| --- | --- |
| <img src="./documentation/images/algorithm-editor.png" alt="The algorithm editor with a live tile preview, editable settings, and five-axis radar chart." width="300" /> | <img src="./documentation/images/content-customization-topics.jpg" alt="The Topics sheet with all eight sliders, signed preference values, and guidance to move left to filter out or right to prefer." width="300" /> |

**Create** starts a draft and **Customize** opens a saved algorithm. The scaled tile preview updates as you change the title, description, or icon. **Confirm** saves the draft, **Home** discards it, and the trash button opens a delete confirmation.

The radar chart lets users drag five points to adjust **Funny**, **Long**, **New**, **Informative**, and **Romance**, with the polygon and values updating immediately. **Topics** opens a bottom sheet with eight sliders from **−100 (completely filter out)** through **0 (neutral)** to **+100 (strongly prefer)**. Labels and value descriptions appear above each slider. **Close** returns to the editor and keeps the changes in the draft until Confirm is pressed.

[Per-Algorithm Screen Documentation](./documentation/AlgorithmScreenDocs.md)

[Content Customization Documentation](./documentation/ContentCustomization.md)

### How the Requirements Were Addressed

The requirements included and cut for the MVP are listed in [Sketching](./design/sketching.md#requirements-in-the-final-sketches).

The [Requirements Mapping](./documentation/RequirementsMapping.md) connects the implemented features to the interview and assignment requirements.

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## Implementation

### Technical Stack

The prototype is built with Svelte 5 and JavaScript, and is bundled and served with Vite. There is no backend.

| Tool / Library | Role |
| -------- | -------- |
| [Svelte 5](https://svelte.dev/) | Component framework |
| [Vite](https://vite.dev/) | Development server and production bundler |
| [`@sveltejs/vite-plugin-svelte`](https://github.com/sveltejs/vite-plugin-svelte) | Compiles `.svelte` files within Vite |

### Code Structure

```
myAlgorithm/
├── public/
└── src/
    ├── main.js                # mounts <App />
    ├── App.svelte             # root component
    ├── app.css                # global styles
    ├── pages/                 # Home and per-algorithm editor
    └── lib/                   # shared components, hash router, and persistent store
```

### Running Locally

Node.js is required. From the `project-3/myAlgorithm` folder:

```bash
npm install
npm run dev      # starts the development server at http://localhost:5173
npm run build    # creates a production build in dist/
```

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## Future Work

Requirements were cut to deliver a high-quality MVP (see [Sketching](./design/sketching.md#requirements-in-the-final-sketches) for why). Future iterations would focus on the following:

- **Repeats:** Let users manage how often videos repeat.
- **See what changes the algorithm:** Show users which actions change their algorithm, and how much their actions count against their edits.
- **Sharing:** Let users share an algorithm with friends.
- **Create from a prompt:** Replace the static prompt on the home screen with a prompt bar that creates or edits an algorithm.
- **User feedback and usability testing:** Show the sketches and the finished prototype to users, as in Project 2.

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## AI Use Documentation

In general, AI was used to help format and organize documentation and to help research the problem. The substance of the project, including the interviews, requirements, sketches, and design decisions, was written without the help of AI. AI was not used to replace the team's judgment.

The below list is included to remain in adherence with the class and university
academic integrity policy.

Generative models were used in the following applications:

- Organize the project files and directories, including setting up the README and folders to match Project 2, and adding the final sketch images
- Structure and format the design documents
  - The requirements included and cut in the [Sketching](./design/sketching.md) document were decided by the team. AI asked questions about each requirement and wrote the team's answers into tables.
- Clean up formatting, grammar, and typos
  - Interview results were cleaned up for misspellings without changing their meaning. The note on soft requirements was added by the team's direction.

### Research and Problem Statement

An AI research agent searched for and summarized sources, starting from sources the team provided, and drafted the [Problem Statement](./design/problem-statement.md). The team chose the problem, set the scope, and directed the framing. Statistics were checked against the source pages, and claims that could not be verified were left out.

### Implementation and Screen Documentation

Claude Code assisted with the home screen, shared components, routing, and deployment. OpenAI Codex implemented the editor, the radar chart and topic filters, integrated the existing radar and topic controls, verified browser flows, and captured the editor screenshots. See the [Home Screen Documentation](./documentation/HomeScreenDocs.md#ai-disclosure), [Per-Algorithm Screen Documentation](./documentation/AlgorithmScreenDocs.md#ai-disclosure) and [Content Customization AI Implementation Disclosure](./documentation/ContentCustomization.md#ai-implementation-disclosure).

### Final Documentation

OpenAI Codex drafted the editor instructions, updated the implementation overview, and reconciled the requirements mapping with the verified editor flows.

### Strengths and Limitations of Using AI

- **Strengths:** AI was fast at finding and summarizing sources, and at formatting documents and fixing typos.
- **Limitations:** AI reported a statistic that its source did not support (that 61% of teens use TikTok daily). It was caught by opening the source page and was corrected, so every statistic needed checking. AI also does not know the reasons behind our design decisions, so it asked the team about each requirement. Because of this, the team made the design choices and reviewed and edited everything AI produced.

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## Demo Video
[▶️ Click here to watch the video demo](https://drive.google.com/file/d/1J-JHNYOnTW6tzL8gZ1v_xcTPjO0NsR6l/view)

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## Link to Repo and Hosted Application
[GitHub Repo](https://github.com/Dan-Nassirharand/user-interface-cs-5167/tree/main/project-3)  
[Hosted Application](https://dan-nassirharand.github.io/user-interface-cs-5167/project-3/)

[⬆️ Back to Table of Contents](#project-3-my-algorithm)
