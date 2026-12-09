# Outside libraries and references for desk pages, app pages and views

A view is built with React and `@toast/view`, whose components already wear the person's skin. Reach for an
outside library only for what those components do not draw: a chart kind they lack, drag reorder, markdown.

---

## 1. What a view may load

- Imports: `react`, `react/jsx-runtime`, `react-dom`, `react-dom/client`, `react-i18next`, `@toast/view`,
  another view as `@toast/views/<id>`, files in its own folder, and packages placed in its folder's
  `node_modules/`. The build bundles them; nothing loads from a CDN.
- Pictures and fonts are files in the folder, imported (`import cover from './art/cover.webp'`), never a remote URL.
- The view reaches no network unless `guide.md`'s front matter names the hosts (`hosts: [api.example.com]`), and
  each version that names one waits for the person's approval. Hand it data instead.
- A view you write cannot call the app's actions: `action` rejects with code `unknown` and `watch` hands that code to its error callback. Only the desk
  items Toast ships can call them.

## 2. Libraries by job

Prefer a `@toast/view` component; a copied view's imports show them in use. When one is missing:

- **Charts:** a sparkline or KPI trend in inline SVG; a standard line, bar or donut with Chart.js; dense
  dashboards, heatmaps, treemaps or calendars with ECharts on its svg renderer. Follow the `dataviz` skill for
  colour and marks.
- **Motion:** only for state changes (open, reorder, refresh), 150–200 ms, and none under reduced motion. Motion or
  anime.js; count-up, confetti and hand-drawn highlights only when the person asks.
- **Behaviour:** `@floating-ui/dom` for placement, `sortablejs` for drag reorder, `dayjs` for dates, `marked` for
  markdown (sanitize your own input).
- **Icons:** the app's own icons through `@toast/view` first; `lucide` for a content icon the person asked for.

---

## 3. Reference gallery

Use these to borrow **decisions** (density, type scale, radius, accent use, motion), not pixels.

| Ref | Link | Borrow |
|---|---|---|
| Apple HIG: Widgets | https://developer.apple.com/design/human-interface-guidelines/widgets | One purpose per widget. Glanceable in about 2 s. Tap opens the app. Larger sizes add data, not new purposes. Content adapts to full-colour, tinted and clear appearances. |
| Windows widget design fundamentals | https://learn.microsoft.com/windows/apps/design/widgets/widgets-design-fundamentals | Three sizes, each designed rather than scaled. Large size has at most 3–4 touch targets. Spacing on a 4 px grid. Caption 12/16, body 14/20. Light and dark at WCAG AA. |
| Fluent 2 / Mica | https://fluent2.microsoft.design/ · https://learn.microsoft.com/windows/apps/design/style/mica | How a desktop surface sits on Windows 11: layered neutrals, a subtle 1 px stroke, an 8 px radius on windows and 4 px on controls. |
| Raycast | https://developers.raycast.com/api-reference/user-interface · https://www.raycast.com/blog/a-fresh-look-and-feel | Popouts: list, detail and action panel, keyboard first. Tight 4 px rhythm. Accessories (tags, dates) right-aligned in muted text. |
| Linear | https://linear.app/now/how-we-redesigned-the-linear-ui · https://linear.app/blog/behind-the-latest-design-refresh | Themes generated in LCH from a base, an accent and contrast. Low-chroma neutrals. Hierarchy from weight and opacity, not boxes. |
| Arc (The Browser Company) | https://arc.net | A sidebar as a home. Colour from the user's own space. Soft gradients and generous radius on a chrome-less window. |
| Notion | https://www.notion.so | Calm pages: one column, about 720 px max, big title, quiet blocks, emoji or icon as page identity, colour only in tags. |
| Vercel Geist | https://vercel.com/geist | Neutral-first system with a clear 10-step grey and a type scale. A good model for the "Toast native" default. |
| Radix Colors scale guide | https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale | What each of the 12 steps is for: 1–2 backgrounds, 3–5 components, 6–8 borders, 9–10 solid, 11–12 text. Use it to stop guessing colours. |
| shadcn/ui · Basecoat | https://ui.shadcn.com · https://basecoatui.com | Card, badge, tabs and command-menu proportions people already find slick. |
| Übersicht widget gallery | https://tracesof.net/uebersicht-widgets/ | Real desktop widgets on wallpaper, good and bad. Shows how type-only widgets read over photos. |
| Dribbble / Mobbin / Refero | https://dribbble.com/search/desktop-widget · https://mobbin.com · https://refero.design | Mood board sources. Dribbble for vibe (often impractical), Mobbin and Refero for real shipped screens. |
| ECharts examples | https://echarts.apache.org/examples | Pick a chart by its picture, then copy the option object. |
| Pretendard | https://github.com/orioncactus/pretendard | The app font. Weights 400/500/600/700. Use tabular numbers for figures. |

