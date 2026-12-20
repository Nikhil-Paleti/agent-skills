# Skills site

A small Astro site that lists every skill in this repo, for
skills.nikhilpaleti.com. At build time it reads every `skills/**/SKILL.md`,
so a new skill shows up on the next build with no edits here.

- `/` lists the skills grouped by folder, with a search box (name and
  description).
- `/fields/` explains each setting a skill file can have, and which of
  Claude Code, Codex and Antigravity uses it. The list is in
  `src/lib/fields.ts`, with links to the docs it came from.
- `/<name>/` shows one skill: its description, how to run it, its credit
  (from `src/lib/credits.ts`, kept out of `SKILL.md` so agents don't read it)
  and the rendered `SKILL.md`.

Styles come from [mica](https://github.com/Nikhil-Paleti/mica) (tokens, base
and prose CSS), installed from its GitHub tag.

```sh
cd site
npm ci
npm run dev     # http://localhost:4321
npm run build   # static files in site/dist
```

Deploy: [deploy/README.md](deploy/README.md).

Group titles and order are set in `src/lib/skills.ts`. Skill names must be
unique, as `install.sh` already requires; the build fails on a duplicate.
