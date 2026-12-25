// Kullanım:  npm run new-post -- "Yazının başlığı"
import { existsSync, writeFileSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Başlık yazın. Örnek:  npm run new-post -- "Healthy lunch ideas"');
  process.exit(1);
}
const slug = title
  .toLowerCase()
  .replace(/ı/g, 'i')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');
const file = `src/content/blog/${slug}.md`;
if (!slug || existsSync(file)) {
  console.error(slug ? `Bu adla bir yazı zaten var: ${file}` : 'Başlıkta en az bir harf olmalı.');
  process.exit(1);
}
const now = new Date();
const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
writeFileSync(file, `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\nsummary: ""\ndraft: true\n---\n\nYazınızı buraya yazın.\n`);
console.log(`Hazır: web/${file}\nYayınlamak için draft: true satırını draft: false yapın.`);
