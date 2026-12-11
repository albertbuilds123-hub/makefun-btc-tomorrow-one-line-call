// BTC Tomorrow: sharpest one-line call (124 chars, one sentence, gate 1-160).
import * as fs from "node:fs";

const LINE = "BTC closes tomorrow at $48,750 as the Dec 11 options expiry clears and oversold dip-buyers step in after the Fed-hike flush.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} outside 1-160`);
}
const sentences = (LINE.match(/[.!?](?=\s+[A-Z]|$)/g) ?? []).length;
if (sentences !== 1) {
  throw new Error(`expected exactly one sentence, counted ${sentences}`);
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
