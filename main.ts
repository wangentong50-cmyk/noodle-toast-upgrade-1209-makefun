// One Instant Noodle Pack, One Genius Upgrade — make.fun entry.
// Angle: toast the dry block itself for a nutty base, a different move
// from yesterday's chili-crisp and egg-yolk upgrade, then brighten it.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const upgrade =
  "Toast the dry noodle block in sesame oil until nutty, then simmer in its seasoning with frozen peas and finish with black vinegar and scallion greens.";

// Gate from the kit rules: UTF-8 text of 1 to 180 characters.
if (upgrade.length < 1 || upgrade.length > 180) {
  throw new Error(`noodle upgrade is ${upgrade.length} chars, outside 1-180`);
}
if (upgrade.includes("\n") || upgrade.trim() !== upgrade) {
  throw new Error("noodle upgrade must be one trimmed line");
}
console.log(`Gate check passed: ${upgrade.length} chars.`);

// Structure: toast, simmer, finish — three moves in one sentence.
const moves = ["Toast the dry noodle block", "simmer", "finish with black vinegar"];
if (moves.some((move) => !upgrade.includes(move))) {
  throw new Error("noodle upgrade lost one of its three moves");
}
console.log("Structure check passed: toast, simmer, finish.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", upgrade, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(upgrade);
