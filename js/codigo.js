/* Códigos que guardan las respuestas sin servidor.

   Código de respuestas (ejemplo con una edición de prefijo '1'):
     1 20261201 3 7 5 0a 4-2… 2c-E 0-M … k3
     │ │        │ │ │ │  │      │          └ suma de control (2 caracteres)
     │ │        │ │ │ │  │      └ por pregunta: opción (base 36), seguridad (LETRAS_SEGURIDAD), valoración (E/M/N)
     │ │        │ │ │ │  └ por bloque: de dónde sale la idea (base 36)
     │ │        │ │ │ └ fuentes de noticias: máscara de bits en hexadecimal
     │ │        │ │ └ sentimiento + 1
     │ │        │ └ ideología 0–10 en base 36 (10 = 'a')
     │ │        └ voto (índice en base 36)
     │ └ fecha en que se rellenó (AAAAMMDD)
     └ prefijo de la edición
   Un '-' significa «sin responder». Se muestra en grupos de 6 separados por espacios.

   Código de resultados: 'R' + prefijo + un carácter por pregunta
     (opción que ocurrió en base 36, 'x' = no se puede saber, '-' = sin evaluar).

   El formato debe seguir siendo exactamente este: hay códigos impresos en PDF. */

const Codigo = (() => {
  const base36 = n => n.toString(36);
  const leer36 = c => (c === '-' ? -1 : parseInt(c, 36));
  const enGrupos = s => s.match(/.{1,6}/g).join(' ');

  function sumaControl(s) {
    let h = 0;
    for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 1296;
    return h.toString(36).padStart(2, '0');
  }

  function hoy() {
    const d = new Date();
    return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  }

  function estadoVacio(edicion) {
    return {
      fecha: '',
      voto: -1,
      ideologia: -1,
      sentimiento: -1,
      fuentes: Capsula.FUENTES.map(() => false),
      origen: edicion.bloques.map(() => -1),
      respuestas: edicion.preguntas.map(() => ({ opcion: -1, seguridad: -1, valoracion: -1 })),
    };
  }

  function codificar(edicion, estado) {
    const mascara = estado.fuentes.reduce((m, marcada, i) => (marcada ? m | (1 << i) : m), 0);
    let s = edicion.prefijo + (estado.fecha || hoy());
    s += estado.voto < 0 ? '-' : base36(estado.voto);
    s += estado.ideologia < 0 ? '-' : base36(estado.ideologia);
    s += estado.sentimiento < 0 ? '-' : String(estado.sentimiento + 1);
    s += mascara.toString(16).padStart(2, '0');
    s += estado.origen.map(o => (o < 0 ? '-' : base36(o))).join('');
    s += estado.respuestas.map(r =>
      (r.opcion < 0 ? '-' : base36(r.opcion)) +
      (r.seguridad < 0 ? '-' : Capsula.LETRAS_SEGURIDAD[r.seguridad]) +
      (r.valoracion < 0 ? '-' : Capsula.VALORACION[r.valoracion][0])
    ).join('');
    return enGrupos(s + sumaControl(s));
  }

  /* Devuelve { edicion, estado }. La edición se reconoce por el prefijo y la longitud. */
  function decodificar(texto) {
    const s = texto.replace(/\s+/g, '');
    const edicion = Capsula.ediciones.find(e => e.prefijo === s[0] && e.longitudCodigo === s.length);
    if (!edicion) throw new Error('El código no tiene el formato esperado: comprueba que lo has copiado entero.');
    if (sumaControl(s.slice(0, -2)) !== s.slice(-2)) throw new Error('El código tiene algún carácter mal copiado.');

    const estado = estadoVacio(edicion);
    let i = 1;
    estado.fecha = s.slice(i, i + 8); i += 8;
    estado.voto = leer36(s[i++]);
    estado.ideologia = leer36(s[i++]);
    estado.sentimiento = s[i] === '-' ? -1 : Number(s[i]) - 1; i++;
    const mascara = parseInt(s.slice(i, i + 2), 16); i += 2;
    estado.fuentes = Capsula.FUENTES.map((_, f) => Boolean((mascara >> f) & 1));
    estado.origen = edicion.bloques.map(() => leer36(s[i++]));
    estado.respuestas = edicion.preguntas.map(() => {
      const r = {
        opcion: leer36(s[i]),
        seguridad: s[i + 1] === '-' ? -1 : Capsula.LETRAS_SEGURIDAD.indexOf(s[i + 1]),
        valoracion: Capsula.VALORACION.findIndex(v => v[0] === s[i + 2]),
      };
      i += 3;
      return r;
    });
    return { edicion, estado };
  }

  // Resultados: -1 sin evaluar, -2 no se puede saber, n = opción que ocurrió.
  function codificarResultados(edicion, resultados) {
    const s = 'R' + edicion.prefijo + resultados.map(x => (x === -1 ? '-' : x === -2 ? 'x' : base36(x))).join('');
    return enGrupos(s);
  }

  function decodificarResultados(edicion, texto) {
    const s = texto.replace(/\s+/g, '');
    if (!s.startsWith('R' + edicion.prefijo) || s.length !== edicion.longitudResultados) {
      throw new Error('El código de resultados no corresponde a esta edición del cuestionario.');
    }
    return [...s.slice(2)].map(c => (c === '-' ? -1 : c === 'x' ? -2 : parseInt(c, 36)));
  }

  return { hoy, estadoVacio, codificar, decodificar, codificarResultados, decodificarResultados };
})();
