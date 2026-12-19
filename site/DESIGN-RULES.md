# Attic Standard visual rules (site and Terminal)

Recorded December 19, 2026 after a full check of every page and the Terminal. The tokens live in `as-site.css`
(`:root`) with the additions in `as-fluid.css`; every color, face and size below is one of them. A new element takes
an existing token by its role; a new token is added only when no role fits, and is recorded here.

## Color

| Role | Token | Value | Used for |
|---|---|---|---|
| Text, loudest | `--l1` | #FFFFFF | Headlines, figures and values, map markers |
| Text | `--l2` | #E3E3E3 | Subtitles and lead lines, labels on dark chips |
| Text | `--l3` | #A6ACB6 | Running prose, table cells |
| Text | `--l4` | #8B93A0 | Captions, column heads, footnotes, legends |
| Text, quietest | `--l5` | #7D848F | Chart furniture only; never carries a value |
| Page | `--bg` | #181A1F | The page |
| Raised | `--surface-raised` | #1E2028 | Every pop-out one step above the page: menus, panels, drawer |
| Chip | `--surface-chip` | #252830 | The selected toggle or chip |
| Rule | `--border` | #2A2D33 | Dividers, the one rule under a table head, outlines |
| Soft rule | `--border-soft` | #24272D | Bar tracks |
| Tint | `--tint` | white at 3% | Ticker groups, a hovered row, an empty heat cell |
| Link and index | `--accent` | #3278FF | Anything clickable, and an index name; never decoration or a category |
| Link hover | `--accent-hover` | #5B9EF5 | Hover state of the above |
| Gold | `--gold` | #D4AF37 | Methodology and standards, the contract price, the quoted Clause passage |
| Up | `--up` | #35D07F | A price that rose |
| Down | `--down` | #E5484D | A price that fell |
| Flat | `--flat` | #E5A33D | No change in price |
| Live | `--live` | #00FF00 | Liveness only: the live dot |
| Error | `--error` | #E5484D | A form or feed that failed |

Data marks (shapes, not text):

| Role | Token | Value | Used for |
|---|---|---|---|
| Lead series | `--series` | #C6CBD3 | The plotted line and any figure that reports it |
| History | `--series-history` | #71767E | The earlier stretch of a line, secondary lines |
| Single bar | `--bar` | #E3E3E3 | Any single-value bar, on a `--border-soft` track |
| Segment ramp | `--bar-1` to `--bar-6` | #E3E3E3, #A8ADB5, #71767E, #454A52, #363A40, #2C2F35 | A whole split into parts, largest part lightest |
| Grid | `--grid` | #24272D | Chart grid lines |
| Axis | `--axis` | #3A4048 | Axis lines, ticks, dashed baselines |
| Map land | `--map-land` | #24272D | Countries without a tracked vendor |
| Map covered | `--map-covered` | #334771 | Countries where a tracked vendor is headquartered |
| Highlight, strong | `--mark-1` | #A9BDE6 | The measured subset, stronger case (drivers field) |
| Highlight, mild | `--mark-2` | #4D6AAE | The measured subset, milder case (drivers field) |

Rules:
1. Color carries meaning, never decoration. Blue is clickable or an index; gold is standards and the contract price;
   green, red and amber are price direction; bright green is liveness; the highlight blue family (map covered,
   `--mark-1`, `--mark-2`) marks the subset a chart measures. Nothing else is colored.
2. Categories are never given hues. Parts of a whole take the grey segment ramp in size order.
3. Static elements (dividers, frames, backgrounds) stay neutral.
4. Heat cells tint the direction color, stronger for a larger move; an unchanged cell is flat amber, an empty one the
   tint.
5. Map markers, rings and leads are white; the map has no green and no pulse.
6. Process flows and tables sit on the page with no tinted fill.
7. A chart that lights part of a field uses the highlight blue: `--mark-1` for the stronger case, `--mark-2` for the
   milder one, on a `--bar-5` field. Green and red replace them only where a price moved (the repricing driver).

## Type

- **Roboto** for everything a person reads.
- **IBM Plex Mono** for identifiers only: index codes, SKU keys, step numbers, axis month letters.
- **Newsreader** (serif) only for quoted contract wording: the Clause passage, set off by a gold rule.
- Weights: 400 for text, 500 for controls and links, 600 for labels, values and section titles, 700 for page
  headlines.

Size scale (nothing on the site sits between these steps):

| Size | Role |
|---|---|
| 36px (28px on phones) | Page headline, close headline |
| 24px | Section title, headline figures |
| 20px | Drawer title, quoted Clause passage |
| 18px | Page subtitle under the headline |
| 16px | Section subtitle, card names |
| 15px | Running prose, the close line |
| 14px | Secondary prose (Terminal Access, Terminal) |
| 13px | Tables, buttons, footnotes |
| 12px | Interface text |
| 11px | Labels and eyebrows, upper case with letter spacing |
| 10px | Axis text |

Line breaks: every block of text up to six lines long, at any size (headlines, subtitles, taglines, descriptions,
notes, footnotes, table cells, list items), breaks into lines of even length, so no line ends with a few words
alone. A paragraph longer than six lines keeps the 880px measure and never ends on a single word. Labels set not to
wrap stay on one line.

Text columns: every grid of text columns on a page sits on one 48px gap, and text in columns fills its column, so
the space between columns reads the same. A two-line block whose second line would hold only a few words breaks
into two even lines instead (marked by AsExtras), and a longer paragraph that ends on a few words is reworded.
Pairs inside a card keep 24px; charts keep their own spacing.
Cards side by side run to the same number of lines: descriptions in one grid are worded to match (three lines
in the About cards, three in every Clause benefit), checked at 1280, 1440 and 1920px.

Titles and short lines fit: on desktop (1280px and wider) every title, card title and button label sits on one
line, and a subtitle or note that misses one line by a few words is reworded to fit. Wording is trimmed, never the
type size. Tablet and phone widths may wrap, always into even lines.

## Other visuals

- Spacing steps: 4, 8, 12, 16, 24, 32, 48px; nothing in between.
- Corners: 6px on controls and chips, 8px on panels.
- Data cards are open (no box); a table has one rule under its head.
- Each chart has one legend row above it, left-aligned, each key with its latest value.
- Every data section ends with the source line: "Source: Attic Standard, [what], as of [date]. Figures update with
  each index publication."
- Story tabs for topics read in sequence; toggle buttons for views of the same chart or table.
- Buttons: one contact label, "Talk to the team", everywhere it opens the contact drawer (topic preset per page); "Explore the
  Clause" is the one other main button. On phones the Talk to the team tab is a small pill.
- The site runs full width; charts use the whole width of the page.
