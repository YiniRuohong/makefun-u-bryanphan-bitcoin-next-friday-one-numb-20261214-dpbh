// Writes the bounty entry sentence to the file named by MAKEFUN_OUTPUT
// (default /output/entry.txt), creating parent directories as needed.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import { sentence } from "./sentence.ts";

const entry: string = sentence;

function main(): void {
  const outPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

  if (entry.length < 1 || entry.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
  }
  if (entry !== entry.trimEnd()) {
    throw new Error("sentence must not have trailing whitespace");
  }

  mkdirSync(dirname(outPath), { recursive: true });
  console.log(entry);
  writeFileSync(outPath, entry, "utf8");
  console.log(entry.length);
}

main();
