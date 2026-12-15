/* Pruebas locales del simulador de Cirugía Pediátrica (no se publican).  node cirugia/pruebas.mjs
   Usa un almacén en memoria, el generador de PDF real y un correo simulado. */
import { createRequire } from 'node:module';
import crypto from 'node:crypto';
import fs from 'node:fs';
import CIR from './bank.mjs';
import ORAL from './oral.mjs';
import { createResidentes, AREAS } from '../residentes/server.mjs';
const require = createRequire(import.meta.url);
const PDF = require('../pdf.js');

let fallas = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fallas++; console.log('✗', m); } else console.log('✓', m); };
const db = {};
const copia = x => JSON.parse(JSON.stringify(x));
const store = {
  async list(c) { return Object.values(db[c] || {}).map(copia); },
  async get(c, id) { return db[c] && db[c][id] ? copia(db[c][id]) : null; },
  async put(c, o) { (db[c] ||= {})[o.id] = copia(o); },
  async remove(c, id) { if (db[c]) delete db[c][id]; }
};
const DIA = 864e5, MIN = 6e4;
let reloj = Date.parse('2027-01-10T15:00:00Z');
const enviados = [];
const motor = area => createResidentes({ store, area, sha256: s => crypto.createHash('sha256').update(s, 'utf8').digest('hex'), rand: k => crypto.randomBytes(k).toString('hex'), now: () => reloj, pdf: PDF,
  mail: { configured: () => true, send: async o => { enviados.push(o); return { ok: true, detalle: 'ok' }; } } });
const mC = motor('cir'), mN = motor();
const cir = (a, p, t) => mC.handle(a, p || {}, t), neo = (a, p, t) => mN.handle(a, p || {}, t);

const far = reloj + 1e12;
const usuarios = { admin: ['admin'], jefeCir: ['jefe', 'cirugia'], titCir: ['titular', 'cirugia'], jefeNeo: ['jefe', 'neonatologia'], jefeCardio: ['jefe', 'cardiologia'], alumno: ['alumno', 'cirugia'], ensenanza: ['ensenanza'] };
db.users = {}; db.sessions = {};
for (const [k, [rol, especialidad]] of Object.entries(usuarios)) { db.users[k] = { id: k, usuario: k, rol, especialidad, nombre: k, apellidos: 'Prueba', activo: true }; db.sessions[k] = { id: k, userId: k, expira: far }; }
db.settings = { main: { id: 'main', institucion: { jefeEnsenanza: 'Dra. Enseñanza' }, especialidades: { neonatologia: { titular: 'Dr. Titular Neo', jefe: 'Dra. Jefa Neo' }, cirugia: { titular: 'Dr. Titular Cirugía', jefe: 'Dra. Jefa Cirugía' } } } };

// ---------- banco ----------
{
  const propios = CIR.sims.flatMap(s => s.formas.A);
  ok(CIR.items.length === 700 && propios.length === 700 && new Set(propios).size === 700, 'banco: 700 reactivos, cada uno propio de un solo simulacro');
  ok(CIR.sims.map(s => s.total + '/' + s.minutos).join(' ') === '100/120 100/150 100/150 100/120 150/180 150/180', 'simulacros: reactivos y minutos pedidos');
  const cuenta = {}; CIR.items.forEach(q => { cuenta[q.t] = (cuenta[q.t] || 0) + 1; });
  ok(Object.values(cuenta).sort((a, b) => b - a).join() === '105,105,84,70,70,56,49,49,42,35,21,14', 'distribución por área: ' + Object.values(cuenta).join('/'));
  ok(CIR.items.every(q => q.o.length === 4 && new Set(q.o).size === 4 && q.e.length > 40 && q.r.length && q.r.every(i => CIR.biblio[i - 1])), 'todos con 4 opciones distintas, justificación y fuente');
  ok(CIR.sims.every(s => { const a = new Set(s.formas.A); return s.formas.B.length === s.total && s.formas.B.every(x => !a.has(x)); }), 'forma B del mismo tamaño y sin repetir la forma A');
}

