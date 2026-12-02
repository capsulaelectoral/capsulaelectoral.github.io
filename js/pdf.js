/* PDF generado en el navegador con jsPDF (vendor/). Nada sale del ordenador.
   Las librerías se cargan solo al pulsar «Descargar PDF». */

const Pdf = (() => {
  const LIBRERIAS = ['vendor/jspdf-2.5.1.umd.min.js', 'vendor/jspdf-autotable-3.8.2.min.js'];
  let cargando = null;

  function cargarLibrerias() {
    if (window.jspdf && window.jspdf.jsPDF.API.autoTable) return Promise.resolve();
    if (cargando) return cargando;
    const una = src => new Promise((ok, mal) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = ok;
      s.onerror = () => mal(new Error('No se pudo cargar ' + src));
      document.head.appendChild(s);
    });
    cargando = una(LIBRERIAS[0]).then(() => una(LIBRERIAS[1])).catch(e => { cargando = null; throw e; });
    return cargando;
  }

  /* ---- Maquetación ---- */

  function nuevo() {
    const doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', compress: true });
    return { doc, margen: 42, ancho: doc.internal.pageSize.getWidth() - 84, alto: doc.internal.pageSize.getHeight(), y: 48 };
  }

  function texto(P, contenido, { size = 10, bold = false, gap = 4, font = 'helvetica', color = 20 } = {}) {
    const d = P.doc;
    d.setFont(font, bold ? 'bold' : 'normal');
    d.setFontSize(size);
    d.setTextColor(color);
    const lineas = d.splitTextToSize(String(contenido), P.ancho);
    const alto = size * 1.3;
    if (P.y + lineas.length * alto > P.alto - 56) { d.addPage(); P.y = 48; }
    d.text(lineas, P.margen, P.y + size);
    P.y += lineas.length * alto + gap;
  }

  function saltoSiFalta(P, espacio) {
    if (P.y > P.alto - espacio) { P.doc.addPage(); P.y = 48; }
  }

  function tabla(P, cabecera, filas, anchos) {
    P.doc.autoTable({
      startY: P.y,
      head: [cabecera],
      body: filas,
      margin: { left: P.margen, right: P.margen, top: 48, bottom: 56 },
      rowPageBreak: 'avoid',
      styles: { font: 'helvetica', fontSize: 8, cellPadding: 3, valign: 'top', textColor: 20, lineColor: 200, lineWidth: 0.5, overflow: 'linebreak' },
      headStyles: { fillColor: [27, 30, 37], textColor: 255, fontStyle: 'bold' },
      // La última columna ocupa lo que quede.
      columnStyles: Object.fromEntries(anchos.map((w, i) => [i, { cellWidth: i === anchos.length - 1 ? 'auto' : w }])),
    });
    P.y = P.doc.lastAutoTable.finalY + 14;
  }

  // Dibuja el QR en vectorial (nítido a cualquier tamaño). Cada tramo seguido de módulos
  // negros de una fila es un solo rectángulo, para que el PDF no pese de más.
  function dibujarQr(P, enlace, x, y, lado) {
    const q = Capsula.qr(enlace), n = q.getModuleCount(), m = lado / n;
    P.doc.setFillColor(0);
    for (let f = 0; f < n; f++) {
      for (let c = 0; c < n; c++) {
        if (!q.isDark(f, c)) continue;
        const inicio = c;
        while (c + 1 < n && q.isDark(f, c + 1)) c++;
        // Un poco más de alto que el módulo para que no queden rayas finas entre filas.
        P.doc.rect(x + inicio * m, y + f * m, (c - inicio + 1) * m, m + 0.05, 'F');
      }
    }
  }

  // QR a la izquierda (unos 4 cm) y su explicación a la derecha.
  function bloqueQr(P, enlace, titulo, explicacion) {
    const lado = 116, hueco = 18, d = P.doc;
    saltoSiFalta(P, lado + 40);
    dibujarQr(P, enlace, P.margen, P.y, lado);
    const x = P.margen + lado + hueco, ancho = P.ancho - lado - hueco;
    let y = P.y + 12;
    d.setFont('helvetica', 'bold'); d.setFontSize(11); d.setTextColor(20);
    d.text(titulo, x, y);
    y += 16;
    d.setFont('helvetica', 'normal'); d.setFontSize(9.5); d.setTextColor(60);
    const lineas = d.splitTextToSize(explicacion, ancho);
    d.text(lineas, x, y);
    P.y += lado + 16;
  }

  function piePagina(P, etiqueta) {
    const d = P.doc, n = d.getNumberOfPages();
    for (let i = 1; i <= n; i++) {
      d.setPage(i);
      d.setFont('helvetica', 'normal');
      d.setFontSize(8);
      d.setTextColor(110);
      d.text(`${etiqueta} · página ${i} de ${n}`, P.margen, P.alto - 28);
    }
  }

  /* ---- Documentos ---- */

  function respuestas(cuestionario, estado, alias, codigo) {
    const P = nuevo();
    texto(P, 'Cápsula 2026 · Lo que espero y lo que temo del próximo Gobierno', { size: 17, bold: true, gap: 6 });
    texto(P, 'Sobre cerrado tras las elecciones generales del 29 de noviembre de 2026. Ábrase al final de la legislatura.', { gap: 8 });
    Capsula.lineasPerfil(estado, alias).forEach(l => texto(P, l, { size: 9.5, gap: 1 }));
    const aviso = Capsula.textoContestadas(cuestionario, estado);
    if (aviso) texto(P, aviso, { size: 9.5, gap: 1 });
    P.y += 14;
    const enlace = Capsula.enlaceEvaluacion(codigo);
    const explicacionQr = 'Escanéalo con el móvil al final de la legislatura: abre la web en «Evaluar al final» con todas tus respuestas ya cargadas. '
      + 'Si el enlace no funciona, pega el código escrito al final de este documento.';
    bloqueQr(P, enlace, 'Abre el sobre con este QR', explicacionQr);

    cuestionario.bloques.forEach((bloque, b) => {
      const contestadas = Capsula.contestadas(bloque.lista, estado);
      if (!contestadas.length) return;
      saltoSiFalta(P, 150);
      texto(P, bloque.titulo, { size: 12.5, bold: true, gap: 2 });
      texto(P, 'Mi idea sale sobre todo de: ' + Capsula.textoOrigen(estado, b), { size: 8.5, color: 90 });
      const filas = [];
      contestadas.forEach(p => {
        const r = estado.respuestas[p.indice];
        filas.push([
          String(p.indice + 1),
          p.texto + (p.base ? '\nPartida: ' + p.base : ''),
          p.opciones[r.opcion],
          Capsula.textoSeguridad(r),
          Capsula.textoValoracion(r),
          '[   ] Acerté\n[   ] Fallé\n[   ] No se sabe',
        ]);
      });
      tabla(P, ['#', 'Pregunta y punto de partida', 'Mi predicción', 'Seguridad', 'Para mí', 'Lo que pasó'], filas, [20, 203, 107, 46, 57, 75]);
    });

    saltoSiFalta(P, 220);
    texto(P, 'Código para cargar estas respuestas', { size: 12.5, bold: true, gap: 2 });
    texto(P, 'Guárdalo. Al final de la legislatura pégalo en la pestaña «Evaluar al final» de la misma web.', { size: 9.5 });
    texto(P, codigo, { size: 11, font: 'courier', gap: 12 });
    bloqueQr(P, enlace, 'O escanea este QR', 'Lleva a ' + Capsula.URL_WEB + ' con tus respuestas cargadas. Tus respuestas no pasan por ningún servidor: van en la parte del enlace que el navegador no envía.');
    texto(P, 'Si lo evalúas a mano', { size: 12.5, bold: true, gap: 2 });
    [
      '1) Marca «Acerté» o «Fallé» en cada fila con los datos oficiales.',
      '2) Aciertos ÷ preguntas evaluadas = tu tasa de acierto.',
      '3) Compara la tasa de acierto de las filas «Esperanza» con la de las filas «Miedo».',
      '4) Compara tu seguridad media con tu tasa de acierto: si la seguridad es mucho mayor, pecaste de exceso de confianza.',
    ].forEach(l => texto(P, l, { size: 9.5, gap: 2 }));
    piePagina(P, 'Cápsula 2026');
    return P.doc.output('blob');
  }

  function evaluacion(cuestionario, estado, oficiales, stats) {
    const { pct, decimal } = Estadisticas;
    const resultados = oficiales.map(o => o.opcion);
    const resueltas = resultados.filter(r => r !== -1).length;
    const P = nuevo();
    texto(P, 'Cápsula 2026 · Evaluación', { size: 17, bold: true, gap: 6 });
    texto(P, `Respuestas del ${Capsula.fecha(estado.fecha)} contrastadas el ${Capsula.fecha(Codigo.hoy())}.`, { gap: 6 });
    Capsula.lineasPerfil(estado, '').forEach(l => texto(P, l.replace(/^Nombre: —\s+·\s+/, ''), { size: 9.5, gap: 1 }));
    P.y += 6;
    const act = Capsula.oficiales.actualizado;
    texto(P, `Resultados oficiales${act ? ' actualizados el ' + Capsula.fecha(act) : ''}: ${resueltas} de ${cuestionario.preguntas.length} preguntas resueltas. Las pendientes no cuentan.`, { size: 9.5, color: 60, gap: 10 });

    const t = stats.todo;
    if (t.n) {
      texto(P, `Aciertos: ${pct(t.acierto)} de ${t.n} preguntas · Seguridad media: ${pct(t.seguridad)} · Brier: ${decimal(t.brier)} (0 perfecto; 0,25 = azar)`, { size: 10.5, bold: true, gap: 6 });
      texto(P, stats.veredicto + ' ' + stats.calibracion, { size: 10.5, gap: 10 });
      const filas = [];
      const fila = (etiqueta, g) => { if (g.n) filas.push([etiqueta, String(g.n), pct(g.acierto), pct(g.seguridad), decimal(g.brier)]); };
      stats.porValoracion.forEach(([e, g]) => fila(e, g));
      stats.porSeguridad.forEach(([e, g]) => fila(e, g));
      stats.porOrigen.forEach(([e, g]) => fila('Fuente: ' + e, g));
      tabla(P, ['Grupo', 'Preguntas', 'Aciertos', 'Seguridad media', 'Brier'], filas, [208, 75, 75, 75, 75]);
    }

    const aviso = Capsula.textoContestadas(cuestionario, estado);
    if (aviso) texto(P, aviso, { size: 9.5, color: 60, gap: 8 });
    texto(P, 'Detalle', { size: 12.5, bold: true, gap: 4 });
    tabla(P, ['#', 'Pregunta', 'Dijiste', 'Pasó', 'Resultado'], Capsula.contestadas(cuestionario.preguntas, estado).map(p => [
      String(p.indice + 1),
      p.texto,
      Capsula.textoRespuesta(p, estado.respuestas[p.indice]),
      Capsula.textoResultado(p, resultados[p.indice]) + (oficiales[p.indice].dato ? '\n' + oficiales[p.indice].dato : '') + (oficiales[p.indice].fuente ? '\n' + oficiales[p.indice].fuente : ''),
      Capsula.textoAcierto(estado.respuestas[p.indice], resultados[p.indice]),
    ]), [20, 178, 114, 140, 56]);
    piePagina(P, 'Cápsula 2026 · Evaluación');
    return P.doc.output('blob');
  }

  /* ---- Guardar ---- */

  // Dentro de Claude la página no puede descargar con un enlace: usa el permiso «downloads».
  const enClaude = Boolean(window.claude && typeof window.claude.use === 'function');

  async function guardar(nombre, blob) {
    if (enClaude) {
      const d = await window.claude.use('downloads').catch(() => null);
      if (!d) return 'Esta vista no permite descargar archivos: abre la página en el navegador de un ordenador.';
      try {
        await d.save({ filename: nombre, data: blob });
        return 'PDF guardado.';
      } catch (e) {
        const c = e && e.code;
        return c === 'declined' ? 'Descarga cancelada.'
          : c === 'rate_limited' ? 'Espera un momento y vuelve a intentarlo.'
          : c === 'host_unavailable' ? 'Esta app no puede guardar archivos: abre la página en un navegador.'
          : 'No se pudo guardar el PDF.';
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    return 'PDF descargado.';
  }

  return { cargarLibrerias, respuestas, evaluacion, guardar, enClaude };
})();
