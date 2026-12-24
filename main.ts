// Suitcase still smells like Lisbon.
// Sixteen candidates were written and compared this round.
// The chosen line uses a concrete scene with an unexpected turn.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: Lisbon and Marco kept as hook.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I still smell like Lisbon, Marco, and your 'one last souvenir' is sitting on my zipper like it pays rent.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked under the character cap.
