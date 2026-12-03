// SPDX-License-Identifier: MIT
// The End Is Nigh: Funniest Doomsday Prediction
// Writes one funny single-line doomsday prediction to /output/entry.txt.
// Deterministic, stdlib-only, no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "The world ends on 15 April 2031, when the universe files its taxes, discovers it owes itself everything, and declares bankruptcy.";

// 15 April is tax day: the day fits the reason — the universe's
// own paperwork is what finally kills it.
// The gate allows 1-200 characters; refuse to write anything outside it.
if (PREDICTION.length < 1 || PREDICTION.length > 200 || !PREDICTION.trim()) {
  throw new Error(`prediction is ${PREDICTION.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PREDICTION, "utf8");
