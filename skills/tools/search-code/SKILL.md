---
name: search-code
description: Search code with Scout, an indexed regex search that is much faster than grep in big repos and can find files, folders, definitions, call sites and a file's related files directly. Use whenever you need to find code, a file, a folder, where something is defined, who calls it or the header, test or BUILD target that goes with a file, and fall back to rg or grep when Scout isn't installed.
compatibility: Needs scout; falls back to rg without it.
---

# Search Code

Scout searches a repo through a local index. Use it instead of grep or rg
when it's there.

## Is it there?

- **MCP:** if you have tools named `search`, `find_files`, `find_dirs`,
  `find_symbol`, `find_callers` and `related_files` from a `scout` server,
  use those.
- **CLI:** otherwise check `command -v scout`. If it isn't installed, use
  `rg` and stop reading this skill.

Scout searches from the git root of the current folder (`--root DIR` for
another). With no index yet, the first search builds one in the background
and text search still answers, but definitions and callers wait for it.
`scout build` (MCP: `reindex`) builds it now; `scout status` shows its state.
An index from an older scout rebuilds itself in the background, so there is
no need to run `scout build` after an update.

## Commands

| Question | CLI | MCP |
|---|---|---|
| Where is this text or regex? | `scout 'QUERY'` | `search` |
| Which file is called something like this? | `scout files trnr` | `find_files` |
| Which folder? | `scout dirs lidar trk` | `find_dirs` |
| Where is this defined? | `scout sym Trainer` | `find_symbol` |
| Who calls this? | `scout calls launch` | `find_callers` |
| Where is this word used? | `scout refs Trainer` | `search` with `refs:` |
| What goes with this file (header, source, test, BUILD target)? | `scout related src/trainer.cc` | `related_files` |

`files` and `dirs` take loose fuzzy words. `sym`, `calls` and `refs` take a
name, then any filters below.

## Query syntax

Google Code Search syntax. Terms are case-insensitive regexes, and every term
must match somewhere in the file.

- `a b`: both. `a OR b`: either. `( )` groups. `-term` drops files.
- `"exact text"` for literal text.
- `lang:python`, `file:^src/`, `-file:test` narrow by language and path.
- `content:` searches contents only, `comment:` only comments, `usage:` only
  code outside comments and strings.
- `sym:`, `calls:`, `refs:`, `function:`, `class:`, `kind:method` work inside
  any query.
- `case:yes` for case-sensitive.

Example: `scout '(TODO OR FIXME) lang:python -file:test'`

Full syntax: https://github.com/Nikhil-Paleti/scout/blob/main/docs/syntax.md

## Useful flags

`-l` file names only, `-C N` context lines, `-m N` at most N hits, `-w` whole
word, `-F` fixed string, `--json` for parsing. Exit code 1 means no hits.

One file shows at most 100 line hits, over MCP too. When you need every hit
in a big file, use the CLI with `--max-per-file 0` (or a higher N). In
`--json` output, `capped_files` in the summary says how many files were cut.

## Search well

Put the filters in the first query (`lang:`, `file:`, `-file:test`) instead
of searching wide and reading through hundreds of hits. Reach for `sym` and
`calls` before text search when you're after a definition or its callers.
