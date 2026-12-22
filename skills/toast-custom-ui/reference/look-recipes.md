# Look recipes

Read the live interface guide and relevant schema sections before authoring. Discover installed skins (`interface(op=skins)`; the tools call a look a skin) and the skin contract rather than assuming a fixed catalogue. Examples under `examples/looks` illustrate value choices, not current validation evidence.

## Choose the layers

Start from the current look or an installed one that fits. Use values for palette, typography, spacing and geometry; images for artwork and frames; named motion for supported transitions. A look is data only: where those layers cannot express the intended structure or behavior, write a view or, for the whole window, a `frontend` package. Judge by the desired result, not keywords. For a whole desk also read [Desks](../../toast-desk/SKILL.md).

## Install and revise

| Intent | Current operation |
|---|---|
| Wear an installed look | Read revision, validate, then `interface(op=apply, patch={skin: <id>}, revision=...)`. Do not combine `skin` with separate layer selections. |
| Install a look | `interface(op=install_skin, skin=<skin>)` installs and wears it in one revision; `wear=false` only saves it. |
| Redraw the whole window in code | `frontend(op=starter)`, edit, `frontend(op=build)` until clean, then `frontend(op=install)`. It replaces the stock UI as a whole, needs exact-code native approval and is asked first. |
| Revise an existing look | `read_skin` (`summary=true`), then `update_skin` with `skin_id`, `skin_revision` and `skin_patch`. Reuse the existing id. |
| Combine layout and look changes | One `apply`/`validate` with `patch: {skin: <id>}` and `skins: [skin]` (`skin_revisions` for an installed one), revision and user checkpoints. |
| Save/restore configuration | Named presets and export/check/import bundle operations. Read undo scope; chat restore, profile undo, skin undo (`undo_skin`) and frontend rollback have different scopes. |

Read the schema sections `skin`, `skin_contract` and `skin_images` for exact names and constraints. Never invent a value, image slot or operation argument. A part the app cannot read is left out, and legibility is checked when the look is worn, not when it is saved: values or framed text that do not read are not worn, and the answer's `unworn` says why. A few values can inherit from the worn look; inspect all related accents and text for unintended leftovers. Validate font loading and contrast on actual backgrounds.

Interface image slots require the image representation admitted by the schema, commonly embedded data URLs. A filesystem path belongs to the desktop picture operation, not an image slot requiring an embedded image. Keep original assets with the package. Use file/bundle arguments only where that operation documents them.

## Code and motion

A personal look carries no code. With a shipped skin as its `base` it wears that skin's drawing code, but not its music, sound effects or speaking style. Animated WebP pictures work in it, a character's tone and voice come from a persona, and a skin packaged in the person's own kit can carry music and sound effects. Code that draws one part is a view ([views](views.md)); code that replaces the whole app window is a `frontend` package, which starts from blank, not from the stock UI. One frontend is selected at a time, and page-scoped values do not imply page-scoped code.

A look's named motion covers only its declared targets. New character or task interactions belong in the component owning that state. Keep transitions brief; ambient motion may fulfill the requested look but must be quiet and pausable. Activity indicators follow real work. Reduced motion removes nonessential movement in authored components too.

## Preview and apply

Read revision before validation and reconcile if another write intervenes. Validate the same candidate that will be applied, with points for the requested surfaces. Request `picture=true` for candidate pictures where supported. Inspect errors, warnings and snapshot state. A candidate render is not proof of native placement or a completed installation.

After applying, inspect the actual affected windows and interactions. If saving succeeds but capture fails, retry capture, not the mutation. Report what was not seen. A required approval dialog must be answered by the person; cancelled or timed-out approval is not installation.

## Desktop packaging

A page holds its views and their feeds. Read the dough's outputs and the view's guide, and hand the view the whole output shaped as its sample; use incremental navigation/window edits for individual changes. Picture wallpaper uses `desktop(op=change, background=...)` after reading desktop state. Live wallpaper uses an interface wallpaper window. A desk's taskbar and wallpaper are fields of the desk's own look (`patch.desk_looks`), worn while the desk is on.

Save a preset and check the exported bundle's dependencies and receiving-user bindings. Include assets and required code versions. Verify restoration rather than treating a copied asset or backup as a working importer. Shared packages carry no credentials or personal data. Read current undo scope and preserve a separate undo path for OS settings.
