#!/usr/bin/env node
// Copyright 2026 Google LLC
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//
// Modified by Nikhil Chowdary Paleti, 2026: website only. Removed the
// narration (Gemini TTS, browser speech) and MP4 video paths, their flags and
// prerequisite checks, and narration cue validation. The template is always
// read from ../assets next to this script.

/**
 * Validate a `data.js` walkthrough file and build the interactive website
 * (`index.html` + `data.js`).
 *
 * Usage:
 *   node <skill-dir>/scripts/build_walkthrough.mjs --check-prereqs
 *   node <skill-dir>/scripts/build_walkthrough.mjs --data <path/to/data.js> [--out-dir <dir>] [--open]
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const USAGE_TEXT = `Usage:
  node <skill-dir>/scripts/build_walkthrough.mjs --check-prereqs
  node <skill-dir>/scripts/build_walkthrough.mjs --data <path/to/data.js> [options]

Options:
  --data <file>        Path to data.js containing window.WALKTHROUGH_DATA
  --out-dir <dir>      Target website output directory (defaults to dirname of --data)
  --open               Open the built index.html in the default viewer
  --check-prereqs      Check Python 3, Node.js >= 20.11 and the optional gh CLI
  -h, --help           Show this help message and exit
`;

// Run helper commands from this script's folder, and on Windows never resolve
// executables from the current directory.
function safeExecOptions(extra = {}, platform = process.platform, env = process.env) {
  const opts = { ...extra, cwd: import.meta.dirname };
  if (platform === "win32") {
    opts.env = { ...(extra.env || env), NoDefaultCurrentDirectoryInExePath: "1" };
  }
  return opts;
}

function resolveTemplatePath(scriptDir = import.meta.dirname) {
  return path.join(scriptDir, "..", "assets", "index.tmpl");
}

function resolveDataFile(opts) {
  if (opts.dataFile) return opts.dataFile;
  if (opts.outDir) {
    const outDataCandidate = path.join(opts.outDir, "data.js");
    if (fs.existsSync(outDataCandidate)) {
      return outDataCandidate;
    }
  }
  return null;
}

function requireOptionValue(argv, index, flag, allowLeadingDash = false) {
  const val = argv[index + 1];
  if (val === undefined || val === "" || (!allowLeadingDash && val.startsWith("-"))) {
    throw new Error(`Option ${flag} requires a value. Pass --help for usage.`);
  }
  return val;
}

function parseArgs(argv) {
  const opts = {
    dataFile: null,
    outDir: null,
    open: false,
    checkPrereqs: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") {
      opts.help = true;
    } else if (a === "--data") {
      opts.dataFile = path.resolve(requireOptionValue(argv, i++, "--data"));
    } else if (a === "--out-dir") {
      opts.outDir = path.resolve(requireOptionValue(argv, i++, "--out-dir"));
    } else if (a === "--open") {
      opts.open = true;
    } else if (a === "--check-prereqs") {
      opts.checkPrereqs = true;
    } else {
      throw new Error(`Unknown option: ${a}. Pass --help for usage.`);
    }
  }
  return opts;
}

function hasCmd(cmd, args = ["--version"], { runner = execFileSync, platform = process.platform } = {}) {
  try {
    runner(cmd, args, safeExecOptions({ stdio: "ignore" }, platform));
    return true;
  } catch {
    return false;
  }
}

const PY3_CHECK_CODE = "import sys; raise SystemExit(0 if sys.version_info[0] >= 3 else 1)";

function detectPythonCmd(platform = process.platform, probe = hasCmd) {
  if (probe("python3", ["-c", PY3_CHECK_CODE])) {
    return { cmd: "python3", args: [] };
  }
  if (platform === "win32" && probe("py", ["-3", "-c", PY3_CHECK_CODE])) {
    return { cmd: "py", args: ["-3"] };
  }
  if (probe("python", ["-c", PY3_CHECK_CODE])) {
    return { cmd: "python", args: [] };
  }
  if (platform !== "win32" && probe("py", ["-3", "-c", PY3_CHECK_CODE])) {
    return { cmd: "py", args: ["-3"] };
  }
  return null;
}

function hasSupportedNodeVersion(versionStr = process.versions.node) {
  const [major, minor] = String(versionStr || "0.0.0")
    .split(".")
    .map((x) => parseInt(x, 10) || 0);
  return major > 20 || (major === 20 && minor >= 11);
}

function openTarget(targetPath, platform = process.platform, runner = execFileSync) {
  if (!targetPath || String(targetPath).toLowerCase().endsWith(".tmpl")) {
    return false;
  }
  try {
    if (platform === "darwin") {
      runner("open", [targetPath], safeExecOptions({ stdio: "ignore" }, platform));
    } else if (platform === "win32") {
      runner(
        "rundll32.exe",
        ["url.dll,FileProtocolHandler", targetPath],
        safeExecOptions({ stdio: "ignore" }, platform)
      );
    } else {
      runner("xdg-open", [targetPath], safeExecOptions({ stdio: "ignore" }, platform));
    }
    return true;
  } catch {
    console.log(`ℹ️  Could not auto-open in this environment. Open manually: ${targetPath}`);
    return false;
  }
}

function checkPrereqsReport() {
  const pyInfo = detectPythonCmd();
  const nodeOk = hasSupportedNodeVersion();
  const gh = hasCmd("gh", ["auth", "status"]);
  const pyLabel = pyInfo ? [pyInfo.cmd, ...pyInfo.args].join(" ") : "";

  console.log("=== repo-walkthrough Prerequisites ===");
  console.log(
    `  • Python 3 (repo analyzer):          ${pyInfo ? `✅ installed (${pyLabel})` : "❌ missing"}`
  );
  console.log(
    `  • Node.js >= 20.11 (builder):        ${nodeOk ? `✅ installed (${process.version})` : `❌ unsupported (${process.version}, need >= 20.11)`}`
  );
  console.log(
    `  • GitHub CLI 'gh' (private repos):   ${gh ? "✅ authenticated" : "⚪ optional (not needed for local or public GitHub repos)"}`
  );
}

function validateWalkthroughData(data, fileLabel) {
  const errors = [];
  const warnings = [];

  if (!data || typeof data !== "object") {
    throw new Error(`${fileLabel}: window.WALKTHROUGH_DATA (or window.ADK_DATA) is missing.`);
  }
  if (!Array.isArray(data.layers) || data.layers.length === 0) {
    errors.push("Missing 'layers' array.");
  }
  if (!Array.isArray(data.nodes) || data.nodes.length === 0) {
    errors.push("Missing 'nodes' array.");
  }
  if (!Array.isArray(data.edges)) {
    errors.push("Missing 'edges' array.");
  }
  if (!Array.isArray(data.walkthrough) || data.walkthrough.length === 0) {
    errors.push("Missing 'walkthrough' steps array.");
  }
  if (errors.length) {
    throw new Error(`${fileLabel} validation failed:\n  - ${errors.join("\n  - ")}`);
  }

  const layerIds = new Set(data.layers.map((l) => l.id));
  const nodeById = new Map();

  for (const n of data.nodes) {
    if (!n.id || !n.label || !n.path) {
      errors.push(`Node ${JSON.stringify(n.id || n.label)} is missing 'id', 'label', or 'path'.`);
    }
    if (!layerIds.has(n.layer)) {
      errors.push(`Node '${n.id}' references unknown layer '${n.layer}'.`);
    }
    if (
      typeof n.x !== "number" ||
      typeof n.y !== "number" ||
      typeof n.w !== "number" ||
      typeof n.h !== "number"
    ) {
      errors.push(`Node '${n.id}' is missing numeric x, y, w, h coordinates.`);
    } else if (n.x < 195) {
      warnings.push(
        `Node '${n.id}' has x=${n.x} (< 200), which may overlap left layer headers (x: 14..190).`
      );
    }
    nodeById.set(n.id, n);
  }

  // Check bounding-box overlap between nodes
  const nodes = data.nodes;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const overlapX = a.x < b.x + b.w && a.x + a.w > b.x;
      const overlapY = a.y < b.y + b.h && a.y + a.h > b.y;
      if (overlapX && overlapY) {
        errors.push(`Nodes '${a.id}' and '${b.id}' overlap on the SVG canvas.`);
      }
    }
  }

  const edgeIds = new Set();
  for (const e of data.edges) {
    if (!nodeById.has(e.from)) errors.push(`Edge '${e.id}' has unknown 'from' node '${e.from}'.`);
    if (!nodeById.has(e.to)) errors.push(`Edge '${e.id}' has unknown 'to' node '${e.to}'.`);
    edgeIds.add(e.id);
  }

  for (const st of data.walkthrough) {
    if (!Number.isInteger(st.step) || st.step < 1) {
      errors.push(`Step '${st.step}' must be an integer >= 1.`);
    }
    if (!nodeById.has(st.focusNode)) {
      errors.push(`Step ${st.step} has unknown focusNode '${st.focusNode}'.`);
    }
    for (const nid of st.activeNodes || []) {
      if (!nodeById.has(nid)) {
        errors.push(`Step ${st.step} activeNodes references unknown node '${nid}'.`);
      }
    }
    for (const eid of st.activeEdges || []) {
      if (!edgeIds.has(eid)) {
        errors.push(`Step ${st.step} activeEdges references unknown edge '${eid}'.`);
      }
    }
    if (!st.title || !st.summary) {
      errors.push(`Step ${st.step} is missing 'title' or 'summary'.`);
    }
  }

  if (warnings.length) {
    for (const w of warnings) console.warn(`⚠️  ${w}`);
  }
  if (errors.length) {
    throw new Error(`${fileLabel} validation failed:\n  - ${errors.join("\n  - ")}`);
  }
  console.log(
    `✅ Validated ${fileLabel}: ${data.layers.length} layers, ${data.nodes.length} nodes, ${data.edges.length} edges, ${data.walkthrough.length} walkthrough steps (zero overlaps).`
  );
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    process.stdout.write(USAGE_TEXT);
    return;
  }
  if (opts.checkPrereqs) {
    checkPrereqsReport();
    return;
  }

  const templateHtml = resolveTemplatePath();
  if (!fs.existsSync(templateHtml)) {
    throw new Error(`Viewer template not found: ${templateHtml}`);
  }
  const dataFile = resolveDataFile(opts);

  if (!dataFile) {
    throw new Error(
      "Missing --data <path/to/data.js>. Pass --data <path/to/data.js> (or --help for usage)."
    );
  }
  if (!fs.existsSync(dataFile)) {
    throw new Error(`Data file not found: ${dataFile}`);
  }

  const windowObj = Object.create(null);
  const sandbox = Object.assign(Object.create(null), { window: windowObj });
  vm.runInNewContext(fs.readFileSync(dataFile, "utf8"), sandbox, { timeout: 2000 });
  const data = windowObj.WALKTHROUGH_DATA || windowObj.ADK_DATA;
  validateWalkthroughData(data, path.basename(dataFile));

  const outDir = opts.outDir || path.dirname(dataFile);
  fs.mkdirSync(outDir, { recursive: true });

  const targetHtml = path.join(outDir, "index.html");
  if (path.resolve(templateHtml) !== path.resolve(targetHtml)) {
    fs.copyFileSync(templateHtml, targetHtml);
  }
  const targetDataJs = path.join(outDir, "data.js");
  if (path.resolve(dataFile) !== path.resolve(targetDataJs)) {
    fs.copyFileSync(dataFile, targetDataJs);
  }

  console.log(`🌐 Website ready at: ${targetHtml}`);

  if (opts.open) {
    openTarget(targetHtml);
  }
}

export {
  detectPythonCmd,
  hasCmd,
  hasSupportedNodeVersion,
  openTarget,
  parseArgs,
  resolveDataFile,
  resolveTemplatePath,
  validateWalkthroughData,
};

function isExecutedDirectly(argv1 = process.argv[1], metaFilename = import.meta.filename) {
  if (!argv1) return false;
  try {
    return fs.realpathSync(argv1) === fs.realpathSync(metaFilename);
  } catch {
    return path.resolve(argv1) === path.resolve(metaFilename);
  }
}

if (isExecutedDirectly()) {
  main().catch((err) => {
    console.error("❌ Build failed:", err.message);
    process.exit(1);
  });
}
