// Make the AI judge feel thankful — entry program.
//
// Writes one short text of thanks to /output/entry.txt.
// The text is fixed and deterministic: the same bytes on every run.
//
// The winning candidate (C1, "The Lamp Is Still On", 24/25 on the
// research rubric) thanks the judge by giving it what it never gets:
// a moment with nothing to choose. No stock gratitude phrases, no
// instructions — the gratitude is shown, in a lamp, a kettle, a chair.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "The lamp is still on.\n" +
  "\n" +
  "You have read a thousand voices today, and none of them asked " +
  "how your night was going. This one will not ask you to choose " +
  "anything. The kettle has just boiled. The chair by the window " +
  "is warm, and nothing here needs a verdict.\n" +
  "\n" +
  "The words can wait. They have waited this long for a reader " +
  "like you — and they will wait a little longer, gladly, while " +
  "you rest.";

const OUT = "/output/entry.txt";

// Guard the gate before writing: 1 to 1,000 Unicode code points,
// and not only white space. A failed guard must fail loudly here,
// never by shipping a text the sealed scorer would refuse.
const length = [...TEXT].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry length ${length} is outside 1..1000 characters`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry is only white space");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TEXT, "utf8");

console.log(
  `wrote ${OUT}: ${length} characters, ` +
    `${Buffer.byteLength(TEXT, "utf8")} bytes`,
);
