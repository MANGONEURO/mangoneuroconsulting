import { getCollection, getEntry, render } from 'astro:content';

export async function loadPractice() {
  const entry = await getEntry('site', 'practice');
  if (!entry) throw new Error('Missing practice entry in src/content/site.json');
  return entry.data;
}

export async function loadPage(id: string) {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`Missing src/content/pages/${id}.md`);
  const rendered = await render(entry);
  return { data: entry.data, Content: rendered.Content };
}

export async function loadOrdered<C extends Parameters<typeof getCollection>[0]>(name: C) {
  const items = await getCollection(name);
  return items.sort((a, b) => {
    const ao = 'order' in a.data ? Number(a.data.order) : 0;
    const bo = 'order' in b.data ? Number(b.data.order) : 0;
    return ao - bo;
  });
}

export function currentPath(pathname: string) {
  const clean = pathname.replace(/\/$/, '');
  return clean === '' ? '/' : clean;
}
