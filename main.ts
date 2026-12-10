// "Your session has expired, please log in again" — rewritten as funny and
// as painful as possible. One line, at most 199 characters. The sting is
// the hour-long form, and the punch lands on the last three words.
import { mkdirSync, writeFileSync } from "node:fs";

function buildLine(): string {
  const notice = "Your session has expired.";
  const loss =
    "The form you spent an hour on has evaporated";
  const twist = "please log in again and enjoy doing it twice.";
  return `${notice} ${loss} — ${twist}`;
}

const line = buildLine();
const chars = Array.from(line).length;
if (chars < 1 || chars > 199) {
  throw new Error(`line is ${chars} chars, must be 1-199`);
}
if (line.split("\n").length !== 1) {
  throw new Error("line must be a single line");
}
if (!line.toLowerCase().includes("session has expired")) {
  throw new Error("line must rewrite the expired-session notice");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
