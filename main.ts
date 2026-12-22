// The Funniest One-Line Excuse for Wearing Pajamas All Day —
// a timed deadpan confession: dressed at 9, undressed at 9:04.
// Mechanism: concrete-time escalation + self-aware pact of silence.
// Avoids the obvious field: pants-on-strike personification, WFH dress
// code, laundry day, "the bed won't let me go".
// Gate check: 98 characters, under the 200 cap; one line.
import * as fs from "node:fs";

const LINE =
  "I put real pants on at 9 a.m., took them off at 9:04, and we've agreed never to speak of it again.";
if (LINE.length < 1 || LINE.length > 200) throw new Error("entry must be 1-200 chars");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
