/* Datos comunes y registro del cuestionario.
   Se carga antes que preguntas.js, que llama a Capsula.registrar(). */

const Capsula = {
  // Nivel de seguridad y su letra en el código ('5' = 50 %, '6' = 60 %… '0' = 99 %).
  SEGURIDAD: [50, 60, 70, 80, 90, 99],
  LETRAS_SEGURIDAD: '567890',

  // Cómo valora la persona que ocurra lo que ha elegido: [letra en el código, texto, clase CSS].
  VALORACION: [
    ['E', 'Esperanza', 'h'],
    ['M', 'Miedo', 'f'],
    ['N', 'Me da igual', ''],
  ],

  VOTOS: ['PP', 'PSOE', 'Vox', 'Frente Amplio', 'Podemos', 'Otro partido', 'Blanco o nulo', 'No voté', 'Prefiero no decirlo'],

  // Los tres primeros cuentan como miedo y los tres últimos como esperanza.
  SENTIMIENTO: ['Mucho miedo', 'Bastante miedo', 'Algo de miedo', 'Ni una cosa ni otra', 'Algo de esperanza', 'Bastante esperanza', 'Mucha esperanza'],

  FUENTES: ['Televisión', 'Radio', 'Prensa (papel o web)', 'Redes sociales', 'YouTube o pódcast', 'WhatsApp o Telegram', 'Conversaciones'],

  // De dónde sale la idea de la persona en cada bloque.
  ORIGENES: ['Medios que suelo seguir', 'Medios con los que no coincido', 'Redes sociales', 'Conversaciones', 'Datos oficiales o estudios', 'Intuición o experiencia'],

  // Dirección pública de la web. El QR del PDF apunta aquí: si la web cambia de sitio,
  // los QR ya impresos dejan de funcionar (el código escrito sigue valiendo).
  URL_WEB: 'https://capsulaelectoral.github.io/',

  cuestionario: null,

  /* preguntas.js registra el cuestionario. Se añade la lista plana de preguntas
     (cada una sabe a qué bloque pertenece) y la longitud de sus códigos. */
  registrar(cuestionario) {
    cuestionario.preguntas = cuestionario.bloques.flatMap((bloque, b) =>
      bloque.preguntas.map(p => ({ ...p, bloque: b })));
    cuestionario.preguntas.forEach((p, i) => { p.indice = i; });
    cuestionario.bloques.forEach((bloque, b) => {
      bloque.lista = cuestionario.preguntas.filter(p => p.bloque === b);
    });
    cuestionario.cortas = cuestionario.preguntas.filter(p => p.corta);
    // prefijo + fecha (8) + voto, ideología, sentimiento (3) + fuentes (2) + un origen por bloque
    // + tres caracteres por pregunta + suma de control (2)
    cuestionario.longitudCodigo = 1 + 8 + 5 + cuestionario.bloques.length + cuestionario.preguntas.length * 3 + 2;
    this.cuestionario = cuestionario;
  },

  /* ---- Resultados oficiales (resultados/oficiales.js) ----
     Los pone quien mantiene la web, no cada persona. Cada entrada identifica la pregunta y
     la opción que ocurrió por su texto exacto. */

  oficiales: { actualizado: '', entradas: [] },

  registrarResultados(oficiales) {
    this.oficiales = oficiales;
  },

  /* Resultado de cada pregunta: { opcion, dato, fuente }.
     opcion: n = la que ocurrió · -2 = no se puede saber · -1 = pendiente (sin dato todavía,
     o el texto de la opción no coincide con ninguna de la pregunta). */
  resultadosDe(cuestionario) {
    const porTexto = new Map(this.oficiales.entradas.map(e => [e.pregunta, e]));
    return cuestionario.preguntas.map(p => {
      const e = porTexto.get(p.texto);
      if (!e) return { opcion: -1, dato: '', fuente: '' };
      const opcion = e.ocurrio === null ? -2 : p.opciones.indexOf(e.ocurrio);
      return { opcion, dato: e.dato || '', fuente: e.fuente || '' };
    });
  },

  // Las preguntas de la lista que la persona respondió: son las que salen en los PDF y al evaluar.
  contestadas(preguntas, estado) {
    return preguntas.filter(p => estado.respuestas[p.indice].opcion >= 0);
  },

  /* Enlace que abre «Evaluar al final» con las respuestas ya cargadas.
     El código va tras '#': esa parte de la dirección nunca se envía al servidor. */
  enlaceEvaluacion(codigo) {
    return this.URL_WEB + '#evaluar=' + codigo.replace(/\s+/g, '');
  },

  // Matriz del QR (librería vendor/qrcode-generator). Corrección de errores M: aguanta
  // manchas y arrugas pequeñas sin que el código crezca demasiado.
  qr(texto) {
    const q = qrcode(0, 'M');
    q.addData(texto);
    q.make();
    return q;
  },

  /* ---- Textos que comparten la página y los PDF ---- */

  // '20261201' → '01/12/2026'
  fecha(d) {
    return d ? `${d.slice(6, 8)}/${d.slice(4, 6)}/${d.slice(0, 4)}` : '';
  },

  lineasPerfil(estado, alias) {
    const fuentes = this.FUENTES.filter((_, i) => estado.fuentes[i]).join(', ') || '—';
    const o = (lista, i) => (i < 0 ? '—' : lista[i]);
    return [
      `Nombre: ${alias || '—'}   ·   Fecha: ${this.fecha(estado.fecha) || '—'}   ·   Voto 29N: ${o(this.VOTOS, estado.voto)}`,
      `Ideología (0-10): ${estado.ideologia < 0 ? '—' : estado.ideologia}   ·   Sentimiento: ${o(this.SENTIMIENTO, estado.sentimiento)}`,
      `Noticias por: ${fuentes}`,
    ];
  },

  // Aviso de que el informe no incluye las preguntas en blanco (vacío si están todas).
  textoContestadas(cuestionario, estado) {
    const n = this.contestadas(cuestionario.preguntas, estado).length;
    const total = cuestionario.preguntas.length;
    return n === total ? '' : `${n} de ${total} preguntas respondidas. Solo aparecen las respondidas, con su número en el cuestionario completo.`;
  },

  textoOrigen(estado, b) {
    return estado.origen[b] < 0 ? '—' : this.ORIGENES[estado.origen[b]];
  },

  textoSeguridad(r) {
    return r.seguridad < 0 ? '—' : this.SEGURIDAD[r.seguridad] + ' %';
  },

  textoValoracion(r) {
    return r.valoracion < 0 ? '—' : this.VALORACION[r.valoracion][1];
  },

  // «Opción (80 %) · Miedo»
  textoRespuesta(pregunta, r) {
    if (r.opcion < 0) return '—';
    return pregunta.opciones[r.opcion]
      + (r.seguridad < 0 ? '' : ` (${this.SEGURIDAD[r.seguridad]} %)`)
      + (r.valoracion < 0 ? '' : ' · ' + this.VALORACION[r.valoracion][1]);
  },

  textoResultado(pregunta, resultado) {
    return resultado >= 0 ? pregunta.opciones[resultado] : resultado === -2 ? 'No se puede saber' : 'Pendiente';
  },

  textoAcierto(r, resultado) {
    if (r.opcion < 0 || resultado < 0) return '';
    return r.opcion === resultado ? 'Acierto' : 'Fallo';
  },
};
