import { mkdirSync, writeFileSync } from "node:fs";
const word = "Vuvuzela";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word);
