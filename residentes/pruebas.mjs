/* Pruebas locales del módulo de residentes (no se publican).  node residentes/pruebas.mjs
   Usa un almacén en memoria, el generador de PDF real y un correo simulado. */
import { createRequire } from 'node:module';
import crypto from 'node:crypto';
import fs from 'node:fs';
import BANK from './bank.mjs';
import { createResidentes, soporta, formasBanco, PERFIL, evaluarFormas, armarB } from './server.mjs';
const require = createRequire(import.meta.url);
const PDF = require('../pdf.js');

let fallas = 0;
const ok = (c, m) => { if (!c) { fallas++; console.log('✗', m); } else console.log('✓', m); };
const db = {};
const store = {
  async list(c) { return Object.values(db[c] || {}).map(x => JSON.parse(JSON.stringify(x))); },
  async get(c, id) { return db[c] && db[c][id] ? JSON.parse(JSON.stringify(db[c][id])) : null; },
  async put(c, o) { (db[c] ||= {})[o.id] = JSON.parse(JSON.stringify(o)); },
  async remove(c, id) { if (db[c]) delete db[c][id]; }
};
let reloj = Date.parse('2026-12-10T15:00:00Z');
const enviados = [];
const mod = createResidentes({ store, sha256: s => crypto.createHash('sha256').update(s, 'utf8').digest('hex'), rand: n => crypto.randomBytes(n).toString('hex'), now: () => reloj, pdf: PDF,
  mail: { configured: () => true, send: async o => { enviados.push(o); return { ok: true, detalle: 'Enviado a ' + o.to }; } } });
const call = (a, p, t) => mod.handle(a, p || {}, t);

/* Banco sintético con 260 reactivos (65 por nivel) para probar las formas por nivel. */
const base = BANK.cardio, temas = Object.keys(base.temas);
const sint = { id: 'sint', nombre: 'Módulo sintético', corto: 'Sint', descripcion: 'prueba', cat: 'ped', minimo: 60, diasReintento: 14, temas: base.temas, biblio: [{ k: 'X', ref: 'Fuente de prueba' }], items: [] };
for (let i = 0; i < 260; i++) sint.items.push({ n: i + 1, l: (i % 4) + 1, t: temas[i % temas.length], tt: temas[i % temas.length], s: 'Reactivo ' + (i + 1), o: ['a', 'b', 'c', 'd'], e: 'x', r: [1] });
sint.formas = { A: sint.items.slice(0, 100).map(q => q.n), B: sint.items.slice(100, 175).map(q => q.n).concat(sint.items.slice(75, 100).map(q => q.n)) };
BANK.sint = sint;
/* Banco chico (175 reactivos, como los módulos originales antes de su ampliación) para probar que sin banco suficiente aplica el mixto. */
const chico = JSON.parse(JSON.stringify(BANK.cardio)); chico.id = 'chico'; chico.nombre = 'Módulo chico'; chico.corto = 'Chico';
chico.items = chico.items.filter(q => q.n <= 175);
BANK.chico = chico;

db.users = { u1: { id: 'u1', usuario: 'admin', rol: 'admin', nombre: 'Coord', apellidos: 'Prueba', activo: true }, u2: { id: 'u2', usuario: 'jefa', rol: 'jefe', especialidad: 'cardiologia', nombre: 'Jefa', apellidos: 'Consulta', activo: true } };
db.sessions = { T: { id: 'T', userId: 'u1', expira: reloj + 1e11 }, R: { id: 'R', userId: 'u2', expira: reloj + 1e11 } };
db.settings = { main: { id: 'main', institucion: { jefeEnsenanza: 'Dra. Jefa de Enseñanza', jefeEnsenanzaEmail: 'ensenanza@hps.mx' }, especialidades: { neonatologia: { titular: 'Dr. Bruno Fernández Medina', jefe: 'Dra. Jefa de Servicio' } } } };

