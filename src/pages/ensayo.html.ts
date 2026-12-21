// Dirección vieja: ensayo.html?id=… → /ensayos/<slug>/ (o /ensayos/ver/?id=… si es nuevo)
import type { APIRoute } from 'astro';
import { getEnsayos } from '../data/ensayos';
import { paginaRedireccion } from '../data/redireccion';

export const GET: APIRoute = async () => {
  const mapa = Object.fromEntries((await getEnsayos()).map(e => [e.id, e.slug]));
  const script = `var m=${JSON.stringify(mapa)};var id=new URLSearchParams(location.search).get('id')||'';
location.replace(m[id]?'/ensayos/'+m[id]+'/':(id?'/ensayos/ver/?id='+encodeURIComponent(id):'/#ensayos'));`;
  return paginaRedireccion(script, '/#ensayos', 'Ensayos');
};
