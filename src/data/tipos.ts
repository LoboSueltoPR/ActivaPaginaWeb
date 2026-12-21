// Tipos del contenido del sitio. Los datos viven en src/data/*.json (proyectos y coberturas)
// y en Firestore (ensayos que se cargan desde el panel).

export type AreaId = 'educacion' | 'territorio' | 'cultura' | 'genero' | 'salud' | 'comunicacion';

export interface Area {
  nombre: string;
  corto: string;
  color: string; // variable CSS del sistema de diseño
}

export interface Dato {
  n: string;
  t: string;
}

export interface Edicion {
  anio: number;
  titulo?: string;
  textos?: string[];
  texto?: string;
  fotos?: string[];
  link?: string;
  ig?: string;
}

export interface Video {
  id: string;
  titulo: string;
}

export interface Proyecto {
  id: string;
  nombre: string;
  areas: AreaId[];
  desde: number;
  hasta?: number;
  orden?: number;
  resumen?: string;
  portada?: string;
  descripcion?: string[];
  datos?: Dato[];
  ediciones?: Edicion[];
  videos?: Video[];
  galeria?: string[];
  ig?: string;
}

export interface Cobertura {
  id: string;
  fecha: string; // AAAA-MM-DD
  titulo: string;
  lugar?: string;
  texto?: string[];
  fotos?: number; // cantidad: assets/img/coberturas/<id>/01.jpg ... NN.jpg
  foto: string;
  ig?: string;
  video?: string;
  videoTitulo?: string;
}

export interface Ensayo {
  id: string;
  slug: string;
  titulo: string;
  subtitulo?: string;
  autor: string;
  fecha: string; // AAAA-MM-DD
  area?: AreaId;
  texto: string; // HTML
  portada?: string; // ruta pública de la portada
}
