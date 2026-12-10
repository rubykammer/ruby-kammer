import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Fonts for generated images (Open Graph image, favicon): Lato for UI text and
// Unbounded for the wordmark and headlines. ImageResponse can't read woff2, so we load
// the .woff files from @fontsource.
const lato = join(process.cwd(), "node_modules/@fontsource/lato/files");
const unbounded = join(process.cwd(), "node_modules/@fontsource/unbounded/files");

// Cached so the files are read once at build time and the images can be
// prerendered. Cached values must be serialisable, so we cache base64 text.
async function readFontsBase64() {
  "use cache";
  const [latoRegular, latoBlack, displayMedium, displayBold] = await Promise.all([
    readFile(join(lato, "lato-latin-400-normal.woff"), "base64"),
    readFile(join(lato, "lato-latin-900-normal.woff"), "base64"),
    readFile(join(unbounded, "unbounded-latin-500-normal.woff"), "base64"),
    readFile(join(unbounded, "unbounded-latin-700-normal.woff"), "base64"),
  ]);
  return { latoRegular, latoBlack, displayMedium, displayBold };
}

function toArrayBuffer(b64: string): ArrayBuffer {
  const buf = Buffer.from(b64, "base64");
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
}

export async function ogFonts() {
  const f = await readFontsBase64();
  return [
    { name: "Lato", data: toArrayBuffer(f.latoRegular), weight: 400 as const, style: "normal" as const },
    { name: "Lato", data: toArrayBuffer(f.latoBlack), weight: 900 as const, style: "normal" as const },
    { name: "Unbounded", data: toArrayBuffer(f.displayMedium), weight: 500 as const, style: "normal" as const },
    { name: "Unbounded", data: toArrayBuffer(f.displayBold), weight: 700 as const, style: "normal" as const },
  ];
}
