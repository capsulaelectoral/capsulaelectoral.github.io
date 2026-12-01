/* Analítica anónima con GoatCounter (sin cookies). Solo se cuentan dos cosas:
   - una visita al cargar la página, siempre con la ruta fija "/" (nunca la parte tras «#»,
     que puede llevar el código de respuestas cuando se llega desde el QR del PDF);
   - un evento cada vez que se descarga un PDF ("pdf-respuestas" o "pdf-evaluacion"), sin su contenido.
   Ninguna respuesta, alias, perfil ni código sale nunca del navegador. */

window.goatcounter = { no_onload: true };

const Analitica = {
  SITIO: 'https://capsula2026.goatcounter.com/count',
  REPO: 'https://github.com/capsulaelectoral/capsulaelectoral.github.io',

  contar(path, title, event) {
    try {
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title, event });
    } catch (_) { /* si falla el contador, la página sigue funcionando */ }
  },

  visita() { this.contar('/', 'Cápsula 2026', false); },
  pdf(tipo) { this.contar('pdf-' + tipo, 'PDF descargado', true); },
};

(() => {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = Analitica.SITIO;
  s.onload = () => Analitica.visita();
  document.head.appendChild(s);
})();
