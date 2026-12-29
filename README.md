# Agustín Aused

Sitio personal en español argentino para [agusaused.com](https://agusaused.com). La portada combina Instrument Serif y Geist con una firma SVG estática. Las dos A aluden a la misma letra en EBCDIC y ASCII.

[Escritorio](docs/2027/1440.png) · [Móvil](docs/2027/390.png) · [Mediciones locales de Lighthouse](docs/2027/lighthouse.json)

## Desarrollo

Usar Node 22 y npm para reproducir el entorno local. El workflow de GitHub Pages conserva Node 20.

```sh
npm ci
npm run dev
```

Abrir [localhost:3000](http://localhost:3000). Para comprobar tipos y probar la exportación estática, detener el servidor de desarrollo y ejecutar lo siguiente.

```sh
npm run typecheck
npm run build
npm start
```

Next.js genera `out/` durante el build. `npm start` prepara copias comprimidas con Brotli para la vista previa local y sirve esa carpeta en el puerto 3000, salvo que se especifique otro mediante `PORT`. El alias `npm run export` también compila. Para actualizar la preview después de editar, volver a compilar y reiniciar el servidor.

## Contenido

- [content/es-AR.ts](content/es-AR.ts) contiene la presentación, los estudios, los enlaces, los proyectos, el recorrido y las etiquetas. Para añadir una red, agregar un elemento a `profile.socials` con el nombre y la URL del perfil confirmado. Se usa también en `Person.sameAs`.
- [app/page.tsx](app/page.tsx) establece el orden de las secciones. Los componentes en [components](components/) se renderizan al compilar. El sitio mantiene anclas para las secciones de la versión anterior.
- [app/globals.css](app/globals.css) contiene la paleta, las fuentes y la retícula. [components/Signature.tsx](components/Signature.tsx) genera las curvas. El monograma se usa en la cabecera, el favicon y el ícono de Apple.
- [app/layout.tsx](app/layout.tsx) define los metadatos, el JSON-LD y la integración previa con Plausible. Revisar también la [imagen social de 1200 × 630](public/og/agustin-aused.png) al cambiar la identidad. La URL base está en [lib/site.ts](lib/site.ts).
- Las fuentes locales incluyen las licencias de [Instrument Serif](public/fonts/instrumentserif-OFL.txt) y de [Geist y Geist Mono](public/fonts/geist-OFL.txt). Instrument Serif está recortada para español e inglés. Geist Mono contiene las letras de los rótulos EBCDIC y ASCII, espacios y cifras. Ampliar ese subconjunto si se incorporan otros rótulos técnicos.

Las futuras rutas de notas, laboratorio y actividad actual podrán agregarse como páginas de App Router cuando haya material para publicar. Incorporarlas entonces a [app/sitemap.ts](app/sitemap.ts).

## Publicación y reversión

El [workflow](.github/workflows/deploy.yml) instala con `npm ci`, compila y publica `out/` en GitHub Pages. Conservar `public/CNAME` y `public/.nojekyll`.

1. Revisar los cambios de la rama de trabajo y la exportación local. Verificar enlaces, metadatos, contenido y capturas.
2. Solo con autorización para publicar, integrar los cambios revisados en `main`. Un push con cambios en las rutas incluidas en el workflow inicia el despliegue. La ejecución manual también publica.
3. Revisar el resultado de Actions y comprobar en el dominio la portada, los íconos, la imagen social, el sitemap y la respuesta efectiva de robots.txt.
4. Para revertir una publicación, preparar una rama desde `main` y revertir el commit de integración con `git revert`. Para un merge de dos padres usar `git revert -m 1 <sha-del-merge>` tras verificar el primer padre. Validar la reversión y aprobarla antes de volver a publicar. La base original de este rediseño fue `201e9bb`.
