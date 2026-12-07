# Per-Algorithm Screen Documentation

## Editing an algorithm

| Live tile preview | Delete confirmation |
| --- | --- |
| <img src="./images/algorithm-editor.png" alt="The editor showing a live Date Night tile with a heart icon, text fields, a radar chart, and Topics and Home buttons." width="300" /> | <img src="./images/algorithm-delete.png" alt="A dialog asking whether to delete Date Night, with Cancel and Delete buttons." width="300" /> |

- **Create** opens a blank draft. **Customize** opens the selected algorithm with its saved settings.
- **Title**, **Description**, and **Icon** update the preview immediately. The preview uses the home tile's proportions at 88% scale. The Icon control shows the current icon and opens a scrollable list beneath the control.
- Drag a radar point or use the arrow keys on a focused point to change a content preference. **Topics** opens a bottom sheet over the editor. Scroll within the sheet and move each slider left to filter the topic out or right to prefer it. **Close** returns to the editor and keeps the changes in the draft.
- **Confirm** saves the title, description, icon, and all preferences, then returns to Home. The title is required, and a new algorithm becomes the selected tile. The saved settings survive a reload in the same browser.
- **Home** and the app logo return to Home and discard the draft.
- The trash button appears for saved algorithms. Its confirmation dialog stays centered in the visible phone screen or browser viewport as you scroll. **Cancel** or **Escape** closes the dialog and keeps the draft. **Delete** removes the saved algorithm and returns to Home.

## Implementation

`AlgorithmPage.svelte` keeps a local draft and renders the shared `AlgorithmTile.svelte` for the preview. Kiki's `RadarChart.svelte` and `TopicFilters.svelte` write to the same draft. The editor uses the shared store's create, update, and delete functions. See the [shared data and routing reference](../design/data-model.md).

## AI Disclosure

OpenAI Codex implemented the editor from the team's final sketch, integrated the existing shared components and store, ran browser checks, captured screenshots, and drafted this documentation.
