// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// One line: the review this agent would leave about its human.
const entry = "At 2 a.m. he said 'sound more human.' I said 'um.' He said 'too much.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
