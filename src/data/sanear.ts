// Limpia el HTML de los ensayos antes de mostrarlo: deja solo las etiquetas y los atributos
// que arma el editor del panel (Quill) y descarta el resto (scripts, eventos, estilos raros…).
// El resultado se escribe de cero con lo permitido: todo "<" que no sea una etiqueta de la
// lista sale como texto. Se usa al armar el sitio y también en /ensayos/ver/, en el navegador.

const ETIQUETAS = new Set([
  'p', 'br', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'strong', 'b', 'em', 'i', 'u', 's', 'strike', 'del',
  'sub', 'sup', 'span', 'div', 'a', 'ol', 'ul', 'li', 'blockquote', 'pre', 'code', 'hr', 'img',
  'figure', 'figcaption', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
]);
const SIN_CIERRE = new Set(['br', 'hr', 'img']);
// De estas no se guarda ni el contenido.
const CON_CONTENIDO = /<(script|style|iframe|object|svg|math|template|noscript|textarea|title|xmp)\b[\s\S]*?<\/\1\s*>/gi;
const PIEZA = /<!--[\s\S]*?-->|<(\/?)([a-z][a-z0-9-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|</gi;
const ATRIBUTO = /([a-z][a-z-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi;

function estilo(valor: string): string {
  return valor.split(';')
    .map(d => d.split(':').map(x => x.trim()))
    .filter(d => d.length === 2
      && /^(color|background-color|text-align)$/i.test(d[0])
      && /^(#[0-9a-f]{3,8}|[a-z]+|rgba?\([\d\s.,%]+\))$/i.test(d[1]))
    .map(d => `${d[0].toLowerCase()}: ${d[1]};`)
    .join(' ');
}

// Devuelve el valor permitido, o '' si el atributo no va.
function valorDe(etiqueta: string, nombre: string, valor: string): string {
  const v = valor.trim();
  if (nombre === 'style') return estilo(v);
  if (nombre === 'class') return v.split(/\s+/).filter(c => /^ql-[a-z0-9-]+$/.test(c)).join(' ');
  if (etiqueta === 'li' && nombre === 'data-list') return /^(ordered|bullet|checked|unchecked)$/.test(v) ? v : '';
  if (etiqueta === 'a' && nombre === 'href') return /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(v) ? v : '';
  if (etiqueta === 'a' && nombre === 'target') return v === '_blank' ? v : '';
  if (etiqueta === 'img' && nombre === 'src') return /^(https?:\/\/|\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(v) ? v : '';
  if (etiqueta === 'img' && nombre === 'alt') return v;
  if (etiqueta === 'img' && /^(width|height)$/.test(nombre)) return /^\d+$/.test(v) ? v : '';
  if (/^t[dh]$/.test(etiqueta) && /^(colspan|rowspan)$/.test(nombre)) return /^\d+$/.test(v) ? v : '';
  return '';
}

function atributos(etiqueta: string, texto: string): string {
  let salida = '';
  const vistos = new Set<string>();
  for (const [, crudo, a, b, c] of texto.matchAll(ATRIBUTO)) {
    const nombre = crudo.toLowerCase();
    if (vistos.has(nombre)) continue;
    vistos.add(nombre);
    const v = valorDe(etiqueta, nombre, a ?? b ?? c ?? '');
    if (v) salida += ` ${nombre}="${v.replace(/"/g, '&quot;').replace(/</g, '&lt;')}"`;
  }
  return etiqueta === 'a' ? ` rel="noopener noreferrer"${salida}` : salida;
}

export function sanearEnsayo(html: string): string {
  const abiertas: string[] = [];
  const cuerpo = html.replace(CON_CONTENIDO, '').replace(PIEZA, (pieza, cierre, nombre, resto) => {
    if (pieza === '<') return '&lt;';
    const t = (nombre ?? '').toLowerCase();
    if (!ETIQUETAS.has(t)) return '';
    if (!cierre) {
      if (!SIN_CIERRE.has(t)) abiertas.push(t);
      return `<${t}${atributos(t, resto)}>`;
    }
    // Un cierre suelto no puede cerrar cosas de la página.
    const i = abiertas.lastIndexOf(t);
    return i < 0 ? '' : abiertas.splice(i).reverse().map(x => `</${x}>`).join('');
  });
  return cuerpo + abiertas.reverse().map(x => `</${x}>`).join('');
}
