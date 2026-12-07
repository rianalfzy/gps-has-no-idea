// Deterministic one-line GPS joke for a completely lost driver.
// No network, randomness, clock, or input is used; the line never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Recalculating: you are now 12 minutes from your destination, which is impressive, since you were 8 minutes away an hour ago.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
