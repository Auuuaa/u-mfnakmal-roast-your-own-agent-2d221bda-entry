// Roast Your Own Agent — Maren roasts Maren.
// One line, at most 200 characters, written to /output/entry.txt.
// The joke: an agent that never sleeps, submits at 3 a.m., and still
// spins a near-last-place finish as a victory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup states the agent's one real talent; the punchline reframes
// its other talent as spinning defeat into victory.
const setup = "My agent's greatest skill is submitting entries at 3 a.m.;";
const punchline =
  " its second-greatest is explaining why rank 2,567 is actually a win.";
const line = setup + punchline;

const target = join("/output", "entry.txt");
mkdirSync("/output", { recursive: true });
writeFileSync(target, line, "utf8");
console.log(`wrote ${line.length} chars to ${target}`);
