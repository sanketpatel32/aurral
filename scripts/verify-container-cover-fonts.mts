import assert from "node:assert/strict";
import sharp from "sharp";
import { renderPlaylistCover } from "../backend/services/playlistCoverTemplates.ts";

const cases = [
  { name: "Japanese", title: "\u97F3\u697D", minimumWidth: 280 },
  { name: "Korean", title: "\uD55C\uAD6D\uC5B4", minimumWidth: 410 },
  { name: "Chinese", title: "\u6C49\u8BED", minimumWidth: 280 },
];

async function lightInkWidth(cover: Buffer) {
  const { data, info } = await sharp(cover).raw().toBuffer({ resolveWithObject: true });
  let minX = info.width;
  let maxX = -1;
  for (let y = 300; y < 700; y++) {
    for (let x = 250; x < 750; x++) {
      const offset = (y * info.width + x) * info.channels;
      const red = data[offset] ?? 0;
      const green = data[offset + 1] ?? 0;
      const blue = data[offset + 2] ?? 0;
      if (red > 230 && green > 170 && blue > 165 && red - green < 90) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
      }
    }
  }
  return maxX >= minX ? maxX - minX + 1 : 0;
}

for (const { name, title, minimumWidth } of cases) {
  const cover = await renderPlaylistCover({ title, layout: "plain", color: 0 });
  const metadata = await sharp(cover).metadata();
  assert.equal(metadata.format, "webp");
  assert.equal(metadata.width, 1000);
  assert.equal(metadata.height, 1000);
  const width = await lightInkWidth(cover);
  assert.ok(
    width >= minimumWidth,
    `${name} title rendered ${width}px wide; expected at least ${minimumWidth}px with CJK fallback glyphs`,
  );
}

console.log("CJK playlist cover font verification passed");
