import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Lato for generated images (Open Graph image, favicon). ImageResponse can't
// read woff2, so we load the .woff files from @fontsource/lato.
const dir = join(process.cwd(), "node_modules/@fontsource/lato/files");

// Cached so the files are read once at build time and the images can be
// prerendered. Cached values must be serialisable, so we cache base64 text.
async function readFontsBase64() {
  "use cache";
  const [regular, black] = await Promise.all([
    readFile(join(dir, "lato-latin-400-normal.woff"), "base64"),
    readFile(join(dir, "lato-latin-900-normal.woff"), "base64"),
  ]);
  return { regular, black };
}

function toArrayBuffer(b64: string): ArrayBuffer {
  const buf = Buffer.from(b64, "base64");
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
}

export async function latoFonts() {
  const { regular, black } = await readFontsBase64();
  return [
    { name: "Lato", data: toArrayBuffer(regular), weight: 400 as const, style: "normal" as const },
    { name: "Lato", data: toArrayBuffer(black), weight: 900 as const, style: "normal" as const },
  ];
}