// ---------- alta: solo residentes de Cirugía Pediátrica ----------
let r = await cir('adm.create', { nombre: 'Ana Cirujana Uno', grado: 'R1CP' }, 'admin'); ok(r.ok && /^\d{6}$/.test(r.codigo) && r.residente.grupo === 'R1 Cirugía Pediátrica', 'coordinador da acceso a R1 de Cirugía Pediátrica');
const ana = r;
for (const g of ['R1Neo', 'R2Ped', 'MIP', 'Rotante', 'R5CP', 'r1cp', '', 'constructor', undefined]) { r = await cir('adm.create', { nombre: 'Otro Residente Más', grado: g }, 'admin'); ok(!r.ok && /solo se registran residentes de Cirugía Pediátrica/.test(r.error), 'rechaza el grado «' + g + '»'); }
r = await cir('adm.update', { id: ana.residente.id, grado: 'R2Neo' }, 'admin'); ok(!r.ok, 'no se puede cambiar a un grado de otra especialidad');
r = await cir('adm.update', { id: ana.residente.id, grado: 'R2CP' }, 'admin'); ok(r.ok && r.residente.grado === 'R2CP', 'sí se puede cambiar de año (R2)');
r = await cir('adm.create', { nombre: 'Beto Cirujano Dos', grado: 'R3CP', nivel: 'bajo', corto: true }, 'jefeCir'); ok(r.ok && r.residente.nivel === 'mixto' && !r.residente.corto, 'el jefe de Cirugía Pediátrica da acceso (sin niveles)');
const beto = r;
r = await cir('adm.create', { nombre: 'Caro Cirujana Tres', grado: 'R4CP', hospital: 'Hospital General de Culiacán' }, 'titCir'); ok(r.ok, 'el titular de Cirugía Pediátrica da acceso');
const caro = r;
for (const u of ['jefeNeo', 'jefeCardio', 'alumno', 'nadie']) { r = await cir('adm.create', { nombre: 'Intruso Sin Permiso', grado: 'R1CP' }, u); ok(!r.ok && ['FORBIDDEN', 'AUTH'].includes(r.code), u + ' no puede dar acceso en Cirugía Pediátrica'); }
r = await cir('adm.create', { nombre: 'Ana Cirujana  Uno', grado: 'R1CP' }, 'admin'); ok(!r.ok && /Ya existe/.test(r.error), 'no duplica nombres');
r = await cir('adm.nivelGrado', { grado: 'R1CP', nivel: 'alto' }, 'admin'); ok(!r.ok, 'sin niveles por grado');

// ---------- separación con Neonatología ----------
r = await neo('adm.create', { nombre: 'Nora Neonata Uno', grado: 'R1CP' }, 'admin'); ok(!r.ok, 'Neonatología no registra R1CP');
r = await neo('adm.create', { nombre: 'Ana Cirujana Uno', grado: 'R1Ped' }, 'admin'); ok(r.ok, 'la misma persona puede existir en ambos módulos');
const anaNeo = r; r = await neo('adm.create', { nombre: 'Nora Neonata Uno', grado: 'R1Neo' }, 'jefeNeo'); ok(r.ok, 'el jefe de Neonatología sigue dando acceso en su módulo');
const nora = r;
r = await neo('adm.create', { nombre: 'Otra Persona Más', grado: 'R1Neo' }, 'jefeCir'); ok(!r.ok && r.code === 'FORBIDDEN', 'el jefe de Cirugía Pediátrica no da acceso en Neonatología');
r = await neo('adm.list', {}, 'admin'); ok(r.residentes.length === 2 && r.residentes.every(x => !/CP$/.test(x.grado)) && !r.examenes.some(e => /^cir/.test(e.id)), 'panel de Neonatología: sin residentes ni simulacros de Cirugía');
r = await cir('adm.list', {}, 'jefeCir'); ok(r.residentes.length === 3 && !r.soloLectura && r.examenes.length === 6 && r.revisionAuto === true, 'panel de Cirugía Pediátrica: 3 residentes y 6 simulacros');
r = await cir('adm.list', {}, 'jefeCardio'); ok(r.ok && r.soloLectura, 'jefe de otra especialidad: consulta');
for (const [a, p] of [['adm.code', {}], ['adm.update', { activo: false }], ['adm.delete', {}], ['adm.boleta', {}]]) { r = await neo(a, Object.assign({ id: ana.residente.id }, p), 'admin'); ok(!r.ok && db.res_residents[ana.residente.id].activo, 'Neonatología no toca a un residente de Cirugía (' + a + ')'); }

