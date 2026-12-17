// Generates a 128x128 placeholder icon.png (no external deps).
// Usage: node scripts/gen-icon.cjs
const zlib = require("node:zlib");
const fs = require("node:fs");
const path = require("node:path");

const W = 128;
const H = 128;

// CRC32
const table = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

// RGBA pixels: dark-blue background, lighter rounded "chat" glyph area.
const raw = Buffer.alloc(H * (1 + W * 4));
let o = 0;
for (let y = 0; y < H; y++) {
  raw[o++] = 0; // filter: none
  for (let x = 0; x < W; x++) {
    const bg = [37, 55, 99]; // deep blue
    let [r, g, b] = bg;
    // simple rounded square in the middle (bubble)
    const inX = x > 28 && x < 100;
    const inY = y > 34 && y < 90;
    if (inX && inY) {
      [r, g, b] = [255, 255, 255];
      // three "dots"
      const cy = 62;
      const dots = [48, 64, 80].some((dx) => Math.hypot(x - dx, y - cy) < 5);
      if (dots) [r, g, b] = [37, 55, 99];
    }
    raw[o++] = r;
    raw[o++] = g;
    raw[o++] = b;
    raw[o++] = 255;
  }
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // color type RGBA
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", ihdr),
  chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);

const out = path.join(__dirname, "..", "icon.png");
fs.writeFileSync(out, png);
console.log("wrote", out, png.length, "bytes");
