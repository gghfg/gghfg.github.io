/**
 * 把博客的静态文件复制到 _site，供 GitHub Actions 上传为 Pages artifact。
 * 只复制站点内容，不把 README、工作流或 .git 带进发布产物。
 */
import { cp, mkdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, '_site');
const entries = [
  'index.html',
  'posts.html',
  'projects.html',
  'about.html',
  'posts',
  'assets',
  'styles.css',
  'app.js',
  'feed.xml',
  'robots.txt',
  'sitemap.xml',
  '.nojekyll',
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const entry of entries) {
  await cp(join(root, entry), join(output, entry), { recursive: true });
}
console.log('Blog built into _site');
