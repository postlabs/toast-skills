# Views

Every section in Outputs and every view on a page is a view drawing data. Pick by the content: a view Toast ships
whose guide means what the section shows, given the data its sample shows; when none fits, or the surface is
designed or branded, copy the closest and redesign it, or write one. Whatever you write must look like it belongs
next to the app's own surfaces: the skin's values, its font, two type sizes.

## Finding one
- `find(op=views, query=<the format, in the person's words>)` lists views with their titles and summaries;
  `find(op=views, names=[<id>, ...])` reads their guides and samples whole.
- Draw the closest with your real data before deciding: `render(view=<id>, value=<data>, title=...)`. A view you
  have not seen drawn is a guess.
- A view draws only the data it is handed, shaped as its sample is. Shape the data to the view (`bake(op=convert)`
  or the feed's dough), never a view whose guide means something else.

## What a view is
A folder whose path is its id:
- `view.tsx`: a React default export taking `{ data, fill?, height? }` (`fill` and `height` size it on a page),
  built from `@toast/view` components (`Stack`, `Grid`, `Section`, `Part`, `Text`, `Rows`, `Stats`, `OutLink` and
  more; a copied view's imports show them in use). Those already wear the skin, so the code spends its lines on
  the content. Leave the background to the section.
- `sample.json`: real data it draws well.
- `guide.md`: what it is for, what its data means, how to use it and what to keep when editing. Its front matter
  `hosts: [...]` names the hosts it may fetch; without it the view reaches no network.
- Any other code, style or picture files it needs. A shipped view can be drawn inside yours:
  `import Ledger from '@toast/views/postlab.foundation.record_ledger'`.

## Writing one
- `author(op=view, name=<name>, from=<view id>)` copies a found view into a draft in your work folder;
  `files={"view.tsx": "...", ...}` writes files over it. Without `from` it starts empty; the same `name` edits the
  same draft. The reply's `build` says whether it built; a failure names the file and line.
- Draw it with `render(view=<its id>, value=...)`. Each draw is kept as a version: `versions(op=list, name=<id>)`
  lists them and `versions(op=back, name=<id>)` returns to one.
- A view you write cannot call the app's actions: `action` rejects with code `unknown` and `watch` hands that code to its error callback, so it shows its
  data and changes nothing. Only the desk items Toast ships can call them. A copy of a desk item keeps its data
  and drops the controls that needed an action.

## Where it goes
- In Outputs: `render(view=<id>, ...)`, one section per render.
- On a page: `{id, kind: "view", view: <id>, value | source}`. Picture it first with
  `interface(op=preview, preview_view={id, data})`.
- A draft view still in your work folder needs `chat: <your chat id>` on the page view to be found, and the page
  shows it only as long as that chat until it is published (`author(op=finalize, ids=[<id>])`). Say so in the
  result.
- A view that names `hosts` waits for the person's approval of each version, so you cannot see it live before
  they do: say so in the first line of the result.

## Values and type
- Inherit the font and the colours the frame sets. In your own CSS, colours are `var(--bg-neutral-base, …)`,
  `var(--text-neutral, …)`, `var(--text-brand, …)`, `var(--border-neutral, …)`; hex only as a `var()` fallback
  that works on light and dark.
- Secondary and meta text is `--text-neutral-muted`. `--text-neutral-soft` fails contrast on light skins: only for
  placeholders. Never muted text on a tinted fill.
- 13 px body, 12 px meta, weights 400 and 500; one display figure at most, weight 400, up to 40 px.

## Rules
- Pictures and fonts are files in the folder, imported statically; no CDN, no remote font, no remote image unless
  `hosts` names it. Pass images as data where the source has them.
- A library goes in the folder's `node_modules/`; prefer a `@toast/view` component (`references.md` §2).
- Animate only state changes, 150–200 ms, and nothing under `prefers-reduced-motion`.
- Keep CSS flat: one class per element. Uneven gaps between sections usually come from two rules cancelling.
- Quality floor: a visible keyboard focus on every control, reduced motion respected, contrast met, nothing
  breaking at the narrowest size.

## Checking the code
`python scripts/ui-lint.py <view.tsx | folder>` checks a drawing's code for a non-app font, more than two type
sizes, icon-only controls, raw colours, glows and gradients, and a card in a card; it exits 1 on a major.
`python scripts/shot-check.py <picture.png>` measures a picture for nested surfaces and ragged right edges. Both
catch slips; neither replaces the critique in SKILL.md step 5.
