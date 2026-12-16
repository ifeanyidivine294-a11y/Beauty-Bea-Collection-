import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
const imagesDir = path.resolve('public/images');
const srcImagesDir = path.resolve('src/assets/images');

fs.mkdirSync(publicDir, { recursive: true });
fs.mkdirSync(imagesDir, { recursive: true });

// 1. Optimize Hero Editorial Image from src/assets/images -> public/images/hero-fashion-editorial.{webp,jpg}
const heroSrc = path.join(srcImagesDir, 'hero_fashion_editorial_1794051004172.jpg');
if (fs.existsSync(heroSrc)) {
  await sharp(heroSrc)
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(imagesDir, 'hero-fashion-editorial.webp'));

  await sharp(heroSrc)
    .resize({ width: 960, withoutEnlargement: true })
    .jpeg({ quality: 82, progressive: true })
    .toFile(path.join(imagesDir, 'hero-fashion-editorial.jpg'));

  console.log('Optimized hero-fashion-editorial.{webp,jpg}');
}

// 2. Optimize CEO Portrait -> public/images/ceo-beauty-bea.{webp,jpg} & public/ceo-beauty-bea.png
const ceoSrc = path.join(srcImagesDir, 'ceo_beauty_bea_1794051002069.jpg');
if (fs.existsSync(ceoSrc)) {
  await sharp(ceoSrc)
    .resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(imagesDir, 'ceo-beauty-bea.webp'));

  await sharp(ceoSrc)
    .resize({ width: 720, withoutEnlargement: true })
    .jpeg({ quality: 84, progressive: true })
    .toFile(path.join(imagesDir, 'ceo-beauty-bea.jpg'));

  console.log('Optimized ceo-beauty-bea.{webp,jpg}');
}

// 3. Optimize all 16 product PNGs in public/images/ -> compressed 600x600 WebP & PNG, and sync to public/
const files = fs.readdirSync(imagesDir);
for (const file of files) {
  if (file.startsWith('product-') && file.endsWith('.png')) {
    const srcPath = path.join(imagesDir, file);
    const baseName = file.replace(/\.png$/, '');
    const webpOut = path.join(imagesDir, `${baseName}.webp`);
    const rootPngOut = path.join(publicDir, file);

    // Read into buffer first so we can safely overwrite or copy
    const inputBuf = fs.readFileSync(srcPath);

    await sharp(inputBuf)
      .resize({ width: 600, height: 600, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .webp({ quality: 85 })
      .toFile(webpOut);

    const compressedPng = await sharp(inputBuf)
      .resize({ width: 600, height: 600, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .png({ compressionLevel: 9, palette: true, quality: 85 })
      .toBuffer();

    fs.writeFileSync(srcPath, compressedPng);
    fs.writeFileSync(rootPngOut, compressedPng);

    console.log(`Optimized ${file} & ${baseName}.webp`);
  }
}

console.log('Image optimization complete.');