// ---------- acceso ----------
const entrar = async (x, f = cir) => (await f('login', { nombre: x.residente.nombre, codigo: x.codigo })).token;
r = await neo('login', { nombre: 'Beto Cirujano Dos', codigo: beto.codigo }); ok(!r.ok && r.code === 'AREA' && r.url === '/cirugia/', 'entra por la página equivocada: se le indica la correcta');
r = await cir('login', { nombre: 'Nora Neonata Uno', codigo: nora.codigo }); ok(!r.ok && r.code === 'AREA' && r.url === '/residentes/', 'residente de Neonatología en la página de Cirugía: se le indica la correcta');
r = await neo('login', { nombre: 'Beto Cirujano Dos', codigo: '000000' === beto.codigo ? '111111' : '000000' }); ok(!r.ok && r.code !== 'AREA', 'con código incorrecto no revela el módulo');
for (let i = 0; i < 6; i++) await neo('login', { nombre: 'Caro Cirujana Tres', codigo: caro.codigo === '000000' ? '111111' : '000000' });
r = await cir('login', { nombre: 'Caro Cirujana Tres', codigo: caro.codigo }); ok(!r.ok && /Espere 15 minutos/.test(r.error), 'el bloqueo por intentos fallidos vale desde cualquiera de las dos páginas');
reloj += 16 * MIN;
const tA = await entrar(ana), tAn = await entrar(anaNeo, neo); let tB = await entrar(beto), tC = await entrar(caro);
ok(tA && tB && tC && tAn, 'los residentes entran con nombre y código');
r = await neo('me', {}, tA); ok(!r.ok && r.code === 'AUTH', 'la sesión de Cirugía no sirve en Neonatología'); r = await cir('me', {}, tAn); ok(!r.ok && r.code === 'AUTH', 'la sesión de Neonatología no sirve en Cirugía');

