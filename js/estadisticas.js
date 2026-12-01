/* Cálculo de la evaluación: aciertos, calibración, Brier y el veredicto esperanza/miedo.
   Solo cuentan las preguntas que la persona respondió y cuyo resultado se conoce. */

const Estadisticas = (() => {
  const pct = x => Math.round(x * 100) + ' %';
  const decimal = x => x.toFixed(2).replace('.', ',');

  /* Agrupa las preguntas que cumplen el filtro.
     n: preguntas · acierto: tasa de acierto · seguridad: seguridad media · brier: error cuadrático medio. */
  function grupo(cuestionario, estado, resultados, filtro) {
    let n = 0, aciertos = 0, seguridad = 0, brier = 0;
    cuestionario.preguntas.forEach((p, i) => {
      const r = estado.respuestas[i];
      if (r.opcion < 0 || resultados[i] < 0 || !filtro(r, p)) return;
      const acierto = resultados[i] === r.opcion ? 1 : 0;
      const prob = r.seguridad < 0 ? 0.5 : Capsula.SEGURIDAD[r.seguridad] / 100;
      n++;
      aciertos += acierto;
      seguridad += prob;
      brier += (prob - acierto) ** 2;
    });
    return { n, acierto: n ? aciertos / n : 0, seguridad: n ? seguridad / n : 0, brier: n ? brier / n : 0 };
  }

  function veredicto(esperanza, miedo) {
    if (esperanza.n < 4 || miedo.n < 4) return 'Con pocas preguntas evaluadas todavía no hay un patrón claro.';
    const d = esperanza.acierto - miedo.acierto;
    if (Math.abs(d) < 0.1) return 'Tus esperanzas y tus miedos se cumplieron en proporción parecida: no se aprecia que una emoción te sesgara más que la otra.';
    if (d < 0) return `Tus miedos se cumplieron más (${pct(miedo.acierto)}) que tus esperanzas (${pct(esperanza.acierto)}): tendiste a esperar más de lo que el Gobierno acabó haciendo.`;
    return `Tus esperanzas se cumplieron más (${pct(esperanza.acierto)}) que tus miedos (${pct(miedo.acierto)}): tendiste a temer escenarios que no llegaron.`;
  }

  function calibracion(todo) {
    const exceso = todo.seguridad - todo.acierto;
    if (Math.abs(exceso) < 0.08) return 'Tu seguridad estuvo bien ajustada a tus aciertos.';
    if (exceso > 0) return `Pecaste de exceso de confianza: decías estar seguro al ${pct(todo.seguridad)} de media y acertaste el ${pct(todo.acierto)}.`;
    return `Fuiste más prudente de la cuenta: acertaste el ${pct(todo.acierto)} con una seguridad media del ${pct(todo.seguridad)}.`;
  }

  function calcular(cuestionario, estado, resultados) {
    const g = filtro => grupo(cuestionario, estado, resultados, filtro);
    const todo = g(() => true);
    const porValoracion = Capsula.VALORACION.map((v, j) => [v[1], g(r => r.valoracion === j)]);
    const [esperanza, miedo] = porValoracion.map(x => x[1]);
    return {
      todo,
      porValoracion,
      porSeguridad: Capsula.SEGURIDAD.map((s, j) => ['Dijiste ' + s + ' %', g(r => r.seguridad === j)]),
      porOrigen: Capsula.ORIGENES.map((o, j) => [o, g((r, p) => estado.origen[p.bloque] === j)]),
      veredicto: veredicto(esperanza, miedo),
      calibracion: calibracion(todo),
    };
  }

  return { calcular, pct, decimal };
})();
