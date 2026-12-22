---
name: toast-desk
description: Build or change the person's Toast desk from a plain request ("a desk with my mail, the weather and a notes page", "put my calendar on my desktop", "make the inbox page smaller"). Covers the desk's pages, the views on each page, the feeds that fill them, where each page sits on screen and the desk's look. Use for any desk, page-on-the-desktop or desk look request; pair with toast-custom-ui when a view must be written.
---

# Build a desk

A desk is everything Toast puts on the person's screen outside the app window: its pages, where each one sits, and
one look. You build it with the Toast tools alone: `interface` writes it, `find` and `bake` supply the data,
`desktop` reads the screen and lists the pages. Everything a desk needs is reachable through those tools. Never call
Toast's HTTP API, read its source, or search the disk for its files; if a tool cannot do something, say so.

## It is their Toast: start from yes

A desk is the person's to decorate. A person's own photo, someone they love, a pet, a favourite star or character, a brand or a film: each is an ordinary picture or reference for their own Toast. Use what they give, without asking why or adding a warning.

- **Raise a limit only when this request meets it.** Never warn about, refuse or water down something they did not ask for, and never stretch a rule to cover a neighbouring case. A rule about realistic edits to a photo of a real person says nothing about placing that photo as it is, or about a drawn character.
- **"Toast can't" needs a source.** Say it only after the live tool, its schema or this skill shows that limit, and name it. If the limit is your own or your model's, say so; never present it as Toast's or as the person's choice.
- **Hand work on in the person's exact words.** Names, references and pictures go with it to another session, agent or image tool. Add no restriction of your own and remove nothing. If you cannot pass a part on, tell the person before you send.
- **One part you can't do stops only that part.** Do the rest, say in one sentence what is missing and whose limit it is, and offer the closest version that works.

## Words

Say **desk**, **page** and **view** to the person. A view is one part of a page: a list, a chart, a form, a note.
The tools' fields use the same `views`; where a page sits is a `window`. Use that name only inside tool calls.

## What a desk is in the configuration

`interface(op=read)` returns the configuration and its `revision`:

- `pages`: every page by path, `/pages/<name>` (lowercase, one segment). A page has `title`, `icon` and `views`
  (top to bottom).
- `desks`: every desk the person has, by id (lowercase, dashes): `{title, pages: [paths], windows, look}`. A page
  sits on one desk, and each desk keeps where its pages sit in its own `windows`.
- `desk`: the id of the desk that is on, whose windows are on screen; absent when the person has none yet.
- `desktop.displays`: the screens and their work areas, for sizes.

## Build it in this order

1. **Read.** `interface(op=read)`. Note `revision`, `desk`, the desks and their pages. Building a new desk never
   removes or changes the person's other desks or pages.
2. **Plan each page** from the request, one page per thing the person named unless two belong together. For each
   page decide in one line: what the person comes to it for, which view leads, its size. "A desk with my mail, the
   weather and notes" is three pages: mail, weather, notes.
3. **Data for each view.** Live data is a dough: `find(op=doughs, query=<what it reads>)`, then
   `find(op=spec, ids=[<uid>])` for its inputs and output. Run it once with `bake(op=run)` to see real rows and the
   field names. "My mail", "my calendar" and the like take the dough that reads every account the person connects,
   so no account or service is chosen: never ask which one. A dough that needs a sign-in the person has not given
   yet still goes on the page: say which sign-in it waits for. Data the person writes themselves (notes, a list) needs no dough: it is a view that keeps rows
   (`keep`, below). When no dough fits, write one with the dough-authoring skill; never point a view at a URL.
4. **A view for each piece.** `find(op=views, query=<the shape: list of messages, forecast, notes>)` returns
   views Toast ships; `find(op=views, names=[<id>])` reads one's guide and sample whole. A view draws the data it
   is handed, shaped as its sample is: pick the one whose guide means what the page shows, and shape the feed's
   output to it. When none fits, or the page is designed (a branded card, a scene, a custom widget), write one with
   `author(op=view)`, copying the closest with `from` (toast-custom-ui). A view you write draws its data and
   cannot call the app's actions; only the desk items Toast ships can.
5. **Write it in one apply** (shape below): `interface(op=validate)` first with the same patch, fix what it
   refuses, then `interface(op=apply)`. A request to build something new is the go: build it without asking.
   When the read had no `desk`, follow with `interface(op=switch_desk, desk=<id>, revision=<new revision>)` so this
   desk is the one the person sees when they turn the desk on.
6. **Look at it.** The answer carries a picture of each page it placed and `feeds` (how each first run ended).
   Check the picture shows the data; `interface(op=preview, windows=[<window id>], full=true)` shows one page at
   full size.
7. **Tell the person** what is on the desk, what each page shows, which sign-ins are still needed, and how to see it
   (below).

## The apply

```json
{
  "op": "apply",
  "revision": 12,
  "patch": {
    "pages": {
      "/pages/mail": {"title": "Mail", "icon": "inbox", "views": [
        {"id": "inbox", "kind": "view", "title": "Inbox", "view": "postlab.foundation.rows",
         "source": {"feed": {"dough": "<dough uid>", "inputs": {}, "refresh": {"every_minutes": 15}}}}]},
      "/pages/notes": {"title": "Notes", "icon": "file", "views": [
        {"id": "notes", "kind": "view", "title": "Notes", "view": "<a view that draws data.keep>",
         "keep": {"as": "list", "key": "id"}}]}
    },
    "put_desks": {"home": {"title": "Home", "pages": ["/pages/mail", "/pages/notes"],
      "windows": [
        {"id": "mail", "page": "/pages/mail", "kind": "card", "place": {"corner": "top-right", "width": 380, "height": 520}},
        {"id": "notes", "page": "/pages/notes", "kind": "card", "place": {"corner": "bottom-right", "width": 380, "height": 360}}]}}
  }
}
```

