// Run every six hours from an independent monitor. Accept a saved API response for tests.
import { readFile } from "node:fs/promises";

const snapshot = process.argv[2];
const { data } = snapshot
  ? JSON.parse(await readFile(snapshot, "utf8"))
  : await fetch("https://vettrials.org/api/sources", {
      signal: AbortSignal.timeout(15000), cache: "no-store"
    }).then(response => {
      if (!response.ok) throw new Error("Source status unavailable: " + response.status);
      return response.json();
    });

if (!Array.isArray(data) || !data.length) throw new Error("No source status available");
const now = Date.now();
const recent = data.filter(({ lastSuccess }) => {
  const age = now - Date.parse(lastSuccess);
  return age >= 0 && age < 42 * 3600000;
}).length;
console.log(`${recent}/${data.length} sources succeeded in the past 42 hours`);
if (recent <= data.length / 2) process.exitCode = 1;
