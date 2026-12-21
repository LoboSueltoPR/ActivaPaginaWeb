// Portadas de los ensayos del panel: en Firestore vienen en base64; acá se sirven como archivo.
import type { APIRoute } from 'astro';
import { getEnsayos, portadasBase64 } from '../../../data/ensayos';

export async function getStaticPaths() {
  await getEnsayos();
  return [...portadasBase64.keys()].map(id => ({ params: { id } }));
}

export const GET: APIRoute = ({ params }) => {
  const data = portadasBase64.get(params.id as string) ?? '';
  const [cabecera, b64] = data.split(',');
  const tipo = /data:([^;]+)/.exec(cabecera)?.[1] ?? 'image/jpeg';
  const bytes = Uint8Array.from(atob(b64 ?? ''), ch => ch.charCodeAt(0));
  return new Response(bytes, { headers: { 'Content-Type': tipo } });
};
