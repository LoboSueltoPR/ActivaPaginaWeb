// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://activajuventudesymilitancia.com.ar',
  // URLs limpias: /proyectos/chipi-chipi/ en vez de proyecto.html?id=chipi-chipi
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
