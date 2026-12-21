// Dirección de la versión anterior: cobertura.html?id=… → /coberturas/<id>/
import type { APIRoute } from 'astro';
import { paginaRedireccion } from '../data/redireccion';
export const GET: APIRoute = () => paginaRedireccion(
  `var id=new URLSearchParams(location.search).get('id');location.replace(id&&/^[a-z0-9-]+$/.test(id)?'/coberturas/'+id+'/':'/coberturas/');`,
  '/coberturas/', 'Coberturas');
