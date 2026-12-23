# Third-party notices

## pstack

Source: [cursor/plugins/pstack](https://github.com/cursor/plugins/tree/main/pstack)
(standalone mirror: [backnotprop/pstack](https://github.com/backnotprop/pstack)).

Skills here adapted from pstack: in-your-own-words, bro, sharpen, blast-radius, ketchup,
check-benchmark (from benchmark-checklist), and parts of
debug-code and learn-codebase.

```
MIT License

Copyright (c) 2026 Lauren Tan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Matt Pocock's skills

Source: [mattpocock/skills](https://github.com/mattpocock/skills).

Skills here adapted from it: debug-code (from diagnosing-bugs).

```
MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Software Engineering at Google and Testing on the Toilet

The testing skills (write-tests and the skills beside it in skills/testing),
the docs skills (write-docs and review-docs in skills/docs) and the change
skills (review-code and split-change in skills/changes) are based on ideas from
[Software Engineering at Google](https://abseil.io/resources/swe-book/html/toc.html),
edited by Titus Winters, Tom Manshreck and Hyrum Wright, whose online edition is
licensed [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/),
and on Google Testing Blog posts listed in [SOURCES.md](SOURCES.md). No text,
figures or examples from either are reproduced here; the skills are original
writing, credited to these sources.

## repo-walkthrough

Source: [GoogleCloudPlatform/devrel-demos, agents/repo-walkthrough](https://github.com/GoogleCloudPlatform/devrel-demos/tree/main/agents/repo-walkthrough),
commit 0b2f05e.

Copyright 2026 Google LLC. Licensed under the Apache License, Version 2.0. The
full license text is in
[skills/google/repo-walkthrough/LICENSE](skills/google/repo-walkthrough/LICENSE).
Each copied file keeps its original copyright and license header. Scripts and
the template we changed say so under that header. SKILL.md and
references/data-schema.md are read by agents, so their change notes live in
[skills/google/repo-walkthrough/CHANGES.md](skills/google/repo-walkthrough/CHANGES.md)
instead. Our changes: website only. We removed the narration (Gemini TTS,
browser speech, cues) and MP4 video code, flags and prerequisites, deleted
scripts/generate_live_audio.mjs, scripts/render_video.mjs and
scripts/render_video.sh, rewrote SKILL.md to match, and added SKILL.md
frontmatter and agents/openai.yaml.

## Where credit lives

Skill files that agents read (SKILL.md, agents/openai.yaml and the reference
files a skill points to) carry no credit or change notes, so they don't fill an
agent's context. Credit lives in this file, [SOURCES.md](SOURCES.md), the
README and each copied skill's LICENSE or CHANGES file, and the skills site
reads it from site/src/lib/credits.ts.
