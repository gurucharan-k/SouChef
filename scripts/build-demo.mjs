// Build a single downloadable HTML file from the same entry point as the web app.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { build } from 'vite';

const result = await build({
  build: { write: false, assetsInlineLimit: () => true, cssCodeSplit: false },
});
const files = result.output;
const scripts = files.filter((file) => file.type === 'chunk');
const styles = files.filter((file) => file.fileName.endsWith('.css'));
if (scripts.length !== 1 || styles.length !== 1) {
  throw new Error('Expected one JS bundle and one stylesheet. Check the build before packaging.');
}

const licenses = await Promise.all(['react', 'react-dom', 'scheduler'].map(async (name) => {
  const license = await readFile(`node_modules/${name}/LICENSE`, 'utf8');
  return `${name}\n${license}`;
}));

// No external scripts, styles, fonts or photos are needed when opened from disk.
const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SouChef</title>
  <style>${styles[0].source}</style>
</head>
<body>
  <div id="root"></div>
  <script type="module">${scripts[0].code.replace(/<\/script/gi, '<\\/script')}</script>
  <!-- Third-party notices
${licenses.join('\n')}
  -->
</body>
</html>
`;
await mkdir('dist', { recursive: true });
await writeFile('dist/SouChef.html', html);
console.log('Created dist/SouChef.html');
