# Capture: how to picture each surface

Every capture goes through the Toast tools: no Toast source, no HTTP call, no OS screenshot, nothing changed.

| Surface | Capture |
|---|---|
| Candidate layout | `interface(op=validate, picture=true, revision=..., patch=...)` where supported; inspect snapshot state. This previews a candidate without proving native placement or saving it. |
| Desk window (card, pinned, wallpaper) | `interface(op=apply)` already returns a small `desk_pictures` JPEG for every window it touched. To score it, call `interface(op=preview, windows=[id], full=true)`: a PNG at the window's own device pixels, with 1 px borders and type sizes intact. It shows each window's own page as it draws now, even when covered; the ids are the desk that is on's `config.desks.<desk>.windows[].id`. A wallpaper is pictured from a copy of its page. |
| App window | `interface(op=preview, windows=["app"], full=true)`. It shows whatever page the window shows now (`page=` is ignored), so check `snapshot_state.page` / `page` before scoring. To see your page, place it on a desk and preview that place. |
| A view, before placing it | `interface(op=preview, preview_view={id, data})` draws it alone in a sandbox with no network, for you only. It returns the PNG, errors and console; an action it asks for is refused there, as it is anywhere outside a shipped desk item. A draft in your work folder draws too. Use it for every state's data. It approves nothing and the person never sees it. |
| A view under another skin | `interface(op=preview, preview_view={id, data}, skin=<id or skin>)` draws it under that skin without wearing it; check at least one light and one dark. |
| Outputs section | `render(view=<id>, value=..., picture: true)`. The reply's note says when the data's top-level keys differ from the view's sample: the data is shaped wrong for it. An Outputs section adds a card frame a desk window does not, so judge a window only by its desk picture. Never score a blank or loading picture. |
| No desktop app | A desk preview answers `unavailable`. Score the view's preview and `render` pictures, and say in the result that the live page is not seen. |

Picture paths under `tool-results` can pass Windows' 260-character limit. Copy a picture to a short path before a script opens it.
