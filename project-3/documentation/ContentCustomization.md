# Content Customization Documentation

[AI Implementation Disclosure](#ai-implementation-disclosure)

The content customization controls let users describe what they want to see in a social media feed. The radar chart adjusts five content characteristics, and the topic sliders let users prefer or filter out individual subjects. They address our interview requirements for viewing and editing interests, choosing new versus familiar content, changing content length, and filtering out AI content. These controls follow the [final per-algorithm sketch](../design/images/per-algorithm-final.png).

The controls are in `RadarChart.svelte` and `TopicFilters.svelte`. Person 2's `AlgorithmPage.svelte` provides the surrounding editor, including the title, description, icon, preview, save and delete actions. More details about that screen are in the [Per-Algorithm Screen Documentation](./AlgorithmScreenDocs.md).

### Getting to the Controls

- **From Home:** Select an algorithm tile and press **Customize** to edit its saved preferences. **Create** opens a new algorithm with the default preferences.
- **Radar chart:** The chart is shown directly on the per-algorithm screen, below the preview and identity fields.
- **Topic filters:** Press **Topics** beneath the chart to open the topic sliders in a bottom sheet over the editor. **Close**, **Escape**, or tapping the shaded area outside the sheet returns to the editor and keeps the changes in the draft.
- **Directly by URL:** The editor uses `#/algorithm/<id>`, or `#/algorithm/new` for a new algorithm. For example, `#/algorithm/sample-fun-fast` opens the Fun & Fast sample if it still exists.

### Interactive Radar Chart

<img src="./images/content-customization-radar.jpg" alt="The five-axis radar chart with purple draggable dots and percentage labels for Funny, Long, New, Informative, and Romance." width="300" />

The chart has one point for each of the five tags: **Funny**, **Long**, **New**, **Informative**, and **Romance**. Each value ranges from 0 to 100. A higher value asks for more of that characteristic. For example, increasing New expresses a preference for more new content, while lowering it expresses a preference for more familiar content. Long controls the preference for longer content.

Users drag a purple dot outward to increase its value or toward the center to decrease it. The filled polygon and the percentage beside that tag update during the drag. Each tag changes independently; the five values do not have to add up to 100. A new algorithm starts with every tag at 50.

Users can also tap or click along an axis to set its value. This is useful when several points overlap at zero. The chart gives the nearest visible dot priority when its larger touch target overlaps another dot, and a captured drag continues controlling the chosen tag when the pointer moves away from the original dot. Values stop at 0 and 100.

The chart uses the existing shared purple colors. A focused or dragged point has a circular indicator. The distracting rectangular focus border and visible instructions under the chart were removed during the design revisions.

### Topic Filters

<img src="./images/content-customization-topics.jpg" alt="The Topics bottom sheet with instructions and all eight compact preference sliders, each showing a signed value and description above a purple track." width="300" />

The top of the topic list says **“Move left to filter out, or right to prefer.”** The eight topics are **Political**, **AI**, **18+**, **Fragrance**, **Sports**, **Gaming**, **Music**, and **Cooking**. The names come from the existing shared data model.

Each topic has a slider with its name on the left and its current value and description on the right, above the track. The slider values mean:

| Value | Meaning |
| --- | --- |
| −100 | Completely filter out |
| 0 | Neutral |
| +100 | Strongly prefer |

Intermediate negative values are labeled **Filter out**, and positive values are labeled **Prefer**. Positive values include a plus sign, such as **+40 · Prefer**. A new algorithm starts with all topics at 0. Setting AI to −100 records the user's preference to filter out AI content in this prototype.

The rows are compact, with matching thin tracks and plain purple dots. The dots have no white border or grip pattern, and their colors stay the same during a drag. The labels and values sit close to their corresponding tracks. Users can scroll inside the bottom sheet to reach every topic without leaving the editor.

### Saving and Discarding Changes

The controls edit a local draft of the algorithm. Moving a point or a topic slider does not immediately update the saved algorithm. Closing the Topics sheet also does not save the draft; it returns to the editor with the current preferences intact.

**Confirm** saves the title, description, icon, radar values and topic preferences together, then returns to Home. The saved values are kept in the browser's `localStorage` and survive a refresh in that browser. **Home** and the app logo return to Home without saving the draft. Refreshing the editor also loses unconfirmed changes.

The components use Svelte 5 bindable props so both sets of controls work with the same draft:

```svelte
<RadarChart bind:tags={draft.tags} />
<TopicFilters bind:topics={draft.topics} />
```

The axes, topic names and defaults come from `TAGS`, `TOPICS`, `DEFAULT_TAGS` and `DEFAULT_TOPICS` in the existing store. The components do not write directly to storage or implement their own algorithm data. See the [shared data and routing reference](../design/data-model.md).

### Layout and Accessibility

The chart scales with the page width. The app fills a phone screen and appears inside the shared phone frame on desktop. The Topics sheet stays within that frame on desktop and over the viewport on mobile. Its content scrolls vertically.

Each radar point is keyboard focusable and exposes its name, current value and range as a slider. Tab moves between points. Up or Right increases the focused value by 1, and Down or Left decreases it by 1. Page Up and Page Down change it by 10. Home sets 0, and End sets 100. Instructions remain available to assistive technology even though they are not shown beneath the chart.

The topic controls use native range inputs with text labels and descriptive value text. Keyboard users can change them with the arrow keys, use Home for −100, or use End for +100. Their input areas remain 44 pixels tall even though the visible tracks are thinner. When the Topics sheet opens, focus moves to Close, Tab stays within its controls, and closing it returns focus to Topics. The editor behind the open sheet is inactive.

### Demo Limitations

My Algorithm is a simulated prototype. The controls save preferences, but they do not connect to a social media service or change an actual recommendation system. Setting a topic to −100 records a filtering preference; it does not detect or remove content from a real feed.

The five tags and eight topics are fixed by the shared data model. Users cannot add their own tags or topics. Saved algorithms belong to the browser that saved them; there is no account, server or cross-device synchronization. A single pointer controls one radar point at a time.

### AI Implementation Disclosure

Written by Kiki

I used OpenAI Codex to write the code for the radar chart and topic filters. I provided the requirements, the final per-algorithm sketch, a radar chart reference image, and the existing project's data model and styles. I also explained which work belonged to me and which work belonged to Person 2, so the agent would focus on my two controls instead of building the whole editor.

#### The Workflow

My first prompt described how the two controls should work, which shared exports they should use, and how they should fit into the team's project. I asked for draggable radar points, real-time updates, mouse and touchscreen support, keyboard controls, accessible labels, and topic sliders from −100 to +100. I also specified that the controls should change an editable draft rather than immediately changing a saved algorithm.

Snippet of Initial Prompt:

```text
- there should be one node per mood/tag, which users can press and drag to increase or decrease its value.
- Update the polygon in real time when a node moves.
- Support mouse and touchscreen interactions.
- Provide keyboard controls and accessible value labels.
```

Another Excerpt from the Initial Prompt:

```text
Person 2 will be creating an editable draft of the selected algorithm. Your components should modify that draft, **not directly modify the saved algorithm in localStorage.**
```

Codex generated `RadarChart.svelte` and `TopicFilters.svelte` using the existing store and styles. It also added a small amount of draft and save wiring to the placeholder editor so the controls could be tried before Person 2's work was finished. Person 2 later completed the surrounding editor and placed the topic sliders in the current bottom sheet.

After trying the first version, I gave Codex specific visual changes. The radar worked well, but I disliked the rectangular border shown when dragging and did not want the instructions displayed below it. I supplied two slider reference images and asked for more compact topic rows, plain purple dots, labels and value descriptions above the tracks, and colors that did not change during dragging.

Example Snippets of a “Fixing” Prompt:

```text
please get rid of the rectangle borders in the radar chart when you drag a point. it is very distracting and should not be there.

remove this below the radar chart: Drag a dot or tap its axis. Use Tab and arrow keys to adjust. its just not needed

also when you click and drag the slider, i don't want it to change colors, just keep it the same color. thats another thing i didn't like.
```

I then asked for a smaller revision: restore the topic guidance, check that the tracks had a consistent thickness, and bring the labels closer to the sliders. This was an iterative process of looking at the result, deciding what needed to change, and describing those changes to the agent.

Example Snippet of a Follow-up Prompt:

```text
1. add this back to the topics dropdown: "Move left to filter out, or right to prefer." put it at the top of the menu

3. maybe reduce spacing a tad. the slider labels and the corresponding values can move a little closer to the slider.
```

Codex generated the implementation from these specifications. My contribution was defining the behavior, preserving the team's division of work, choosing the visual references, and directing the revisions. The AI output still needed checking: early browser checks found that overlapping touch targets could select the wrong radar point, and the implementation was changed to choose the nearest visible dot. Codex also ran build checks and checked mouse, keyboard, touch emulation, saving, discarding and refresh persistence during the component work. Touch emulation and accessibility-tree checks do not replace testing on a physical phone or with a screen reader.

### AI Documentation Disclosure

This documentation was drafted with OpenAI Codex at my request. Codex read the completed components and editor, followed the format of the existing screen documentation and my previous `LocationScreenDocs.md`, and used this chat for the prompt excerpts and implementation history. Codex captured the screenshots from the running published application. The example document was used as a style reference; its previous-project features and AI model details were not copied into this project's disclosure.
