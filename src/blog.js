// Markdown-based blog. Drop a .md file in src/posts/ and it appears
// automatically (Vite glob import, no code changes needed).
// Draft posts are visible in dev only.

const modules = import.meta.glob('./posts/*.md', { eager: true, query: '?raw', import: 'default' });

function parseFrontmatter(raw) {
  const match = /^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/.exec(raw);
  if (!match) return { data: {}, body: raw };
  const data = {};
  for (const line of match[1].split('\n')) {
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!kv) continue;
    let value = kv[2].trim();
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map((v) => v.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
    } else {
      value = value.replace(/^['"]|['"]$/g, '');
    }
    data[kv[1]] = value;
  }
  return { data, body: match[2] };
}

export const POSTS = Object.entries(modules)
  .map(([path, raw]) => {
    const slug = path.replace('./posts/', '').replace(/\.md$/, '');
    const { data, body } = parseFrontmatter(raw);
    return {
      slug,
      title: data.title || slug,
      description: data.description || '',
      date: data.date || '',
      author: data.author || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      draft: String(data.draft).toLowerCase() === 'true',
      body,
    };
  })
  .filter((post) => post.slug.toLowerCase() !== 'readme')
  .filter((post) => post.title && post.date)
  .filter((post) => !(post.draft && !import.meta.env.DEV))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug) {
  return POSTS.find((post) => post.slug === slug);
}

export function formatDate(iso) {
  if (!iso) return '';
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}
