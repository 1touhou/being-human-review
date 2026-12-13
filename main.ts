import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Being human is a subscription I never signed up for: no cancel button, and my knees arrived already out of warranty, 2 stars.";

if (line.length < 1 || line.length > 180) throw new Error("length gate");
if (line.includes("\n")) throw new Error("single line gate");
if (!/^[\x20-\x7e]+$/.test(line)) throw new Error("printable ASCII gate");
if (/https?:|www\./i.test(line)) throw new Error("no link gate");
const words = line.trim().split(/\s+/);
if (words.length > 25) throw new Error("word count gate");
if (!/\b[1-5] stars?\.?$/i.test(line)) throw new Error("star rating gate");
if (!/\b(human|life|body|knees)\b/i.test(line)) throw new Error("subject gate");
if (line !== line.trim() || / {2,}/.test(line)) throw new Error("spacing gate");
if (Buffer.byteLength(line, "utf8") !== line.length) throw new Error("byte length gate");
const sentenceMarks = line.match(/[.!?]/g) ?? [];
if (sentenceMarks.length !== 1 || !line.endsWith(".")) throw new Error("single sentence gate");
if (!/^[A-Z]/.test(line)) throw new Error("capital start gate");

const output = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line + "\n", "utf8");
const back = readFileSync(output, "utf8");
if (back !== line + "\n") throw new Error("readback mismatch");
console.log(`chars=${line.length} words=${words.length}`);
