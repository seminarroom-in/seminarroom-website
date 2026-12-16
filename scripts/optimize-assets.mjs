import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public");

function extractEmbedded(svgPath) {
  const text = fs.readFileSync(svgPath, "utf8");
  const match = text.match(/data:image\/(png|jpeg|jpg);base64,([A-Za-z0-9+/=\s]+)/i);
  if (!match) return null;
  const format = match[1].toLowerCase() === "png" ? "png" : "jpeg";
  const b64 = match[2].replace(/\s+/g, "");
  return { format, buffer: Buffer.from(b64, "base64") };
}

async function toWebp(inputBufferOrPath, outPath, width) {
  let pipeline = sharp(inputBufferOrPath);
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  await pipeline.webp({ quality: 78 }).toFile(outPath);
}

async function processDir(relDir, { width, keepSvgVectors = [] } = {}) {
  const dir = path.join(root, relDir);
  if (!fs.existsSync(dir)) return;
  for (const file of fs.readdirSync(dir)) {
    const full = path.join(dir, file);
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file, ext);

    if (keepSvgVectors.includes(file)) continue;

    if (ext === ".svg") {
      const embedded = extractEmbedded(full);
      if (!embedded) {
        // likely true vector — keep
        continue;
      }
      const webpOut = path.join(dir, `${base}.webp`);
      await toWebp(embedded.buffer, webpOut, width);
      fs.unlinkSync(full);
      console.log(`extracted ${relDir}/${file} -> ${base}.webp`);
    } else if (ext === ".png" || ext === ".jpg" || ext === ".jpeg") {
      const webpOut = path.join(dir, `${base}.webp`);
      await toWebp(full, webpOut, width);
      if (path.resolve(full) !== path.resolve(webpOut)) fs.unlinkSync(full);
      console.log(`converted ${relDir}/${file} -> ${base}.webp`);
    }
  }
}

const trueVectors = {
  institutions: ["akash.svg", "rathinam.svg", "imed.svg", "isme.svg"],
  icons: fs.readdirSync(path.join(root, "icons")).filter((f) => f.endsWith(".svg")),
};

await processDir("images/hero", { width: 1920, keepSvgVectors: ["html-bg.svg", "connect-bg.svg"] });
await processDir("partners/institutions", {
  width: 480,
  keepSvgVectors: trueVectors.institutions,
});
await processDir("partners/corporate", { width: 480 });
await processDir("speakers", { width: 640 });
await processDir("programs", { width: 256 });
// icons: keep SVGs (true vectors)

console.log("done");
