# Skills site

A small Astro site that lists every skill in this repo, for
skills.nikhilpaleti.com. At build time it reads every `skills/**/SKILL.md`,
so a new skill shows up on the next build with no edits here.

- `/` lists every skill with tag filter chips and a search box (name,
  description and tags). Each card shows its tags and, for an adapted skill,
  where it came from ("from pstack"). `/?tag=testing` opens with a tag
  picked.
- `/fields/` explains each setting a skill file can have, and which of
  Claude Code, Codex and Antigravity uses it. The list is in
  `src/lib/fields.ts`, with links to the docs it came from.
- `/instructions/` shows `instructions.md` from the repo root.
- `/<name>/` shows one skill: its description, how to run it, its credit
  (from `src/lib/credits.ts`, kept out of `SKILL.md` so agents don't read it)
  and the rendered `SKILL.md`.

Styles and components come from [mica](https://github.com/Nikhil-Paleti/mica),
installed from its GitHub tag. Its components are Svelte, rendered to plain HTML
at build time; only the home page's search and filters run in the browser.

```sh
cd site
npm ci
npm run dev     # http://localhost:4321
npm run build   # static files in site/dist
```

Deploy: [deploy/README.md](deploy/README.md).

Tags are set in `src/lib/tags.ts`, kept out of `SKILL.md` so agents don't read
them. Add a skill's tags in the same PR as the skill. A skill without tags
still builds and shows under All; the build fails on a tag that isn't in `TAGS`.
Repo folders only decide where files sit; the site doesn't group by them.
Skill names must be unique, as `install.sh` already requires; the build fails
on a duplicate.