// ---------- niveles ----------
for (const nv of Object.keys(PERFIL)) {
  const f = formasBanco(sint, nv);
  ok(soporta(sint, nv), 'banco de 260: nivel ' + nv + ' activo · A ' + f.ev.A.join('/') + ' · B ' + f.ev.B.join('/') + ' · distintos ' + f.ev.distintos);
}
ok(Object.keys(PERFIL).every(nv => !soporta(chico, nv)), 'banco de 175 reactivos: los niveles aún no se activan (aplica mixto)');
for (const id of Object.keys(BANK).filter(k => !BANK[k].simulacro && !['sint', 'chico'].includes(k))) ok(Object.keys(PERFIL).every(nv => soporta(BANK[id], nv)), id + ': cuatro niveles activos (' + BANK[id].items.length + ' reactivos)');

let r = await call('adm.create', { nombre: 'Ana Mip Uno', grado: 'MIP', nivel: 'bajo', corto: true }, 'T'); ok(r.ok && r.residente.corto, 'MIP con versión corta');
const cMip = r.codigo;
r = await call('adm.create', { nombre: 'Beto Ped Dos', grado: 'R1Ped', nivel: 'bajo', corto: true }, 'T'); ok(!r.ok && /solo aplica a MIP/.test(r.error), 'versión corta rechazada fuera de MIP');
r = await call('adm.create', { nombre: 'Beto Ped Dos', grado: 'R1Ped', nivel: 'bajo', hospital: 'Hospital General de Culiacán' }, 'T'); ok(r.ok && r.residente.nivel === 'bajo' && !r.residente.corto, 'R1Ped nivel bajo (100 reactivos), de otro hospital');
const cBeto = r.codigo, idBeto = r.residente.id;
r = await call('adm.create', { nombre: 'Carla Neo Tres', grado: 'R2Neo', nivel: 'muyalto' }, 'T'); ok(r.ok && r.residente.nivel === 'muyalto', 'R2Neo muy alto');
const cCarla = r.codigo;
r = await call('adm.create', { nombre: 'Dani Neo Cuatro', grado: 'R1Neo', nivel: 'muyalto' }, 'T'); const cDani = r.codigo;
r = await call('adm.update', { id: idBeto, soloBajo: true }, 'T'); ok(r.ok && r.residente.nivel === 'bajo' && !r.residente.corto, 'interfaz anterior: «solo baja» fuera de MIP = nivel bajo con 100');
r = await call('adm.create', { nombre: 'Eva Rot Cinco', grado: 'Rotante', nivel: 'nada' }, 'T'); ok(!r.ok, 'nivel inválido rechazado');
r = await call('adm.update', { id: idBeto, nivel: 'muyalto' }, 'R'); ok(!r.ok && r.code === 'FORBIDDEN', 'jefe de otra especialidad: solo consulta');

const login = async (n, c) => (await call('login', { nombre: n, codigo: c })).token;
const tA = await login('Ana Mip Uno', cMip), tB = await login('Beto Ped Dos', cBeto), tC = await login('Carla Neo Tres', cCarla), tD = await login('Dani Neo Cuatro', cDani);
let me = await call('me', {}, tB);
ok(me.examenes.find(e => e.id === 'chico').reactivos === 100 && me.examenes.find(e => e.id === 'chico').version === 'Mixto', 'nivel aún no activo (banco de 175): mixto de 100 reactivos');
ok(me.examenes.find(e => e.id === 'cardio').version === 'Nivel bajo', 'Cardiología con su ampliación: aplica el nivel bajo');
ok(me.examenes.find(e => e.id === 'sint').version === 'Nivel bajo', 'módulo con banco suficiente: aplica nivel bajo');
me = await call('me', {}, tA);
ok(me.examenes.find(e => e.id === 'cardio').reactivos < 100, 'MIP versión corta: menos de 100 (' + me.examenes.find(e => e.id === 'cardio').reactivos + ')');

