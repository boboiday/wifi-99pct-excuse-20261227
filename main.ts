// The router gets exactly one line to explain the 99% drop; it lands in /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You left me blinking behind the TV, updated my firmware once in 2019, and want 100%? I retired at 99%.";

if (line.length > 180) {
  throw new Error(
    `Excuse overruns the budget at ${line.length} chars; keep the router's farewell within 180.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
