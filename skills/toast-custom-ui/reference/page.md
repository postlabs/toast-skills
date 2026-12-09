# Pages and dashboards

A page is a menu entry or a window's content: a title, then views top to bottom. The page draws the frame; you
decide what goes in each view, how wide the page is and what leads.

## What a page can say

```yaml
/pages/<name>:
  title: <page title>
  width: full | reading        # reading: one calm column (about 512 px), for rows and text
  arrangement: stack | columns # columns: views two across on a wide window; only for true peers
  views:
    - id: <name>
      kind: view
      title: <view heading>    # optional; the view's own title row
      view: <view id>          # a view Toast ships (find(op=views)) or one you wrote
      value: {...}             # the data, shaped as the view's sample; or source: a feed that fills it
```

Other view kinds: `outputs` (a chat's Outputs, or one `section` of it), `conversation` (a chat beside the page),
`links`. Read the interface guide (`interface(op=guide)`) and schema for the exact fields before writing a patch.

A view you wrote keeps its versions: `versions(op=list, name=<view id>)` lists them and `versions(op=back,
name=...)` returns to one, which can itself be undone with `back`. It draws its data and cannot call the app's
actions; only the desk items Toast ships can.

The frame: the page title sits at the top left; each view is its title row over one sheet. A view's title already
names it, so the view inside does not need a second heading.

## Choosing the page's shape

- **One column of rows or text** (a list someone works through, a spending page, a plan): `width: reading`. The
  eye reads down one line; nothing stretches across an empty half. See `examples/gallery/`.
- **Something wide by nature** (a week of seven days, a table with many columns, a chart over months): `width:
  full`, and that view gets the width. Do not put a one-line view at full width beside it in equal weight.
- **Two peers** (two accounts, two plans compared): `arrangement: columns`. Not for a lead and its detail.
- **How many views:** one per question in the layout note. Things that answer one question (a headline, then its
  rows) are one view: write a view that draws them together, importing the shipped ones it needs
  (`import Lead from '@toast/views/postlab.foundation.feature_lead'`), so they share one sheet.

## Treating the lead

The lead is first and alone. Ways to make it stand apart, best first:
- **The thing to act on** at the top: what to do in the person's words, why now, an icon that names the kind of
  thing (a bell for waiting on you, a calendar for a date). Not drawn when nothing waits.
- **The finding as a headline** at the top of the first sheet: `postlab.foundation.feature_lead` (eyebrow for where
  it is from, the title stating the answer, one line of support) or `postlab.foundation.brief` (a headline with the
  few numbers behind it).
- **One figure that is the page's whole job**: `postlab.foundation.metric`, or the `metric` text role in your own
  view; the change beside it, coloured only when it is bad news.

The rest of the page is quieter: neutral rows, one heading level, no accent.

## Views that read well, by what a section shows

Search by format to find more (`find(op=views, query=...)`) and read the guide before passing data
(`find(op=views, names=[<id>])`): the data is shaped as the sample is.

| The section shows | View | Notes |
|---|---|---|
| Money spent and on what | `postlab.foundation.feature_lead` over `postlab.foundation.record_ledger` | Photos lead the rows when the source has them; amounts right-aligned, short (21.9만). |
| Where a plan stands | `postlab.foundation.progress_ring` or `stats`, over `task_list` | Tone only on steps that need the person or are moving. |
| Today's hours | `postlab.foundation.day_timeline` | Trim with `hourStart`/`hourEnd`. |
| A to-do list | `postlab.foundation.task_list` | Done rows in `doneItems`, folded away. |
| A value over time | `postlab.foundation.trend` | One line; the shape of the history, not its latest value. |
| Things ranked by a value | `postlab.foundation.ranked` | Bars neutral except the one that matters. |
| Days of a habit | `postlab.foundation.calendar_heatmap` | `monthLabels: false` under six months. |
| A list with more entries than cards hold | `postlab.foundation.rows` | One line each; `search` puts a filter over them. |
| A table that is really a table | `postlab.foundation.table` | Only when the person compares across columns. |

## Writing your own view

When no shipped view draws the section right, copy the closest (`author(op=view, from=<id>)`) and redesign it, or
write one (`views.md`). Keep the shipped view when it is good and only your section is missing; do not rewrite a
page to escape one weak part.

- A grid of siblings shares one height; a row that opens with a title keeps its quiet parts (count, chip) on the
  title's line.
- Give colour with a text `tone` rather than a chip.
