# UI design and implementation

Use this guide when changing a screen, component, interaction, or user-facing copy. Follow the brief, supplied references, and the project's design system. Use these defaults for decisions they leave open. Keep small fixes small.

**Choose the layout from the user's task before choosing components.** If the design works only with three short titles, three matching icons, and three equal paragraphs, it doesn't work yet.

## 1. Start with the material

- Inspect the current screen, a related screen, and the shared styles and components. Reuse established tokens, controls, icons, assets, and interaction patterns. If there is no system, define a small shared set of type, color, and spacing roles.
- For a polish pass, capture the starting view if possible and name a visible problem. “The timestamp is louder than the error” gives you a change to test. “Make it premium” does not.
- Complete this sentence: **“A ___ needs to ___ by noticing \___.”** Identify what must be visible together, what can wait, and how the person knows they're done.
- Look at the actual content and data shape. Design with a typical item, the messiest plausible item, and no items. Don't shorten names or invent content to rescue a layout.
- For a new screen, consider two structures that would still differ without CSS. Choose the one that makes the important comparison, action, or story easiest to follow. Two palettes on the same grid count as one idea.

**Example: one type foundry, three different screens.**

| Visitor's question                | What gets the space                                                                                         |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| What makes this typeface special? | A large specimen using words that reveal its distinctive letterforms.                                       |
| Will it work for my text?         | An editable preview with size, weight, and language controls beside it. Changing weight preserves the text. |
| Which license do I need?          | Aligned usage rights, limits, and prices. Put the purchase action next to the choice.                       |

Keep the brand consistent. Let the composition change with the question.

## 2. Give attention a clear order

- **First glance:** make the subject or working object unmistakable. **Second glance:** expose the evidence needed to decide. Put the next action where the decision happens. A reading view may need no prominent button.
- Match density to frequency. On the fiftieth visit, what will someone have to scroll past to start work? On a rare, consequential step, what will they need to double-check?
- Lay out plain content first. Group by proximity and shared edges. Use more space between groups than within them. Add a divider or a surface only when it clarifies a boundary, selection, or behavior.
- Use type to show relationships. Give equivalent labels the same treatment. Align comparable numbers by place value, keep units visible, and use tabular figures where values change. Keep long prose at a comfortable reading width.
- For a new visual identity, take a cue from the subject: the crop of a photograph, scale of a specimen, rhythm of a timetable, or texture of a material. Carry it through deliberately. Keep familiar controls familiar.

## 3. Fix the cause before adding decoration

| Symptom                                                       | First edit to try                                                                                                                           |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| A welcome banner and four totals push the work below the fold | Start with the work. Keep a metric if it changes a decision; give it context and units.                                                     |
| Identical cards repeat labels the reader must compare         | Use shared headings and aligned rows. Keep cards when each item is browsed or selected as a whole.                                          |
| Everything is a pill, panel, or primary button                | Reserve strong contrast for the current decision. Use plain text for metadata and quieter controls for secondary actions.                   |
| A page feels empty                                            | Check content width, scale, alignment, and grouping. Don't manufacture a feature grid to fill the viewport.                                 |
| A page feels generic                                          | Replace interchangeable copy or artwork with a real product detail, sample, or demonstration. Changing the accent color alone won't fix it. |

Gradients, glass, oversized type, shadows, rounded corners, and motion are choices, not a starter kit. Use them when they support the intended character or explain behavior. A stark monochrome grid can be just as generic.

## 4. Finish the flow

- Use the words people use for the work. Prefer “Download invoice” to “Get started.” Remove subtitles that repeat headings. Never invent testimonials, usage counts, customer logos, or product claims.
- Wire every visible control to its intended outcome. Don't add decorative filters, menus, or links. Preserve existing capabilities when simplifying a screen.
- Handle relevant states: loading, first use, no matches, failure, pending, and success. “No files yet” needs a way to add one. “No matching files” needs a way to clear filters. On failure, preserve input and offer recovery. Prevent duplicate submissions.
- On narrow screens, reconsider reading order and which facts must stay together. Don't just stack every panel. Keep true comparisons aligned; if necessary, scroll the table locally, not the page.
- Use semantic controls, visible labels, keyboard access, visible focus, generous touch targets (aim for 44 × 44 CSS pixels), and WCAG AA contrast. Don't rely on color, hover, or motion alone. Respect reduced motion. Return focus when a dialog closes.

## 5. Review the rendered result

For meaningful UI changes, run the relevant project checks and inspect the actual screen when a browser is available. A passing build doesn't establish visual quality.

1. **Glance:** At thumbnail size, what draws the eye first? At full size, is it what the person needs first?
2. **Subtraction:** Hide the loudest nonessential element. If the screen gets clearer without losing meaning or character, remove it.
3. **Specificity:** Imagine swapping the logo and nouns for an unrelated product. If the main screen still fits unchanged, revisit the content and structure. Don't force novelty into standard dialogs or forms.
4. **Stress:** Check phone and desktop sizes (e.g. 360 × 800 and 1440 × 900), resize through breakpoints, and try 200% zoom. Try long text, missing values, a full list, and an empty one. Look for clipping, obscured actions, and layout jumps.
5. **Use:** In a safe test environment, complete the main task by keyboard. Try cancel, back, and a recoverable error. Check touch behavior where relevant.

Fix the biggest mismatch and inspect again. In the handoff, briefly say what changed, which views and interactions you checked, and what remains unverified. Never claim to have seen a screen you didn't render.
