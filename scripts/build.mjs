// Bundles src/main.js and packs the textures and star catalogue into one script,
// so index.html works when it is opened straight from disk.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const pack = {
  moonColor: ['assets/textures/moon-color.webp', 'image/webp'],
  moonNormal: ['assets/textures/moon-normal.webp', 'image/webp'],
  earthDay: ['assets/textures/earth-day.webp', 'image/webp'],
  earthMasks: ['assets/textures/earth-masks.webp', 'image/webp'],
  milkyWay: ['assets/textures/milky-way.webp', 'image/webp'],
  stars: ['assets/data/stars.bin', 'application/octet-stream'],
};
// Sharper Moon maps, fetched after the page is up and only on large screens
const sharp = {
  moonColor: ['assets/textures/moon-color-hd.webp', 'image/webp'],
  moonNormal: ['assets/textures/moon-normal-hd.webp', 'image/webp'],
};
const inline = (files) =>
  JSON.stringify(Object.fromEntries(
    Object.entries(files).map(([k, [file, type]]) => [k, `data:${type};base64,${readFileSync(file).toString('base64')}`]),
  ));
writeFileSync('js/assets.js', `window.VEILED_ASSETS=${inline(pack)};\n`);
writeFileSync('js/moon-hd.js', `window.VEILED_MOON_HD=${inline(sharp)};\n`);

await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020',
  outfile: 'js/main.js',
  legalComments: 'linked',
});

// Tags each link with its file's fingerprint, so a browser never pairs a new page with an old saved style or script
const tag = (file) => createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 10);
const page = readFileSync('index.html', 'utf8');
writeFileSync('index.html', page.replace(/(href|src)="((?:css|js)\/[\w-]+\.(?:css|js))(?:\?v=\w+)?"/g, (_, name, file) => `${name}="${file}?v=${tag(file)}"`));
