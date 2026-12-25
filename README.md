# Activá Juventudes y Militancia · sitio web

Sitio de [activajuventudesymilitancia.com.ar](https://activajuventudesymilitancia.com.ar), hecho con [Astro](https://astro.build) y TypeScript. Se publica solo en GitHub Pages.

## Cómo trabajar

```
npm install
npm run dev        # http://localhost:4321, se actualiza al guardar
npm run build      # arma el sitio en dist/
npm run check      # revisa los tipos de TypeScript
```

## Direcciones

| Página | Dirección |
| --- | --- |
| Inicio (carrusel, quiénes somos, proyectos, ensayos y coberturas) | `/` |
| Conocé Activá | `/quienes-somos/` |
| Un proyecto | `/proyectos/<id>/`, por ejemplo `/proyectos/chipi-chipi/` |
| Una cobertura | `/coberturas/<id>/`, y todas en `/coberturas/` |
| Un ensayo | `/ensayos/<título-sin-acentos>/` |
| Panel de ensayos | `/admin-ensayos.html` |

Las direcciones viejas (`proyectos/foro.html`, `ensayo.html?id=…`, `coberturas/marcha-8m.html`, etc.) redirigen a las nuevas.

## Dónde está cada cosa

```
src/
├─ data/
│  ├─ proyectos.json        proyectos: textos, años, fotos, ediciones, videos, orden
│  ├─ coberturas.json       coberturas: fecha, texto y cantidad de fotos
│  ├─ ensayos-archivo.json  ensayos que estaban en Substack
│  ├─ ensayos-datos.json    correcciones a los ensayos del panel (fecha, área, autor)
│  ├─ tipos.ts              forma de cada dato
│  ├─ sitio.ts              áreas, orden y funciones de fechas y rutas
│  ├─ ensayos.ts            junta el archivo con los ensayos del panel (Firestore)
│  └─ sanear.ts             deja en el texto de los ensayos solo las etiquetas permitidas
├─ layouts/Base.astro       encabezado, pie e íconos de todas las páginas
├─ components/              tarjetas de proyecto, ensayo y cobertura, solapas, visor
└─ pages/                   una página por dirección
public/
├─ assets/css/              tokens.css (variables), styles.css (base) y marca.css (marca)
├─ assets/js/               menú, carrusel, filtro, visor y animaciones
├─ assets/img/              todas las fotos
├─ admin-ensayos.html       panel para cargar ensayos
└─ CNAME                    dominio
```

### Sumar o cambiar contenido

- **Proyecto:** editar `src/data/proyectos.json`. `orden` decide el lugar en el inicio (1 es el primero). Las fotos van en `public/assets/img/proyectos/<id>/` y en el JSON se escriben como `assets/img/proyectos/<id>/01.jpg`.
- **Cobertura:** sumar una entrada en `src/data/coberturas.json` y las fotos numeradas `01.jpg`, `02.jpg`… en `public/assets/img/coberturas/<id>/`. `fotos` es la cantidad.
- **Ensayo:** cargarlo desde el panel. Aparece en el inicio en el momento (se lee de Firestore en el navegador) y queda con su propia dirección en el armado diario de las 6.

## Panel de ensayos: cuentas y permisos

Se entra con email y contraseña de Firebase (proyecto `activapage`). Cada cuenta edita solo los ensayos de su autor: lo controla `firestore.rules`, que se pega a mano en la consola (este repo no lo despliega).

Para habilitar a alguien, en la [consola de Firebase](https://console.firebase.google.com/project/activapage):

1. **Authentication → Sign-in method:** activar **Correo electrónico/contraseña** (una sola vez).
2. **Authentication → Users → Agregar usuario:** email y una contraseña nueva. Copiar el **UID** que aparece.
3. **Firestore → colección `autores` → Agregar documento:** el ID es ese UID, con dos campos de texto:
   - `usuario`: el identificador del autor. Para los que ya tenían ensayos tiene que ser el de siempre (`activa`, `antonia` o `prensa`), porque es el que llevan guardado sus ensayos.
   - `nombre`: cómo firma (`Activá`, `Antonia`, `Prensa`…).
4. **Firestore → Reglas:** pegar `firestore.rules` y publicar (cada vez que cambie el archivo).

Para sacarle el acceso a alguien, borrar su documento de `autores`. Nunca escribir contraseñas en el repositorio: es público.

## Publicación

El workflow `.github/workflows/publicar.yml` arma y publica el sitio cada vez que se sube algo a `main`, todos los días a las 6 y a mano desde la pestaña **Actions**. En la configuración del repositorio, **Settings → Pages → Source** tiene que estar en **GitHub Actions**.

## Sistema de diseño

La referencia completa está en `public/docs/sistema-de-diseno.html` (en el sitio, `/docs/sistema-de-diseno.html`). Lo que hay que respetar en cualquier cambio:

- Colores y medidas, solo con las variables de `public/assets/css/tokens.css`. La marca va en `marca.css`, que se carga después de `styles.css`.
- Títulos en League Spartan, texto en Roboto, ensayos y la frase "Mejor que decir, es hacer." en Roboto Slab.
- Cada área tiene su color y su solapa (`.m-sol`), pegada al borde de la foto. La foto es la tarjeta: sin cajas ni bordes de color.
- Nada de emojis: íconos SVG de línea.
- Nada de textos de relleno ni estadísticas sueltas: cada texto da un dato (fecha, lugar, nombre o cifra que mida algo).
- Revisar cada cambio a 375, 768, 1366×768 y 1440 px: nada se corta, tampoco al filtrar por área.
