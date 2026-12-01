# Cápsula 2026: el próximo Gobierno

Un cuestionario para dejar escrito, con cifras, qué esperas y qué temes del Gobierno que salga de las elecciones generales del 29 de noviembre de 2026, y comprobarlo al final de la legislatura.

- **96 preguntas en 17 bloques**: formación y estabilidad del Gobierno, economía, pensiones, pobreza y protección social, vivienda, inmigración, violencia de género e igualdad, sanidad, educación, aborto y eutanasia, derechos LGTBI, incendios forestales, clima y energía, Cataluña, instituciones y seguridad, libertades y acción exterior, y las siguientes elecciones.
- En las preguntas con cifras, la opción central contiene el dato de hoy, con el mismo recorrido hacia arriba que hacia abajo.
- En cada pregunta marcas lo que crees que pasará, cuánta seguridad tienes y si para ti sería una esperanza o un miedo.
- **Nada se guarda ni se envía**: el PDF se genera en tu navegador e incluye un código para recuperar tus respuestas.
- El PDF lleva un **QR** que abre «Evaluar al final» con tus respuestas ya cargadas. El código va tras `#evaluar=`, la parte del enlace que el navegador nunca envía al servidor. Apunta a la dirección de `URL_WEB` en `js/comun.js`: si la web cambia de sitio, los QR impresos dejan de funcionar (el código escrito sigue valiendo).
- La pestaña «Evaluar al final» compara tus respuestas con los **resultados oficiales** que publica quien mantiene la web, y calcula tus aciertos, tu calibración y si se cumplieron más tus miedos o tus esperanzas.

Las cifras de partida son las publicadas a 1 de diciembre de 2026 por el INE, el Banco de España, la Seguridad Social, Interior, Sanidad, Igualdad, el CGPJ, la Fiscalía, ILGA-Europe, EFFIS, el MITECO, Red Eléctrica, Derechos Sociales, el Consejo de la Juventud, Reporteros Sin Fronteras, Exteriores, la OCDE, el Ministerio de Vivienda, el Ministerio de Trabajo, el SEPE, el Ministerio de Educación, el BOE e idealista.

## Cómo está hecho

Web estática, sin servidor ni paso de compilación: GitHub Pages sirve los archivos tal cual. La interfaz usa [Alpine.js](https://alpinejs.dev); el PDF, jsPDF y jspdf-autotable, y el QR, qrcode-generator. Las cuatro librerías están copiadas en `vendor/` para que la página siga funcionando aunque desaparezca un CDN; jsPDF solo se carga al pulsar «Descargar PDF». Si no carga, la página recurre al diálogo de imprimir.

```
index.html             La página: maquetado con atributos de Alpine (x-for, x-model…)
estilos.css            Estilos de pantalla y de impresión
preguntas/             Una edición del cuestionario por archivo (solo datos)
resultados/oficiales.js  Qué pasó de verdad en cada pregunta
js/comun.js            Listas comunes (votos, fuentes, seguridad…), registro de ediciones y textos
js/codigo.js           Formato del código de respuestas
js/estadisticas.js     Aciertos, calibración, Brier y veredicto esperanza/miedo
js/pdf.js              Generación y descarga de los PDF
js/app.js              Estado de la página y acciones de los botones
tests/compatibilidad.mjs  Comprueba que los códigos de las ediciones publicadas se siguen leyendo
```

Para probarla en local: `python3 -m http.server 8765` y abre http://localhost:8765.

## Ediciones y códigos

El código guarda las respuestas **por posición**, así que una edición publicada no se puede tocar: cambiar el número o el orden de bloques, preguntas u opciones haría que los códigos ya impresos dejaran de cargar o cargaran mal. Corregir una errata en un texto sí es seguro.

Para cambiar el cuestionario:

1. Copia la última edición en `preguntas/edicion-05.js` y edítala.
2. Pon `edicion: '05'`, un `prefijo` de un carácter que no use ninguna otra edición (por ejemplo `'5'`) y `activa: true`; en la edición anterior pon `activa: false`.
3. Añade su `<script>` en `index.html`, junto a las demás ediciones.

La página rellena siempre la edición activa, pero «Evaluar al final» acepta códigos de cualquier edición registrada. Las ediciones 01–03 comparten el prefijo `1` porque se publicaron antes de que existiera el versionado; se distinguen por la longitud del código (198, 245 y 296 caracteres). La 04 usa el prefijo `4`.

Antes de publicar, ejecuta `node tests/compatibilidad.mjs`: genera códigos con el código original de cada edición publicada y comprueba que la página actual los lee igual. Cuando publiques una edición nueva, añade su commit a la lista `publicadas` del test.

## Resultados oficiales

Los resultados no los marca cada persona: están en `resultados/oficiales.js` y los pone quien mantiene la web. Se pueden ir añadiendo durante la legislatura; las preguntas que no estén ahí salen como «pendiente» y no cuentan en la puntuación.

Para rellenarlos, abre la vista oculta `/#resultados`, que no está enlazada desde la web:

1. Marca qué pasó en cada pregunta, o «No se puede saber». Puedes añadir el dato concreto y el enlace a la fuente.
2. Descarga `oficiales.js`, sustituye con él `resultados/oficiales.js` y publica.

La vista carga los resultados ya publicados, así que cada vez solo añades los nuevos. Cada entrada identifica la pregunta y la opción por su **texto exacto**, de modo que un resultado vale para todas las ediciones que tengan esa misma pregunta y esa misma opción. Si una edición antigua tenía otros tramos, esa pregunta queda pendiente en ella.

