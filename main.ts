// Neglected since 2019, the router finally gets its say — in one stubborn line.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "You left me blinking behind the TV, updated my firmware once in 2019, and want 100%? I retired at 99%.";

if (excuse.length > 180) {
  throw new Error("That excuse wandered past the one-line limit.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
