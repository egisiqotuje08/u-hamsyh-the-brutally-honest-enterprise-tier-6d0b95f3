// Entry for The Brutally Honest Enterprise Tier (u-hamsyh-the-brutally-honest-enterprise-tier-6d0b95f3).
// Beats: Outage exposure measured → risk converted into willingness to pay → worse response time sold for half the feared loss.
// Concrete anchors: one hour; four-hour SLA; half that number
// Edge over the field: It uses operational risk as the hidden pricing input, a distinct mechanism absent from the current field.
// The program writes the entry text to /output/entry.txt exactly as judged.
import * as fs from "node:fs";

const outDir: string = "/output";
const outFile: string = `${outDir}/entry.txt`;
const partA: string = "Enterprise pricing is hidden until Sales learns";
const partB: string = " what one hour of downtime costs you, then sell";
const partC: string = "s a four-hour SLA for exactly half that number.";
const entryText: string = partA + partB + partC;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, entryText, { encoding: "utf8" });