let sA = await call('start', { examId: 'cardio' }, tA); ok(sA.ok && sA.preguntas.every(q => q.l === 1) && sA.preguntas.length === 22, 'MIP: 22 reactivos de nivel bajo');
let sB = await call('start', { examId: 'chico' }, tB); ok(sB.preguntas.length === 100 && sB.intento.version === 'Mixto', 'R1Ped en un banco chico: mixto de 100 mientras el nivel se activa');
let sC = await call('start', { examId: 'sint' }, tC), sD = await call('start', { examId: 'sint' }, tD);
const comp = qs => [1, 2, 3, 4].map(l => qs.filter(q => q.l === l).length);
ok(sC.preguntas.length === 100 && sC.intento.version === 'Nivel muy alto', 'muy alto: 100 reactivos · ' + comp(sC.preguntas).join('/'));
ok(JSON.stringify(sC.preguntas.map(q => q.n).sort()) === JSON.stringify(sD.preguntas.map(q => q.n).sort()), 'mismo nivel y mismo intento: mismo examen para todos');
ok(!!db.res_formas['sint|muyalto|A'], 'forma A de muy alto congelada al primer uso');
ok(!JSON.stringify(sC).includes('"e":') && !sC.preguntas.some(q => q.r), 'no viaja la clave ni la explicación');

// contestar y calificar
const resp = d => Object.fromEntries(d.preguntas.map(q => [q.n, 0]));
let sub = await call('submit', { attemptId: sC.intento.id, respuestas: resp(sC) }, tC); ok(sub.ok && sub.reporte.total === 100 && sub.reporte.version === 'Nivel muy alto', 'calificado: ' + sub.reporte.calificacion + '/100 · ' + sub.reporte.version);
await call('submit', { attemptId: sB.intento.id, respuestas: resp(sB) }, tB);
await call('submit', { attemptId: sA.intento.id, respuestas: resp(sA) }, tA);
reloj += 15 * 86400000;
const tC2 = await login('Carla Neo Tres', cCarla);
const s2 = await call('start', { examId: 'sint' }, tC2);
const prev = new Set(sC.preguntas.map(q => q.n)), nuevos = s2.preguntas.filter(q => !prev.has(q.n)).length;
ok(s2.intento.forma === 'B' && s2.preguntas.length === 100 && nuevos >= 75 && comp(s2.preguntas).join() === comp(sC.preguntas).join(), '2.º intento: forma B, ' + nuevos + ' distintos y misma composición');

// banco y niveles
let bk = await call('adm.bank', { examId: 'sint' }, 'T'); ok(bk.ok && bk.niveles.length === 4 && bk.niveles.find(n => n.nivel === 'muyalto').congeladaA, 'banco: tabla de niveles con forma congelada');
bk = await call('adm.bank', { examId: 'cardio' }, 'R'); ok(bk.ok && bk.reactivos.length === BANK.cardio.items.length, 'consulta del banco para jefe de otra especialidad');

// nivel por grado
r = await call('adm.nivelGrado', { grado: 'R1Neo', nivel: 'alto' }, 'T'); ok(r.ok && r.actualizados === 1, 'nivel por grado');

