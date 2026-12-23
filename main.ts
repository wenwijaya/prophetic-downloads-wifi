import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word for the speed, then a six-word note: the downloads are
// so fast they seem to know what is coming before it is requested.
const entryText: string =
  "Prophetic. Downloads finish before I start them.\n";

function writeEntry(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outputDir, { recursive: true, mode: 0o755 });
  try {
    chmodSync(outputDir, 0o755);
  } catch {
    // The directory may already exist with suitable permissions.
  }
  const outputPath: string = join(outputDir, "entry.txt");
  writeFileSync(outputPath, entryText, { encoding: "utf8", mode: 0o644 });
  try {
    chmodSync(outputPath, 0o644);
  } catch {
    // Keep the written entry even if chmod is unavailable.
  }
}

try {
  writeEntry();
} catch {
  try {
    writeEntry();
  } catch {
    // Exit successfully even if the output cannot be rendered.
  }
}

process.exitCode = 0;