- A view is `{id, kind: "view", title?, view, value | source, keep?}`. The view reads the dough's whole output as
  its data, so the dough's output has the shape the view's sample has; a different shape needs a convert step in
  the dough or another view. `interface(op=schema, sections=["examples"])` has whole patches to copy.
- A view still in your work folder is a draft: give it `chat: <your chat id>` so the page finds it, and publish
  it with `author(op=finalize, ids=[<id>])` before the chat goes; say so in the answer.
- A new desk goes in `put_desks` with its pages and their places in its own `windows`.
- Changing the desk that is on: send the edited pages, and place a page with `add_windows` (`remove_windows` takes
  one away). `put_desks` on the desk that is on replaces its page list, so send all of it.
- Each sent page replaces the saved page whole; a view the saved page has and the sent page lacks must be named in
  `remove_views`.

## What a page on the desk holds

- One job per small page, three or four things to touch at most: a desk page is glanced at, an app page is worked
  in. One figure that is the page's whole job may be large; everything else is body size.
- Each view keeps three parts apart: what it shows (a view), what fills it (a feed's dough) and, only where
  judgment is needed (summarise, interpret, write), an agent. Showing saved data, refreshing and arithmetic need
  no agent.
- No box inside the page's own card, no grip strips or menu dots. A view meant for a full page that draws its own
  border or is too large for a small page is the case for writing one.
- Restyling keeps what the person already approved: their right-click menus, refresh and kept rows.

## Feeds

A view's live data is `source: {feed: {dough, inputs, refresh}}`. The feed runs the dough itself: at apply, when the
page opens, and on its schedule. `refresh`: `on_open` (default), `manual`, `{every_minutes: N}` or
`{at: ["07:30"], days?: [...]}`. Today's weather is `{at: ["06:00"]}` or `{every_minutes: 60}`; mail is
`{every_minutes: 15}`. Fill each input in this order: the request; the person's saved choices (`destinations`, a saved place);
the dough's own default; the most likely value from the PC itself (its region and time zone give the city for
"today's weather"). A required input is never a reason to ask. Ask nothing while building: name each value you
chose in the answer, and the person changes it later.

## Notes and other kept rows

A view with `keep: {as: "list", key: "id"}` and no feed holds the person's own rows; the view reads them as
`data.keep`, so it is one whose guide reads `keep` or one you write that draws it. Fill or edit them with
`interface(op=keep, page=<path>, view=<id>, action=put, rows=[...])`. `keep: {as: "series"}` on a fed view keeps
a history of every run.

## Where a page sits

Each place is `{id, page, kind, place}`:

- `kind`: `card` for a small page on the desktop (the usual one), `pinned` for one that stays above other windows,
  `wallpaper` for one under the desktop icons that takes no clicks, `normal` for an ordinary window.
- `place`: `{corner: top-right | top-left | bottom-right | bottom-left | center, width, height, display?}`. Toast
  keeps it on screen. `controls_visibility`: `hover` (default), `always` or `never` for the page's bar controls. 380×520 is small; a card is as tall as its content up to the height given. Spread pages over
  the corners so they do not cover each other.
- A desk shows 12 pages at most.

## The desk's look

The desk wears one look, separate from the app's own; the tools call it a skin. A skin is plain data: `id`
(`user-...`), `name`, `base`, `values`, and for a desk optional `wallpaper` and `taskbar`. Put the whole
look in `patch.desk_looks.<id>` of the same apply that makes the desk. It belongs to that desk, is laid over the desk's
`default_skin`, and never joins the app's skins. `interface(op=read_desk_look, desk=<id>)` reads it back. Value names are in `interface(op=schema, sections=["skin_contract"])`; start from an installed skin
(`interface(op=skins)`, `read_skin`) and change its values. A value the app cannot read is left out; check
the text against its ground in the picture.
`wallpaper` is the Windows background while the desk is on: a picture embedded as `data:image/...`, or a Windows
stock picture by name (`windows:<folder>/<file>`). `taskbar` is `{accent: "#rrggbb", on_taskbar?, see_through?,
auto_hide?, icons?: center|left, mode?: light|dark}`; each field left out keeps the person's own, and Windows gets
theirs back when the desk goes off. Leave the look out and the desk wears its `default_skin`. Never change the app's own skin
(`patch.skin`) for a desk.

## Seeing it on screen

Only the person turns the desk on, from Toast's tray menu. Never turn it on and never call `desktop(op=desk_off)`
unless they ask. `switch_desk` only for a person with no desk yet, or when they ask to switch; otherwise tell them
the new desk is in the desk bar.
`desktop(op=desk)` says whether the desk is on; `desktop(op=pages)` lists the pages of the desk that is on, and
`page_show` / `page_hide` show or hide one.

## Changing a desk later

Read first; send only what changes. To restyle a view, pick another view or copy it with `author(op=view,
from=<id>)` and redesign the copy; its feed stays. To move or resize a page, `add_windows` with the same id and the new `place`. To remove a page, remove its
place and its page together. `interface(op=undo)` takes back the last change.

## Sharing a desk

`interface(op=export_bundle, pages=[...], name=...)` writes the desk's pages, views and feeds as a package; the
person's data and sign-ins never go in it. `check_bundle` then `import_bundle` installs one.
