import { mkdirSync, writeFileSync } from "node:fs";

// Final pass: keep the joke, add a guard so the entry can never
// drift outside the 1-180 character gate, and write exactly one line.
type Entry = { text: string; limit: number };

function buildEntry(): Entry {
  const villain = "my alarm";
  const contest = "a staring contest";
  const text =
    `Boss, ${villain} and I had ${contest}; it blinked first, ` +
    `then somehow I lost two hours. Sprinting in now, coffee bribe included.`;
  return { text, limit: 180 };
}

function validate(entry: Entry): string {
  const clean = entry.text.trim().replace(/\s+/g, " ");
  if (!clean || clean.length > entry.limit) {
    throw new Error(`entry length ${clean.length} outside 1-${entry.limit}`);
  }
  if (clean.includes("\n")) throw new Error("entry must be one line");
  return clean;
}

const finalText = validate(buildEntry());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", finalText + "\n", "utf8");
console.log(finalText);
