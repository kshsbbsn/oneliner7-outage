// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";

const entry = "Works On Mine (prod, tragically, is not mine)";
if (entry.length > 140) throw new Error("entry exceeds 140 characters");

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}

console.log(entry);
console.log(`${entry.length} characters`);
