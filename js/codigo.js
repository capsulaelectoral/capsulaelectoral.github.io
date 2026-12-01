/* Códigos que guardan las respuestas sin servidor.

   Código de respuestas:
     1 20261201 3 7 5 0a 4-2… 2c-E 0-M … k3
     │ │        │ │ │ │  │      │          └ suma de control (2 caracteres)
     │ │        │ │ │ │  │      └ por pregunta: opción (base 36), seguridad (LETRAS_SEGURIDAD), valoración (E/M/N)
     │ │        │ │ │ │  └ por bloque: de dónde sale la idea (base 36)
     │ │        │ │ │ └ fuentes de noticias: máscara de bits en hexadecimal
     │ │        │ │ └ sentimiento + 1
     │ │        │ └ ideología 0–10 en base 36 (10 = 'a')
     │ │        └ voto (índice en base 36)
     │ └ fecha en que se rellenó (AAAAMMDD)
     └ versión del formato (siempre '1')
   Un '-' significa «sin responder». Se muestra en grupos de 6 separados por espacios.

   El formato debe seguir siendo exactamente este: hay códigos impresos en PDF. */

const Codigo = (() => {
  const PREFIJO = '1';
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

  function estadoVacio(cuestionario) {
    return {
      fecha: '',
      voto: -1,
      ideologia: -1,
      sentimiento: -1,
      fuentes: Capsula.FUENTES.map(() => false),
      origen: cuestionario.bloques.map(() => -1),
      respuestas: cuestionario.preguntas.map(() => ({ opcion: -1, seguridad: -1, valoracion: -1 })),
    };
  }

  function codificar(cuestionario, estado) {
    const mascara = estado.fuentes.reduce((m, marcada, i) => (marcada ? m | (1 << i) : m), 0);
    let s = PREFIJO + (estado.fecha || hoy());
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

  /* Devuelve { cuestionario, estado }. */
  function decodificar(texto) {
    const s = texto.replace(/\s+/g, '');
    const cuestionario = Capsula.cuestionario;
    if (s[0] !== PREFIJO || s.length !== cuestionario.longitudCodigo) throw new Error('El código no tiene el formato esperado: comprueba que lo has copiado entero.');
    if (sumaControl(s.slice(0, -2)) !== s.slice(-2)) throw new Error('El código tiene algún carácter mal copiado.');

    const estado = estadoVacio(cuestionario);
    let i = 1;
    estado.fecha = s.slice(i, i + 8); i += 8;
    estado.voto = leer36(s[i++]);
    estado.ideologia = leer36(s[i++]);
    estado.sentimiento = s[i] === '-' ? -1 : Number(s[i]) - 1; i++;
    const mascara = parseInt(s.slice(i, i + 2), 16); i += 2;
    estado.fuentes = Capsula.FUENTES.map((_, f) => Boolean((mascara >> f) & 1));
    estado.origen = cuestionario.bloques.map(() => leer36(s[i++]));
    estado.respuestas = cuestionario.preguntas.map(() => {
      const r = {
        opcion: leer36(s[i]),
        seguridad: s[i + 1] === '-' ? -1 : Capsula.LETRAS_SEGURIDAD.indexOf(s[i + 1]),
        valoracion: Capsula.VALORACION.findIndex(v => v[0] === s[i + 2]),
      };
      i += 3;
      return r;
    });
    return { cuestionario, estado };
  }

  return { hoy, estadoVacio, codificar, decodificar };
})();
