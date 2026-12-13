import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const burden =
  "★★☆☆☆ I carried 312 cheese wheels, 9 anvils and his wedding ring up Mount Cinder.";
const verdict = "At the summit he ate one cheese. I kept the ring.";
const review = burden + " " + verdict;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