// ---------- simulacro con tiempo ----------
const bien = id => { const a = db.res_attempts[id]; return Object.fromEntries(a.items.map(k => [k, a.orden[k].indexOf(0)])); };
const responder = (id, k) => { const b = bien(id), L = db.res_attempts[id].items; return Object.fromEntries(L.map((x, i) => [x, i < k ? b[x] : (b[x] + 1) % 4])); };
let me = await cir('me', {}, tA);
ok(me.examenes.length === 6 && me.examenes.every(e => e.estado.puedeIniciar && e.minutos && e.dificultad && e.meta === 95 && e.minimo === 80) && me.practica.vistos === 0, 'inicio: los seis simulacros disponibles con tiempo, dificultad y meta');
let s1 = await cir('start', { examId: 'cir1' }, tA), s1b = await cir('start', { examId: 'cir1' }, tB);
ok(s1.ok && s1.preguntas.length === 100 && s1.intento.limite - reloj === 120 * MIN && s1.ahora === reloj, 'simulacro 1: 100 reactivos y 120 minutos');
ok(s1.preguntas.map(q => q.n).join() === s1b.preguntas.map(q => q.n).join(), 'mismo simulacro, mismos reactivos y orden para todos');
ok(!/"e":|"correcta"|explicacion/.test(JSON.stringify(s1)) && s1.preguntas.every(q => q.o.length === 4 && !q.r), 'la clave y la justificación no viajan durante el examen');
ok(new Set(s1.preguntas.slice(0, 12).map(q => q.t)).size >= 4, 'áreas mezcladas');
reloj += 50 * MIN; r = await cir('save', { attemptId: s1.intento.id, respuestas: responder(s1.intento.id, 96) }, tA); ok(r.ok && r.respondidas === 100, 'guarda respuestas');
r = await cir('start', { examId: 'cir1' }, tA); ok(r.intento.id === s1.intento.id && r.intento.limite === s1.intento.limite, 'al volver a entrar continúa con el mismo límite');
reloj += 34 * MIN; r = await cir('submit', { attemptId: s1.intento.id, respuestas: responder(s1.intento.id, 96) }, tA);
ok(r.ok && r.reporte.calificacion === 96 && r.reporte.estatus === 'Excelencia' && r.reporte.duracionMin === 84 && r.intento.revision === true, 'califica: 96 = Excelencia, 84 minutos, revisión abierta');
ok(r.reporte.observaciones.some(o => /meta de excelencia/.test(o)) && r.reporte.observaciones.some(o => /84 de 120/.test(o)) && !r.reporte.observaciones.some(o => /complejidad baja/.test(o)), 'análisis: meta y tiempo, sin el aviso de versión baja · ' + r.reporte.observaciones.length + ' observaciones');
r = await cir('review', { attemptId: s1.intento.id }, tA); ok(r.ok && r.reactivos.length === 100 && r.reactivos.every(q => q.explicacion && q.fuentes.length), 'revisión con justificación y fuente de cada reactivo');
// Beto: se le acaba el tiempo
reloj += 36 * MIN + 30e3; r = await cir('save', { attemptId: s1b.intento.id, respuestas: responder(s1b.intento.id, 75) }, tB); ok(r.ok, 'dentro del margen (30 s) todavía guarda');
reloj += 5 * MIN; r = await cir('save', { attemptId: s1b.intento.id, respuestas: responder(s1b.intento.id, 100) }, tB); ok(!r.ok && r.code === 'CERRADO', 'después del margen ya no acepta respuestas');
ok(db.res_attempts[s1b.intento.id].estado === 'emitido' && db.res_attempts[s1b.intento.id].reporte.calificacion === 75 && db.res_attempts[s1b.intento.id].emitido === s1b.intento.limite, 'se califica con lo guardado (75) y con la hora del límite');
r = await cir('submit', { attemptId: s1b.intento.id, respuestas: responder(s1b.intento.id, 100) }, tB); ok(r.reporte.calificacion === 75 && r.reporte.estatus === 'Requiere reforzamiento', 'una entrega tardía no cambia la calificación');
let s2 = await cir('start', { examId: 'cir4' }, tB); reloj += 120 * MIN + 20e3; r = await cir('submit', { attemptId: s2.intento.id, respuestas: responder(s2.intento.id, 88) }, tB); ok(r.ok && r.reporte.calificacion === 88 && r.reporte.duracionMin === 120 && /tiempo terminó/.test(r.reporte.observaciones.join()), 'entrega automática al llegar a cero: aceptada');
let s3 = await cir('start', { examId: 'cir2' }, tB); await cir('save', { attemptId: s3.intento.id, respuestas: {} }, tB); reloj += DIA;
r = await cir('adm.list', {}, 'admin'); ok(db.res_attempts[s3.intento.id].estado === 'emitido' && r.residentes.find(x => x.nombre === 'Beto Cirujano Dos').intentos.length === 3, 'el panel cierra los simulacros abandonados');
r = await neo('adm.list', {}, 'admin'); ok(r.ok, 'el panel de Neonatología no se afecta');

