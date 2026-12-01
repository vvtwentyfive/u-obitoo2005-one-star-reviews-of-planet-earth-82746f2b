import { writeFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "1 star: 71% water I can't drink, the rest shakes and erupts, and the life-giving sun gives me cancer.", "utf8");
