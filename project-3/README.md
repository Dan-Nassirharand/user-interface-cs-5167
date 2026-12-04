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

*TODO: one or two sentences on why this matters, from the [Problem Statement](./design/problem-statement.md).*

**My Algorithm** is a mobile interface that lets users:

- Save and switch between named versions of their algorithm
- Create an algorithm by describing what they want to see
- Edit interests, content mood, filters, and repeats
- Freeze and share an algorithm

*TODO: one sentence on what the prototype is (for example, a browser prototype with sample data).*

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

[Sketching](./design/sketching.md)

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## Describing The Interface

### Home Screen

*TODO: screenshot from `documentation/images/` and a short description.*

### Per-Algorithm Screen

*TODO: screenshot and a short description.*

### How the Requirements Were Addressed

| Requirement | What We Built |
| -------- | -------- |
| *TODO* | *TODO* |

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
    └── app.css                # global styles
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

*TODO*

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## AI Use Documentation

Generative models were used in the following applications:

- Set up the README and directory structure to match Project 2
- Draft the template for the [Problem Statement](./design/problem-statement.md)

*TODO: add AI use for the research, implementation, and final documentation.*

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## Demo Video

*TODO*

[⬆️ Back to Table of Contents](#project-3-my-algorithm)

## Link to Repo and Hosted Application
[GitHub Repo](https://github.com/Dan-Nassirharand/user-interface-cs-5167/tree/main/project-3)  
*TODO: hosted app link.*

[⬆️ Back to Table of Contents](#project-3-my-algorithm)
