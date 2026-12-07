// Builds public/og.jpg (1200×630 social preview) from a guest's sunset photo.
import sharp from 'sharp';
const W = 1200, H = 630;
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a0f0a" stop-opacity=".88"/><stop offset=".6" stop-color="#1a0f0a" stop-opacity=".45"/><stop offset="1" stop-color="#1a0f0a" stop-opacity="0"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="70" y="70" width="230" height="44" rx="22" fill="#f2621b"/>
  <text x="185" y="99" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="20" fill="#fff">QUERIM BEACH · GOA</text>
  <text x="70" y="250" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="104" fill="#fff">Ajoba</text>
  <text x="70" y="360" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="104" fill="#ffc83d">Gods Gift Shack</text>
  <text x="70" y="440" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#fff">Seafood, sunbeds &amp; sunsets · open 8 AM – 11 PM</text>
  <text x="70" y="540" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="28" fill="#ffc83d">★ 4.7 on Google</text>
</svg>`;
await sharp('src/assets/photos/sunset-sea.jpg')
  .resize(W, H, { fit: 'cover', position: 'centre' })
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile('public/og.jpg');
console.log('public/og.jpg written');
