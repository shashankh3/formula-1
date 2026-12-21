import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const siteSrc = path.join(root, 'site');
const webAppSrc = path.join(root, 'web-app');
const outDir = path.join(root, 'web-dist');
const appAssetsDir = path.join(outDir, 'app-assets');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('1/3 Cleaning web-dist/...');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(appAssetsDir, { recursive: true });

console.log('2/3 Building dedicated desktop-first QuantFlow Studio web app (/app)...');
await esbuild.build({
  entryPoints: [path.join(webAppSrc, 'src', 'main.tsx')],
  bundle: true,
  minify: true,
  sourcemap: false,
  target: ['es2020'],
  format: 'iife',
  jsx: 'automatic',
  outfile: path.join(appAssetsDir, 'app.js'),
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});

fs.copyFileSync(path.join(webAppSrc, 'src', 'styles.css'), path.join(appAssetsDir, 'app.css'));

// Inject EXPO_PUBLIC_NEON_API_URL if provided in Vercel env (falls back to prod Neon URL)
let appHtml = fs.readFileSync(path.join(webAppSrc, 'app.html'), 'utf8');
const envApiUrl = process.env.EXPO_PUBLIC_NEON_API_URL || '';
if (envApiUrl) {
  appHtml = appHtml.replace(
    '<script src="/app-assets/app.js" defer></script>',
    `<script>window.__QUANTFLOW_API_URL__=${JSON.stringify(envApiUrl)};</script>\n    <script src="/app-assets/app.js" defer></script>`
  );
}
fs.writeFileSync(path.join(outDir, 'app.html'), appHtml, 'utf8');

console.log('3/3 Copying QuantFlow marketing site to / and /site...');
fs.copyFileSync(path.join(siteSrc, 'index.html'), path.join(outDir, 'index.html'));
copyDir(siteSrc, path.join(outDir, 'site'));
const dupIndex = path.join(outDir, 'site', 'index.html');
if (fs.existsSync(dupIndex)) fs.unlinkSync(dupIndex);

console.log('Done! Dedicated website (/) + studio web app (/app) built in web-dist/.');
