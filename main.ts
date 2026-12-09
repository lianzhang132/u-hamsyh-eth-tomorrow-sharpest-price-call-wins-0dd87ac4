import { mkdirSync, writeFileSync } from "node:fs";

// ETH Tomorrow: Sharpest Price Call Wins — make.fun bounty.
// The program writes exactly one line (at most 240 characters) to
// /output/entry.txt and prints the same line to stdout.
// Price context, 2026-12-09 ~09:00 CST: ETH ~$1,434, 24h range
// $1,406-$1,467, down ~13% over 7 days, bearish trend.
const line =
  "ETH taps $1,400 tomorrow and bounces — down 13% this week from $1,434, the round number holds; a daily close above $1,467 kills the call and I'm wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
process.stdout.write(line);
