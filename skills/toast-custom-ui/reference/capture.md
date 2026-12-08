# Capture: how to picture each surface

Every capture goes through the Toast tools: no Toast source, no HTTP call, no OS screenshot, nothing changed.

| Surface | Capture |
|---|---|
| Candidate layout | `interface(op=validate, picture=true, revision=..., patch=...)` where supported; inspect snapshot state. This previews a candidate without proving native placement or saving it. |
| Desk window (card, pinned, wallpaper) | `interface(op=apply)` already returns a small `desk_pictures` JPEG for every window it touched. To score it, call `interface(op=preview, windows=[id], full=true)`: a PNG at the window's own device pixels, with 1 px borders and type sizes intact. It shows each window's own page as it draws now, even when covered; the ids are the desk that is on's `config.desks.<desk>.windows[].id`. A wallpaper is pictured from a copy of its page. |
| App window | `interface(op=preview, windows=["app"], full=true)`. It shows whatever page the window shows now (`page=` is ignored), so check `snapshot_state.page` / `page` before scoring. To see your page, place it on a desk and preview that place. |
| App-window own view, before approval | `interface(op=preview, own_view={jar, view, entry, data, width, height?})` draws it alone in a sandbox with no network, approved or not, for you only. It returns the PNG, errors, console and the action calls it made (recorded, not run). Use it for every state's data. It approves nothing and the person never sees it. |
| An own view under any look | `interface(op=preview, own_view={...}, look=<id or look>)` draws it under that look without wearing it. Shipped looks: `classic` (light), `nocturne` (dark), `office`, `pastel`, `sage`, `sunset`, `rpg`, `rpg-paper`; there is no `default`. |
| Outputs section (spread) | `render(..., picture: true)`. The receipt's `instance_keys` shows what each instance read: if your data's keys are missing, the binding is wrong. An Outputs section adds a card frame a desk window does not, so judge a window only by its desk picture. |
| Own view draft | `interface(op=preview, own_view={jar, view, entry, chat, data})` draws a draft in this conversation's work folder. `render(own_view={...}, picture: true)` draws it as an Outputs section; through the `own_view` spread it also works, but bind its `data` slot to your value's field explicitly: the default reads a field named `data`, so it hangs on loading or draws blank. Never score a blank or loading picture. |
| No desktop app | A desk preview answers `unavailable`. Score the own view and `render` pictures, and say in the result that the live page is not seen. |

Picture paths under `tool-results` can pass Windows' 260-character limit. Copy a picture to a short path before a script opens it.
