---
name: write-docs
description: Write or rewrite documentation that does one job for one reader - a README, code comment, API reference, design doc, tutorial, explainer or index page. Use when asked to document code, a project, an API, a decision or a how-to, or when a doc is long, muddled or mixes several jobs. Picks the reader and the kind of doc first, then writes it.
---

# Write Docs

A doc is good when its reader can do what they came to do. Decide who that
reader is and what the doc is for before writing a word.

## 1. Pick the reader

Name one main reader. Readers differ in three ways:

- **Experience:** new to programming, or senior.
- **Context:** on the team that owns the code, or outside it and seeing only
  the API.
- **Goal:** a quick answer to use something, or deep understanding to change it.

Also ask how they arrive:

- **Looking for something specific:** keep the layout predictable so they can
  scan to it.
- **Landed here by chance:** open with a short overview, and say who the doc is
  not for, so they can leave fast.

People who use a system and people who maintain it need different docs. Keep
internals and history out of user docs, and put them in docs for maintainers.

Write so a newcomer can follow and an expert doesn't get bored: plain words,
no skipped steps, nothing said twice.

## 2. Pick the kind of doc

One doc does one job. If a draft is doing two, split it.

| Kind | Job | Favor |
| --- | --- | --- |
| Reference and code comments | Say exactly what an API, file, type or function does | Completeness |
| Design doc | Agree on a plan before building it | Trade-offs, alternatives |
| Tutorial | Take a beginner from nothing to one working result | Steps that work |
| Explainer (conceptual) | Show how parts fit and why | Clarity |
| Index page (landing page) | Send readers to the right doc | Short, organized links |

**Reference and code comments**

- A file comment opens with what the file holds, what it's for and who uses it.
  If that takes more than a few lines, the file may be doing too much.
- A type comment says what one instance represents and names its main methods.
- A function comment starts with a verb: what it does and what it gives back.
  Fold inputs, errors and edge cases into sentences rather than a fixed
  Args/Returns/Raises block, unless the project's style requires one.
- Comments on a public API say what, not how. Comments inside the code may
  assume more and should say why the code is the way it is.
- Follow the project's comment and docstring style first.

**Design doc**

State the problem and goals, then non-goals, the plan, the key decisions with
their trade-offs, and the alternatives you rejected with why. Cover security,
privacy, data and rollout where they apply. Keep it to what a reviewer needs to
approve or object.

**Tutorial**

- List what the reader needs before starting.
- Number every action the reader takes, one action per step. Group tiny actions
  into one step. Don't number what the system does in reply.
- Put commands and expected output in code blocks, so typed input and printed
  output are easy to tell apart.
- Run every step yourself from a clean start. Note where you got stuck and fix
  the doc there.

**Explainer**

Explain the idea and how the pieces work together. Leave out rare edge cases
and point to the reference for them; clarity beats completeness here.

**Index page**

Say in a line what the area is, then link to the docs that matter, grouped by
what the reader wants. Keep it to about one screen. Users and maintainers get
separate index pages.

## 3. Answer five questions up top

In the first few lines, cover the ones that help this reader:

- **Who** it's for, and who it isn't.
- **What** it covers. Anything outside that goes in another doc.
- **When** it was written or last checked, if it can go stale.
- **Where** it lives: next to the code it describes, in version control, not in
  a chat or a one-off doc.
- **Why** it exists: what the reader should be able to do after reading.

## 4. Give it a shape

- **Beginning:** the problem or purpose, and the main point.
- **Middle:** the details, in the order the reader needs them, under headings
  they can scan.
- **End:** what to do next, or the takeaway, or links onward.

Stating the main point early and then backing it up later is useful repetition.
Saying the same detail in two places is not.

## 5. Check it

Weigh three marks against the doc's job:

- **Complete:** nothing the reader needs is missing.
- **Accurate:** every command, name, path, flag and claim matches the code
  right now. Run what you can.
- **Clear:** the reader can follow it without asking anyone.

Pushing one mark too far costs another: a reference that explains everything
in prose gets long, and an explainer that lists every edge case gets murky.
Cut whatever this reader doesn't need. Shorter is usually better.

Before finishing, name the reader and the kind of doc in one line to the user,
and say what you couldn't verify.
