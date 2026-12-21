/** Página mínima que manda a otra dirección (para las direcciones viejas del sitio). */
export function paginaRedireccion(script: string, respaldo: string, titulo: string): Response {
  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>${titulo} · Activá</title>
<meta name="robots" content="noindex">
<script>${script}</script>
<meta http-equiv="refresh" content="1; url=${respaldo}">
</head><body><p><a href="${respaldo}">${titulo}</a></p></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
