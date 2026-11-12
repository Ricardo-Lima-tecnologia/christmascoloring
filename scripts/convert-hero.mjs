import sharp from 'sharp';
import { existsSync, copyFileSync } from 'node:fs';

const inputPath = 'C:/Users/Usuário/.gemini/antigravity/brain/db12a364-f7cd-4695-994d-8808f94f7271/christmas_coloring_bundle_hero_1794517476178.jpg';

if (!existsSync(inputPath)) {
  console.error('Input file does not exist:', inputPath);
  process.exit(1);
}

console.log('Reading input image...');
const metadata = await sharp(inputPath).metadata();
console.log(`Original dimensions: ${metadata.width}x${metadata.height}`);

// Keep a backup of the old images just in case
if (existsSync('public/images/christmas-workshop.webp')) {
  copyFileSync('public/images/christmas-workshop.webp', 'public/images/christmas-workshop.backup.webp');
}

// Generate 1400w
await sharp(inputPath)
  .resize(1400, null, { withoutEnlargement: true })
  .webp({ quality: 88, effort: 6 })
  .toFile('public/images/christmas-workshop.webp');
console.log('Generated public/images/christmas-workshop.webp (1400w)');

// Generate 700w
await sharp(inputPath)
  .resize(700, null, { withoutEnlargement: true })
  .webp({ quality: 86, effort: 6 })
  .toFile('public/images/christmas-workshop-700.webp');
console.log('Generated public/images/christmas-workshop-700.webp (700w)');

// Generate 420w
await sharp(inputPath)
  .resize(420, null, { withoutEnlargement: true })
  .webp({ quality: 85, effort: 6 })
  .toFile('public/images/christmas-workshop-420.webp');
console.log('Generated public/images/christmas-workshop-420.webp (420w)');

console.log('All hero images successfully generated!');
