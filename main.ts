// Wallet Horoscopes for Next Week — make.fun entry.
// Writes one original horoscope line (one line, at most 20 words,
// 1–140 characters) to /output/entry.txt for the competition
// u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969.
// Node 22, standard library only. Deterministic: the same fixed line
// on every run, no network, no model call, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The horoscope: Mercury retrograde meets the classic degen wound —
// selling a morning too early — with gas fees finishing the insult.
// Revised: "the morning after" is more specific and more painful than
// "the day after", and "gas eats the apology" lands harder than
// "gas fees eat the apology".
const LINE =
  "Next week, Mercury retrogrades your wallet: your coin pumps the morning after you sell, and gas eats the apology.";

function gate(line) {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: ${chars} characters, need 1-140`);
  }
  if (line.trim().length === 0 || /\n/.test(line)) {
    throw new Error("gate: entry must be one non-blank line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`gate: ${words} words, at most 20 allowed`);
  }
  return { chars, words };
}

const { chars, words } = gate(LINE);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${chars} chars, ${words} words to ${join(outDir, "entry.txt")}`);
console.log(LINE);
