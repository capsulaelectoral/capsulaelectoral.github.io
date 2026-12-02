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
    cuestionario: Capsula.cuestionario,
    estado: Codigo.estadoVacio(Capsula.cuestionario),
    modo: 'corta', // 'corta' | 'completa': solo decide qué preguntas se ven; no borra respuestas ni cambia el código
    alias: '',
    retomarAbierto: false,
    textoRetomar: '',

    // --- Evaluar ---
    textoEvaluar: '',
    ev: null, // { cuestionario, estado } de las respuestas cargadas
    oficiales: [], // por pregunta de ev.cuestionario: { opcion, dato, fuente } (ver Capsula.resultadosDe)

    // --- Resultados oficiales (vista oculta #resultados, para quien mantiene la web) ---
    admin: null, // por pregunta del cuestionario: { opcion, dato, fuente }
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
        if (this.respondidasTotal > 0) { e.preventDefault(); e.returnValue = ''; }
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

    // Preguntas de la versión elegida.
    get visibles() {
      return this.modo === 'corta' ? this.cuestionario.cortas : this.cuestionario.preguntas;
    },

    get respondidas() {
      return Capsula.contestadas(this.visibles, this.estado).length;
    },

    get respondidasTotal() {
      return Capsula.contestadas(this.cuestionario.preguntas, this.estado).length;
    },

    // Pasa a la versión completa y salta a la primera pregunta nueva sin responder.
    async ampliar() {
      this.modo = 'completa';
      await this.$nextTick();
      const p = this.cuestionario.preguntas.find(q => !q.corta && this.estado.respuestas[q.indice].opcion < 0);
      const el = p && document.getElementById('p' + p.indice);
      if (el) el.scrollIntoView();
    },

    get codigo() {
      return Codigo.codificar(this.cuestionario, this.estado);
    },

    // QR en SVG para el informe impreso (el PDF lo dibuja por su cuenta).
    get qrSvg() {
      return Capsula.qr(Capsula.enlaceEvaluacion(this.codigo)).createSvgTag({ cellSize: 3, margin: 12, scalable: true }); // margen de 4 módulos, el mínimo del estándar
    },

    retomar() {
      try {
        const { estado } = Codigo.decodificar(this.textoRetomar);
        this.estado = estado;
        // Si hay respuestas fuera de la versión corta, se abre la completa para no ocultarlas.
        if (Capsula.contestadas(this.cuestionario.preguntas, estado).some(p => !p.corta)) this.modo = 'completa';
        this.msg.sobre = 'Respuestas cargadas.';
      } catch (e) {
        this.msg.sobre = e.message;
      }
    },

    // ---------- Evaluar ----------

    cargarEvaluacion() {
      try {
        this.ev = Codigo.decodificar(this.textoEvaluar);
        this.oficiales = Capsula.resultadosDe(this.ev.cuestionario);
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
      return Estadisticas.calcular(this.ev.cuestionario, this.ev.estado, this.resultados);
    },

    // Filas para las barras: solo los grupos con alguna pregunta evaluada.
    barras(lista) {
      return lista.filter(([, g]) => g.n).map(([etiqueta, g]) => ({ etiqueta, ...g }));
    },

    // ---------- Resultados oficiales (#resultados) ----------

    abrirAdmin() {
      this.admin = Capsula.resultadosDe(this.cuestionario);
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
      const entradas = this.cuestionario.preguntas.map((p, i) => {
        const o = this.admin[i];
        if (o.opcion === -1) return null;
        return [
          `    // ${p.indice + 1} · ${this.cuestionario.bloques[p.bloque].titulo}`,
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
        + '   pregunta y ocurrio son textos exactos de preguntas.js (ocurrio: null = no se puede saber). */\n\n';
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
          ? Pdf.respuestas(this.cuestionario, this.estado, this.alias.trim(), this.codigo)
          : Pdf.evaluacion(this.ev.cuestionario, this.ev.estado, this.oficiales, this.stats);
        const nombre = tipo === 'respuestas'
          ? `capsula-2026-${this.estado.fecha}.pdf`
          : `capsula-2026-evaluacion-${Codigo.hoy()}.pdf`;
        this.msg[clave] = await Pdf.guardar(nombre, blob);
        Analitica.pdf(tipo);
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