// ---------- escala ----------
{
  const hechos = [['cir2', 100, 95, 'Excelencia'], ['cir3', 100, 90, 'Sobresaliente'], ['cir4', 100, 85, 'Competencia avanzada'], ['cir5', 150, 120, 'Competente'], ['cir6', 150, 100, 'Preparación insuficiente']];
  let t = await entrar(ana);
  for (const [id, tot, k, est] of hechos) {
    const s = await cir('start', { examId: id }, t); reloj += 60 * MIN; const x = await cir('submit', { attemptId: s.intento.id, respuestas: responder(s.intento.id, k) }, t);
    ok(x.reporte.total === tot && x.reporte.estatus === est && !/\(0%\)|0% básicos/.test(x.reporte.observaciones.join()), id + ': ' + k + '/' + tot + ' = ' + x.reporte.calificacion + ' · ' + est);
    if (id === 'cir3') { const m = await cir('me', {}, t), e = m.examenes.find(q => q.id === 'cir1').estado; ok(!e.puedeIniciar && e.faltan.length === 3, 'segundo intento cerrado mientras falten simulacros: ' + e.faltan.join(', ')); const y = await cir('start', { examId: 'cir1' }, t); ok(!y.ok && /seis simulacros/.test(y.error), 'y el servidor lo impide'); }
  }
  reloj += 15 * DIA; t = await entrar(ana);
  const m = await cir('me', {}, t); ok(m.examenes.every(e => e.estado.puedeIniciar && e.estado.proximaForma === 'B'), 'terminados los seis y pasados 14 días: se abre la segunda versión de todos');
  const s = await cir('start', { examId: 'cir1' }, t), prev = new Set(s1.preguntas.map(q => q.n)); ok(s.ok && s.intento.forma === 'B' && s.preguntas.every(q => !prev.has(q.n)), 'segundo intento: 100 % de reactivos distintos al primero');
  await cir('submit', { attemptId: s.intento.id, respuestas: responder(s.intento.id, 80) }, t);
  ok(m.practica.simulacros === 6 && m.practica.vistos === 700 && m.practica.temas.length === 12 && m.practica.temas.reduce((x, y) => x + y.total, 0) === 700, 'avance por área con los 700 reactivos');
}
// el coordinador puede adelantar el segundo intento
tB = await entrar(beto); me = await cir('me', {}, tB); ok(!me.examenes.find(e => e.id === 'cir1').estado.puedeIniciar, 'Beto: segundo intento cerrado (le faltan simulacros)');
r = await cir('adm.update', { id: beto.residente.id, permitirAntes: 'cir1' }, 'jefeCir'); me = await cir('me', {}, tB); ok(r.ok && me.examenes.find(e => e.id === 'cir1').estado.puedeIniciar, '«Permitir ya» lo abre');
r = await cir('adm.activarTodos', { id: beto.residente.id }, 'jefeCir'); ok(r.ok && r.modulos === 2, 'activar todos: abre los 2 que seguían cerrados');

// ---------- revisión automática, estudio y errores ----------
r = await cir('adm.opciones', { revisionAuto: false }, 'jefeCardio'); ok(!r.ok && r.code === 'FORBIDDEN', 'consulta no cambia opciones');
r = await cir('adm.opciones', { revisionAuto: false }, 'jefeCir'); ok(r.ok && r.revisionAuto === false, 'se puede cerrar la revisión automática');
tC = await entrar(caro); const c1 = await cir('start', { examId: 'cir1' }, tC); r = await cir('submit', { attemptId: c1.intento.id, respuestas: responder(c1.intento.id, 60) }, tC); ok(r.ok && !r.intento.revision, 'con la opción cerrada, el resultado sale sin respuestas');
r = await cir('review', { attemptId: c1.intento.id }, tC); ok(!r.ok && r.code === 'FORBIDDEN', 'y el residente no puede revisarlo');
r = await cir('estudio', { cantidad: 10 }, tC); ok(!r.ok, 'ni repasar esos reactivos');
r = await cir('adm.revision', { attemptId: c1.intento.id, autorizar: true }, 'titCir'); ok(r.ok && r.intento.revision, 'el titular autoriza la revisión de ese intento');
r = await neo('adm.revision', { attemptId: c1.intento.id, autorizar: false }, 'admin'); ok(!r.ok && db.res_attempts[c1.intento.id].revision, 'Neonatología no cambia intentos de Cirugía');
me = await cir('me', {}, tC); ok(me.practica.vistos === 100 && me.practica.errores === 40, 'estudio: 100 vistos, 40 errores');
r = await cir('estudio', { errores: true, cantidad: 20 }, tC); ok(r.ok && r.reactivos.length === 20 && r.reactivos.every(q => q.error && q.o[q.correcta] === CIR.items.find(x => x.n === q.n).o[0] && q.explicacion), 'repaso de errores con la opción correcta bien marcada');
const errs = r.reactivos.map(q => q.n); r = await cir('estudioGuardar', { resultados: Object.fromEntries(errs.map((k, i) => [k, i < 15]).concat([[99999, true]])) }, tC); ok(r.ok && r.practica.errores === 25 && !db.res_estudio[caro.residente.id].items[99999], 'los 15 que ya contestó bien dejan de ser errores');
r = await cir('estudio', { dificultad: 'adaptativa', cantidad: 10 }, tC); ok(r.reactivos.length === 30 && r.cantidad === 10, 'adaptativa: reserva de 30 para sesiones de 10');
r = await cir('estudio', { dificultad: 'experto', cantidad: 10 }, tC); ok(!r.ok, 'experto: sin reactivos altos en el simulacro 1');
r = await cir('estudio', { tema: 'Urología pediátrica', cantidad: 40 }, tC); ok(r.ok && r.reactivos.every(q => q.t === 'Urología pediátrica'), 'filtro por área');
for (const a of ['estudio', 'oral', 'estudioGuardar']) { r = await neo(a, {}, tAn); ok(!r.ok, 'Neonatología no tiene «' + a + '»'); }

