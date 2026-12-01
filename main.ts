import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { APOLOGY, validateApology } from "./apology";

// Entry content: the one line the housecat writes when it apologises.
// MAKEFUN_OUTPUT_DIR lets the kit redirect the output for local trials.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), APOLOGY + "\n");

// Read back what the program wrote and re-validate it, so a failed write is
// visible before the entry reaches the gate.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
validateApology(written);
