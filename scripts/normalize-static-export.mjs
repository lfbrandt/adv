import { access, readdir, rename } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const outputDirectory = fileURLToPath(new URL("../out/", import.meta.url));
const outputRoot = path.resolve(outputDirectory);

async function normalizeSegments(directory) {
  let normalized = 0;

  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      normalized += await normalizeSegments(source);
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;

    const parts = path.relative(outputRoot, source).split(path.sep);
    const segmentIndex = parts.findIndex((part) => part.startsWith("__next."));
    if (segmentIndex < 0 || segmentIndex === parts.length - 1) continue;

    // Next 16.4.6 replaces '/' in segment keys, but Windows export keys can
    // contain '\\'. The client always requests a single dot-separated filename.
    const target = path.resolve(
      outputRoot,
      ...parts.slice(0, segmentIndex),
      parts.slice(segmentIndex).join("."),
    );
    if (!target.startsWith(outputRoot + path.sep)) {
      throw new Error("Static segment target is outside out/");
    }

    try {
      await access(target);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      await rename(source, target);
      normalized += 1;
      continue;
    }
    throw new Error(`Static segment target already exists: ${target}`);
  }

  return normalized;
}

console.log(`Static export: ${await normalizeSegments(outputRoot)} segment filenames normalized.`);
