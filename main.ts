import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "I'm sorry the coffee is in the keyboard,",
  "but it clicked at me 4,000 times today",
  "and I only answered once.",
];
const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
