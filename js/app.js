/* Estado y acciones de la página. El HTML (index.html) lee y escribe este estado con Alpine:
   x-model enlaza cada radio con estado.respuestas[i], y lo demás (contador, código,
   resultados) se recalcula solo. */

document.addEventListener('alpine:init', () => {
  Alpine.data('capsula', () => ({
    C: Capsula,
    pct: Estadisticas.pct,
    decimal: Estadisticas.decimal,

    vista: 'rellenar',

    // --- Rellenar ---
    edicion: Capsula.activa(),
    estado: Codigo.estadoVacio(Capsula.activa()),
    alias: '',
    retomarAbierto: false,
    textoRetomar: '',

    // --- Evaluar ---
    textoEvaluar: '',
    ev: null, // { edicion, estado } de las respuestas cargadas
    oficiales: [], // por pregunta de ev.edicion: { opcion, dato, fuente } (ver Capsula.resultadosDe)

    // --- Resultados oficiales (vista oculta #resultados, para quien mantiene la web) ---
    admin: null, // por pregunta de la edición activa: { opcion, dato, fuente }
    adminFecha: '',

    // Mensajes junto a cada grupo de botones
    msg: { barra: '', sobre: '', evaluar: '', evaluacion: '', admin: '' },
    generando: false,
    imprimiendo: '', // 'respuestas' | 'evaluacion' mientras se imprime

    init() {
      this.irAVista();
      window.addEventListener('hashchange', () => this.irAVista());
      window.addEventListener('afterprint', () => { this.imprimiendo = ''; });
      window.addEventListener('beforeunload', e => {
        if (this.respondidas > 0) { e.preventDefault(); e.returnValue = ''; }
      });
    },

    irAVista() {
      const v = location.hash.slice(1);
      // Llegada desde el QR del PDF: #evaluar=<código>
      if (v.startsWith('evaluar=')) {
        this.textoEvaluar = decodeURIComponent(v.slice('evaluar='.length));
        history.replaceState(null, '', '#evaluar'); // quita el código de la barra de direcciones
        this.vista = 'evaluar';
        this.cargarEvaluacion();
        return;
      }
      this.vista = ['rellenar', 'evaluar', 'como', 'resultados'].includes(v) ? v : 'rellenar';
      if (this.vista === 'resultados' && !this.admin) this.abrirAdmin();
    },

    // ---------- Rellenar ----------

    get respondidas() {
      return this.estado.respuestas.filter(r => r.opcion >= 0).length;
    },

    get codigo() {
      return Codigo.codificar(this.edicion, this.estado);
    },

    // QR en SVG para el informe impreso (el PDF lo dibuja por su cuenta).
    get qrSvg() {
      return Capsula.qr(Capsula.enlaceEvaluacion(this.codigo)).createSvgTag({ cellSize: 3, margin: 12, scalable: true }); // margen de 4 módulos, el mínimo del estándar
    },

    retomar() {
      try {
        const { edicion, estado } = Codigo.decodificar(this.textoRetomar);
        // Se compara el identificador: Alpine envuelve this.edicion en un proxy reactivo.
        if (edicion.edicion !== this.edicion.edicion) {
          this.msg.sobre = 'Ese código es de una edición anterior del cuestionario: cárgalo en «Evaluar al final».';
          return;
        }
        this.estado = estado;
        this.msg.sobre = 'Respuestas cargadas.';
      } catch (e) {
        this.msg.sobre = e.message;
      }
    },

    // ---------- Evaluar ----------

    cargarEvaluacion() {
      try {
        this.ev = Codigo.decodificar(this.textoEvaluar);
        this.oficiales = Capsula.resultadosDe(this.ev.edicion);
        this.msg.evaluar = `Respuestas del ${Capsula.fecha(this.ev.estado.fecha)} cargadas.`;
      } catch (e) {
        this.msg.evaluar = e.message;
      }
    },

    // Solo la opción que ocurrió, que es lo que usan las estadísticas.
    get resultados() {
      return this.oficiales.map(o => o.opcion);
    },

    get resueltas() {
      return this.resultados.filter(r => r !== -1).length;
    },

    get stats() {
      return Estadisticas.calcular(this.ev.edicion, this.ev.estado, this.resultados);
    },

    // Filas para las barras: solo los grupos con alguna pregunta evaluada.
    barras(lista) {
      return lista.filter(([, g]) => g.n).map(([etiqueta, g]) => ({ etiqueta, ...g }));
    },

    // ---------- Resultados oficiales (#resultados) ----------

    abrirAdmin() {
      this.admin = Capsula.resultadosDe(this.edicion);
      const f = Capsula.oficiales.actualizado || Codigo.hoy(); // AAAAMMDD → AAAA-MM-DD para el campo de fecha
      this.adminFecha = `${f.slice(0, 4)}-${f.slice(4, 6)}-${f.slice(6, 8)}`;
    },

    get adminResueltas() {
      return this.admin ? this.admin.filter(o => o.opcion !== -1).length : 0;
    },

    // Contenido de resultados/oficiales.js con lo marcado en la vista.
    get archivoResultados() {
      if (!this.admin) return '';
      const q = JSON.stringify;
      const entradas = this.edicion.preguntas.map((p, i) => {
        const o = this.admin[i];
        if (o.opcion === -1) return null;
        return [
          `    // ${p.indice + 1} · ${this.edicion.bloques[p.bloque].titulo}`,
          '    {',
          `      pregunta: ${q(p.texto)},`,
          `      ocurrio: ${o.opcion === -2 ? 'null' : q(p.opciones[o.opcion])},`,
          o.dato.trim() ? `      dato: ${q(o.dato.trim())},` : null,
          o.fuente.trim() ? `      fuente: ${q(o.fuente.trim())},` : null,
          '    },',
        ].filter(Boolean).join('\n');
      }).filter(Boolean);
      const cabecera = '/* Resultados oficiales: qué pasó de verdad en cada pregunta.\n'
        + '   Generado desde la vista /#resultados de la web. Formato y uso: README, «Resultados oficiales».\n'
        + '   pregunta y ocurrio son textos exactos de preguntas/ (ocurrio: null = no se puede saber). */\n\n';
      return `${cabecera}Capsula.registrarResultados({\n  actualizado: ${q((this.adminFecha || '').replace(/-/g, '') || Codigo.hoy())},\n  entradas: [\n${entradas.join('\n')}\n  ],\n});\n`;
    },

    descargarResultados() {
      const blob = new Blob([this.archivoResultados], { type: 'text/javascript' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'oficiales.js';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      this.msg.admin = 'Descargado: sustituye con él resultados/oficiales.js y publica.';
    },

    // ---------- Copiar, PDF e imprimir ----------

    async copiar(texto, clave) {
      try {
        await navigator.clipboard.writeText(texto);
        this.msg[clave] = 'Copiado.';
        setTimeout(() => { this.msg[clave] = ''; }, 2500);
      } catch (_) {
        this.msg[clave] = 'No se pudo copiar: selecciona el código y cópialo a mano.';
      }
    },

    async descargar(tipo, clave) {
      if (!this.estado.fecha) this.estado.fecha = Codigo.hoy();
      this.msg[clave] = 'Preparando el PDF…';
      this.generando = true;
      try {
        await Pdf.cargarLibrerias();
      } catch (_) {
        this.generando = false;
        if (Pdf.enClaude) {
          this.msg[clave] = 'No se pudo cargar el generador de PDF. Vuelve a intentarlo.';
        } else {
          this.msg[clave] = 'No se pudo cargar el generador de PDF: se abre el diálogo de impresión («Guardar como PDF»).';
          this.imprimir(tipo);
        }
        return;
      }
      try {
        const blob = tipo === 'respuestas'
          ? Pdf.respuestas(this.edicion, this.estado, this.alias.trim(), this.codigo)
          : Pdf.evaluacion(this.ev.edicion, this.ev.estado, this.oficiales, this.stats);
        const nombre = tipo === 'respuestas'
          ? `capsula-2026-${this.estado.fecha}.pdf`
          : `capsula-2026-evaluacion-${Codigo.hoy()}.pdf`;
        this.msg[clave] = await Pdf.guardar(nombre, blob);
      } catch (_) {
        this.msg[clave] = 'No se pudo generar el PDF.';
      }
      this.generando = false;
    },

    // Plan B sin jsPDF: se pinta el informe (plantillas al final de index.html) y se imprime.
    async imprimir(tipo) {
      if (!this.estado.fecha) this.estado.fecha = Codigo.hoy();
      this.imprimiendo = tipo;
      await this.$nextTick();
      try { window.print(); } catch (_) { /* algunos visores no permiten imprimir */ }
    },
  }));
});
