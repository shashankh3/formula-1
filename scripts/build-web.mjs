import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const expoDist = path.join(root, 'dist');
const siteSrc = path.join(root, 'site');
const outDir = path.join(root, 'web-dist');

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

console.log('1/4 Exporting Expo Web bundle...');
execSync('npx expo export --platform web --output-dir dist', {
  stdio: 'inherit',
  cwd: root,
});

console.log('2/4 Preparing web-dist/ output...');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// Copy Expo web assets (_expo, assets, favicon.ico, metadata.json, etc.)
copyDir(expoDist, outDir);

// Patch Expo's index.html into app.html with a slim return-to-website top strip
const expoIndexPath = path.join(outDir, 'index.html');
let appHtml = fs.readFileSync(expoIndexPath, 'utf8');

appHtml = appHtml.replace(
  /<title>.*?<\/title>/,
  '<title>QuantFlow Reserve — Interactive Web App</title>'
);

const webShellStyle = `
      html,
      body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }
      body {
        display: flex;
        flex-direction: column;
        background: #F3F6FA;
      }
      #qf-web-bar {
        flex: 0 0 38px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 20px;
        background: #0B2545;
        border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
        color: #FFFFFF;
        font-size: 13px;
        z-index: 1000;
      }
      #qf-web-bar a {
        color: #F5B700;
        text-decoration: none;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      #qf-web-bar a:hover {
        text-decoration: underline;
      }
      #qf-web-bar .qf-bar-title {
        font-weight: 700;
        letter-spacing: -0.01em;
        color: rgba(255, 255, 255, 0.94);
      }
      #qf-web-bar .qf-bar-meta {
        font-size: 12px;
        color: rgba(226, 232, 240, 0.78);
        font-weight: 600;
      }
      #root {
        flex: 1;
        min-height: 0;
        height: auto;
        width: 100%;
        max-width: none;
        margin: 0;
        background: #F3F6FA;
      }
      @media (min-width: 1024px) {
        html {
          zoom: 1.16;
        }
      }
      @media (min-width: 1520px) {
        html {
          zoom: 1.24;
        }
      }
      @media (max-width: 600px) {
        #qf-web-bar .qf-bar-meta {
          display: none;
        }
      }
`;

appHtml = appHtml.replace('</style>', `${webShellStyle}\n    </style>`);

const webShellBar = `
    <div id="qf-web-bar">
      <a href="/">&larr; QuantFlow Home</a>
      <span class="qf-bar-title">QuantFlow Reserve</span>
      <span class="qf-bar-meta">Live Neon Sync</span>
    </div>
`;

appHtml = appHtml.replace('<div id="root"></div>', `${webShellBar}    <div id="root"></div>`);
fs.writeFileSync(path.join(outDir, 'app.html'), appHtml, 'utf8');

console.log('3/4 Copying Sovereign Reserve website to / and /site...');
fs.copyFileSync(path.join(siteSrc, 'index.html'), path.join(outDir, 'index.html'));
copyDir(siteSrc, path.join(outDir, 'site'));
// Avoid duplicating index.html under /site/
const dupIndex = path.join(outDir, 'site', 'index.html');
if (fs.existsSync(dupIndex)) fs.unlinkSync(dupIndex);

console.log('4/4 Done! Combined website + Expo Web app ready in web-dist/.');
