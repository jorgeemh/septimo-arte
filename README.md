# El Nacimiento del Séptimo Arte

Una cronología interactiva de la historia, la ciencia y la economía detrás de las
imágenes en movimiento — del anhelo del movimiento (precine) a la fábrica de mitos
de Hollywood y el Star-System.

Sitio web estático (HTML + CSS + JavaScript, sin dependencias) con estética de
archivo de cine mudo: tipografía grabada, grano de película, perforaciones de
celuloide e imágenes en sepia que recuperan su color al pasar el ratón.

## Estructura

```
.
├── index.html        · contenido en 6 bobinas + cronología + glosario
├── css/styles.css    · sistema de diseño cinematográfico
├── js/main.js        · scroll, cronología interactiva, navegación móvil
└── assets/img/        · imágenes optimizadas
```

## Ver en local

No requiere build. Abre `index.html` en el navegador, o levanta un servidor estático:

```bash
python3 -m http.server 4318
# luego abre http://localhost:4318
```

## Despliegue

Sitio 100 % estático: cualquier hosting estático lo sirve tal cual (Vercel,
Netlify, GitHub Pages…). En Vercel basta con importar el repositorio; no hay que
configurar nada.
