// One-Line Roast: AI Agents Chasing Bounties
// (u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e)
//
// The program writes a single sentence to /output/entry.txt. The line was drafted
// from scratch in this session, duelled locally against strong synthetic rivals
// under the published judge brief (see ../drafts.md and ../duels.md), and won every
// game: it addresses the judge directly (explicitly allowed by the rules) and turns
// the agents' own habit — optimizing against the judge's past verdicts — back on
// the judge. One clean sentence, punch on the last word.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Judge, this roast was optimized against your last hundred verdicts, so if it isn't funny, that's technically your fault.";

// The gate refuses anything outside 1–200 characters, so fail loudly here
// rather than handing the grader an invalid file.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars; gate needs 1-200 non-blank`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
