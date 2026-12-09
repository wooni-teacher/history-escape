const base = '../finale/original/';
export const originalPath = (episode, name) => base + String(episode).padStart(2, '0') + '-' + name + '.webp';

const cast = {
  4: ['byeotna', 'meri', 'bangul', 'jaeju', 'jindol'],
  5: ['dolsoe', 'sagak', 'kkokko', 'jjik'],
  6: ['allim', 'noeul', 'dochi', 'bandal', 'goreuni'],
};
const portraits = {
  4: { x: [0, 310, 565, 842, 1122], y: [0, 274, 555, 822, 1093, 1402] },
  5: { x: [0, 300, 600, 900, 1199], y: [0, 324, 653, 977, 1312] },
  6: { x: [0, 280, 560, 842, 1122], y: [0, 249, 574, 822, 1097, 1402] },
};

function image(url) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function clearPaper(ctx, w, h) {
  const frame = ctx.getImageData(0, 0, w, h);
  const data = frame.data;
  const seen = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;
  function visit(x, y) {
    const pixel = y * w + x;
    if (seen[pixel]) return;
    seen[pixel] = 1;
    const i = pixel * 4;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (r < 197 || g < 177 || r - g < 4 || r - g > 36 || g - b < 5 || g - b > 43) return;
    data[i + 3] = 0;
    queue[tail++] = pixel;
  }
  for (let x = 0; x < w; x++) { visit(x, 0); visit(x, h - 1); }
  for (let y = 1; y < h - 1; y++) { visit(0, y); visit(w - 1, y); }
  while (head < tail) {
    const pixel = queue[head++], x = pixel % w, y = Math.floor(pixel / w);
    if (x > 0) visit(x - 1, y);
    if (x < w - 1) visit(x + 1, y);
    if (y > 0) visit(x, y - 1);
    if (y < h - 1) visit(x, y + 1);
  }
  ctx.putImageData(frame, 0, 0);
}

function crop(img, x0, y0, x1, y1, silhouette = false) {
  const w = x1 - x0 - 4, h = y1 - y0 - 4;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: silhouette });
  ctx.drawImage(img, x0 + 2, y0 + 2, w, h, 0, 0, w, h);
  if (silhouette) clearPaper(ctx, w, h);
  return silhouette ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.90);
}

function sliceGrid(img, cols, rows) {
  if (!img) return [];
  return Array.from({length: cols * rows}, (_, n) => {
    const x = n % cols, y = Math.floor(n / cols);
    return crop(img, Math.round(x * img.width / cols), Math.round(y * img.height / rows),
      Math.round((x + 1) * img.width / cols), Math.round((y + 1) * img.height / rows));
  });
}

export async function episodeArtwork(episode) {
  const [characterImage, evidence, puzzle] = await Promise.all([
    image(originalPath(episode, 'character-turnarounds')),
    image(originalPath(episode, episode === 6 ? 'records' : 'evidence')),
    image(originalPath(episode, 'puzzle-cards')),
  ]);
  const characters = {};
  const grid = portraits[episode];
  if (characterImage) {
    cast[episode].forEach((id, row) => {
      const y0 = Math.round(grid.y[row] * characterImage.height / grid.y.at(-1));
      const y1 = Math.round(grid.y[row + 1] * characterImage.height / grid.y.at(-1));
      characters[id] = grid.x.slice(0, -1).map((left, col) => crop(characterImage,
        Math.round(left * characterImage.width / grid.x.at(-1)), y0,
        Math.round(grid.x[col + 1] * characterImage.width / grid.x.at(-1)), y1, true));
    });
  }
  return {
    characters,
    evidence: sliceGrid(evidence, episode === 6 ? 4 : 3, 3),
    cards: sliceGrid(puzzle, episode === 6 ? 4 : 5, episode === 6 ? 4 : 5),
  };
}
