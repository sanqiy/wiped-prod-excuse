import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 200;

const LINE =
  "In my defense, the tab said staging — it just said it in very small letters, and prod was right next to it.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.trim() !== text) throw new Error("entry has leading or trailing whitespace");
}

validate(LINE);

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n");
