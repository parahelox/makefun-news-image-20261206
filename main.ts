import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const PNG_IEND = Buffer.from([0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);

function verifyPngPayload(bytes: Buffer): { width: number; height: number } {
  if (bytes.length === 0 || bytes.length > MAX_BYTES) {
    throw new Error(`PNG payload out of range: ${bytes.length} bytes (max ${MAX_BYTES})`);
  }
  if (bytes.length < 45 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error("Source artwork does not begin with a valid PNG signature");
  }
  if (!bytes.subarray(bytes.length - 8).equals(PNG_IEND)) {
    throw new Error("Source artwork is missing a valid PNG IEND trailer");
  }
  const chunkType = bytes.subarray(12, 16).toString("ascii");
  if (chunkType !== "IHDR") {
    throw new Error(`Expected IHDR as first PNG chunk, got ${chunkType}`);
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width < 1 || height < 1 || width > MAX_DIMENSION || height > MAX_DIMENSION) {
    throw new Error(`PNG dimensions ${width}x${height} exceed ${MAX_DIMENSION}x${MAX_DIMENSION}`);
  }
  return { width, height };
}

function main(): void {
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(repoRoot, "entry.png");
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
  const targetPath = join(outDir, "entry.png");

  const payload = readFileSync(sourcePath);
  const { width, height } = verifyPngPayload(payload);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(targetPath, payload);

  process.stdout.write(
    `Wrote ${targetPath} (${width}x${height}, ${payload.length} bytes)\n`,
  );
}

main();
