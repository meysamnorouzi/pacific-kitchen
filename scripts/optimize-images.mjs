import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public");
const PHOTO_MAX = { width: 1920, height: 2560 };
const JPEG_QUALITY = 80;

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function rel(file) {
  return path.relative(ROOT, file).replaceAll("\\", "/");
}

function kb(n) {
  return `${(n / 1024).toFixed(1)}KB`;
}

async function writeIfSmaller(dest, buffer, originalSize, force = false) {
  if (!force && buffer.length >= originalSize * 0.98) {
    return { wrote: false, size: originalSize };
  }
  fs.writeFileSync(dest, buffer);
  return { wrote: true, size: buffer.length };
}

function pipeline(input) {
  return sharp(input, { failOn: "none" }).rotate();
}

async function encodePhotoJpeg(input) {
  return pipeline(input)
    .resize({
      width: PHOTO_MAX.width,
      height: PHOTO_MAX.height,
      fit: "inside",
      withoutEnlargement: true,
    })
    .jpeg({
      quality: JPEG_QUALITY,
      progressive: true,
      mozjpeg: true,
      chromaSubsampling: "4:2:0",
    })
    .toBuffer();
}

async function encodeWebp(input, { width, height, quality }) {
  return pipeline(input)
    .resize({
      width,
      height,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality, effort: 6 })
    .toBuffer();
}

async function encodePng(input, { width, height, palette = true }) {
  return pipeline(input)
    .resize({
      width,
      height,
      fit: "inside",
      withoutEnlargement: true,
    })
    .png({
      compressionLevel: 9,
      effort: 10,
      palette,
      quality: 90,
    })
    .toBuffer();
}

const results = [];

async function optimize() {
  const files = walk(ROOT).filter((file) =>
    /\.(jpe?g|png|webp)$/i.test(file),
  );

  for (const file of files) {
    const key = rel(file);
    const originalSize = fs.statSync(file).size;
    const ext = path.extname(file).toLowerCase();
    const bytes = fs.readFileSync(file);
    const meta = await sharp(bytes, { failOn: "none" }).metadata();

    try {
      if (key === "brand/logo-mark.png") {
        const buffer = await encodePng(bytes, { width: 192, height: 192 });
        const out = await writeIfSmaller(file, buffer, originalSize, true);
        results.push({ key, action: "png-resize-192", from: originalSize, to: out.size });
        continue;
      }

      if (key === "brand/logo-full.png") {
        const buffer = await encodePng(bytes, { width: 800, height: 800 });
        const out = await writeIfSmaller(file, buffer, originalSize, true);
        results.push({ key, action: "png-resize-800", from: originalSize, to: out.size });
        continue;
      }

      if (key === "brand/og-card.png") {
        const buffer = await sharp(bytes)
          .rotate()
          .resize(1200, 630, {
            fit: "contain",
            background: { r: 8, g: 8, b: 7, alpha: 1 },
          })
          .flatten({ background: { r: 8, g: 8, b: 7 } })
          .jpeg({ quality: 82, progressive: true, mozjpeg: true })
          .toBuffer();
        const dest = path.join(ROOT, "brand", "og-card.jpg");
        fs.writeFileSync(dest, buffer);
        fs.unlinkSync(file);
        results.push({
          key: "brand/og-card.jpg",
          action: "og-jpeg-1200x630",
          from: originalSize,
          to: buffer.length,
        });
        continue;
      }

      if (key === "brand/favicon-512.png") {
        const buffer = await encodePng(bytes, { width: 512, height: 512 });
        const out = await writeIfSmaller(file, buffer, originalSize, true);
        results.push({ key, action: "png-compress", from: originalSize, to: out.size });
        continue;
      }

      if (
        ["brand/icon-192.png", "brand/icon-48.png", "favicon.png", "apple-touch-icon.png"].includes(
          key,
        )
      ) {
        const buffer = await encodePng(bytes, {
          width: meta.width,
          height: meta.height,
        });
        const out = await writeIfSmaller(file, buffer, originalSize);
        results.push({
          key,
          action: out.wrote ? "png-compress" : "keep",
          from: originalSize,
          to: out.size,
        });
        continue;
      }

      if (key === "brand/marble-tile.jpg") {
        const buffer = await encodeWebp(bytes, { width: 768, height: 768, quality: 70 });
        const dest = path.join(ROOT, "brand", "marble-tile.webp");
        fs.writeFileSync(dest, buffer);
        fs.unlinkSync(file);
        results.push({
          key: "brand/marble-tile.webp",
          action: "webp-tile",
          from: originalSize,
          to: buffer.length,
        });
        continue;
      }

      if (key === "brand/marble-banner.jpg") {
        const buffer = await encodeWebp(bytes, { width: 1920, height: 1080, quality: 72 });
        const dest = path.join(ROOT, "brand", "marble-banner.webp");
        fs.writeFileSync(dest, buffer);
        fs.unlinkSync(file);
        results.push({
          key: "brand/marble-banner.webp",
          action: "webp-banner",
          from: originalSize,
          to: buffer.length,
        });
        continue;
      }

      if (ext === ".png" && !meta.hasAlpha) {
        const buffer = await encodePhotoJpeg(bytes);
        const dest = file.replace(/\.png$/i, ".jpg");
        fs.writeFileSync(dest, buffer);
        fs.unlinkSync(file);
        results.push({ key: rel(dest), action: "png-to-jpg", from: originalSize, to: buffer.length });
        continue;
      }

      if (ext === ".jpg" || ext === ".jpeg") {
        const buffer = await encodePhotoJpeg(bytes);
        const out = await writeIfSmaller(file, buffer, originalSize);
        results.push({
          key,
          action: out.wrote ? "recompress" : "keep",
          from: originalSize,
          to: out.size,
        });
        continue;
      }

      results.push({ key, action: "skip", from: originalSize, to: originalSize });
    } catch (error) {
      results.push({
        key,
        action: `ERROR ${error.message}`,
        from: originalSize,
        to: originalSize,
      });
    }
  }

  const from = results.reduce((sum, row) => sum + row.from, 0);
  const to = results.reduce((sum, row) => sum + row.to, 0);

  console.table(
    results.map((row) => ({
      file: row.key,
      action: row.action,
      before: kb(row.from),
      after: kb(row.to),
      saved: `${Math.round((1 - row.to / row.from) * 100)}%`,
    })),
  );
  console.log(
    `TOTAL  ${kb(from)}  ->  ${kb(to)}  (${Math.round((1 - to / from) * 100)}% smaller)`,
  );
}

await optimize();