// activar todos los módulos
{
  const alta = async (n, g) => { const c = await call('adm.create', { nombre: n, grado: g }, 'T'); return { id: c.residente.id, t: await login(n, c.codigo) }; };
  const hacer = async (t, ids) => { for (const examId of ids) { const s = await call('start', { examId }, t); await call('submit', { attemptId: s.intento.id, respuestas: resp(s) }, t); } };
  const estado = async t => Object.fromEntries((await call('me', {}, t)).examenes.map(e => [e.id, e.estado]));
  const nAudit = () => Object.values(db.audit).filter(a => a.tipo === 'residente_reintento').length;
  const f = await alta('Fer Act Uno', 'R1Ped'), g = await alta('Gil Act Dos', 'R2Ped'), h = await alta('Hugo Act Tres', 'MIP');
  await hacer(f.t, ['cardio', 'resp', 'gastro']); await hacer(g.t, ['cardio', 'lact']); await hacer(h.t, ['prem']);
  await call('start', { examId: 'inf' }, f.t);
  await call('adm.update', { id: h.id, activo: false }, 'T');
  let e = await estado(f.t); ok(['cardio', 'resp', 'gastro'].every(k => !e[k].puedeIniciar) && e.lact.puedeIniciar, 'antes de activar: los módulos presentados quedan en espera');
  r = await call('adm.activarTodos', {}, 'R'); ok(!r.ok && r.code === 'FORBIDDEN', 'activar todos: el acceso de consulta no puede');
  r = await call('adm.activarTodos', {}, f.t); ok(!r.ok && r.code === 'AUTH', 'activar todos: un residente no puede');
  r = await call('adm.activarTodos', { id: g.id }, 'T'); e = await estado(g.t);
  ok(r.ok && r.residentes === 1 && r.modulos === 2 && Object.values(e).every(x => x.puedeIniciar), 'un residente: se activan sus 2 módulos en espera');
  ok(!(await estado(f.t)).cardio.puedeIniciar, 'un residente: los demás no cambian');
  r = await call('adm.activarTodos', {}, 'T'); e = await estado(f.t);
  ok(r.ok && r.residentes === 1 && r.modulos === 3 && Object.entries(e).every(([k, x]) => k === 'inf' ? x.enCurso : x.puedeIniciar), 'todos: se activan los 3 módulos en espera y el que está en curso sigue igual');
  ok(!('inf' in db.res_residents[f.id].permitirAntes) && !('lact' in db.res_residents[f.id].permitirAntes), 'no deja permisos de más en módulos en curso o disponibles');
  ok(!db.res_residents[h.id].permitirAntes.prem, 'los residentes suspendidos no se incluyen');
  const na = nAudit(); r = await call('adm.activarTodos', {}, 'T'); ok(r.ok && r.modulos === 0 && nAudit() === na, 'repetirlo sin módulos en espera no hace nada');
  const s3 = await call('start', { examId: 'cardio' }, f.t); ok(s3.ok && s3.intento.num === 2 && s3.intento.forma === 'B', 'el residente presenta de inmediato su 2.º intento (forma B)');
  await call('submit', { attemptId: s3.intento.id, respuestas: resp(s3) }, f.t); e = await estado(f.t);
  ok(!e.cardio.puedeIniciar && e.resp.puedeIniciar, 'vale para un intento: después vuelve la espera de ese módulo');
}

// hoja
const sh = await call('adm.sheet', {}, 'T'); ok(sh.ok && sh.grupos.length >= 2, 'hoja de calificaciones');

// actas
let cfg = await call('adm.actaCfg', {}, 'T');
ok(cfg.ok && cfg.cfg.titular.nombre === 'Dr. Bruno Fernández Medina' && cfg.cfg.sede.jefeEnsenanza === 'Dra. Jefa de Enseñanza' && cfg.cfg.hospitales.length === 1, 'configuración de actas tomada del sistema');
r = await call('adm.actaCfgSave', { hospital: { nombre: 'Hospital General de Culiacán', jefeEnsenanza: 'Dr. Enseñanza HGC', email: 'ens@hgc.mx' } }, 'T'); ok(r.ok && r.cfg.hospitales[0].siglas === 'HGC', 'hospital de procedencia con siglas HGC');
let ac = await call('adm.acta', { hospital: '', calif: 'ultima' }, 'T');
ok(ac.ok && /^ACTA-RES-HPS-2026-0001$/.test(ac.actas[0].folio) && Buffer.from(ac.pdf, 'base64').slice(0, 5).toString() === '%PDF-', 'acta de la sede: ' + ac.actas[0].folio);
fs.writeFileSync('/tmp/acta_sede.pdf', Buffer.from(ac.pdf, 'base64'));
ac = await call('adm.acta', { hospital: 'Hospital General de Culiacán', calif: 'mejor', anexoBiblio: true, modulos: ['cardio', 'sint'], observaciones: 'Rotación de diciembre.', enviar: true, para: 'ens@hgc.mx' }, 'T');
ok(ac.ok && ac.actas[0].folio === 'ACTA-RES-HGC-2026-0001' && ac.enviados[0].ok && enviados.at(-1).to === 'ens@hgc.mx', 'acta de otro hospital enviada por correo');
fs.writeFileSync('/tmp/acta_hgc.pdf', Buffer.from(ac.pdf, 'base64'));
ac = await call('adm.acta', { hospital: '*' }, 'T'); ok(ac.ok && ac.actas.length === 2, 'todas: un acta por hospital');
fs.writeFileSync('/tmp/acta_todas.pdf', Buffer.from(ac.pdf, 'base64'));
r = await call('adm.acta', { hospital: '*', enviar: true }, 'T'); ok(!r.ok, 'no se envía el PDF de todos los hospitales a un solo destinatario');
r = await call('adm.acta', { hospital: '', desde: '2027-01-01', hasta: '2026-01-01' }, 'T'); ok(!r.ok, 'periodo inválido');
cfg = await call('adm.actaCfg', {}, 'T'); ok(cfg.actas.length === 4, 'registro de actas emitidas');

