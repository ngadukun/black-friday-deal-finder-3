// DealDiver hand-in program (Node 22, standard library only).
//
// The site lives in app/ next to this file: plain static files a browser
// opens directly, no build step, no network at run time. This program's
// only job is to hand it in: copy app/ and screenshots/ into the output
// directory and write dossier.json there, using the kit's vendored
// makefun-frontend library. vendor/makefun-frontend.ts must stay exactly
// as the kit shipped it — the scorer rebuilds the dossier with its own
// copy and requires a byte-for-byte match.
//
// Deterministic by construction: it reads files and writes bytes. No
// network, no random numbers, no clock, no environment input other than
// MAKEFUN_OUTPUT_DIR (which only picks the output directory).
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The repository root is the directory holding this file.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));

// Inside the grader /output is the hand-in directory; outside it,
// MAKEFUN_OUTPUT_DIR stands in for /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function handIn() {
  mkdirSync(outputDir, { recursive: true });

  // The whole site, as-is.
  cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });

  // The screenshots, if the repository has any yet.
  const shotsDir = join(repoRoot, "screenshots");
  mkdirSync(join(outputDir, "screenshots"), { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
  }

  // The dossier the judge reads: the scorer's own caps, so anything this
  // call refuses is something the scorer would refuse too (more than 4
  // screenshots, one over 256 KiB, app/ over 993 entries or 16 MiB).
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outputDir, "dossier.json"), dossier);
}

handIn();
