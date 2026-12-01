// Comprueba que los códigos de las versiones publicadas se siguen leyendo igual.
// Uso: node tests/compatibilidad.mjs   (necesita git: lee index.html de cada commit publicado)
import fs from 'fs';
import vm from 'vm';
import { execSync } from 'child_process';

const ctx = vm.createContext({});
const cargar = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
cargar('js/comun.js');
for (const f of fs.readdirSync('preguntas').sort()) cargar('preguntas/' + f);
cargar('js/codigo.js');
vm.runInContext('globalThis.Capsula = Capsula; globalThis.Codigo = Codigo;', ctx);
const { Capsula, Codigo } = ctx;

const publicadas = { '01': 'cab4521', '02': 'd17273e', '03': '530798e' };
const azar = n => Math.floor(Math.random() * n);
let fallos = 0;

for (const [ed, commit] of Object.entries(publicadas)) {
  const html = execSync(`git show ${commit}:index.html`, { encoding: 'utf8' });
  const js = html.slice(html.indexOf('const CONF='), html.indexOf('function setRadio'));
  const viejo = new Function('st0', js.replace(/^const st=.*$/m, 'const st=st0;').replace(/^\$\('voto'\)[\s\S]*?(?=function today)/m, '').replace(/^const \$=.*$/m, '').replace(/^const radios=.*$/m, '') + '; return {encode, decode, S, Q};');
  const edicion = Capsula.ediciones.find(e => e.edicion === ed);
  for (let t = 0; t < 200; t++) {
    const { S, Q } = viejo({ voto: 0, ideo: 0, feel: 0, fu: 0, src: [], a: [], date: '' });
    const st = {
      voto: azar(10) - 1, ideo: azar(12) - 1, feel: azar(8) - 1, fu: azar(128), date: '2026120' + azar(10),
      src: S.map(() => azar(7) - 1),
      a: Q.map(q => ({ o: azar(q.o.length + 1) - 1, c: azar(7) - 1, v: azar(4) - 1 })),
    };
    const codigoViejo = viejo(st).encode();
    const { edicion: e2, estado } = Codigo.decodificar(codigoViejo);
    const recod = Codigo.codificar(e2, estado);
    const mismo = estado.fecha === st.date && estado.voto === st.voto && estado.ideologia === st.ideo
      && estado.sentimiento === st.feel && estado.fuentes.every((f, i) => f === Boolean((st.fu >> i) & 1))
      && JSON.stringify(estado.origen) === JSON.stringify(st.src)
      && estado.respuestas.every((r, i) => r.opcion === st.a[i].o && r.seguridad === st.a[i].c && r.valoracion === st.a[i].v);
    const ok = e2 === edicion && recod === codigoViejo && mismo;
    if (!ok) { fallos++; if (fallos < 3) console.log('FALLO', ed, e2 === edicion, '\n', codigoViejo, '\n', recod); }
  }
  // Mismo texto de preguntas y opciones que la versión publicada
  const { Q } = viejo({ voto: 0, ideo: 0, feel: 0, fu: 0, src: [], a: [], date: '' });
  const igual = JSON.stringify(Q.map(q => [q.s, q.t, q.o, q.b])) === JSON.stringify(edicion.preguntas.map(p => [p.bloque, p.texto, p.opciones, p.base]));
  if (!igual) { fallos++; console.log('FALLO: las preguntas de la edición', ed, 'no coinciden con', commit); }
  console.log(`Edición ${ed} (${commit}): ${edicion.preguntas.length} preguntas, código de ${edicion.longitudCodigo} caracteres`);
}
console.log(fallos ? `${fallos} fallos` : 'Todo compatible.');
process.exit(fallos ? 1 : 0);
