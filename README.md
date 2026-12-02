# Cápsula 2026: el próximo Gobierno

Un cuestionario para dejar escrito, con cifras, qué esperas y qué temes del Gobierno que salga de las elecciones generales del 29 de noviembre de 2026, y comprobarlo al final de la legislatura.

- **107 preguntas en 17 bloques**: formación y estabilidad del Gobierno, economía, pensiones, pobreza y protección social, coste de la vida, vivienda, inmigración, violencia de género e igualdad, sanidad, educación, aborto y eutanasia, derechos LGTBI, clima, energía e incendios, Cataluña, instituciones, calidad democrática y seguridad, libertades y cooperación, y relaciones con Israel, Estados Unidos y Marruecos.
- **Versión corta (30 preguntas) y completa**: se elige al empezar y se puede ampliar al final sin perder nada. La corta solo filtra qué se ve; el código y el QR son los mismos, con el resto en blanco. Los PDF y la evaluación solo muestran lo respondido.
- **Una pregunta por pantalla** por defecto, o todas seguidas con el botón «Lista».
- En las preguntas con cifras, la opción central contiene el dato de hoy, con el mismo recorrido hacia arriba que hacia abajo.
- Los datos de partida anuales son de años completos, y las cantidades en euros (SMI, salario medio, pensión, becas, vivienda, alquiler) se preguntan **deflactadas**, en euros del año de partida: para evaluarlas, multiplica el valor final por el IPC de partida y divídelo por el IPC final (índice general del INE).
- En cada pregunta marcas lo que crees que pasará, cuánta seguridad tienes y si para ti sería una esperanza o un miedo.
- **Las respuestas no se guardan ni se envían**: el PDF se genera en tu navegador e incluye un código para recuperar tus respuestas.
- **Analítica anónima** con [GoatCounter](https://www.goatcounter.com), sin cookies: una visita por carga de página (siempre con la ruta «/», nunca lo que va tras `#`) y un evento por PDF descargado (`pdf-respuestas` o `pdf-evaluacion`), sin contenido. Todo está en `js/analitica.js`. El panel está en `https://capsula2026.goatcounter.com`; si cambia el nombre de la cuenta, cambia `SITIO` en ese archivo.
- El PDF lleva un **QR** que abre «Evaluar al final» con tus respuestas ya cargadas. El código va tras `#evaluar=`, la parte del enlace que el navegador nunca envía al servidor. Apunta a la dirección de `URL_WEB` en `js/comun.js`: si la web cambia de sitio, los QR impresos dejan de funcionar (el código escrito sigue valiendo).
- La pestaña «Evaluar al final» compara tus respuestas con los **resultados oficiales** que publica quien mantiene la web, y calcula tus aciertos, tu calibración y si se cumplieron más tus miedos o tus esperanzas.

Las cifras de partida son las publicadas a 1 de diciembre de 2026 por el INE, el Banco de España, Hacienda, Eurostat, la OTAN, la Comisión Europea, la Seguridad Social, Interior, Sanidad, Igualdad, el CGPJ, la Fiscalía, ILGA-Europe, EFFIS, el MITECO, Red Eléctrica, Derechos Sociales, el Consejo de la Juventud, Reporteros Sin Fronteras, Exteriores, la OCDE, el Ministerio de Vivienda, el Ministerio de Trabajo, el SEPE, el Ministerio de Educación, la Agencia Tributaria, la CNMC, el BOE e idealista.

## Cómo está hecho

Web estática, sin servidor ni paso de compilación: GitHub Pages sirve los archivos tal cual. La interfaz usa [Alpine.js](https://alpinejs.dev); el PDF, jsPDF y jspdf-autotable, y el QR, qrcode-generator. Las cuatro librerías y las tipografías (Newsreader y Public Sans, en `vendor/fuentes/`) están copiadas en `vendor/` para que la página siga funcionando aunque desaparezca un CDN; jsPDF solo se carga al pulsar «Descargar PDF». Si no carga, la página recurre al diálogo de imprimir.

```
index.html             La página: maquetado con atributos de Alpine (x-for, x-model…)
estilos.css            Estilos de pantalla y de impresión
preguntas.js           Bloques, preguntas y opciones (solo datos)
resultados/oficiales.js  Qué pasó de verdad en cada pregunta
js/comun.js            Listas comunes (votos, fuentes, seguridad…), registro del cuestionario y textos
js/codigo.js           Formato del código de respuestas
js/estadisticas.js     Aciertos, calibración, Brier y veredicto esperanza/miedo
js/pdf.js              Generación y descarga de los PDF
js/app.js              Estado de la página y acciones de los botones
```

Para probarla en local: `python3 -m http.server 8765` y abre http://localhost:8765.

**Al publicar cambios**, sube el `?v=` de todos los archivos propios enlazados en `index.html` (por ejemplo, con `sed -i '' 's/?v=[0-9]*/?v=20261203/' index.html`). GitHub Pages deja guardarlos 10 minutos en el navegador, y mezclar el HTML nuevo con un JS o CSS antiguo deja la página en blanco. Esto incluye `resultados/oficiales.js`.

## Códigos y cambios en las preguntas

El código guarda las respuestas **por posición**. Hasta que se publique la web, las preguntas de `preguntas.js` se pueden cambiar con libertad. Una vez publicada, no cambies el número ni el orden de bloques, preguntas u opciones: los códigos ya impresos dejarían de cargar o cargarían mal. Corregir una errata en un texto sí es seguro.

### Versión corta

Son las preguntas con `corta: true` en `preguntas.js`. La marca no interviene en el código: se puede cambiar incluso con la web publicada. Criterios de selección: al menos una pregunta por bloque, equilibrio entre lo que ilusiona o asusta a cada lado, mezcla de cifras oficiales y decisiones legales, y preferencia por lo fácil de comprobar.

## Resultados oficiales

Los resultados no los marca cada persona: están en `resultados/oficiales.js` y los pone quien mantiene la web. Se pueden ir añadiendo durante la legislatura; las preguntas que no estén ahí salen como «pendiente» y no cuentan en la puntuación.

Para rellenarlos, abre la vista oculta `/#resultados`, que no está enlazada desde la web:

1. Marca qué pasó en cada pregunta, o «No se puede saber». Puedes añadir el dato concreto y el enlace a la fuente.
2. Descarga `oficiales.js`, sustituye con él `resultados/oficiales.js` y publica.

La vista carga los resultados ya publicados, así que cada vez solo añades los nuevos. Cada entrada identifica la pregunta y la opción por su **texto exacto**: si cambias el texto de una pregunta u opción, vuelve a marcar su resultado.