// ---------- examen oral ----------
r = await cir('oral', {}, tC); ok(r.ok && r.casos.length === ORAL.length && ORAL.length === 12 && new Set(ORAL.map(c => c.tema)).size === 12, '12 casos orales, uno por área');
r = await cir('oralGuardar', { id: 'or05', pct: 78 }, tC); ok(r.ok && r.hechos.or05.pct === 78, 'guarda la autoevaluación');
r = await cir('oralGuardar', { id: 'nada', pct: 78 }, tC); ok(!r.ok, 'caso inexistente rechazado'); r = await cir('oralGuardar', { id: 'or05', pct: 'x' }, tC); ok(!r.ok, 'puntaje inválido rechazado');
r = await cir('adm.oral', {}, 'jefeCir'); ok(r.ok && r.casos.length === 12, 'el personal también ve los casos');

// ---------- personal: banco, hoja, actas, bibliografía, boleta ----------
r = await cir('adm.bank', { examId: 'cir5' }, 'jefeCardio'); ok(r.ok && r.examen.formaA === 150 && r.examen.comunes === 0 && r.reactivos.filter(q => q.formas === 'A').length === 150 && r.examen.compA.reduce((a, b) => a + b) === 150, 'banco del simulacro 5 (A y B)');
r = await cir('adm.sheet', {}, 'jefeCir'); ok(r.ok && r.grupos.map(g => g.grupo).join('|') === 'R2 Cirugía Pediátrica|R3 Cirugía Pediátrica|R4 Cirugía Pediátrica', 'hoja agrupada por año');
r = await cir('boleta', {}, tC); ok(r.ok && r.boleta.total === 6 && r.boleta.presentados === 1, 'boleta del residente');
r = await cir('adm.actaCfg', {}, 'jefeCir'); ok(r.cfg.titular.nombre === 'Dr. Titular Cirugía' && /Cirugía Pediátrica/.test(r.cfg.titular.cargo) && r.cfg.jefe.nombre === 'Dra. Jefa Cirugía' && r.cfg.hospitales.length === 1, 'actas: firmas de Cirugía Pediátrica tomadas del sistema');
r = await cir('adm.acta', { hospital: '', calif: 'ultima' }, 'jefeCir'); ok(r.ok && /^ACTA-CP-HPS-20\d\d-0001$/.test(r.actas[0].folio), 'acta: ' + (r.ok ? r.actas[0].folio : r.error)); fs.writeFileSync('/tmp/cir_acta.pdf', Buffer.from(r.pdf, 'base64'));
r = await cir('adm.acta', { hospital: 'Hospital General de Culiacán', calif: 'mejor', anexoBiblio: true, enviar: true, para: 'ens@hgc.mx' }, 'jefeCir'); ok(r.ok && enviados.at(-1).text.includes('Servicio de Cirugía Pediátrica') && !/Neonatolog/.test(enviados.at(-1).text), 'acta de otro hospital por correo'); fs.writeFileSync('/tmp/cir_acta_hgc.pdf', Buffer.from(r.pdf, 'base64'));
ok((await neo('adm.actaCfg', {}, 'admin')).actas.length === 0 && (await cir('adm.actaCfg', {}, 'admin')).actas.length === 2, 'cada módulo lista solo sus actas');
r = await cir('adm.biblio', { pdf: true }, 'jefeCir'); ok(r.ok && r.modulos.length === 1 && r.modulos[0].biblio.length === CIR.biblio.length, 'bibliografía completa: ' + r.modulos[0].biblio.length + ' fuentes'); fs.writeFileSync('/tmp/cir_biblio.pdf', Buffer.from(r.pdf, 'base64'));
r = await cir('biblio', { examId: 'cir3', pdf: true }, tC); ok(r.ok && r.bibliografia.biblio.length > 20 && r.bibliografia.biblio.length < CIR.biblio.length, 'residente: bibliografía del simulacro 3 (' + r.bibliografia.biblio.length + ' fuentes)');
r = await cir('adm.biblioSend', { para: 'a@b.mx' }, 'jefeCir'); ok(r.ok && /Cirugía Pediátrica/.test(enviados.at(-1).subject) && !/Neonatolog/.test(enviados.at(-1).text), 'bibliografía por correo');
r = await cir('adm.delete', { id: caro.residente.id }, 'jefeCir'); ok(!r.ok, 'solo el coordinador borra'); r = await cir('adm.delete', { id: caro.residente.id }, 'admin'); ok(r.ok && !db.res_estudio[caro.residente.id] && !Object.values(db.res_attempts).some(a => a.residentId === caro.residente.id), 'al borrar se eliminan sus resultados y su repaso');
ok(AREAS.neo.banco.cardio && !AREAS.neo.banco.cir1, 'los bancos no se mezclan');

