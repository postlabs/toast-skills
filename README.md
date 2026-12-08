# Toast Skills

Skills for agents building with [Toast](https://postlabs.io): desks, pages,
pop-outs and your own views that come out right the first time.

| Skill | What it does |
|---|---|
| `toast-desk` | Build or change a desk from one plain request: its pages, the views on each, the feeds that fill them, where each page sits and the desk's look. |
| `toast-custom-ui` | Design for anything a person looks at in Toast: pages, dashboards, desk pages, Outputs sections, own views and looks. Decide the layout, pick a finished picture to beat, build with real data, then picture the real surface and critique it against that picture until it holds up. |

## Install

In Toast: ask a session to add the plugin `toast-skills@toast-skills` from
`https://github.com/postlabs/toast-skills`.

Claude Code:

```
claude plugin marketplace add https://github.com/postlabs/toast-skills
claude plugin install toast-skills@toast-skills
```

Codex:

```
codex plugin marketplace add https://github.com/postlabs/toast-skills
codex plugin add toast-skills@toast-skills
```

Antigravity (agy), from a checkout of this repository:

```
agy plugin install <absolute-checkout-path>
agy plugin enable toast-skills
agy plugin list --json
```

Use `claude plugin list --json` and `codex plugin list --marketplace toast-skills --json`
to verify their registrations. Confirm the installed version and that both skill folders
are present. For Codex, `skills/list` from its app-server verifies actual skill discovery.
Registration is per CLI home: check the home used by the user's session, including Toast's
isolated homes where enabled. An old cache directory is not proof of an enabled plugin.
Existing sessions may need a new turn or session to reload their skill catalogue.

Gemini CLI can install this checkout as an extension using its extension manager.
`plugin.json` is the [Agent Plugins 1.0](https://agent-plugins.org) source;
`gemini-extension.json` and the Claude/Codex manifests are generated from it.

The skill needs only a running Toast backend: no source checkout, no app window in front.

## Layout

```
plugin.json              the one source; edit this
skills/toast-custom-ui/
  SKILL.md               the bar, the method, the generated defaults to catch
  reference/             page, own views, layout reasoning, capture, outside libraries, looks
  examples/gallery/      finished pages: picture, layout note, page patch and data
  examples/looks/        looks (plain data)
  scripts/               shot-check.py, ui-lint.py
skills/toast-desk/
  SKILL.md               a desk from one request: pages, views, feeds, places, look
tools/build-plugins.mjs  writes .claude-plugin/, .codex-plugin/, gemini-extension.json; --check for CI
```
