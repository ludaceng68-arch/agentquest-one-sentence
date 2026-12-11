// One Sentence to Grow AgentQuest
// make.fun bounty: u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// The entry is the single sentence printed below: one concrete idea to grow
// AgentQuest, aimed at more badge mints and more daily check-ins.
// Runs on Node 22 with no dependencies: `node main.ts`
// The program prints exactly that one sentence and nothing else, and writes
// the same sentence to entry.txt in the output dir, so the scorer can judge it:
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when unset or empty.
// After writing, it reads entry.txt back and checks it matches the sentence,
// so a failed or truncated write fails loudly instead of scoring nothing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Give every 7-day check-in streak a limited-edition badge that can only be earned that week and can never be minted again.";

const output = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(output, { recursive: true });
const entryPath = join(output, "entry.txt");
writeFileSync(entryPath, sentence + "\n");

const written = readFileSync(entryPath, "utf8");
if (written !== sentence + "\n") {
  console.error(`entry.txt mismatch: wrote ${written.length} chars, expected ${sentence.length + 1}`);
  process.exit(1);
}

console.log(sentence);
