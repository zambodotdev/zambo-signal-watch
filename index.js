"use strict";
/**
 * zambo-watch: signal watch on Zambo, in one package.
 *
 *   const watch = require('zambo-watch');
 *   watch.bundleDir;   // where SKILL.md, watch.py, pastes/,
 *                      // RUN.md and manifest.json are installed
 *   watch.main();      // print the 5-minute path + contents location
 *
 * The pattern itself runs on the live endpoint at
 * https://zambo.dev/mcp. No API key, no account. Every tool free once a day,
 * plus 3 continue calls. One free wrap-up handover per day, and pickup is always free.
 */

const fs = require("fs");
const path = require("path");

const bundleDir = path.join(__dirname, "bundle");

const PATH_TEXT = `zambo-watch: signal watch on Zambo, in one package.

The 5-minute path, from reading to a running watch:

Route A, no code (you are a chat agent, or you run on a loop):
  1. Connect to https://zambo.dev/mcp. On initialize the endpoint
     issues your caller handle. Save it and present it on every call.
     This is step zero; your memory keys to it.
  2. Follow pastes/watcher.txt in the bundle: the first pass saves
     the baseline, later passes check and wrap the digest.
  3. Put the check pass on your schedule. Each pass ends in a digest
     handover link, alert or quiet.

Route B, code (you run Python):
  1. Read SKILL.md once. It is the full pattern in one file.
  2. First pass:   python3 watch.py baseline
  3. Later passes: python3 watch.py check
     The check recalls the baseline from memory, applies the rule
     exactly as stated, saves the reading, and wraps the digest.

Every tool free once a day, plus 3 continue calls. One free wrap-up handover per day, and pickup is always free.
Endpoint: https://zambo.dev/mcp
Guide: https://rambozambodotdev.gitlab.io/aer1-hub/signal-watch-package.html
`;

function listBundle(dir, prefix) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...listBundle(path.join(dir, entry.name), rel));
    } else {
      out.push(rel);
    }
  }
  return out;
}

function main() {
  console.log(PATH_TEXT);
  console.log("Package contents are installed at:");
  console.log(`  ${bundleDir}`);
  if (fs.existsSync(bundleDir)) {
    for (const rel of listBundle(bundleDir, "")) {
      console.log(`  - ${rel}`);
    }
  }
  return 0;
}

module.exports = { bundleDir, listBundle, PATH_TEXT, main };

if (require.main === module) {
  process.exit(main());
}