// ---------- páginas publicadas ----------
for (const [nom, ruta] of [['cirugia', './index.html'], ['residentes', '../residentes/index.html'], ['principal', '../index.html']]) {
  const pag = fs.readFileSync(new URL(ruta, import.meta.url), 'utf8'), cuerpo = pag.slice(0, pag.indexOf('<script>')), ids = [...cuerpo.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  ok(!CIR.items.some(q => pag.includes(q.s) || pag.includes(q.e)) && !ORAL.some(c => pag.includes(c.caso)), 'página ' + nom + ': no contiene reactivos, claves ni casos orales');
  ok(!/\{\{[A-Z_]+\}\}|<!--\/?(neo|cir)-->/.test(pag) && ids.length === new Set(ids).size, 'página ' + nom + ': plantilla completa y sin identificadores repetidos');
}
{
  const c = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8'), toml = fs.readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');
  ok(!/Neonat/.test(c.replace(/\/\*[\s\S]*?\*\//g, '')), 'página de Cirugía sin textos de Neonatología');
  ok(/cp cirugia\/index\.html public\/cirugia\/index\.html/.test(toml) && !/cp [^&]*\.mjs|cp -r/.test(toml), 'solo se publica la interfaz');
  const base = (t) => t.replace('/*__CSS__*/', fs.readFileSync(new URL('../style.css', import.meta.url), 'utf8')).replace('/*__JS__*/', () => fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8'));
  const armada = base(fs.readFileSync(new URL('../shell.html', import.meta.url), 'utf8')).split('\n'), idx = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8').split('\n');
  ok(armada.length === idx.length && armada.filter((l, i) => l !== idx[i]).length <= 1, 'index.html principal coincide con shell.html, style.css y app.js');
}

console.log(fallas ? fallas + ' FALLAS de ' + n : 'TODO OK · ' + n + ' pruebas');
process.exit(fallas ? 1 : 0);