// bibliografía
let bi = await call('adm.biblio', { examIds: ['cardio'], pdf: true }, 'T'); ok(bi.ok && bi.modulos[0].biblio.length > 10 && Buffer.from(bi.pdf, 'base64').slice(0, 5).toString() === '%PDF-', 'bibliografía de cardio en PDF (' + bi.modulos[0].biblio.length + ' fuentes)');
fs.writeFileSync('/tmp/biblio.pdf', Buffer.from(bi.pdf, 'base64'));
bi = await call('adm.biblioSend', { examIds: ['cardio', 'resp'], para: 'a@b.mx, c@d.mx' }, 'T'); ok(bi.ok && bi.enviados.length === 2, 'bibliografía enviada a 2 correos');
bi = await call('adm.biblioSend', { examIds: ['cardio'], para: 'no-es-correo' }, 'T'); ok(!bi.ok, 'correo inválido rechazado');
bi = await call('biblio', { examId: 'resp', pdf: true }, await login('Beto Ped Dos', cBeto)); ok(bi.ok && bi.bibliografia.biblio.length > 0 && bi.pdf, 'residente: bibliografía del módulo');
const rv = await call('adm.review', { attemptId: sC.intento.id }, 'T'); ok(rv.ok && rv.reactivos[0].fuentes[0] === 'Fuente de prueba', 'revisión con fuente del reactivo');

// Simulacros de Consejo: siempre la mezcla del examen real (100), sin niveles, y forma B distinta en el 2.º intento
for (const id of Object.keys(BANK).filter(k => BANK[k].simulacro)) {
  const sim = BANK[id];
  ok(sim.cat === 'consejo' && Object.keys(PERFIL).every(nv => !soporta(sim, nv)), id + ': simulacro de Consejo sin niveles');
  const cE = (await call('adm.create', { nombre: 'Simu ' + id + ' Uno', grado: 'R3Ped', nivel: 'muyalto' }, 'T')).codigo;
  let tE = await login('Simu ' + id + ' Uno', cE);
  const m1 = await call('me', {}, tE); ok(m1.examenes.find(e => e.id === id).version === 'Mezcla del examen real', id + ': se anuncia como mezcla del examen real');
  const s1 = await call('start', { examId: id }, tE); ok(s1.ok && s1.preguntas.length === 100, id + ': 100 reactivos aunque el residente tenga nivel muy alto');
  await call('submit', { attemptId: s1.intento.id, respuestas: resp(s1) }, tE);
  reloj += 15 * 864e5; tE = await login('Simu ' + id + ' Uno', cE);
  const s2b = await call('start', { examId: id }, tE), p1 = new Set(s1.preguntas.map(q => q.n));
  ok(s2b.ok && s2b.intento.forma === 'B' && s2b.preguntas.filter(q => !p1.has(q.n)).length >= 75, id + ': 2.º intento con forma B (' + s2b.preguntas.filter(q => !p1.has(q.n)).length + ' distintos)');
}

// página: una fusión anterior duplicó el inicio del residente y quitó el botón «Boleta» del panel
const pag = fs.readFileSync(new URL('./page.html', import.meta.url), 'utf8');
const ids = [...pag.slice(0, pag.indexOf('<script>')).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]), rep = ids.filter((x, i) => ids.indexOf(x) !== i);
ok(!rep.length, 'página sin secciones duplicadas' + (rep.length ? ': ' + rep.join(', ') : ''));
ok(pag.includes('data-abol="\'+r.id'), 'panel: botón «Boleta» por residente');

console.log(fallas ? fallas + ' FALLAS' : 'TODO OK');
process.exit(fallas ? 1 : 0);
