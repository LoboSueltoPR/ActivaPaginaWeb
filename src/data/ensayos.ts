// Ensayos: los del archivo de Substack (ensayos-archivo.json) y los que se cargan en el panel
// (Firestore, colección "ensayos"). Se leen una vez al armar el sitio, solo lectura.
// Los que se carguen después aparecen igual: el listado consulta Firestore en el navegador
// y los muestra en /ensayos/ver/?id=… hasta el próximo armado.
import type { AreaId, Ensayo } from './tipos';
import archivo from './ensayos-archivo.json';
import datosExtra from './ensayos-datos.json';
import { sanearEnsayo } from './sanear';

const PROYECTO = 'activapage';
const COLECCION = 'ensayos';

interface Extra { fecha?: string; authorName?: string; area?: AreaId }
const extras = datosExtra as Record<string, Extra>;

type Valor = { stringValue?: string; timestampValue?: string };
interface Doc { name: string; fields: Record<string, Valor> }

export function slugDe(texto: string): string {
  return texto
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    .split('-').slice(0, 9).join('-');
}

// Los ensayos cargados con el usuario general dicen "Activá" como autor:
// el nombre real está al principio del texto ("Autor: Nombre - ...").
function autorDe(autor: string | undefined, html: string): string {
  if (autor && autor !== 'Activá') return autor;
  const primera = html.replace(/<[^>]+>/g, '\n').split('\n').map(s => s.trim()).find(Boolean) ?? '';
  const m = primera.replace(/^autor(a)?:\s*/i, '').split(' - ')[0].trim();
  return m && m.length <= 90 ? m : 'Activá';
}

let cache: Promise<Ensayo[]> | null = null;

/** Portadas en base64 de Firestore, por id (se sirven como archivo en /ensayos/portadas/<id>.jpg). */
export const portadasBase64 = new Map<string, string>();

async function deFirestore(): Promise<Ensayo[]> {
  const url = `https://firestore.googleapis.com/v1/projects/${PROYECTO}/databases/(default)/documents/${COLECCION}?pageSize=300`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Firestore respondió ${res.status}`);
  const { documents = [] } = (await res.json()) as { documents?: Doc[] };
  return documents.map(doc => {
    const id = doc.name.split('/').pop() as string;
    const f = doc.fields;
    const s = (k: string) => f[k]?.stringValue ?? '';
    const extra = extras[id] ?? {};
    const creado = f.createdAt?.timestampValue ?? '';
    const texto = s('text');
    const img = s('imageUrl');
    let portada: string | undefined;
    if (img.startsWith('data:image/')) { portadasBase64.set(id, img); portada = `/ensayos/portadas/${id}.jpg`; }
    else if (img) portada = img;
    const titulo = s('title') || 'Sin título';
    return {
      id,
      slug: slugDe(titulo),
      titulo,
      subtitulo: s('subtitle') || undefined,
      autor: extra.authorName ?? autorDe(s('authorName'), texto),
      fecha: extra.fecha ?? creado.slice(0, 10),
      area: extra.area,
      texto: sanearEnsayo(texto),
      portada,
    } satisfies Ensayo;
  });
}

interface Archivado { id: string; title: string; subtitle?: string; authorName: string; date: string; area?: AreaId; imageUrl?: string; text: string }

export function getEnsayos(): Promise<Ensayo[]> {
  cache ??= (async () => {
    const lista: Ensayo[] = (archivo as Archivado[]).map(e => ({
      id: e.id,
      slug: slugDe(e.title),
      titulo: e.title,
      subtitulo: e.subtitle,
      autor: e.authorName,
      fecha: e.date,
      area: e.area,
      texto: sanearEnsayo(e.text),
      portada: e.imageUrl ? `/${e.imageUrl.replace(/^\//, '')}` : undefined,
    }));
    lista.push(...(await deFirestore()));
    // slugs únicos
    const vistos = new Map<string, number>();
    for (const e of lista) {
      const n = vistos.get(e.slug) ?? 0;
      vistos.set(e.slug, n + 1);
      if (n) e.slug = `${e.slug}-${n + 1}`;
    }
    return lista.sort((a, b) => b.fecha.localeCompare(a.fecha));
  })();
  return cache;
}
