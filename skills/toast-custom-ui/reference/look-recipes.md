# Look recipes

Read the live interface guide and relevant schema sections before authoring. Discover installed looks and skin contracts rather than assuming a fixed catalogue. Examples under `examples/looks` illustrate token choices, not current validation evidence.

## Choose the layers

Start from the current look or an installed one that fits. Use values for palette, typography, spacing and geometry; images for artwork and frames; named motion for supported transitions; and code where those layers cannot express the intended structure or behavior. Judge by the desired result, not keywords. For whole-desktop work also read [Desktop widgets](../../toast-desktop-widgets/SKILL.md).

## Install and revise

| Intent | Current operation |
|---|---|
| Wear an installed look | Read revision, validate, then `interface(op=apply, look=<id>, revision=...)`. Do not combine `look` with separate layer selections. |
| Install a data look | `interface(op=install_look, theme=<version-2-package>, wear=true)`; `wear=false` stages it. |
| Install a code look | Read skin guide/contract, fork and build source, then `interface(op=install_look, source=<folder>, wear=true)` or the documented skin install workflow. Exact-code native approval may be required. |
| Revise an existing look | `read_theme`, then `update_theme` with `theme_revision` and supported layer patches. Reuse the existing id. |
| Combine layout and theme changes | Use the live `apply`/`validate` contract with `themes`, `patch`, revision and user checkpoints. |
| Save/restore configuration | Named presets and export/check/import bundle operations. Read undo scope; chat restore, profile undo, theme undo and skin rollback have different scopes. |

Read `theme_v2`, `theme_package`, `skin_images` and the skin component contracts for exact names and constraints. Never invent a token, image slot or operation argument. A few tokens can inherit from the worn look; inspect all related accents and text for unintended leftovers. Validate font loading and contrast on actual backgrounds.

Interface image slots require the image representation admitted by the schema, commonly embedded data URLs. A filesystem path belongs to the desktop picture operation, not an image slot requiring an embedded image. Keep original assets with the package. Use file/bundle arguments only where that operation documents them.

## Code and motion

Inspect what a skin fork actually copied; retain only intended replacements and their requirements. Do not rely on fixed component counts. Only registered component names can be replaced. Preserve host callbacks, children, docks and keyboard access. One authored code skin is active at a time; page-scoped values do not imply page-scoped code.

Named theme motion covers only its declared targets. New character or task interactions belong in the component owning that state. Keep transitions brief; ambient motion may fulfill the requested theme but must be quiet and pausable. Activity indicators follow real work. Reduced motion removes nonessential movement in authored components too.

## Preview and apply

Read revision before validation and reconcile if another write intervenes. Validate the same candidate that will be applied, with points for the requested surfaces. Request `picture=true` for candidate pictures where supported. Inspect errors, warnings and snapshot state. A candidate render is not proof of native placement or a completed installation.

After applying, inspect the actual affected windows and interactions. If saving succeeds but capture fails, retry capture, not the mutation. Report what was not seen. A required approval dialog must be answered by the person; cancelled or timed-out approval is not installation.

## Desktop packaging

Pages own blocks, feeds and actions. Read dough/spread contracts and bind from the whole output; use incremental navigation/window edits for individual changes. Picture wallpaper uses `desktop(op=change, background=...)` after reading desktop state. Live wallpaper uses an interface wallpaper window. Taskbar appearance is a separate OS change, not a theme token.

Save a preset and check the exported bundle's dependencies and receiving-user bindings. Include assets and required code versions. Verify restoration rather than treating a copied asset or backup as a working importer. Shared packages carry no credentials or personal data. Read current undo scope and preserve a separate undo path for OS settings.
