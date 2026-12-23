# Changes from the original

This skill is a modified copy of Google's repo-walkthrough skill in
[GoogleCloudPlatform/devrel-demos](https://github.com/GoogleCloudPlatform/devrel-demos/tree/main/agents/repo-walkthrough)
(commit 0b2f05e), licensed under the Apache License, Version 2.0 (see
[LICENSE](LICENSE)).

Changes, made by Nikhil Chowdary Paleti in 2026 so the skill builds a website
only:

- `SKILL.md`: rewritten without narration (Gemini TTS, browser speech, cues)
  and the MP4 video mode, or their flags and prerequisites. Frontmatter and
  `agents/openai.yaml` added, and set to run only when asked for by name.
- `references/data-schema.md`: removed the narration, cue and audio fields and
  rules.
- `scripts/fetch_repo.py`: removed the `--export-voice` narration export.
- `scripts/build_walkthrough.mjs` and `assets/index.tmpl`: removed narration
  and video (each says so under its license header).
- Deleted `scripts/generate_live_audio.mjs`, `scripts/render_video.mjs` and
  `scripts/render_video.sh`.

`SKILL.md` and `references/data-schema.md` are read by agents, so they carry
no change note of their own; this file is their notice.
