---
name: repo-walkthrough
description: >-
  Turn a local repository, a public or private GitHub repository, or a git
  diff into an interactive architecture website: a layered graph of the key
  files you can click to read each file's role and code, plus a step-by-step
  tour. Use when the user asks to visualize a codebase, map a repo's
  architecture, or walk through a repository or a diff.
compatibility: >-
  Needs Python 3, Node.js 20.11+ and a browser. The gh CLI is needed only for
  private GitHub repositories. No API keys.
metadata:
  source: https://github.com/GoogleCloudPlatform/devrel-demos/tree/main/agents/repo-walkthrough
  author: Google LLC
  license: Apache-2.0
  version: "1.0.0"
---

# Repo Walkthrough

Turn a repository (local folder, public GitHub repo, private GitHub repo, or a
git diff) into a standalone website: `index.html` plus a `data.js` you write.
The site shows the key files as a layered graph. Clicking a file shows its role
and a code excerpt, clicking an arrow explains the connection, and Prev / Next
(or the arrow keys, or the timeline) steps through a short guided tour.

In the commands below, `<skill-dir>` is the folder that holds this `SKILL.md`,
such as `~/.claude/skills/repo-walkthrough`, `~/.codex/skills/repo-walkthrough`
or `~/.gemini/config/skills/repo-walkthrough`. The scripts find their own
template, so they work from a symlinked skill folder.

## Prerequisites

Run `node <skill-dir>/scripts/build_walkthrough.mjs --check-prereqs`.

| Dependency | Needed | Purpose |
| :--- | :--- | :--- |
| **Python 3** | Yes | Runs `fetch_repo.py` to analyze the repository or diff. |
| **Node.js 20.11+** | Yes | Runs `build_walkthrough.mjs` to validate and build the site. |
| **`gh` CLI** | Private GitHub repos only | Fetches private repositories (`--mode gh`). |

## Step 1: Analyze the repository or diff

Run `<skill-dir>/scripts/fetch_repo.py` against a local path, `owner/repo`, or
a GitHub URL (including `/tree/<branch>/<subpath>` for a monorepo folder), or
pass `--diff <rev-range>` on a local repository to analyze the changes in a
range. On Windows, use `py -3` (or `python`) and write the JSON to
`$env:TEMP` instead of `/tmp/`.

```bash
# Whole repository or a monorepo subfolder
python3 <skill-dir>/scripts/fetch_repo.py \
  <owner/repo-or-local-path> \
  --json /tmp/repo-analysis.json

# A git diff (changes between two commits or branches)
python3 <skill-dir>/scripts/fetch_repo.py \
  <local-repo-path> \
  --diff <base-rev>..<head-rev> \
  --json /tmp/diff-analysis.json
```

Read the JSON, and open any other key files you need, to understand the entry
points, the execution engine, the core domain modules, the data or event flows,
and the tools and storage adapters. For a diff, the JSON also holds the diff
stats, the commits and a diff excerpt for each changed file.

## Step 2: Write `data.js`

Follow the schema and coordinate grid in `<skill-dir>/references/data-schema.md`.
Write `data.js` into the output folder, such as `/tmp/walkthrough-out/data.js`.

1.  **Pick 10 to 18 high-signal files across 5 layers by default.** Use 3 or 4
    layers for small utilities and CLIs, 6 for deep systems. Space rows
    `124px` apart starting at `y = 26`:
    -   Row 0 (`entry`, `y = 26`): entry points, CLI, HTTP server, package
        exports
    -   Row 1 (`engine`, `y = 150`): orchestrators, runners, workflow engines
    -   Row 2 (`agents`, `y = 274`): core domain abstractions, controllers
    -   Row 3 (`flows`, `y = 398`): pipelines, request and response flows,
        events
    -   Row 4 (`capabilities`, `y = 522`): tools, model adapters,
        persistence, evaluation
    -   Optional row 5 (`y = 646`): infrastructure or external storage
2.  **Keep the geometry clean.** `x: 14..190` is reserved for the layer labels,
    so place every node at `x >= 200`, at most 4 nodes per row, and draw edges
    between adjacent layers where you can so arrows don't cross.
3.  **Write 6 to 8 steps about transformations and downstream flow.** For each
    file a step covers, say what input it takes, what it does to it, and where
    the output goes next. Don't recite syntax, internal table names or model
    endpoint strings in `summary`; put exact code in each node's `snippet`.
    Use exact filenames (`__init__.py`, `cli_tools_click.py`) in `label`,
    `title` and `summary`. Step 1 is the overview; in later steps keep
    `activeNodes` to the 2 to 5 connected files that step discusses.
4.  **For a diff,** set `diffRange`, give each changed node a `diff` object
    (`status`, `added`, `deleted`), use a unified diff hunk as its `snippet`,
    and make the tour explain what changed and why it matters downstream.

## Step 3: Validate and build

```bash
node <skill-dir>/scripts/build_walkthrough.mjs \
  --data <out-dir>/data.js \
  --out-dir <out-dir> \
  --open
```

The script checks `data.js` (unknown layers, nodes or edges, overlapping
boxes, missing titles or summaries) and fails with a list of problems to fix.
On success it writes `<out-dir>/index.html` next to `data.js`. Open that
`index.html`, never the `.tmpl` template. `--open` opens it in the default
browser where it can; otherwise give the user the path.

The site is static: `index.html` and `data.js` can be copied anywhere and
opened from disk or served as plain files. It loads fonts from Google Fonts
and works without them.

---

Adapted from Google's repo-walkthrough skill in
[GoogleCloudPlatform/devrel-demos](https://github.com/GoogleCloudPlatform/devrel-demos/tree/main/agents/repo-walkthrough)
(Apache-2.0). Changes: website only. Narration (Gemini TTS, browser speech,
cues) and the MP4 video mode were removed, along with their flags and
prerequisites, and this file was rewritten to match.
