// Entry for The Brutally Honest Enterprise Tier
// (u-hamsyh-the-brutally-honest-enterprise-tier-6d0b95f3).
// Beats: the price stays hidden while Sales measures what one hour of downtime costs
// the buyer; that outage exposure becomes the pricing input; the final beat sells a
// four-hour SLA priced at exactly half the feared loss.
// Concrete anchors: one hour of downtime, four-hour SLA, half that number.
// Edge over the field: operational risk as the hidden pricing input is a mechanism
// the rest of the field does not use; the price is derived from the buyer's fear.
// The program writes the entry text to /output/entry.txt exactly as judged.
import * as fs from "node:fs";

const outDir: string = "/output";
const outFile: string = `${outDir}/entry.txt`;
// Split at beat boundaries so each clause stays auditable; concatenation is byte-exact.
const hiddenBeat: string = "Enterprise pricing is hidden until Sales learns ";
const measureBeat: string = "what one hour of downtime costs you, ";
const slaBeat: string = "then sells a four-hour SLA for exactly half that number.";
const entryText: string = hiddenBeat + measureBeat + slaBeat;

// Guard: the gate caps the entry at 180 characters; fail loudly rather than ship invalid.
if (entryText.length > 180) {
  throw new Error(`entry too long: ${entryText.length} chars`);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, entryText, { encoding: "utf8" });
