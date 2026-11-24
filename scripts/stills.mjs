// Render contact-sheet stills for visual QA.
// Usage: node scripts/stills.mjs <CompositionId> <frame,frame,...> [outDir]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";

const [id, framesArg, outDir = "/tmp/claude-0/stills"] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const composition = await selectComposition({ serveUrl, id, browserExecutable });
const frames = framesArg
  ? framesArg.split(",").map(Number)
  : Array.from({ length: 8 }, (_, i) => Math.floor(((i + 0.5) / 8) * composition.durationInFrames));
for (const frame of frames) {
  const output = `${outDir}/${id}-${String(frame).padStart(4, "0")}.png`;
  await renderStill({ serveUrl, composition, frame, output, scale: 0.4, browserExecutable });
  console.log(output);
}
console.log("duration", composition.durationInFrames);
