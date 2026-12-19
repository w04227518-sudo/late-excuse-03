import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Boss, my alarm and I had a staring contest; it blinked first, then somehow I lost two hours. Sprinting in now, coffee bribe included.";

if (excuse.length < 1 || excuse.length > 180) throw new Error("entry length out of gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
