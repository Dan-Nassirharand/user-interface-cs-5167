# Home Screen Documentation

by Yun Hao, in collaboration with Claude Code

This document covers the home screen, how the app moves between screens, the shared algorithm
data, and publishing the app to GitHub Pages.

## Home Screen

| Choosing an algorithm | Second page of algorithms |
| -------- | -------- |
| <img src="./images/home-selected.png" alt="The home screen with six algorithm tiles in two columns. Study Mode is selected and has a colored border and a check mark." width="300" /> | <img src="./images/home-page-2.png" alt="The second page of algorithm tiles, showing Music Discovery and Weekend Mix" width="300" /> |

The home screen follows the [final home sketch](../design/sketching.md#home-screen-1). It asks
one question, **"Which algorithm today?"**, and shows the user's saved algorithms as tiles.

- **Tiles:** each saved algorithm is a tile with its title, icon and a short description.
  Tiles are laid out two across and three down. Unused slots on a partially filled page
  retain their space and blend into the background.
- **Selecting:** tapping a tile selects it as the algorithm to use. The selected tile gets a
  colored border, a filled icon and a check mark. The status above the tiles says which algorithm is
  in use (for example "Using Study Mode"). Tap the same tile again to clear the selection and
  show the prompt to pick a tile.
  The selection is remembered when the app is closed.
  This covers requirements 1 and 9: saving the state of a feed and swapping between named
  algorithms.
- **Pages:** when there are more than six algorithms, the user swipes left and right through
  pages, as in the sketch. On a computer, the pages can be dragged with the mouse. The dots
  directly above Customize show the current page and can be tapped to jump to a page. Keyboard users can
  focus the tiles area and use the arrow keys.
- **Reorder:** press and hold a tile until it lifts, then drag it to a new position. The tile
  follows the pointer or finger while nearby tiles slide aside to show where it will land.
  Hold the tile near the left or right edge momentarily, or move over a page dot, to switch
  pages. Release over a tile slot to save the new order. The current selection stays active.
- **Create:** the button in the top right opens the per-algorithm screen to create a new
  algorithm.
- **Customize:** the button under the tiles opens the selected algorithm on the per-algorithm
  screen to edit or delete it. It is disabled while no algorithm is selected. Create and
  Customize together cover requirement 11, managing saved algorithms.
- **No algorithms:** if every algorithm has been deleted, the tiles are replaced by a message
  that points to the Create button.

<img src="./images/home-empty.png" alt="The home screen with no saved algorithms, a message saying to tap Create, and a disabled Customize button" width="300" />

The prompt at the top is a static question. Creating an algorithm by typing a prompt
(requirement 10) was [cut for the MVP](../design/sketching.md#cut-for-the-mvp).

### Design choices

- **Selection is separate from editing.** Tapping a tile toggles its selection. Editing takes a
  second, deliberate tap on Customize. Choosing today's algorithm is the most common action,
  so it takes one tap and cannot change an algorithm by accident.
- **Familiar patterns.** Swiping between pages with dots, and a check mark on the selected
  item, work like the home screens and pickers of phone apps, so users do not have to learn
  them. The sketches name external consistency as a goal.
- **Visible status.** The selected tile is marked in two ways (border and check mark) and
  named in text, so the state does not depend on color alone.
- **Error prevention.** Customize cannot be pressed with nothing selected, and dragging
  between pages does not select the tile the drag started on.
- **Long text.** Titles and descriptions longer than two lines are cut off with "…", so every
  tile keeps the same size and the grid stays even.

## Phone Frame

My Algorithm is a mobile interface. On a phone it fills the screen. On a computer, such as a
laptop at the showcase, it is shown inside a fixed-size phone frame. The island expands
horizontally to display the selected algorithm's icon on the left and returns to its original size
when the selection is cleared.

<img src="./images/phone-frame.png" alt="The home screen shown inside a phone frame in the middle of a desktop browser window" width="600" />

## Moving Between Screens

There is no separate navigation bar. As in the final sketches, every screen has the same header
(the logo and name on the left, one action on the right, and a prompt underneath):

| Screen | Header action | Other buttons |
| -------- | -------- | -------- |
| Home | **Create**: opens a new algorithm | **Customize**: opens the selected algorithm |
| Per-algorithm | **Confirm**: saves | **Home**: goes back without saving |

The logo also links back to the home screen. Every button that only shows an icon has a text
label for screen readers, and keyboard users can see where the focus is.

## Shared Data

Every screen reads and writes the same list of algorithms, so a change on one screen shows up on
the others right away. The data format and the functions the screens use are described in
[data-model.md](../design/data-model.md).

- Each algorithm has a title, short description, icon, five tags for the radar chart (Funny,
  Long, New, Informative, Romance) and a value for each topic, from filter out to prefer. These
  come from the final per-algorithm sketch.
- The list and the selected algorithm are saved in the browser's `localStorage`, so they are
  still there after a refresh.
- Eight sample algorithms are loaded the first time, so the home screen has two pages to swipe
  through.
- The tile and header are shared components, so the per-algorithm screen's live preview looks
  exactly like the tile on the home screen.

## Deployment

The app is built and published by the repository's GitHub Actions workflow
(`.github/workflows/deploy-pages.yml`) whenever `main` changes, together with projects 1 and 2:

https://dan-nassirharand.github.io/user-interface-cs-5167/project-3/

The app uses hash URLs (`#/`, `#/algorithm/new` and `#/algorithm/<id>`). GitHub Pages cannot
route other URLs to the app, and the repository's single `404.html` already belongs to project 2,
so with hash URLs a screen can be refreshed or shared without breaking.

## Implementation

| File | What it does |
| -------- | -------- |
| `src/pages/Home.svelte` | Home screen: pages of tiles, selection, Create and Customize |
| `src/lib/components/AppHeader.svelte` | Header shared by every screen |
| `src/lib/components/AlgorithmTile.svelte` | An algorithm tile, also used as the live preview |
| `src/lib/components/AlgorithmIcon.svelte` | The icons that can be chosen for an algorithm |
| `src/lib/components/RobotLogo.svelte` | The robot logo, drawn as an SVG |
| `src/lib/stores/algorithms.js` | Shared algorithm data and the functions to change it |
| `src/lib/router.js` | Hash routing |
| `src/App.svelte` | Chooses the screen from the URL and draws the phone frame on computers |
| `src/app.css` | Colors, sizes, shadows and button styles shared by every screen |

## AI Disclosure

This part was built by Yun Hao in collaboration with Claude Code (model: `claude-opus-5-5`).
Claude Code was used to:

- Plan the work and the order to do it in, so that the shared data was ready before the other
  screens needed it
- Write the code for the home screen, shared components, shared data, routing and deployment,
  following the final sketches
- Take the screenshots with browser automation and check that selecting, paging, Create,
  Customize and saving work
- Draft this document and the requirements mapping

The first version was built from the 10+10 sketches before the final sketches were added to the
repository. It included features the team had cut, such as creating an algorithm from a prompt.
After comparing it with the final sketches and the list of cut requirements, it was rebuilt to
match them. Checking AI output against the team's design documents was necessary, because the
AI only works from the files it is given.
