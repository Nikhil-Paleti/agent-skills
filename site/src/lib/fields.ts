// The settings a skill can have, for the /fields page. Each one is taken
// from the tool's own docs (links in SOURCES below), checked Dec 19, 2026.
// A tool is listed under a field only when its docs say the tool uses it.

export type Tool = "Claude Code" | "Codex" | "Antigravity";
export const TOOLS: Tool[] = ["Claude Code", "Codex", "Antigravity"];

export type Field = {
  name: string;
  what: string;
  example: string;
  tools: Tool[];
};

export type FieldGroup = {
  id: string;
  title: string;
  /** One line under the heading. */
  note?: string;
  fields: Field[];
};

export const GROUPS: FieldGroup[] = [
  {
    id: "basics",
    title: "The basics",
    note: "Every skill has these two. Agents see them up front and read the rest only when they use the skill.",
    fields: [
      {
        name: "name",
        what: "The skill's name, in lowercase with hyphens. Keep it the same as the folder name. Codex requires it; the others fall back to the folder name.",
        example: "name: code-review",
        tools: ["Claude Code", "Codex", "Antigravity"],
      },
      {
        name: "description",
        what: "What the skill does and when to use it. Agents read this to decide when to pick the skill up on their own.",
        example: "description: Reviews a diff for bugs. Use when asked to review code.",
        tools: ["Claude Code", "Codex", "Antigravity"],
      },
    ],
  },
  {
    id: "who-starts-it",
    title: "Who can start it",
    note: "Each tool has its own switch. A manual-only skill needs the Claude Code one and the Codex one; Antigravity's docs have no manual-only setting.",
    fields: [
      {
        name: "disable-model-invocation",
        what: "Only runs when you call it yourself with /name. Claude won't start it on its own.",
        example: "disable-model-invocation: true",
        tools: ["Claude Code"],
      },
      {
        name: "policy.allow_implicit_invocation",
        what: "Set to false and it only runs when you call it with $name. Lives in agents/openai.yaml, not SKILL.md.",
        example: "policy:\n  allow_implicit_invocation: false",
        tools: ["Codex"],
      },
      {
        name: "user-invocable",
        what: "Set to false to hide it from the / menu. Only Claude can start it, as background knowledge.",
        example: "user-invocable: false",
        tools: ["Claude Code"],
      },
      {
        name: "disable-slash-command",
        what: "Hides it from the / menu. The agent can still use it on its own.",
        example: "disable-slash-command: true",
        tools: ["Antigravity"],
      },
    ],
  },
  {
    id: "claude-code",
    title: "More in Claude Code",
    fields: [
      {
        name: "when_to_use",
        what: "Extra hints on when to use it, like phrases that should trigger it. Added to the description.",
        example: "when_to_use: When the user says 'ship it'",
        tools: ["Claude Code"],
      },
      {
        name: "argument-hint",
        what: "A hint shown after /name for what to type next.",
        example: "argument-hint: [issue-number]",
        tools: ["Claude Code"],
      },
      {
        name: "arguments",
        what: "Names for what you type after /name, so the skill can write $issue instead of $0.",
        example: "arguments: [issue, branch]",
        tools: ["Claude Code"],
      },
      {
        name: "allowed-tools",
        what: "Tools it can use without asking you each time.",
        example: "allowed-tools: Bash(git:*) Read",
        tools: ["Claude Code"],
      },
      {
        name: "disallowed-tools",
        what: "Tools it can't use while it runs.",
        example: "disallowed-tools: AskUserQuestion",
        tools: ["Claude Code"],
      },
      {
        name: "model",
        what: "Which model to use when you run it with /name.",
        example: "model: haiku",
        tools: ["Claude Code"],
      },
      {
        name: "effort",
        what: "How hard the model thinks for the rest of that turn: low, medium, high, xhigh or max.",
        example: "effort: high",
        tools: ["Claude Code"],
      },
      {
        name: "context",
        what: "Set to fork to run it in a separate helper agent instead of your chat.",
        example: "context: fork",
        tools: ["Claude Code"],
      },
      {
        name: "agent",
        what: "Which kind of helper agent to use with context: fork.",
        example: "agent: Explore",
        tools: ["Claude Code"],
      },
      {
        name: "background",
        what: "With context: fork, set to false to wait for the helper's answer instead of carrying on.",
        example: "background: false",
        tools: ["Claude Code"],
      },
      {
        name: "paths",
        what: "File patterns that bring the skill in when you work on matching files.",
        example: 'paths: "src/**/*.ts"',
        tools: ["Claude Code"],
      },
      {
        name: "hooks",
        what: "Commands that run on events, like before each tool call, while the skill is active.",
        example:
          'hooks:\n  PreToolUse:\n    - matcher: "Bash"\n      hooks:\n        - type: command\n          command: ./check.sh',
        tools: ["Claude Code"],
      },
      {
        name: "shell",
        what: "The shell for commands written into the skill: bash or powershell.",
        example: "shell: powershell",
        tools: ["Claude Code"],
      },
    ],
  },
  {
    id: "codex",
    title: "More in Codex",
    note: "These live in agents/openai.yaml next to SKILL.md, not in SKILL.md itself.",
    fields: [
      {
        name: "interface.display_name",
        what: "A friendly name shown in the app.",
        example: 'interface:\n  display_name: "Code Review"',
        tools: ["Codex"],
      },
      {
        name: "interface.short_description",
        what: "One line shown in the skill picker.",
        example: 'interface:\n  short_description: "Find bugs in a diff"',
        tools: ["Codex"],
      },
      {
        name: "interface.default_prompt",
        what: "A starter prompt to use the skill with.",
        example: 'interface:\n  default_prompt: "Use $code-review on my changes."',
        tools: ["Codex"],
      },
      {
        name: "interface.icon_small, icon_large",
        what: "Icon files for the skill.",
        example: 'interface:\n  icon_small: "./assets/icon.svg"',
        tools: ["Codex"],
      },
      {
        name: "interface.brand_color",
        what: "An accent color, as hex.",
        example: 'interface:\n  brand_color: "#0090ff"',
        tools: ["Codex"],
      },
      {
        name: "dependencies.tools",
        what: "MCP tools the skill needs, with where to reach them.",
        example:
          'dependencies:\n  tools:\n    - type: "mcp"\n      value: "docs"\n      transport: "streamable_http"\n      url: "https://example.com/mcp"',
        tools: ["Codex"],
      },
    ],
  },
  {
    id: "notes",
    title: "Notes for people",
    note: "Part of the open Agent Skills standard. Claude Code accepts them but doesn't act on them, and the Codex and Antigravity docs don't mention them.",
    fields: [
      {
        name: "license",
        what: "The license the skill is under.",
        example: "license: MIT",
        tools: [],
      },
      {
        name: "compatibility",
        what: "What the skill needs to run, like a tool or internet access. Up to 500 characters.",
        example: "compatibility: Needs git and docker",
        tools: [],
      },
      {
        name: "metadata",
        what: "Any extra key-value notes. This site reads source, author and license from it to credit copied skills.",
        example: "metadata:\n  author: Lauren Tan",
        tools: [],
      },
    ],
  },
];

export const SOURCES: { label: string; url: string }[] = [
  { label: "Claude Code: Skills", url: "https://code.claude.com/docs/en/skills" },
  { label: "Codex: Build skills", url: "https://learn.chatgpt.com/docs/build-skills" },
  { label: "Antigravity: Agent skills", url: "https://antigravity.google/docs/skills" },
  { label: "Agent Skills specification", url: "https://agentskills.io/specification" },
];

export const CHECKED = "December 19, 2026";
