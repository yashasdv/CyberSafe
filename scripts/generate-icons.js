const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (~c) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function insideShield(nx, ny) {
  // nx, ny in [-1, 1], shield silhouette centered around (0, 0)
  if (ny < -0.58 || ny > 0.62) return false;
  if (ny < 0.05) {
    const t = (ny + 0.58) / 0.63;
    const halfW = 0.46 + 0.06 * Math.sin(t * Math.PI * 0.5);
    return Math.abs(nx) <= halfW;
  }
  const t = (ny - 0.05) / 0.57; // 0 -> 1
  const halfW = 0.52 * (1 - t * t);
  return Math.abs(nx) <= halfW;
}

function nearCheckmark(nx, ny) {
  // Two line segments forming a crisp checkmark inside shield
  const distToSeg = (px, py, x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    let u = ((px - x1) * dx + (py - y1) * dy) / lenSq;
    u = Math.max(0, Math.min(1, u));
    const cx = x1 + u * dx;
    const cy = y1 + u * dy;
    return Math.hypot(px - cx, py - cy);
  };
  return (
    distToSeg(nx, ny, -0.22, 0.02, -0.05, 0.19) < 0.065 ||
    distToSeg(nx, ny, -0.05, 0.19, 0.25, -0.14) < 0.065
  );
}

function makeIconPng(size, bgColor, shieldColor, checkColor) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  let pos = 0;
  for (let y = 0; y < size; y++) {
    raw[pos++] = 0; // filter type 0
    const ny = (y / (size - 1)) * 2 - 1;
    for (let x = 0; x < size; x++) {
      const nx = (x / (size - 1)) * 2 - 1;
      let col = bgColor;
      if (insideShield(nx, ny)) {
        col = nearCheckmark(nx, ny) ? checkColor : shieldColor;
      }
      raw[pos++] = col[0];
      raw[pos++] = col[1];
      raw[pos++] = col[2];
      raw[pos++] = col[3];
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

const outDir = path.join(__dirname, '..', 'assets', 'icons');
fs.mkdirSync(outDir, { recursive: true });

const navy = [15, 44, 89, 255];
const transparent = [0, 0, 0, 0];
const lightBlue = [232, 241, 253, 255];
const white = [255, 255, 255, 255];

fs.writeFileSync(path.join(outDir, 'icon.png'), makeIconPng(512, navy, white, navy));
fs.writeFileSync(path.join(outDir, 'adaptive-icon.png'), makeIconPng(512, transparent, white, navy));
fs.writeFileSync(path.join(outDir, 'splash-icon.png'), makeIconPng(512, navy, lightBlue, navy));

console.log('Generated CyberSafe icons in assets/icons/');
