import type { Area, AreaId, Cobertura, Proyecto } from './tipos';
import proyectosJson from './proyectos.json';
import coberturasJson from './coberturas.json';

// Áreas: nombre y color del sistema de diseño (public/assets/css/tokens.css)
export const AREAS: Record<AreaId, Area> = {
  educacion: { nombre: 'Educación', corto: 'Educación', color: 'var(--area-educacion-txt)' },
  territorio: { nombre: 'Territorio y Desarrollo Social', corto: 'Territorio', color: 'var(--area-territorio-txt)' },
  cultura: { nombre: 'Cultura y Sector Urbano', corto: 'Cultura', color: 'var(--area-cultura-txt)' },
  genero: { nombre: 'Género y Diversidades', corto: 'Género', color: 'var(--area-genero-txt)' },
  salud: { nombre: 'Salud y Deporte', corto: 'Salud y Deporte', color: 'var(--area-salud-txt)' },
  comunicacion: { nombre: 'Comunicación', corto: 'Comunicación', color: 'var(--area-comunicacion-txt)' },
};

export const proyectos: Proyecto[] = (proyectosJson as Proyecto[])
  .slice()
  .sort((a, b) => (a.orden ?? 99) - (b.orden ?? 99) || (b.hasta ?? b.desde) - (a.hasta ?? a.desde));

export const coberturas: Cobertura[] = (coberturasJson as Cobertura[])
  .slice()
  .sort((a, b) => b.fecha.localeCompare(a.fecha));

/** Ruta pública de un archivo de public/ (los JSON guardan "assets/..."). */
export const ruta = (u: string): string => (/^(https?:|\/|data:)/.test(u) ? u : `/${u}`);

export const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export const MESES_LARGOS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** Fecha "AAAA-MM-DD" en partes, sin pasar por UTC. */
export function partesFecha(iso: string) {
  const [anio, m, dia] = iso.split('-').map(Number);
  return { anio, dia, mes: MESES[(m || 1) - 1], mesLargo: MESES_LARGOS[(m || 1) - 1] };
}

export const fechaLarga = (iso: string) => {
  const f = partesFecha(iso);
  return `${f.dia} de ${f.mesLargo} de ${f.anio}`;
};

export function aniosTexto(p: Proyecto): string {
  return p.hasta && p.hasta !== p.desde ? `${p.desde}–${p.hasta}` : String(p.desde);
}

export const fotosCobertura = (c: Cobertura): string[] =>
  Array.from({ length: c.fotos ?? 0 }, (_, i) => `/assets/img/coberturas/${c.id}/${String(i + 1).padStart(2, '0')}.jpg`);

export const urlProyecto = (id: string) => `/proyectos/${id}/`;
export const urlCobertura = (id: string) => `/coberturas/${id}/`;
export const urlEnsayo = (slug: string) => `/ensayos/${slug}/`;