---

## 4. Per-surface patterns (held to the bar in SKILL.md)

The bar in SKILL.md wins wherever it disagrees with a reference. The external guides use more type sizes
and more chrome than the user wants. Take their *structure* (one job, few targets, designed sizes),
not their type scale.

### Every surface
- **Frame first** (T1): a real window bar with icon, title (13 px, weight 600), pin and close. Under it, one toolbar row. Under that, the content.
- **Two sizes** (T3): 13 px body and 12 px meta. Weights 400 and 500 for names; 600 only for the window title. No hero figures and no 22–40 px titles.
  `font: inherit`; colours are `var(--text-neutral, …)`, `var(--bg-neutral-base, …)` and `var(--text-brand, …)`.
- **Folds and icons** (T2): fold sparingly (open by default, one level); icons and controls sit in line with their text, on the baseline, at the text's size.
- **Less text** (T4): 877k, 1.5M. Exact values go in `title=`, and units are stated once in the header, not on every row.
- **No drama** (T5): no glows, share bars, delta chips or badges unless they carry the decision. One colour accent.
- **One surface** (T6): the window is the card. No inner bordered card, no header card.

### A small page on a desk (`kind: card | pinned`, roughly 240–360 px wide)
- One job. Window bar, then a few 13 px rows (name 500, value 400 aligned right, tabular numbers). Readable in 2 s.
- 3–4 targets at most (Windows guidance). No scrollbars: show the top N and put "N more" as a word.
- On wallpaper (`kind: wallpaper`), use a 40–60 % neutral scrim behind the text, not a glow.
- Small and large sizes are designed separately: large adds rows, not bigger type.

### Page (`config.pages`)
- Page title in the window bar or toolbar, with no separate 24 px header block. Actions go as words on the toolbar row.
- A found view whose guide means what the page shows; a view you write, or a copy redesigned, for anything designed, branded or that no found view draws.
- One column of 680–760 px for reading. A grid only for peer items. Hierarchy from spacing (sections 24 px, rows 8 px) and weight, not borders.

### Dashboard
- Use a plain row of 3–4 numbers (12 px label over a 13 px/500 value) rather than tiles; colour only on a number that is off.
- One chart across the width, then tables. One chart library. Neutral series, with the accent on the series that matters (dataviz skill).

### Popout / command surface (Raycast structure)
- Search field, then 32 px rows: name (500) with a muted 12 px accessory on the right. Selection is a filled neutral row.
- Keyboard: ↑↓ Enter Esc. Don't show shortcut glyph strips. Put one line of words in the footer only if it is needed.

### Default look ("Toast native")
Inherit the font and the values the frame sets; `@toast/view` components already wear them. One accent: the brand value. Radius from the host. 4 px spacing grid. 13 and 12 px only. No shadows inside
the window. Light and dark both checked.

---

## 5. "Choose a look": the procedure before building

1. **Name the surface and host** in one line: small desk page, page, dashboard or popout. Outputs section or a
   page view. Which `kind` of window.
2. **Look at what the user already has:** their worn look (`interface op=read`, `op=skin_values`) and
   pages that already exist. A new view must look like it belongs next to them.
3. **Choose the view by the content:** search `find(op=views, query=<the format>)` and read a candidate's guide and
   sample with `find(op=views, names=[<id>])`. Use a found view whose guide means what the section shows; copy the
   closest with `author(op=view, from=<id>)` and redesign it, or write one, for anything designed or branded.
4. **Make a mood board of 2–3 refs** from §3. Add one more only if the user named a vibe. For each, write
   *what to borrow* in one line, for example "Raycast: list rows 34 px, muted accessories; Linear:
   low-chroma neutrals; Apple widget: one job". Then check each against the bar in SKILL.md: a reference never overrides it. Put the three lines in your plan or result so
   a reviewer can check the build against them.
5. **Decide, then show.** Pick the refs yourself: the user's named vibe and their worn look first, else "Toast
   native" (§4). Name the refs you followed. Ask only for a missing source or approval, never a menu of looks: build
   it, show the picture, and the person says in plain words whether they accept it (SKILL.md step 6).
6. **Lock the values before writing code:** inherited font, one accent (brand), host radius, 4 px spacing,
   13/12 px only, and dark mode. Then write the code.
7. **Build, then see it.** Picture it light and dark with `interface(op=preview, preview_view={id, data}, skin=...)` for a view
   and `interface(op=preview, windows=[id], full=true)` for the page on the desk. Compare against the mood board lines and the §4 surface
   checklist before showing the user (the look loop).
