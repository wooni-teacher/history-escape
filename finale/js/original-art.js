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

function crop(img, x0, y0, x1, y1, silhouette = false) {
  const w = x1 - x0 - 4, h = y1 - y0 - 4;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, x0 + 2, y0 + 2, w, h, 0, 0, w, h);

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
    image(base + '0' + episode + '-character-cutouts.png').then(img => img ?? image(originalPath(episode, 'character-turnarounds'))),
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
