# Home Page, Navigation, Shared Data and Deployment

by Yun Hao (Person 1), in collaboration with Claude Code

This part of MyAlgorithm is the starting point of the app and the foundation the other pages
are built on: the home page, the navigation shown on every page, the shared algorithm data,
and publishing the app to GitHub Pages.

## Home Page

<img src="./images/home.png" alt="The home page with the robot logo, the question What do you want to see, a prompt box and four suggestions" width="320" />

The home page is based on the 10+10 sketches ([sketch 1](../design/10Plus10/HomePage10Plus10One.jpg), [sketch 2](../design/10Plus10/HomePage10Plus10Two.jpg)).
It starts with one question: **"What do you want to see?"** Our interviews showed that people
want their feed to match their mood, and one participant suggested that the app should simply
"ask for what you are in the mood for." Instead of making users find the right settings first,
the home page lets them describe what they want in their own words.

### Creating an algorithm from a prompt

<img src="./images/home-prompt.png" alt="The prompt box with the text calm music to wind down, no AI" width="300" />

- Typing a prompt and pressing Enter (or the arrow button) creates a new algorithm and opens it.
- The prompt is matched against keywords to set the starting values. For example, "funny" turns
  humor up, "short" makes videos shorter, "calm" lowers the energy, "learn" turns education up,
  and "gaming" adds the Gaming topic. The user can then fine-tune the result on the algorithm page.
- Blocking AI-generated content is on by default, because every interview participant who
  mentioned AI content wanted it gone.
- Four suggestion chips under the prompt give examples for users who do not know what to type.
  Clicking one creates that algorithm right away.
- The arrow button stays grey and disabled until something is typed, so an empty algorithm
  cannot be created by accident.

The keyword matching stands in for a real AI model. It is written in `promptToAlgorithm.js`, so a
real model could replace it later without changing the page.

### Saved algorithms

The sketches drew algorithm cards in three sizes, so the saved algorithms can be shown in all
three. The choice is remembered the next time the app opens.

| Large cards | Medium cards | List |
| -------- | -------- | -------- |
| <img src="./images/home-large-cards.png" alt="Saved algorithms as large cards with topics and a bar for each setting" width="240" /> | <img src="./images/home-medium-cards.png" alt="Saved algorithms as medium cards in two columns" width="240" /> | <img src="./images/home-list.png" alt="Saved algorithms as a compact list" width="240" /> |

- **Large cards** show the title, description, topics and a bar for each of the five settings,
  with a word that sums up the value (for example *Short* or *Funny*). Users can compare their
  algorithms without opening them.
- **Medium cards** show the title and description in two columns, so more fit on the screen.
- **List** shows one row per algorithm, for users with many saved algorithms.
- A **No AI** badge marks the algorithms that hide AI-generated content.
- Clicking any card opens that algorithm's page.
- With no saved algorithms, the page explains how to create one instead of showing an empty space.

Saving several algorithms answers another interview finding: when a feed is "on a generational
run", users want to keep it, and today the only way to fix a bad feed is to close the app and
hope it gets better.

## Navigation

The app follows the layout from the sketches: a header at the top and a pill-shaped bar at the
bottom, both on every page.

- **Header:** the logo and name link back to the home page, and the gear opens the settings.
  The header slides away when scrolling down and comes back when scrolling up, so it does not
  take space from the content, which the sketches asked for.
- **Bottom bar:** *Home*, a large **+** button that creates a blank algorithm, and *Saved*,
  which jumps to the list of saved algorithms. The current page is highlighted.
- **Settings:** for now, settings explain that data is saved in this browser and offer
  *Reset to sample algorithms*, which asks for confirmation first. This is useful for demos.

<img src="./images/settings.png" alt="The settings dialog with a Reset to sample algorithms button and a Close button" width="300" />

All buttons that only show an icon have a text label for screen readers, and keyboard users can
see where the focus is.

## Shared Data

Every page reads and writes the same list of algorithms, so a change on one page shows up
everywhere right away. The data format and the functions the other pages use are described in
[data-model.md](../design/data-model.md).

- Each algorithm has a title, description, topics, five settings from 0 to 100 (humor, length,
  novelty, mood, education) and an on/off switch for AI content.
- The five settings come from what interview participants wanted to control: how funny the
  content is, how long videos are, how much new versus familiar content they see (to avoid an
  echo chamber), their mood, and educational versus entertaining content.
- The list is saved in the browser's `localStorage`, so it is still there after a refresh.
- Three sample algorithms (Fun & Fast, Educational, Wind Down) are loaded the first time.

## Deployment

The app is built and published by the repository's GitHub Actions workflow
(`.github/workflows/deploy-pages.yml`) whenever `main` changes, together with projects 1 and 2:

https://dan-nassirharand.github.io/user-interface-cs-5167/project-3/

The app uses hash URLs (`#/` and `#/algorithm/<id>`). GitHub Pages cannot route other URLs to the
app, and the repository's single `404.html` already belongs to project 2, so with hash URLs a
page can be refreshed or shared without breaking.

## Implementation

| File | What it does |
| -------- | -------- |
| `src/pages/Home.svelte` | Home page: prompt, suggestions, saved algorithms and the card size switch |
| `src/lib/components/AlgorithmCard.svelte` | One algorithm card in large, medium or small size |
| `src/lib/components/AppHeader.svelte` | Header and the settings dialog |
| `src/lib/components/NavBar.svelte` | Bottom navigation bar |
| `src/lib/components/RobotLogo.svelte` | The robot logo, drawn as an SVG |
| `src/lib/promptToAlgorithm.js` | Turns a prompt into the starting values of an algorithm |
| `src/lib/stores/algorithms.js` | Shared algorithm data and the functions to change it |
| `src/lib/router.js` | Hash routing |
| `src/app.css` | Colors, sizes and shadows shared by every page |

## AI Disclosure

This part was built by Yun Hao in collaboration with Claude Code (model: `claude-opus-5-5`). Claude Code was used to:

- Plan the split of Person 1's work and the order to do it in, so that the shared data was ready
  before the other pages needed it
- Write the code for the home page, navigation, shared data, routing and deployment, following
  the 10+10 sketches and the interview results
- Take the screenshots with browser automation and check that the prompt, card sizes, settings
  and navigation work
- Draft this document and the requirements mapping

The data format, settings and topics were proposed by the AI based on the interview results.
