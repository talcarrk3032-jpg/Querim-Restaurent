// Prepares the Google Maps photos of the shack for the site.
// Usage: node scripts/photos.mjs <folder-with-downloaded-photos>
// Input names: rNN.jpg = guest review photo NN, LNN.jpg = listing photo NN
// (see README "Photos"). Output: src/assets/photos/<name>.jpg, max 1800 px,
// gently warmed and lifted (phone photos from the beach tend to be flat and cool).
import sharp from 'sharp';
import path from 'node:path';

const inDir = process.argv[2];
if (!inDir) throw new Error('Pass the folder with the downloaded photos');
const out = 'src/assets/photos';

// file -> [name, crop {top,bottom,left,right as fractions}, warmth, brightness, saturation]
const jobs = {
  'r08.jpg': ['sunset-sea', { top: 0.12, bottom: 0.08 }, 1.02, 1.0, 1.05],
  'r07.jpg': ['sunset-sun', { top: 0.15, bottom: 0.1 }, 1.02, 1.0, 1.05],
  'r11.jpg': ['sunset-walk', { top: 0.1, bottom: 0.05 }, 1.02, 1.02, 1.05],
  'r01.jpg': ['sunset-sand', {}, 1.02, 1.02, 1.05],
  'r06.jpg': ['headland', {}, 1.03, 1.03, 1.08],
  'r38.jpg': ['shore-headland', {}, 1.03, 1.04, 1.1],
  'L04.jpg': ['coast-from-hill', {}, 1.02, 1.03, 1.06],
  'r24.jpg': ['beach-umbrellas', {}, 1.0, 1.02, 1.0],
  'r09.jpg': ['under-the-thatch', { bottom: 0.2 }, 1.04, 1.06, 1.06],
  'r20.jpg': ['shack-chairs', {}, 1.03, 1.04, 1.06],
  'r21.jpg': ['sunbeds', {}, 1.03, 1.04, 1.06],
  'r34.jpg': ['shack-row', {}, 1.03, 1.04, 1.08],
  'r36.jpg': ['beach-bright', {}, 1.02, 1.03, 1.06],
  'r40.jpg': ['casuarinas', {}, 1.03, 1.03, 1.06],
  'L01.jpg': ['shack-front', {}, 1.03, 1.04, 1.04],
  'L06.jpg': ['the-team', {}, 1.0, 1.04, 1.02],
  'L07.jpg': ['night-lights', {}, 1.0, 1.08, 1.04],
  'L08.jpg': ['monsoon-shore', {}, 1.02, 1.04, 1.06],
  'r13.jpg': ['kingfish-rice', { top: 0.12, bottom: 0.12 }, 1.04, 1.04, 1.06],
  'r14.jpg': ['curry-rice', {}, 1.04, 1.05, 1.06],
  'r16.jpg': ['masala-fish', { top: 0.15, bottom: 0.1 }, 1.03, 1.04, 1.06],
  'r33.jpg': ['calamari', {}, 1.03, 1.03, 1.05],
  'r49.jpg': ['beer-by-the-sea', { top: 0.04, bottom: 0.12 }, 1.03, 1.05, 1.05],
  'r04.jpg': ['ajoba-temple', {}, 1.02, 1.02, 1.04],
};

for (const [file, [name, crop, warm, bright, sat]] of Object.entries(jobs)) {
  const src = path.join(inDir, file);
  const rotated = await sharp(src).rotate().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = rotated.info;
  const left = Math.round(w * (crop.left || 0));
  const top = Math.round(h * (crop.top || 0));
  const width = Math.round(w * (1 - (crop.left || 0) - (crop.right || 0)));
  const height = Math.round(h * (1 - (crop.top || 0) - (crop.bottom || 0)));
  await sharp(rotated.data)
    .extract({ left, top, width, height })
    .resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true })
    .linear([warm, 1 + (warm - 1) * 0.35, 1 / warm], [0, 0, 0])
    .modulate({ brightness: bright, saturation: sat })
    .linear(1.04, -4)
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(out, `${name}.jpg`));
  console.log(name);
}
