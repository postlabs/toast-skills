# Drawings no spread makes: own views

Write your own view wherever no spread or composition draws the part well. It is a normal path, held to the
same standard as a spread. It must look like it belongs next to the
app's own surfaces: the look's values, the look's font, two type sizes.

## What an own view is
- Files: `views/<view>/view.yaml` (`entries`, exact `js_deps`, dependency `styles`, `hosts`) and `views/<view>/view.js`,
  which exports `export const entries = {<entry>: {render(el, data, ctx), update?, resize?}}`. It is referenced as
  `{jar, view, entry}`.
- In Outputs, draw it with `render(own_view={code, name?, entry?, title?, js_deps?, styles?, hosts?})`. Resend the
  same `name` to revise it; each draw is kept as a version.

## Which kind
- A `kind: own` page view (`jar`, `view`, `entry`) runs in the app window. It shows a placeholder until the person
  approves that exact code, so you cannot see it live before they do. Use it only when the drawing needs the app
  (a `navigate` or `refresh` action), and say in the first line of the result that approval is needed. Meanwhile
  picture it with `interface(op=preview, own_view={jar, view, entry, data, width})`.
- Otherwise draw it through the `own_view` spread (`postlab.sp-8a0c3270532b4db68ece64c763b209c7`, slots `jar`,
  `view`, `entry`) in a `kind: spread` view. That is an isolated frame; with `hosts: []` it runs without approval.
- An own view still in your work folder is a draft: its view needs `chat: <your chat id>` to find it, and the page
  lives only as long as that chat until the view is published (`author(op=finalize, ids=[...])`). Say so in the
  result.

## Values and type
- Read the worn look's values with `interface(op=look_values, prefix="--text-")` (or `core=true` for the core set).
  Colours are `var(--bg-neutral-base, …)`, `var(--text-neutral, …)`, `var(--text-brand, …)`,
  `var(--border-neutral, …)`; hex only as a `var()` fallback that works on light and dark.
- Secondary and meta text is `--text-neutral-muted`. `--text-neutral-soft` fails contrast on light looks: only for
  placeholders. Never muted text on a tinted fill.
- In an isolated frame the look's values are already set on `:root` (`ctx.look.tokens` holds them); set the font as
  `var(--type-family-sans, Pretendard, system-ui, sans-serif)` with Pretendard loaded from a pinned package. In the
  app window, `font: inherit`.
- 13 px body, 12 px meta, weights 400 and 500; one display figure at most, weight 400, up to 40 px.

## Own view rules
- `js_deps` is a **map** `name: pkg@x.y.z/file`, exact versions. Keys match `^(@scope/)?name$`.
- Every bare import inside a library needs its own key (chart.js needs `@kurkle/color@0.3.4`).
- No CDN, no remote font, no remote image unless `hosts` names it (which asks the person to approve each version).
  Keep `hosts: []`; pass images as data.
- Tarballs must be ≤ 64 MB, so the `pretendard` package fails: use `@fontsource/pretendard@5.3.0/400.css` in
  `styles`.
- The ESM builds of lucide, Motion and dayjs are slow or broken: import the UMD file and read `globalThis.X`.
- `ctx.look.reducedMotion` defaults to true. Animate only state changes, 150–200 ms, only when it is false.
- In an app-window own view, inherit the font; libraries that write to `document.head` restyle the whole app.
- Keep CSS flat: one class per element. Uneven gaps between sections usually come from two rules cancelling.
- Quality floor: a visible keyboard focus on every control, reduced motion respected, contrast met, nothing
  breaking at the narrowest size.

Proven library pins and the full rules with their reasons: `references.md`.

## Checking the code
`python scripts/ui-lint.py <view.js | folder>` checks a drawing's code for a non-app font, more than two type sizes,
icon-only controls, raw colours, glows and gradients, and a card in a card; it exits 1 on a major.
`python scripts/shot-check.py <picture.png>` measures a picture for nested surfaces and ragged right edges. Both
catch slips; neither replaces the critique in SKILL.md step 5.
