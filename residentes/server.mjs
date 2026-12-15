/* =====================================================================
   MÓDULO · Exámenes para residentes
   Solo servidor. La clave del banco nunca viaja al navegador.

   Dos áreas con el mismo motor y datos separados (ver AREAS):
   · neo · Neonatología (acciones «res.*», página /residentes/)
   · cir · Cirugía Pediátrica (acciones «cir.*», página /cirugia/): seis simulacros
     para el examen de Consejo, con cronómetro, estudio y casos orales. Solo admite
     residentes de Cirugía Pediátrica (R1 a R4).
   Cada área ve únicamente a sus residentes y sus exámenes.

   Acceso del residente: nombre completo + código de acceso que genera el
   coordinador. Cada residente solo puede ver sus propios resultados.
   Personal (coordinador, enseñanza y jefe/titular de la especialidad del área):
   usa su sesión del sistema principal para dar acceso y revisar resultados.

   Nivel de complejidad por residente: mixto (examen estándar), bajo, medio,
   alto o muy alto. Todo examen tiene 100 reactivos; solo los MIP pueden
   presentar la versión corta (solo reactivos de nivel bajo).

   Colecciones (tabla records): res_residents, res_sessions, res_attempts,
   res_formas (formas por nivel congeladas al primer uso), res_cfg,
   res_actas (registro de actas emitidas), res_counters, res_estudio (repaso
   del residente por reactivo y casos orales). Los registros de Cirugía
   Pediátrica llevan area: 'cir'; sin ese campo son de Neonatología.
   ===================================================================== */
import BANK from './bank.mjs';
import CIR from '../cirugia/bank.mjs';
import ORAL from '../cirugia/oral.mjs';
import { actaPart, biblioPart } from './docs.mjs';

const DIA = 86400000;
const SESION_RES = 12 * 3600000;
const MAX_FALLOS = 6, BLOQUEO = 15 * 60000;
const ROLES_ADMIN = ['admin', 'ensenanza', 'calificador'];
const TOTAL = 100, NOVEDAD_MIN = 75, TOLERANCIA = 3;
/* Exámenes con tiempo: margen para que llegue la entrega automática. Después se califica con lo guardado. */
const GRACIA = 90000;
const TZ = 'America/Mazatlan';

export const NIVELES = { mixto: 'Mixto', bajo: 'Bajo', medio: 'Medio', alto: 'Alto', muyalto: 'Muy alto' };
/* Composición de un examen de 100 reactivos con predominio del nivel elegido: [_, bajo, medio, alto, muy alto].
   Con un banco de ≥250 reactivos (≈63 por nivel) la forma B repite la composición de la A y cambia ≥75 reactivos. */
export const PERFIL = { bajo: [0, 38, 36, 20, 6], medio: [0, 20, 40, 30, 10], alto: [0, 10, 30, 40, 20], muyalto: [0, 6, 20, 36, 38] };
const CATS = { neo: 'Neonatología', ped: 'Pediatría', consejo: 'Simulacros de Consejo', cir: 'Simulacros de Consejo de Cirugía Pediátrica' };

/* Cirugía Pediátrica: los seis simulacros comparten una sola lista de reactivos. La forma A de cada uno tiene reactivos propios;
   la forma B (2.º intento) usa reactivos de los otros simulacros, por eso se abre al terminar los seis. */
const CIRUGIA = Object.fromEntries(CIR.sims.map(x => {
  const enA = new Set(x.formas.A), en = new Set(x.formas.A.concat(x.formas.B)), usadas = new Set();
  const items = CIR.items.filter(q => en.has(q.n));
  items.forEach(q => { if (enA.has(q.n)) q.r.forEach(i => usadas.add(i)); });
  return [x.id, Object.assign({}, x, { cat: 'cir', simulacro: true, requiereTodos: true, minimo: CIR.minimo, meta: CIR.meta, escala: CIR.escala, diasReintento: CIR.diasReintento,
    estudios: 'Interpretación de imagen', estudiosObs: 'radiografía, ultrasonido y contraste', temas: CIR.temas, biblio: CIR.biblio, fuentes: CIR.biblio.filter((b, i) => usadas.has(i + 1)), items })];
}));
export const AREAS = {
  neo: { id: 'neo', nombre: 'Neonatología', servicio: 'Servicio de Neonatología', especialidad: 'neonatologia', url: '/residentes/', banco: BANK, primero: 'cardio',
    grupos: ['Pediatría', 'MIP', 'Neonatología', 'Otros'], cfg: 'actas', folio: 'ACTA-RES-', contador: 'acta|', titular: 'Titular de la especialidad en Neonatología', jefe: 'Jefe(a) del Servicio de Neonatología',
    firma: 'Exámenes para residentes', enExamenes: 'los exámenes para residentes', todos: 'todos los módulos', consta: 'Cada examen consta de 100 reactivos de opción múltiple' },
  cir: { id: 'cir', nombre: 'Cirugía Pediátrica', servicio: 'Servicio de Cirugía Pediátrica', especialidad: 'cirugia', url: '/cirugia/', banco: CIRUGIA, primero: 'cir1',
    grados: { R1CP: 'R1 Cirugía Pediátrica', R2CP: 'R2 Cirugía Pediátrica', R3CP: 'R3 Cirugía Pediátrica', R4CP: 'R4 Cirugía Pediátrica' },
    cfg: 'actas_cir', folio: 'ACTA-CP-', contador: 'acta-cp|', titular: 'Titular de la especialidad en Cirugía Pediátrica', jefe: 'Jefe(a) del Servicio de Cirugía Pediátrica',
    firma: 'Simulacros de Consejo', enExamenes: 'los simulacros para el examen de Consejo', todos: 'los seis simulacros', consta: 'Cada simulacro consta de 100 o 150 reactivos de opción múltiple con tiempo límite',
    practica: true, biblio: { cir: { id: 'cir', nombre: 'Cirugía Pediátrica', corto: 'Cirugia Pediatrica', descripcion: 'Simulacros para el examen de Consejo (distribución no oficial).', temas: CIR.temas, biblio: CIR.biblio } } }
};
AREAS.cir.grupos = Object.values(AREAS.cir.grados);
const areaDe = x => (x && x.area) || 'neo';

function uerr(m, code, url) { const e = new Error(m); e.userError = true; e.code = code || 'ERROR'; e.url = url; return e; }
const N = s => String(s == null ? '' : s).trim();
export function normName(s) {
  return N(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-zñ0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}
function hashStr(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }

/* ---------- formas por nivel (funciones puras sobre el banco) ---------- */
const MAPN = new Map();
function mapN(e) { let m = MAPN.get(e.id); if (!m) { m = {}; e.items.forEach(q => { m[q.n] = q; }); MAPN.set(e.id, m); } return m; }
const grupo = q => q.par || q.n;
const activos = e => e.items.filter(q => !q.retirado);
/* Orden determinista alternando temas, para que al tomar los primeros k reactivos de un nivel queden repartidos entre temas. */
function alterna(items, seed, temas) {
  const by = new Map(); temas.forEach(t => by.set(t, []));
  items.forEach(q => { if (!by.has(q.t)) by.set(q.t, []); by.get(q.t).push(q); });
  let L = [...by.values()].filter(l => l.length).map(l => l.slice().sort((a, b) => hashStr(seed + '|' + a.n) - hashStr(seed + '|' + b.n) || a.n - b.n));
  if (L.length) { const k = hashStr(seed) % L.length; L = L.slice(k).concat(L.slice(0, k)); }
  const out = [];
  while (L.some(l => l.length)) for (const l of L) if (l.length) out.push(l.shift());
  return out;
}
export function ordenar(e, ids) {
  const m = mapN(e), ti = {}; Object.keys(e.temas).forEach((t, i) => { ti[t] = i; });
  return ids.map(n => m[n]).filter(Boolean).sort((a, b) => (a.en ? 1 : 0) - (b.en ? 1 : 0) || (ti[a.t] ?? 99) - (ti[b.t] ?? 99) || a.l - b.l || a.n - b.n).map(q => q.n);
}
export function composicion(e, ids) { const m = mapN(e), c = [0, 0, 0, 0, 0]; ids.forEach(n => { if (m[n]) c[m[n].l]++; }); return c; }

/* Forma A de un nivel: toma de cada nivel lo que pide el perfil (un reactivo por grupo de hermanos para dejar
   sus «hermanos» a la forma B); si un nivel no alcanza, completa con el nivel más cercano. */
export function armarA(e, nivel) {
  const tgt = PERFIL[nivel], temas = Object.keys(e.temas), seed = e.id + '|' + nivel + '|A';
  const byL = [null, [], [], [], []];
  activos(e).forEach(q => byL[q.l].push(q));
  for (let l = 1; l <= 4; l++) byL[l] = alterna(byL[l], seed + l, temas);
  const sel = new Set(), grp = new Set(), got = [0, 0, 0, 0, 0];
  const take = (list, k, strict) => { let n = 0; for (const q of list) { if (n >= k) break; if (sel.has(q.n) || (strict && grp.has(grupo(q)))) continue; sel.add(q.n); grp.add(grupo(q)); n++; } return n; };
  for (let l = 1; l <= 4; l++) got[l] += take(byL[l], tgt[l], true);
  for (let l = 1; l <= 4; l++) if (got[l] < tgt[l]) got[l] += take(byL[l], tgt[l] - got[l], false);
  const centro = [1, 2, 3, 4].reduce((s, l) => s + l * tgt[l], 0) / TOTAL;
  for (const l of [1, 2, 3, 4].sort((a, b) => tgt[b] - tgt[a])) {
    let d = tgt[l] - got[l]; if (d <= 0) continue;
    const orden = [1, 2, 3, 4].filter(m => m !== l).sort((a, b) => Math.abs(a - l) - Math.abs(b - l) || Math.abs(a - centro) - Math.abs(b - centro));
    for (const m of orden) { if (d <= 0) break; d -= take(byL[m], d, true); if (d > 0) d -= take(byL[m], d, false); }
  }
  return ordenar(e, [...sel]);
}
/* Forma B: misma composición por nivel que la A; prefiere los «hermanos» de los reactivos de la A (mismo tema y nivel)
   y luego otros reactivos nuevos del mismo nivel; solo si el nivel se agota repite reactivos de la A. */
export function armarB(e, nivel, idsA) {
  const m = mapN(e), A = idsA.map(n => m[n]).filter(Boolean), enA = new Set(A.map(q => q.n));
  const comp = [0, 0, 0, 0, 0]; A.forEach(q => comp[q.l]++);
  const temas = Object.keys(e.temas), seed = e.id + '|' + nivel + '|B';
  const sel = new Set(), grp = new Set(), got = [0, 0, 0, 0, 0];
  for (let l = 1; l <= 4; l++) {
    const cand = activos(e).filter(q => q.l === l && !enA.has(q.n));
    const gA = new Set(A.filter(q => q.l === l).map(grupo));
    const herm = cand.filter(q => gA.has(grupo(q))), hs = new Set(herm.map(q => q.n));
    const lista = alterna(herm, seed + 'h' + l, temas).concat(alterna(cand.filter(q => !hs.has(q.n)), seed + l, temas));
    for (const q of lista) { if (got[l] >= comp[l]) break; if (sel.has(q.n) || grp.has(grupo(q))) continue; sel.add(q.n); grp.add(grupo(q)); got[l]++; }
    for (const q of lista) { if (got[l] >= comp[l]) break; if (sel.has(q.n)) continue; sel.add(q.n); got[l]++; }
  }
  for (let l = 1; l <= 4; l++) {
    if (got[l] >= comp[l]) continue;
    for (const q of alterna(A.filter(x => x.l === l), seed + 'r' + l, temas)) { if (got[l] >= comp[l]) break; if (sel.has(q.n)) continue; sel.add(q.n); got[l]++; }
  }
  return ordenar(e, [...sel]);
}
export function evaluarFormas(e, nivel, idsA, idsB) {
  const tgt = PERFIL[nivel], cA = composicion(e, idsA), cB = composicion(e, idsB), sA = new Set(idsA);
  const comunes = idsB.filter(n => sA.has(n)).length;
  const ok = idsA.length === TOTAL && idsB.length === TOTAL && TOTAL - comunes >= NOVEDAD_MIN &&
    [1, 2, 3, 4].every(l => Math.abs(cA[l] - tgt[l]) <= TOLERANCIA && cA[l] === cB[l]);
  return { ok, objetivo: tgt.slice(1), A: cA.slice(1), B: cB.slice(1), comunes, distintos: TOTAL - comunes };
}
const CACHE = new Map();
/* Formas calculadas con el banco actual (sin congelar) y si el nivel ya puede aplicarse en el módulo. */
export function formasBanco(e, nivel) {
  const k = e.id + '|' + nivel;
  let c = CACHE.get(k);
  if (!c) { const A = armarA(e, nivel), B = armarB(e, nivel, A); c = { A, B, ev: evaluarFormas(e, nivel, A, B) }; CACHE.set(k, c); }
  return c;
}
export const soporta = (e, nivel) => !e.simulacro && !!PERFIL[nivel] && formasBanco(e, nivel).ev.ok;

export function createResidentes(ctx) {
  /* ctx: { store:{get,list,put,remove} (async), sha256(s), rand(nBytes)->hex, now(), area?: 'neo'|'cir', pdf?: PDFBuilder, mail?: { configured(), send({to,subject,text,pdf,pdfName}) } } */
  const S = ctx.store, AR = AREAS[ctx.area || 'neo'], BK = AR.banco;
  const now = () => ctx.now();
  const exam = id => { const e = Object.prototype.hasOwnProperty.call(BK, id) ? BK[id] : null; if (!e) throw uerr('Examen no válido.'); return e; };
  const residentesArea = async () => (await S.list('res_residents')).filter(r => areaDe(r) === AR.id);
  const hashCode = (code, salt) => { let h = salt + '|' + code; for (let i = 0; i < 200; i++) h = ctx.sha256(h + '|' + salt); return h; };
  const newCode = () => { let n = parseInt(ctx.rand(4), 16) % 1000000; return String(n).padStart(6, '0'); };
  const fecha = (t, larga) => new Date(t).toLocaleDateString('es-MX', larga ? { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ } : { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: TZ });

  async function audit(o) { try { o.id = 'au_' + ctx.rand(8); o.fecha = now(); await S.put('audit', o); } catch (_) {} }

  /* ---------- autenticación ---------- */
  /* Personal: el coordinador, enseñanza y el personal de la especialidad del área administran (escritura).
     Los demás jefes de servicio y titulares consultan: reactivos, calificaciones, retroalimentación, respuestas y hoja de calificaciones. */
  const puedeAdministrar = u => ROLES_ADMIN.includes(u.rol) || ((u.rol === 'jefe' || u.rol === 'titular') && u.especialidad === AR.especialidad);
  async function staffWrite(token) {
    const u = await staff(token);
    if (!puedeAdministrar(u)) throw uerr('Su usuario tiene acceso de consulta: puede ver reactivos, calificaciones y respuestas, pero no modificar.', 'FORBIDDEN');
    return u;
  }
  async function staff(token) {
    if (!token) throw uerr('Inicie sesión en el sistema como coordinador.', 'AUTH');
    const s = await S.get('sessions', token);
    if (!s || s.expira < now()) throw uerr('Su sesión del sistema expiró. Vuelva a entrar.', 'AUTH');
    const u = await S.get('users', s.userId);
    if (!u || u.activo === false) throw uerr('Usuario no disponible.', 'AUTH');
    const ok = puedeAdministrar(u) || u.rol === 'jefe' || u.rol === 'titular';
    if (!ok) throw uerr('Solo el coordinador, los jefes de servicio y los titulares tienen acceso a este módulo.', 'FORBIDDEN');
    return u;
  }
  async function resident(token) {
    if (!token) throw uerr('Ingrese con su nombre y código.', 'AUTH');
    const s = await S.get('res_sessions', ctx.sha256('res|' + token));
    if (!s || s.expira < now()) throw uerr('Su sesión expiró. Vuelva a ingresar.', 'AUTH');
    const r = await S.get('res_residents', s.residentId);
    if (!r || r.activo === false) throw uerr('Su acceso fue suspendido. Consulte al coordinador.', 'AUTH');
    if (areaDe(r) !== AR.id) throw uerr('Su acceso corresponde a otro módulo.', 'AUTH');
    return r;
  }

  /* ---------- utilidades ---------- */
  /* Grupo para la hoja de calificaciones, según el grado. */
  const grupoDe = g => { if (AR.grados) return AR.grados[g] || 'Otros'; g = String(g || '').toUpperCase(); return g === 'MIP' ? 'MIP' : /NEO/.test(g) ? 'Neonatología' : (/PED/.test(g) || /^R[1-3]$/.test(g)) ? 'Pediatría' : 'Otros'; };
  const esMIP = r => grupoDe(r.grado) === 'MIP';
  /* Nivel elegido por el coordinador. Los registros anteriores con «solo baja» fuera de MIP pasan a nivel bajo con 100 reactivos. */
  const nivelDe = r => (NIVELES[r.nivel] ? r.nivel : (r.soloBajo ? 'bajo' : 'mixto'));
  const cortoDe = r => !!r.soloBajo && esMIP(r);
  const nivelTxt = r => cortoDe(r) ? 'Bajo · versión corta (MIP)' : NIVELES[nivelDe(r)];
  const pubRes = r => ({ id: r.id, nombre: r.nombre, grado: r.grado || '', grupo: grupoDe(r.grado), hospital: r.hospital || '', nivel: nivelDe(r), corto: cortoDe(r), nivelTxt: nivelTxt(r), soloBajo: cortoDe(r), activo: r.activo !== false, creado: r.creado, ultimoAcceso: r.ultimoAcceso || null, permitirAntes: r.permitirAntes || {} });
  async function attemptsOf(rid) { return (await S.list('res_attempts')).filter(a => a.residentId === rid).sort((x, y) => x.inicio - y.inicio); }
  /* Formas fijas del examen mixto: todos los residentes presentan la misma forma en el mismo intento.
     Se alterna A → B → A…; la forma B comparte como máximo 25 % de reactivos con la A. */
  const FORMAS = ['A', 'B'];
  const formaIds = (e, f) => (e.formas && e.formas[f]) || e.items.slice(0, TOTAL).map(q => q.n);
  const formaOf = a => a.forma || 'A';
  function nextForma(ats, examId) {
    const mine = ats.filter(a => a.examId === examId).sort((x, y) => x.inicio - y.inicio);
    if (!mine.length) return 'A';
    const k = FORMAS.indexOf(formaOf(mine[mine.length - 1]));
    return FORMAS[(k + 1) % FORMAS.length];
  }
  /* Formas por nivel: se congelan en la base al primer uso para que todos los residentes del mismo nivel presenten el mismo examen
     aunque después crezca el banco. La B se arma contra la A congelada. */
  async function idsNivel(e, nivel, forma, congelar) {
    const key = e.id + '|' + nivel + '|' + forma, m = mapN(e);
    const doc = await S.get('res_formas', key);
    if (doc && doc.items && doc.items.every(n => m[n])) return doc.items;
    let ids;
    if (forma === 'A') ids = formasBanco(e, nivel).A;
    else { const dA = await S.get('res_formas', e.id + '|' + nivel + '|A'); ids = dA && dA.items ? armarB(e, nivel, dA.items) : formasBanco(e, nivel).B; }
    if (congelar) await S.put('res_formas', { id: key, examId: e.id, nivel, forma, items: ids, creado: now(), banco: e.items.length });
    return ids;
  }
  /* Reactivos que corresponden a un residente en una forma: versión corta (MIP), nivel elegido o examen mixto. */
  async function seleccion(e, r, forma, congelar) {
    const m = mapN(e);
    if (!e.simulacro && cortoDe(r)) return { ids: formaIds(e, forma).filter(n => m[n] && m[n].l === 1), nivel: 'bajo', corto: true, solicitado: 'bajo' };
    const pedido = e.simulacro ? 'mixto' : nivelDe(r);
    if (pedido !== 'mixto' && soporta(e, pedido)) return { ids: await idsNivel(e, pedido, forma, congelar), nivel: pedido, corto: false, solicitado: pedido };
    return { ids: formaIds(e, forma), nivel: 'mixto', corto: false, solicitado: pedido };
  }
  const versionDe = a => a.corto || (a.soloBajo && !a.nivel) ? 'Bajo · versión corta (MIP)' : a.nivel && a.nivel !== 'mixto' ? 'Nivel ' + NIVELES[a.nivel].toLowerCase() : 'Mixto';
  const nivelesDe = e => Object.fromEntries(Object.keys(PERFIL).map(k => [k, soporta(e, k)]));
  function catalog() {
    return Object.values(BK).map(e => ({ id: e.id, nombre: e.nombre, corto: e.corto || e.nombre, descripcion: e.descripcion, cat: e.cat || 'neo', catNombre: CATS[e.cat || 'neo'], simulacro: !!e.simulacro,
      reactivos: e.total || TOTAL, banco: activos(e).length, minimo: e.minimo, diasReintento: e.diasReintento, niveles: nivelesDe(e), fuentes: (e.fuentes || e.biblio || []).length, minutos: e.minutos, dificultad: e.dificultad, meta: e.meta }));
  }
  function summary(a) { return { id: a.id, examId: a.examId, examen: exam(a.examId).nombre, corto: exam(a.examId).corto || exam(a.examId).nombre, num: a.num, forma: formaOf(a), nivel: a.nivel || (a.soloBajo ? 'bajo' : 'mixto'), version: versionDe(a), estado: a.estado, inicio: a.inicio, emitido: a.emitido || null, calificacion: a.estado === 'emitido' ? a.reporte.calificacion : null, estatus: a.estado === 'emitido' ? a.reporte.estatus : null, siguiente: a.siguiente || null, revision: !!a.revision }; }
  function statusFor(r, ats, examId) {
    const e = exam(examId), mine = ats.filter(a => a.examId === examId);
    const curso = mine.find(a => a.estado === 'en_curso');
    const last = mine.filter(a => a.estado === 'emitido').sort((x, y) => y.emitido - x.emitido)[0];
    const disponible = last ? last.emitido + e.diasReintento * DIA : 0;
    const antes = !!(r.permitirAntes || {})[examId];
    /* Cirugía Pediátrica: el 2.º intento espera a que se hayan presentado todos los simulacros (usa sus reactivos). */
    const faltan = e.requiereTodos && last && !curso && !antes ? Object.values(BK).filter(x => !ats.some(a => a.examId === x.id && a.estado === 'emitido')).map(x => x.corto) : [];
    return { examId, enCurso: curso ? { id: curso.id, inicio: curso.inicio, respondidas: Object.keys(curso.respuestas || {}).length, limite: curso.limite } : null,
      puedeIniciar: !curso && ((disponible <= now() && !faltan.length) || antes), faltan: faltan.length ? faltan : undefined, disponibleDesde: !curso && disponible > now() && !antes ? disponible : null,
      intentos: mine.filter(a => a.estado === 'emitido').length, proximaForma: curso ? formaOf(curso) : nextForma(ats, examId), ultima: last ? { id: last.id, calificacion: last.reporte.calificacion, emitido: last.emitido } : null };
  }
  /* Nivel que aplicará en el siguiente intento de un módulo (con aviso si el banco aún no permite el nivel elegido). */
  function nivelAplicado(e, r) {
    if (e.simulacro) return { nivel: 'mixto', texto: e.dificultad || 'Mezcla del examen real', nota: '' };
    if (cortoDe(r)) return { nivel: 'bajo', texto: 'Bajo · versión corta (MIP)', nota: '' };
    const p = nivelDe(r);
    if (p === 'mixto') return { nivel: 'mixto', texto: 'Mixto', nota: '' };
    if (soporta(e, p)) return { nivel: p, texto: 'Nivel ' + NIVELES[p].toLowerCase(), nota: '' };
    return { nivel: 'mixto', texto: 'Mixto', nota: 'El nivel ' + NIVELES[p].toLowerCase() + ' se activará en este módulo cuando su banco llegue a 250 reactivos; mientras tanto se aplica el examen mixto.' };
  }
  function shuffled(seedHex) {
    let a = parseInt(seedHex, 16) >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const idx = [0, 1, 2, 3]; for (let j = 3; j > 0; j--) { const k = Math.floor(r() * (j + 1)); [idx[j], idx[k]] = [idx[k], idx[j]]; } return idx;
  }
  /* Reactivos del intento en el orden de su forma. Los intentos anteriores a las formas no tienen items: se reconstruyen con las claves de su orden. */
  const itemsOf = a => {
    const e = exam(a.examId);
    if (a.items) { const byN = mapN(e); return a.items.map(n => byN[n]).filter(Boolean); }
    return e.items.filter(q => a.orden && a.orden[q.n]);
  };
  const nBajo = e => formaIds(e, 'A').filter(n => mapN(e)[n] && mapN(e)[n].l === 1).length;
  const fuentesDe = (e, q) => (q.r || []).map(i => (e.biblio || [])[i - 1]).filter(Boolean).map(b => b.ref);
  function questionsFor(a) {
    return itemsOf(a).map((q, i) => ({ n: q.n, p: i + 1, l: q.l, t: q.tt, c: q.c ? 1 : 0, en: q.en ? 1 : 0, f: q.f || null, s: q.s, o: a.orden[q.n].map(i => q.o[i]) }));
  }
  function cleanAns(a, ans) {
    const o = {}; if (!ans || typeof ans !== 'object') return o;
    for (const k in ans) { const v = +ans[k]; if (a.orden[k] && v >= 0 && v <= 3 && Number.isInteger(v)) o[k] = v; }
    return o;
  }

  /* ---------- revisión reactivo por reactivo (respuesta elegida, correcta, explicación y fuente) ---------- */
  function reviewOf(a) {
    const e = exam(a.examId), resp = a.respuestas || {};
    return itemsOf(a).map((q, pos) => {
      const ord = a.orden[q.n], d = resp[q.n], ops = ord.map(i => q.o[i]), clave = ord.indexOf(0);
      const elegida = d == null ? null : d, bien = elegida != null && ord[elegida] === 0;
      return { n: q.n, p: pos + 1, l: q.l, t: q.tt, c: q.c ? 1 : 0, en: q.en ? 1 : 0, f: q.f || null, s: q.s, o: ops, elegida, correcta: clave, bien, explicacion: q.e || '', fuentes: fuentesDe(e, q) };
    });
  }

  /* ---------- boleta: la mejor calificación de cada examen ---------- */
  function boletaOf(r, ats) {
    const em = ats.filter(a => a.estado === 'emitido');
    const examenes = catalog().map(e => {
      const mine = em.filter(a => a.examId === e.id).sort((x, y) => x.emitido - y.emitido);
      const mejor = mine.reduce((b, a) => (!b || a.reporte.calificacion > b.reporte.calificacion ? a : b), null);
      return { id: e.id, nombre: e.nombre, minimo: e.minimo,
        intentos: mine.map(a => ({ id: a.id, num: a.num, fecha: a.emitido, calificacion: a.reporte.calificacion, estatus: a.reporte.estatus, version: a.reporte.version, mejor: a === mejor })),
        mejor: mejor ? { id: mejor.id, num: mejor.num, fecha: mejor.emitido, calificacion: mejor.reporte.calificacion, estatus: mejor.reporte.estatus, version: mejor.reporte.version, aciertos: mejor.reporte.aciertos, total: mejor.reporte.total } : null };
    });
    const con = examenes.filter(x => x.mejor);
    const promedio = con.length ? Math.round(con.reduce((t, x) => t + x.mejor.calificacion, 0) / con.length * 10) / 10 : null;
    return { residente: pubRes(r), examenes, promedio, presentados: con.length, aprobados: con.filter(x => x.mejor.calificacion >= x.minimo).length, total: examenes.length, emitida: now() };
  }

  /* ---------- calificación y retroalimentación ---------- */
  const LV = ['', 'Bajo', 'Medio', 'Alto', 'Muy alto'];
  function pctOf(o) { return o.total ? Math.round(o.ok / o.total * 100) : 0; }
  function grade(a) {
    const e = exam(a.examId), resp = a.respuestas || {}, items = itemsOf(a);
    const tem = {}, niv = {}, est = { ok: 0, total: 0 }, eng = { ok: 0, total: 0 };
    let ok = 0, blancos = 0;
    items.forEach(q => {
      const d = resp[q.n], bien = d != null && a.orden[q.n][d] === 0;
      if (d == null) blancos++;
      if (bien) ok++;
      (tem[q.t] ||= { ok: 0, total: 0 }); tem[q.t].total++; if (bien) tem[q.t].ok++;
      (niv[q.l] ||= { ok: 0, total: 0 }); niv[q.l].total++; if (bien) niv[q.l].ok++;
      if (q.f) { est.total++; if (bien) est.ok++; }
      if (q.en) { eng.total++; if (bien) eng.ok++; }
    });
    const total = items.length, cal = Math.round(ok / total * 100);
    const estatus = e.escala ? e.escala.find(x => cal >= x[0])[1] : cal >= 80 ? 'Aprobado con dominio' : cal >= e.minimo ? 'Aprobado' : 'No aprobado';
    const porTema = Object.keys(tem).map(t => ({ tema: t, ok: tem[t].ok, total: tem[t].total, pct: pctOf(tem[t]) })).sort((x, y) => y.pct - x.pct);
    const porNivel = Object.keys(niv).sort().map(l => ({ nivel: LV[l], ok: niv[l].ok, total: niv[l].total, pct: pctOf(niv[l]) }));
    const foco = t => (e.temas[t] || {}).foco || t;

    const fortalezas = porTema.filter(x => x.pct >= 80).map(x => ({ tema: x.tema, pct: x.pct, texto: 'Dominio sólido de ' + foco(x.tema) + '.' }));
    const oportunidades = porTema.filter(x => x.pct < 70).sort((x, y) => x.pct - y.pct)
      .map(x => ({ tema: x.tema, pct: x.pct, prioridad: x.pct < 50 ? 'Alta' : 'Media', texto: 'Reforzar ' + foco(x.tema) + '.' }));
    const consolidar = porTema.filter(x => x.pct >= 70 && x.pct < 80).sort((x, y) => x.pct - y.pct)
      .map(x => ({ tema: x.tema, pct: x.pct, texto: 'Desempeño adecuado; consolidar ' + foco(x.tema) + '.' }));

    const obs = [];
    const bajos = (niv[1] || { ok: 0, total: 0 }), medios = (niv[2] || { ok: 0, total: 0 }), altos = (niv[3] || { ok: 0, total: 0 }), mAltos = (niv[4] || { ok: 0, total: 0 });
    const basico = pctOf({ ok: bajos.ok + medios.ok, total: bajos.total + medios.total }), complejo = pctOf({ ok: altos.ok + mAltos.ok, total: altos.total + mAltos.total });
    const hayB = bajos.total + medios.total > 0, hayC = altos.total + mAltos.total > 0;
    if (e.meta) {
      let k = ok; while (Math.round(k / total * 100) < e.meta) k++;
      obs.push(k === ok ? 'Alcanzó la meta de excelencia (' + e.meta + ' o más).' : 'Para la meta de excelencia (' + e.meta + ') le faltaron ' + (k - ok) + ' aciertos.');
    }
    if (a.limite) obs.push(a.tiempoAgotado ? 'El tiempo terminó (' + e.minutos + ' minutos) y el examen se calificó con las respuestas guardadas.' : 'Terminó en ' + a.duracionMin + ' de ' + e.minutos + ' minutos.');
    if (!hayC && e.simulacro) { /* simulacro de fundamentos: no es una versión reducida */ }
    else if (!hayC) obs.push('Versión de complejidad baja: evalúa conceptos fundamentales de ' + e.nombre.toLowerCase() + '.');
    else if (hayB && basico - complejo >= 20) obs.push('Domina los conceptos básicos (' + basico + '% en niveles bajo y medio), pero el rendimiento baja en los reactivos de mayor complejidad (' + complejo + '%). Conviene practicar razonamiento clínico con casos integrados.');
    else if (hayB && complejo >= 70 && basico >= 70) obs.push('Rendimiento homogéneo en todos los niveles de complejidad (' + basico + '% básicos, ' + complejo + '% complejos): buen razonamiento clínico integrado.');
    else if (hayB && complejo - basico >= 15) obs.push('Resuelve mejor los casos complejos (' + complejo + '%) que los conceptos básicos (' + basico + '%): repase definiciones, valores normales y dosis.');
    const pe = pctOf(est);
    if (est.total >= 4 && pe <= cal - 15) obs.push('La interpretación de estudios (' + (e.estudiosObs || 'imagen y trazos') + ') quedó por debajo de su promedio (' + pe + '%). Practique lectura sistemática de trazos e imágenes.');
    else if (est.total >= 4 && pe >= cal + 10) obs.push('Buena interpretación de estudios (' + (e.estudiosObs || 'imagen y trazos') + ') (' + pe + '%), por encima de su promedio.');
    if (eng.total >= 4 && pctOf(eng) <= cal - 20) obs.push('Los casos clínicos en inglés tuvieron menor rendimiento (' + pctOf(eng) + '%); conviene leer bibliografía en inglés con regularidad.');
    if (blancos) obs.push(blancos + ' reactivo(s) quedaron sin responder y se contaron como incorrectos.');

    const base = oportunidades.length ? oportunidades : consolidar.length ? consolidar : porTema.slice(-2).reverse();
    const lecturas = base.map(x => ({ tema: x.tema, pct: x.pct, lecturas: (e.temas[x.tema] || {}).lecturas || [] }));
    const siguiente = (a.emitido || now()) + e.diasReintento * DIA;

    return { examen: e.nombre, version: versionDe(a), nivel: a.nivel || 'mixto', forma: formaOf(a), calificacion: cal, aciertos: ok, total, minimo: e.minimo, estatus, blancos,
      porTema, porNivel, estudios: est.total ? { ok: est.ok, total: est.total, pct: pe } : null, estudiosLabel: e.estudios || 'Interpretación de estudios', ingles: eng.total ? { ok: eng.ok, total: eng.total, pct: pctOf(eng) } : null,
      fortalezas, oportunidades, consolidar, observaciones: obs, lecturas, siguiente, diasReintento: e.diasReintento, meta: e.meta, minutos: e.minutos, duracionMin: e.minutos ? a.duracionMin : undefined };
  }

  /* ---------- PDF y correo ---------- */
  const b64 = bytes => Buffer.from(bytes).toString('base64');
  function pdfDe(parts) { if (!ctx.pdf) throw uerr('El generador de PDF no está disponible.'); return ctx.pdf.build(parts.length === 1 ? parts[0] : { parts, footer: parts[0].footer }); }
  const correoOk = () => !!(ctx.mail && ctx.mail.configured && ctx.mail.configured());
  function correos(s) {
    const L = N(s).split(/[\s,;]+/).filter(Boolean);
    if (!L.length) throw uerr('Escriba al menos un correo.');
    L.forEach(x => { if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(x)) throw uerr('Correo inválido: ' + x); });
    if (L.length > 30) throw uerr('Máximo 30 destinatarios por envío.');
    return [...new Set(L.map(x => x.toLowerCase()))];
  }
  async function enviar(para, asunto, texto, pdf, nombre) {
    if (!correoOk()) throw uerr('El correo del sistema no está configurado; descargue el PDF y compártalo por WhatsApp o desde su correo.');
    const out = [];
    for (const to of para) { const r = await ctx.mail.send({ to, subject: asunto, text: texto, pdf, pdfName: nombre }); out.push({ para: to, ok: !!r.ok, detalle: r.detalle || '' }); }
    return out;
  }

  /* ---------- bibliografía ---------- */
  function biblioDe(e) {
    return { id: e.id, nombre: e.nombre, descripcion: e.descripcion, biblio: (e.fuentes || e.biblio || []).map((b, i) => ({ n: i + 1, ref: b.ref })),
      temas: Object.keys(e.temas).map(t => ({ tema: t, lecturas: (e.temas[t] || {}).lecturas || [] })) };
  }
  /* Cirugía Pediátrica comparte una sola bibliografía: el personal la ve completa y el residente, la de cada simulacro. */
  const modB = id => (AR.biblio || {})[id] || exam(id);
  const parteB = (e, o) => biblioPart(e.fuentes ? Object.assign({}, e, { biblio: e.fuentes }) : e, o);
  const idsBiblio = p => AR.biblio ? Object.keys(AR.biblio) : idsExamenes(p);
  function biblioPdf(ids, para) {
    const exs = ids.map(modB), f = fecha(now(), true);
    const pdf = pdfDe(exs.map(e => parteB(e, { fecha: f, para })));
    const nombre = 'Bibliografia ' + (exs.length === 1 ? (exs[0].corto || exs[0].id) : exs.length + ' modulos') + '.pdf';
    return { pdf, nombre: nombre.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w .-]/g, '') };
  }
  const idsExamenes = p => { const ids = Array.isArray(p.examIds) && p.examIds.length ? p.examIds.map(N) : Object.keys(BK); ids.forEach(exam); return [...new Set(ids)]; };

  /* ---------- configuración de actas ---------- */
  const SEDE_DEF = 'Hospital Pediátrico de Sinaloa';
  function siglasDe(nombre) {
    const st = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y', 'e', 'en', 'para', 'dr', 'dra']);
    const s = normName(nombre).split(' ').filter(w => w && !st.has(w)).map(w => /^\d+$/.test(w) ? w : w[0]).join('').toUpperCase();
    return (s || 'HOSP').slice(0, 8);
  }
  async function actaCfg() {
    const st = (await S.get('settings', 'main')) || {}, inst = st.institucion || {}, esp = (st.especialidades || {})[AR.especialidad] || {};
    const c = (await S.get('res_cfg', AR.cfg)) || {};
    const comun = AR.id === 'neo' ? {} : ((await S.get('res_cfg', AREAS.neo.cfg)) || {});
    const sede = Object.assign({ nombre: SEDE_DEF, siglas: 'HPS', ciudad: 'Culiacán, Sinaloa', jefeEnsenanza: inst.jefeEnsenanza || '', cargoEnsenanza: 'Jefe(a) de Enseñanza e Investigación', email: inst.jefeEnsenanzaEmail || '' }, comun.sede || {}, c.sede || {});
    const titular = Object.assign({ nombre: esp.titular || '', cargo: AR.titular }, c.titular || {});
    const jefe = Object.assign({ nombre: esp.jefe || '', cargo: AR.jefe }, c.jefe || {});
    const nombres = [...new Set((await residentesArea()).map(r => N(r.hospital)).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
    const hospitales = nombres.map(h => Object.assign({ nombre: h, siglas: siglasDe(h), jefeEnsenanza: '', cargoEnsenanza: 'Jefe(a) de Enseñanza e Investigación', email: '' }, (comun.hospitales || {})[h] || {}, (c.hospitales || {})[h] || {}, { nombre: h }));
    return { sede, titular, jefe, hospitales, ccp: c.ccp != null ? c.ccp : 'Archivo del ' + AR.servicio };
  }
  const limpio = (o, campos, max) => Object.fromEntries(campos.map(k => [k, N((o || {})[k]).replace(/\s+/g, ' ').slice(0, max || 160)]));
  async function folioActa(siglas) {
    const y = new Date(now()).getFullYear(), id = AR.contador + siglas + '|' + y;
    const c = (await S.get('res_counters', id)) || { id, n: 0 };
    c.n++; await S.put('res_counters', c);
    return AR.folio + siglas + '-' + y + '-' + String(c.n).padStart(4, '0');
  }

  /* ---------- acciones ---------- */
  const A = {};

  A.catalog = async () => ({ examenes: catalog() });

  A.login = async p => {
    const nn = normName(p.nombre), code = N(p.codigo).replace(/\D/g, '');
    if (!nn || code.length !== 6) throw uerr('Escriba su nombre completo y el código de 6 dígitos que le dio el coordinador.');
    const mismos = (await S.list('res_residents')).filter(x => x.nombreNorm === nn), r = mismos.find(x => areaDe(x) === AR.id) || mismos[0];
    const generic = uerr('Nombre o código incorrecto. Verifique con el coordinador.');
    if (!r) throw generic;
    if (r.bloqueadoHasta && r.bloqueadoHasta > now()) throw uerr('Demasiados intentos fallidos. Espere 15 minutos o pida un código nuevo al coordinador.');
    if (r.activo === false) throw uerr('Su acceso está suspendido. Consulte al coordinador.');
    if (hashCode(code, r.salt) !== r.hash) {
      r.fallos = (r.fallos || 0) + 1;
      if (r.fallos >= MAX_FALLOS) { r.bloqueadoHasta = now() + BLOQUEO; r.fallos = 0; }
      await S.put('res_residents', r); throw generic;
    }
    if (areaDe(r) !== AR.id) { const o = AREAS[areaDe(r)]; throw uerr('Su acceso es del módulo de ' + o.nombre + '. Entre ahí con su mismo nombre y código.', 'AREA', o.url); }
    r.fallos = 0; r.bloqueadoHasta = 0; r.ultimoAcceso = now(); await S.put('res_residents', r);
    const tok = ctx.rand(24);
    await S.put('res_sessions', { id: ctx.sha256('res|' + tok), residentId: r.id, expira: now() + SESION_RES });
    return { token: tok, residente: pubRes(r) };
  };

  A.logout = async (p, t) => { if (t) await S.remove('res_sessions', ctx.sha256('res|' + t)); return { ok: true }; };

  /* ---------- exámenes con tiempo ---------- */
  async function revisionAuto() { if (!AR.practica) return false; const c = (await S.get('res_cfg', AR.id + '_opciones')) || {}; return c.revisionAuto !== false; }
  async function calificar(a, r, fin) {
    a.estado = 'emitido'; a.emitido = fin; a.duracionMin = Math.round((a.emitido - a.inicio) / 60000);
    if (a.limite) a.tiempoAgotado = fin >= a.limite;
    a.reporte = grade(a); a.siguiente = a.reporte.siguiente;
    if (await revisionAuto()) { a.revision = true; a.revisionFecha = now(); a.revisionPor = 'automática'; }
    await S.put('res_attempts', a);
    await audit({ tipo: 'residente_examen', residente: r.nombre, examen: a.examId, calificacion: a.reporte.calificacion });
  }
  const vencido = a => a.estado === 'en_curso' && !!a.limite && now() > a.limite + GRACIA;
  /* Cierra los exámenes cuyo tiempo terminó sin que el residente los entregara (se califican con lo guardado). */
  async function alDia(ats, rs) {
    for (const a of ats) if (vencido(a)) { const r = rs.find(x => x.id === a.residentId); if (r) await calificar(a, r, a.limite); }
    return ats;
  }

  A.me = async (p, t) => {
    const r = await resident(t), ats = await alDia(await attemptsOf(r.id), [r]);
    const examenes = catalog().map(e => {
      const ex = exam(e.id), st = statusFor(r, ats, e.id), na = nivelAplicado(ex, r);
      const curso = st.enCurso ? ats.find(a => a.id === st.enCurso.id) : null;
      const n = curso ? itemsOf(curso).length : na.nivel === 'bajo' && cortoDe(r) && !ex.simulacro ? formaIds(ex, st.proximaForma).filter(k => mapN(ex)[k] && mapN(ex)[k].l === 1).length : ex.total || TOTAL;
      return Object.assign(e, { estado: st, reactivos: n, version: curso ? versionDe(curso) : na.texto });
    });
    return { residente: pubRes(r), examenes, ahora: now(), historial: ats.filter(a => a.estado === 'emitido').sort((x, y) => y.emitido - x.emitido).map(summary),
      practica: AR.practica ? await resumenPractica(r, ats) : undefined };
  };

  A.start = async (p, t) => {
    const r = await resident(t), examId = N(p.examId) || AR.primero, e = exam(examId), ats = await alDia(await attemptsOf(r.id), [r]);
    const st = statusFor(r, ats, examId);
    let a = st.enCurso ? await S.get('res_attempts', st.enCurso.id) : null;
    if (!a) {
      if (!st.puedeIniciar && st.faltan) throw uerr('El segundo intento se abre cuando termine los seis simulacros. Le faltan: ' + st.faltan.join(', ') + '.');
      if (!st.puedeIniciar) throw uerr('Podrá presentar de nuevo el examen a partir del ' + fecha(st.disponibleDesde, true) + '.');
      const forma = nextForma(ats, examId), sel = await seleccion(e, r, forma, true), m = mapN(e);
      const orden = {}; sel.ids.forEach(n => { orden[n] = shuffled(ctx.rand(4)); });
      a = { id: 'ra_' + ctx.rand(8), residentId: r.id, examId, forma, nivel: sel.nivel, nivelSolicitado: sel.solicitado, corto: sel.corto, soloBajo: sel.corto, items: sel.ids.filter(n => m[n]), num: ats.filter(x => x.examId === examId).length + 1, estado: 'en_curso', inicio: now(), orden, respuestas: {} };
      if (e.minutos) a.limite = a.inicio + e.minutos * 60000;
      await S.put('res_attempts', a);
      if ((r.permitirAntes || {})[examId]) { delete r.permitirAntes[examId]; await S.put('res_residents', r); }
    }
    return { intento: { id: a.id, num: a.num, inicio: a.inicio, examen: e.nombre, minimo: e.minimo, forma: formaOf(a), nivel: a.nivel || 'mixto', version: versionDe(a), limite: a.limite, minutos: e.minutos }, ahora: now(), preguntas: questionsFor(a), respuestas: a.respuestas };
  };

  async function ownOpen(r, id) {
    const a = await S.get('res_attempts', N(id));
    if (!a || a.residentId !== r.id) throw uerr('Intento no encontrado.');
    return a;
  }
  A.save = async (p, t) => {
    const r = await resident(t), a = await ownOpen(r, p.attemptId);
    if (a.estado !== 'en_curso') throw uerr('Este examen ya fue calificado.', 'CERRADO');
    if (vencido(a)) { await calificar(a, r, a.limite); throw uerr('El tiempo terminó: el examen se calificó con las respuestas guardadas.', 'CERRADO'); }
    a.respuestas = cleanAns(a, p.respuestas); a.guardado = now(); await S.put('res_attempts', a);
    return { ok: true, respondidas: Object.keys(a.respuestas).length };
  };
  A.submit = async (p, t) => {
    const r = await resident(t), a = await ownOpen(r, p.attemptId);
    if (a.estado === 'emitido') return { reporte: a.reporte, intento: summary(a) };
    if (p.respuestas && !vencido(a)) a.respuestas = cleanAns(a, p.respuestas);
    await calificar(a, r, a.limite ? Math.min(now(), a.limite) : now());
    return { reporte: a.reporte, intento: summary(a) };
  };
  A.report = async (p, t) => {
    const r = await resident(t), a = await ownOpen(r, p.attemptId);
    if (a.estado !== 'emitido') throw uerr('El examen aún no se ha calificado.');
    return { reporte: a.reporte, intento: summary(a), residente: pubRes(r) };
  };

  A.review = async (p, t) => {
    const r = await resident(t), a = await ownOpen(r, p.attemptId);
    if (a.estado !== 'emitido') throw uerr('El examen aún no se ha calificado.');
    if (!a.revision) throw uerr('La revisión de este examen aún no ha sido autorizada por el coordinador.', 'FORBIDDEN');
    return { intento: summary(a), reporte: a.reporte, reactivos: reviewOf(a) };
  };
  /* Bibliografía del módulo para el residente (no revela reactivos ni respuestas). */
  A.biblio = async (p, t) => {
    await resident(t);
    const e = exam(N(p.examId));
    const out = { bibliografia: biblioDe(e) };
    if (p.pdf && ctx.pdf) { const b = biblioPdf([e.id]); out.pdf = b64(b.pdf); out.nombre = b.nombre; }
    return out;
  };

  A.boleta = async (p, t) => { const r = await resident(t); return { boleta: boletaOf(r, await alDia(await attemptsOf(r.id), [r])) }; };

  /* ---------- estudio: repaso con justificación de los reactivos ya calificados ----------
     Solo entran reactivos de exámenes calificados y con revisión autorizada, para no gastar los simulacros pendientes.
     res_estudio guarda el último resultado de cada reactivo en el repaso: un error repasado y contestado bien deja de contar como error. */
  const soloPractica = () => { if (!AR.practica) throw uerr('Acción no válida.'); };
  async function regEstudio(r) { return (await S.get('res_estudio', r.id)) || { id: r.id, area: AR.id, items: {}, oral: {} }; }
  function vistosDe(ats, reg) {
    const v = new Map();
    ats.filter(a => a.estado === 'emitido' && a.revision).sort((x, y) => x.emitido - y.emitido).forEach(a => itemsOf(a).forEach(q => {
      const d = (a.respuestas || {})[q.n]; v.set(q.n, { q, e: exam(a.examId), bien: d != null && a.orden[q.n][d] === 0, fecha: a.emitido });
    }));
    v.forEach((x, n) => { const u = (reg.items || {})[n]; if (u && u[1] >= x.fecha) x.bien = !!u[0]; });
    return v;
  }
  async function resumenPractica(r, ats) {
    const reg = await regEstudio(r), v = [...vistosDe(ats, reg).values()], em = ats.filter(a => a.estado === 'emitido');
    /* Avance por área: último intento calificado de cada simulacro. */
    const ult = {}; em.slice().sort((x, y) => x.emitido - y.emitido).forEach(a => { ult[a.examId] = a; });
    const ac = {}; Object.values(ult).forEach(a => a.reporte.porTema.forEach(x => { (ac[x.tema] ||= { ok: 0, total: 0 }); ac[x.tema].ok += x.ok; ac[x.tema].total += x.total; }));
    const temas = Object.keys(exam(AR.primero).temas);
    return { vistos: v.length, errores: v.filter(x => !x.bien).length, simulacros: Object.keys(ult).length, orales: ORAL.length, oralesHechos: Object.keys(reg.oral || {}).length,
      temas: temas.map(tema => { const m = v.filter(x => x.q.t === tema), y = ac[tema]; return { tema, vistos: m.length, errores: m.filter(x => !x.bien).length, ok: y ? y.ok : 0, total: y ? y.total : 0, pct: y ? pctOf(y) : null }; }) };
  }
  /* Selecciona reactivos para una sesión. En «adaptativa» manda una reserva más grande y la página elige la dificultad según las respuestas. */
  A.estudio = async (p, t) => {
    soloPractica();
    const r = await resident(t), ats = await alDia(await attemptsOf(r.id), [r]), reg = await regEstudio(r), n = [10, 20, 40].includes(+p.cantidad) ? +p.cantidad : 10;
    let L = [...vistosDe(ats, reg).values()];
    if (N(p.tema)) L = L.filter(x => x.q.t === N(p.tema));
    if (p.errores) L = L.filter(x => !x.bien);
    if (p.dificultad === 'experto') L = L.filter(x => x.q.l >= 3);
    if (!L.length) throw uerr(p.errores ? 'No tiene errores pendientes con esos filtros.' : 'Aún no hay reactivos para repasar con esos filtros: se agregan al calificar cada simulacro.');
    const semilla = ctx.rand(4), az = L.map(x => [hashStr(semilla + '|' + x.q.n), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    const sel = az.slice(0, p.dificultad === 'adaptativa' ? n * 3 : n);
    return { cantidad: Math.min(n, sel.length), reactivos: sel.map(({ q, e, bien }) => { const ord = shuffled(ctx.rand(4)); return { n: q.n, l: q.l, t: q.tt, c: q.c ? 1 : 0, f: q.f || null, s: q.s, o: ord.map(i => q.o[i]), correcta: ord.indexOf(0), explicacion: q.e || '', fuentes: fuentesDe(e, q), error: !bien }; }) };
  };
  A.estudioGuardar = async (p, t) => {
    soloPractica();
    const r = await resident(t), reg = await regEstudio(r), v = vistosDe(await attemptsOf(r.id), reg), res = p.resultados && typeof p.resultados === 'object' ? p.resultados : {};
    reg.items = reg.items || {};
    for (const k of Object.keys(res).slice(0, 60)) if (v.has(+k)) reg.items[+k] = [res[k] ? 1 : 0, now()];
    await S.put('res_estudio', reg);
    return { practica: await resumenPractica(r, await attemptsOf(r.id)) };
  };
  /* ---------- casos para examen oral: el residente responde en voz alta y se califica con la lista de cotejo ---------- */
  A.oral = async (p, t) => { soloPractica(); const reg = await regEstudio(await resident(t)); return { casos: ORAL, hechos: reg.oral || {} }; };
  A.oralGuardar = async (p, t) => {
    soloPractica();
    const r = await resident(t), caso = ORAL.find(x => x.id === N(p.id)), pct = Math.round(+p.pct);
    if (!caso || !(pct >= 0 && pct <= 100)) throw uerr('Caso no válido.');
    const reg = await regEstudio(r); reg.oral = reg.oral || {};
    const a = reg.oral[caso.id]; reg.oral[caso.id] = { pct, fecha: now(), veces: (a ? a.veces : 0) + 1 };
    await S.put('res_estudio', reg);
    return { hechos: reg.oral };
  };

  /* ----- personal ----- */
  A['adm.list'] = async (p, t) => {
    const u = await staff(t), rs = await residentesArea();
    const ats = await alDia(await S.list('res_attempts'), rs);
    const rows = rs.sort((x, y) => x.nombre.localeCompare(y.nombre, 'es')).map(r => {
      const mine = ats.filter(a => a.residentId === r.id);
      return Object.assign(pubRes(r), { estados: catalog().map(e => Object.assign(statusFor(r, mine, e.id), { nivelAplicado: nivelAplicado(exam(e.id), r).texto })), intentos: mine.filter(a => a.estado === 'emitido').sort((x, y) => y.emitido - x.emitido).map(a => Object.assign(summary(a), { duracionMin: a.duracionMin || null })) });
    });
    return { residentes: rows, examenes: catalog(), niveles: NIVELES, reactivosBajo: Object.fromEntries(Object.values(BK).map(e => [e.id, nBajo(e)])), revisionAuto: AR.practica ? await revisionAuto() : undefined, correo: correoOk(), puedeBorrar: u.rol === 'admin', soloLectura: !puedeAdministrar(u), yo: { nombre: (u.nombre + ' ' + (u.apellidos || '')).trim(), rol: u.rol } };
  };
  /* Nivel y versión corta: la versión corta (menos de 100 reactivos) solo se permite a MIP. */
  function aplicarNivel(r, p) {
    if (AR.practica) { r.nivel = 'mixto'; r.soloBajo = false; return; } /* los simulacros de Consejo no cambian de nivel */
    if (p.nivel != null) { const nv = N(p.nivel); if (!NIVELES[nv]) throw uerr('Nivel no válido.'); r.nivel = nv; }
    if (p.corto != null || p.soloBajo != null) {
      const c = !!(p.corto != null ? p.corto : p.soloBajo);
      if (c && !esMIP(r)) {
        if (p.corto != null) throw uerr('La versión corta (menos de 100 reactivos) solo aplica a MIP; para los demás grados elija el nivel bajo.');
        r.nivel = 'bajo'; r.soloBajo = false;
      } else { r.soloBajo = c; if (c) r.nivel = 'bajo'; }
    }
    if (r.soloBajo && !esMIP(r)) { r.soloBajo = false; if (!NIVELES[r.nivel]) r.nivel = 'bajo'; }
    if (!NIVELES[r.nivel]) r.nivel = 'mixto';
  }
  /* Cada área registra solo a sus residentes: en Cirugía Pediátrica únicamente R1 a R4 de esa especialidad. */
  function gradoValido(g) {
    g = N(g).slice(0, 30);
    if (AR.grados && !Object.prototype.hasOwnProperty.call(AR.grados, g)) throw uerr('En este módulo solo se registran residentes de ' + AR.nombre + ': elija el año de residencia (R1 a R4).');
    if (!AR.grados && Object.prototype.hasOwnProperty.call(AREAS.cir.grados, g)) throw uerr('Los residentes de Cirugía Pediátrica se registran en su propio módulo.');
    return g;
  }
  A['adm.create'] = async (p, t) => {
    const u = await staffWrite(t), grado = gradoValido(p.grado), nombre = N(p.nombre).replace(/\s+/g, ' '), nn = normName(nombre);
    if (nn.split(' ').length < 2) throw uerr('Escriba nombre y apellidos del residente.');
    if ((await residentesArea()).some(x => x.nombreNorm === nn)) throw uerr('Ya existe un residente con ese nombre.');
    const code = newCode(), salt = ctx.rand(12);
    const r = { id: 'rr_' + ctx.rand(8), nombre, nombreNorm: nn, grado, hospital: N(p.hospital).replace(/\s+/g, ' ').slice(0, 120), nivel: 'mixto', soloBajo: false, activo: true, creado: now(), salt, hash: hashCode(code, salt), fallos: 0, permitirAntes: {}, alta: u.usuario };
    if (AR.id !== 'neo') r.area = AR.id;
    aplicarNivel(r, p);
    await S.put('res_residents', r);
    await audit({ tipo: 'residente_alta', residente: nombre, nivel: nivelTxt(r), usuario: u.usuario });
    return { residente: pubRes(r), codigo: code };
  };
  async function getRes(id) { const r = await S.get('res_residents', N(id)); if (!r || areaDe(r) !== AR.id) throw uerr('Residente no encontrado.'); return r; }
  async function getAtt(id) { const a = await S.get('res_attempts', N(id)); if (!a || a.estado !== 'emitido' || !Object.prototype.hasOwnProperty.call(BK, a.examId)) throw uerr('Resultado no encontrado.'); return a; }
  A['adm.code'] = async (p, t) => {
    const u = await staffWrite(t), r = await getRes(p.id), code = newCode();
    r.salt = ctx.rand(12); r.hash = hashCode(code, r.salt); r.fallos = 0; r.bloqueadoHasta = 0;
    await S.put('res_residents', r);
    for (const s of await S.list('res_sessions')) if (s.residentId === r.id) await S.remove('res_sessions', s.id);
    await audit({ tipo: 'residente_codigo', residente: r.nombre, usuario: u.usuario });
    return { codigo: code, residente: pubRes(r) };
  };
  A['adm.update'] = async (p, t) => {
    const u = await staffWrite(t), r = await getRes(p.id);
    if (p.activo != null) {
      r.activo = !!p.activo;
      if (!r.activo) for (const s of await S.list('res_sessions')) if (s.residentId === r.id) await S.remove('res_sessions', s.id);
    }
    if (p.grado != null) r.grado = gradoValido(p.grado);
    if (p.hospital != null) r.hospital = N(p.hospital).replace(/\s+/g, ' ').slice(0, 120);
    const cambiaNivel = p.nivel != null || p.corto != null || p.soloBajo != null;
    aplicarNivel(r, p);
    if (p.permitirAntes) { exam(p.permitirAntes); r.permitirAntes = Object.assign(r.permitirAntes || {}, { [p.permitirAntes]: now() }); }
    await S.put('res_residents', r);
    await audit({ tipo: cambiaNivel ? 'residente_nivel' : p.permitirAntes ? 'residente_reintento' : p.activo === false ? 'residente_suspendido' : 'residente_actualizado', residente: r.nombre, nivel: cambiaNivel ? nivelTxt(r) : undefined, usuario: u.usuario });
    return { residente: pubRes(r) };
  };
  /* Asigna el mismo nivel a todos los residentes activos de un grado. */
  A['adm.nivelGrado'] = async (p, t) => {
    const u = await staffWrite(t), grado = N(p.grado);
    if (AR.practica) throw uerr('Los simulacros de Consejo no cambian de nivel.');
    if (!grado) throw uerr('Elija el grado.');
    let n = 0;
    for (const r of await residentesArea()) {
      if (r.activo === false || r.grado !== grado) continue;
      aplicarNivel(r, { nivel: p.nivel, corto: grupoDe(grado) === 'MIP' ? !!p.corto : false });
      await S.put('res_residents', r); n++;
    }
    await audit({ tipo: 'residentes_nivel_grado', grado, nivel: N(p.nivel), corto: !!p.corto, residentes: n, usuario: u.usuario });
    return { actualizados: n };
  };
  /* Activa de una vez todos los módulos en espera de un residente (p.id) o de todos los residentes activos.
     Equivale a «Permitir ya» en cada módulo: vale para un intento y no cambia los módulos ya disponibles ni los que están en curso. */
  A['adm.activarTodos'] = async (p, t) => {
    const u = await staffWrite(t), uno = p.id ? await getRes(p.id) : null;
    const rs = uno ? [uno] : (await residentesArea()).filter(r => r.activo !== false), ats = await alDia(await S.list('res_attempts'), rs);
    let residentes = 0, modulos = 0;
    for (const r of rs) {
      const mine = ats.filter(a => a.residentId === r.id), espera = Object.keys(BK).filter(id => { const st = statusFor(r, mine, id); return !st.enCurso && !st.puedeIniciar; });
      if (!espera.length) continue;
      r.permitirAntes = Object.assign(r.permitirAntes || {}, Object.fromEntries(espera.map(id => [id, now()])));
      await S.put('res_residents', r); residentes++; modulos += espera.length;
    }
    if (modulos) await audit({ tipo: 'residente_reintento', objetivo: (uno ? uno.nombre : 'Residentes: ' + residentes) + ' · módulos activados: ' + modulos, usuario: u.usuario });
    return { residentes, modulos };
  };
  A['adm.delete'] = async (p, t) => {
    const u = await staffWrite(t);
    if (u.rol !== 'admin') throw uerr('Solo el coordinador puede borrar residentes.', 'FORBIDDEN');
    const r = await getRes(p.id);
    for (const a of await S.list('res_attempts')) if (a.residentId === r.id) await S.remove('res_attempts', a.id);
    for (const s of await S.list('res_sessions')) if (s.residentId === r.id) await S.remove('res_sessions', s.id);
    if (AR.practica) await S.remove('res_estudio', r.id);
    await S.remove('res_residents', r.id);
    await audit({ tipo: 'residente_borrado', residente: r.nombre, usuario: u.usuario });
    return { ok: true };
  };
  A['adm.boleta'] = async (p, t) => { await staff(t); const r = await getRes(p.id); return { boleta: boletaOf(r, await alDia(await attemptsOf(r.id), [r])) }; };
  A['adm.review'] = async (p, t) => {
    await staff(t);
    const a = await getAtt(p.attemptId);
    const r = await S.get('res_residents', a.residentId);
    return { intento: summary(a), reporte: a.reporte, residente: r ? pubRes(r) : null, reactivos: reviewOf(a) };
  };
  A['adm.revision'] = async (p, t) => {
    const u = await staffWrite(t);
    const a = await getAtt(p.attemptId);
    a.revision = !!p.autorizar;
    if (a.revision) { a.revisionFecha = now(); a.revisionPor = u.usuario; } else { delete a.revisionFecha; delete a.revisionPor; }
    await S.put('res_attempts', a);
    const r = await S.get('res_residents', a.residentId);
    await audit({ tipo: a.revision ? 'residente_revision_autorizada' : 'residente_revision_retirada', residente: r ? r.nombre : a.residentId, intento: a.id, usuario: u.usuario });
    return { intento: summary(a) };
  };
  /* Cirugía Pediátrica: si está activo, al calificar se abre la revisión con justificación (y con ella el repaso). */
  A['adm.opciones'] = async (p, t) => {
    soloPractica();
    const u = await staffWrite(t), id = AR.id + '_opciones', c = (await S.get('res_cfg', id)) || { id };
    c.revisionAuto = !!p.revisionAuto; await S.put('res_cfg', c);
    await audit({ tipo: 'residente_revision_auto', objetivo: AR.nombre + ': ' + (c.revisionAuto ? 'activada' : 'desactivada'), usuario: u.usuario });
    return { revisionAuto: c.revisionAuto };
  };
  A['adm.oral'] = async (p, t) => { soloPractica(); await staff(t); return { casos: ORAL, hechos: {} }; };
  /* Banco de reactivos para el personal: enunciado, opciones (orden fijo), respuesta correcta, explicación, fuente y formas en que aparece. */
  A['adm.bank'] = async (p, t) => {
    await staff(t);
    const e = exam(N(p.examId) || AR.primero);
    const fA = new Set(formaIds(e, 'A')), fB = new Set(formaIds(e, 'B'));
    const niveles = [];
    for (const nv of AR.practica ? [] : Object.keys(PERFIL)) {
      const fb = formasBanco(e, nv), dA = await S.get('res_formas', e.id + '|' + nv + '|A'), dB = await S.get('res_formas', e.id + '|' + nv + '|B');
      const idsA = dA ? dA.items : fb.A, idsB = dB ? dB.items : (dA ? armarB(e, nv, dA.items) : fb.B), ev = evaluarFormas(e, nv, idsA, idsB);
      niveles.push({ nivel: nv, nombre: NIVELES[nv], activo: !e.simulacro && fb.ev.ok, objetivo: ev.objetivo, A: ev.A, B: ev.B, distintos: ev.distintos, congeladaA: !!dA, congeladaB: !!dB, idsA, idsB });
    }
    const reactivos = e.items.map(q => {
      const ord = shuffled((((q.n * 2654435761) ^ e.id.length * 97) >>> 0).toString(16));
      const formas = (fA.has(q.n) ? 'A' : '') + (fB.has(q.n) ? 'B' : '');
      return { n: q.n, formas, par: q.par || null, l: q.l, t: q.t, tt: q.tt, c: q.c ? 1 : 0, en: q.en ? 1 : 0, f: q.f || null, s: q.s, o: ord.map(i => q.o[i]), correcta: ord.indexOf(0), explicacion: q.e || '', fuentes: fuentesDe(e, q), retirado: !!q.retirado };
    });
    const porNivel = [0, 0, 0, 0, 0]; activos(e).forEach(q => porNivel[q.l]++);
    return { examen: { id: e.id, nombre: e.nombre, simulacro: !!e.simulacro, temas: Object.keys(e.temas), formaA: fA.size, formaB: fB.size, comunes: [...fA].filter(n => fB.has(n)).length, banco: activos(e).length, porNivel: porNivel.slice(1), compA: composicion(e, [...fA]).slice(1), compB: composicion(e, [...fB]).slice(1), minutos: e.minutos, dificultad: e.dificultad }, niveles, reactivos, examenes: catalog() };
  };
  A['adm.report'] = async (p, t) => {
    await staff(t);
    const a = await getAtt(p.attemptId);
    const r = await S.get('res_residents', a.residentId);
    return { reporte: a.reporte, intento: summary(a), residente: r ? pubRes(r) : null };
  };
  /* Hoja de calificaciones: por residente y módulo, el primer intento, el último y el número de intentos; agrupada en Pediatría, MIP, Neonatología y otros. */
  A['adm.sheet'] = async (p, t) => {
    const u = await staff(t), rs = await residentesArea();
    const ats = (await alDia(await S.list('res_attempts'), rs)).filter(a => a.estado === 'emitido');
    const exs = catalog();
    const ORDEN = AR.grupos;
    const rows = rs.map(r => {
      const mine = ats.filter(a => a.residentId === r.id).sort((x, y) => x.emitido - y.emitido);
      const mod = {};
      exs.forEach(e => {
        const m = mine.filter(a => a.examId === e.id);
        if (!m.length) return;
        const ult = m[m.length - 1];
        mod[e.id] = { intentos: m.length, primera: m[0].reporte.calificacion, ultima: ult.reporte.calificacion, mejor: Math.max(...m.map(a => a.reporte.calificacion)), ultimaId: ult.id, fecha: ult.emitido, aprobado: ult.reporte.calificacion >= e.minimo, version: versionDe(ult), nivel: ult.nivel || (ult.soloBajo ? 'bajo' : 'mixto') };
      });
      const cals = Object.values(mod).map(x => x.ultima);
      return Object.assign(pubRes(r), { modulos: mod, presentados: cals.length, aprobados: Object.values(mod).filter(x => x.aprobado).length,
        promedio: cals.length ? Math.round(cals.reduce((s, x) => s + x, 0) / cals.length * 10) / 10 : null });
    }).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    const grupos = ORDEN.map(g => ({ grupo: g, residentes: rows.filter(r => r.grupo === g) })).filter(g => g.residentes.length);
    await audit({ tipo: 'residentes_hoja_calificaciones', usuario: u.usuario });
    return { examenes: exs, grupos, generado: now(), yo: { nombre: (u.nombre + ' ' + (u.apellidos || '')).trim(), rol: u.rol } };
  };

  /* ----- bibliografía (personal) ----- */
  A['adm.biblio'] = async (p, t) => {
    await staff(t);
    const ids = idsBiblio(p), out = { modulos: ids.map(id => biblioDe(modB(id))), correo: correoOk() };
    if (p.pdf) { const b = biblioPdf(ids); out.pdf = b64(b.pdf); out.nombre = b.nombre; }
    return out;
  };
  A['adm.biblioSend'] = async (p, t) => {
    const u = await staffWrite(t), ids = idsBiblio(p), para = correos(p.para), b = biblioPdf(ids);
    const nombres = ids.map(id => modB(id).nombre).join(', ');
    const texto = (N(p.mensaje) ? N(p.mensaje).slice(0, 1500) + '\n\n' : '') + 'Le compartimos la bibliografía completa de la que se elaboraron los reactivos de: ' + nombres + '.\nEl PDF adjunto incluye todas las fuentes y las lecturas recomendadas por tema.\n\n' + AR.servicio + ' · ' + AR.firma;
    const res = await enviar(para, 'Bibliografía · ' + (ids.length === 1 ? modB(ids[0]).nombre : 'exámenes para residentes'), texto, b.pdf, b.nombre);
    await audit({ tipo: 'residentes_bibliografia_enviada', modulos: ids, para, usuario: u.usuario });
    return { enviados: res };
  };

  /* ----- actas por hospital ----- */
  A['adm.actaCfg'] = async (p, t) => {
    await staff(t);
    const cfg = await actaCfg(), reg = (await S.list('res_actas')).filter(x => areaDe(x) === AR.id).sort((a, b) => b.fecha - a.fecha).slice(0, 40);
    return { cfg, actas: reg, examenes: catalog(), correo: correoOk() };
  };
  A['adm.actaCfgSave'] = async (p, t) => {
    const u = await staffWrite(t), c = (await S.get('res_cfg', AR.cfg)) || { id: AR.cfg };
    c.id = AR.cfg;
    if (p.sede) { c.sede = limpio(p.sede, ['nombre', 'siglas', 'ciudad', 'jefeEnsenanza', 'cargoEnsenanza', 'email']); c.sede.siglas = N(c.sede.siglas).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'HPS'; }
    if (p.titular) c.titular = limpio(p.titular, ['nombre', 'cargo']);
    if (p.jefe) c.jefe = limpio(p.jefe, ['nombre', 'cargo']);
    if (p.hospital && N(p.hospital.nombre)) {
      const h = limpio(p.hospital, ['nombre', 'siglas', 'jefeEnsenanza', 'cargoEnsenanza', 'email']);
      h.siglas = N(h.siglas).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || siglasDe(h.nombre);
      c.hospitales = c.hospitales || {}; c.hospitales[h.nombre] = h;
    }
    if (p.ccp != null) c.ccp = N(p.ccp).slice(0, 300);
    await S.put('res_cfg', c);
    await audit({ tipo: 'residentes_actas_configuracion', usuario: u.usuario });
    return { cfg: await actaCfg() };
  };
  /* Genera el acta de un hospital (o de todos, una por hospital en el mismo PDF). Cada acta recibe folio y huella. */
  A['adm.acta'] = async (p, t) => {
    const u = await staffWrite(t), cfg = await actaCfg();
    if (p.enviar && p.hospital === '*') throw uerr('Para enviar por correo genere el acta de un hospital a la vez: cada jefe de enseñanza recibe solo la de su hospital.');
    const ids = idsExamenes({ examIds: p.modulos }), crit = ['ultima', 'primera', 'mejor'].includes(p.calif) ? p.calif : 'ultima';
    const desde = p.desde ? Date.parse(p.desde + 'T00:00:00-07:00') : 0, hasta = p.hasta ? Date.parse(p.hasta + 'T23:59:59-07:00') : Infinity;
    if (Number.isNaN(desde) || Number.isNaN(hasta) || desde > hasta) throw uerr('Revise las fechas del periodo.');
    const residentes = await residentesArea(), ats = (await alDia(await S.list('res_attempts'), residentes)).filter(a => a.estado === 'emitido' && a.emitido >= desde && a.emitido <= hasta && ids.includes(a.examId));
    const destinos = p.hospital === '*' ? [{ nombre: '' }].concat(cfg.hospitales) : [N(p.hospital) ? cfg.hospitales.find(h => h.nombre === N(p.hospital)) : { nombre: '' }];
    if (destinos.some(h => !h)) throw uerr('Hospital no encontrado.');
    const periodo = p.desde || p.hasta ? 'Periodo ' + (p.desde ? fecha(desde) : 'inicio') + ' a ' + (p.hasta ? fecha(hasta) : fecha(now())) : 'Todos los exámenes registrados al ' + fecha(now());
    const CRIT = { ultima: 'Se reporta la calificación del último intento de cada módulo en el periodo.', primera: 'Se reporta la calificación del primer intento de cada módulo en el periodo.', mejor: 'Se reporta la mejor calificación de cada módulo en el periodo.' };
    const parts = [], emitidas = [];
    for (const h of destinos) {
      const sede = !h.nombre, hosp = sede ? cfg.sede.nombre : h.nombre;
      const rs = residentes.filter(r => (sede ? !N(r.hospital) : N(r.hospital) === h.nombre) && (p.incluirSuspendidos || r.activo !== false)).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      const resumen = [], detalle = []; let k = 0, aprob = 0, pres = 0; const proms = [];
      rs.forEach(r => {
        const mods = [];
        ids.forEach(id => {
          const m = ats.filter(a => a.residentId === r.id && a.examId === id).sort((x, y) => x.emitido - y.emitido);
          if (!m.length) return;
          const a = crit === 'primera' ? m[0] : crit === 'mejor' ? m.reduce((b, x) => x.reporte.calificacion > b.reporte.calificacion ? x : b) : m[m.length - 1];
          mods.push({ e: exam(id), a, n: m.length });
        });
        if (!mods.length && !p.incluirSinResultados) return;
        k++;
        const cals = mods.map(x => x.a.reporte.calificacion), ap = mods.filter(x => x.a.reporte.calificacion >= x.e.minimo).length;
        const prom = cals.length ? Math.round(cals.reduce((s, x) => s + x, 0) / cals.length * 10) / 10 : null;
        if (prom != null) proms.push(prom);
        aprob += ap; pres += mods.length;
        resumen.push([String(k), r.nombre, r.grado || '—', String(mods.length), mods.length ? ap + ' de ' + mods.length : '—', prom == null ? '—' : String(prom)]);
        mods.forEach(x => detalle.push([String(k), r.nombre, x.e.nombre, versionDe(x.a).replace(/^Nivel /, '').replace(' · versión corta (MIP)', ' (corto)'), String(x.n), fecha(x.a.emitido), String(x.a.reporte.calificacion), x.e.escala ? x.a.reporte.estatus : x.a.reporte.calificacion >= x.e.minimo ? 'Aprobado' : 'No aprobado']));
      });
      const dest = sede ? { nombre: N(p.destinatario && p.hospital !== '*' ? p.destinatario.nombre : '') || cfg.sede.jefeEnsenanza, cargo: N(p.destinatario && p.hospital !== '*' ? p.destinatario.cargo : '') || cfg.sede.cargoEnsenanza, hospital: hosp, email: cfg.sede.email }
        : { nombre: N(p.destinatario && p.hospital !== '*' ? p.destinatario.nombre : '') || h.jefeEnsenanza, cargo: N(p.destinatario && p.hospital !== '*' ? p.destinatario.cargo : '') || h.cargoEnsenanza, hospital: hosp, email: h.email };
      if (p.hospital === '*' && !resumen.length) continue;
      const siglas = sede ? cfg.sede.siglas : h.siglas, folio = await folioActa(siglas);
      const modsTxt = ids.length === Object.keys(BK).length ? AR.todos : ids.map(id => exam(id).nombre).join(', ');
      const cuerpo = 'Por medio de la presente le informamos las calificaciones obtenidas por ' + (sede ? 'los residentes de este hospital' : 'los residentes de su institución durante su rotación') +
        ' en ' + AR.enExamenes + ' del ' + AR.servicio + ' del ' + cfg.sede.nombre + ' (' + modsTxt + '). ' + periodo + '. ' + CRIT[crit] +
        ' ' + AR.consta + (rs.some(r => cortoDe(r)) ? ' (los médicos internos de pregrado pueden presentar la versión corta de nivel bajo)' : '') + ' y se califica automáticamente al concluir.';
      const sello = ctx.sha256(JSON.stringify({ folio, hosp, resumen, detalle, crit, periodo }));
      const d = { sede: cfg.sede.nombre, ciudad: cfg.sede.ciudad, folio, fecha: fecha(now(), true), periodo, destinatario: dest, cuerpo, resumen, detalle, servicio: AR.servicio, criterio: CRIT[crit] + (AR.practica ? ' Resultado: ' + CIR.escala.map((x, i) => (i ? x[0] + '–' + (CIR.escala[i - 1][0] - 1) : x[0] + '–100') + ' ' + x[1].toLowerCase()).join('; ') + '.' : ' Nivel: complejidad del examen presentado (mixto o predominio del nivel elegido).'),
        sinNivel: !!AR.practica,
        minimoTxt: [...new Set(ids.map(id => exam(id).minimo))].join(' / '), observaciones: N(p.observaciones).slice(0, 1500),
        firmas: [{ nombre: N(p.titular && p.titular.nombre) || cfg.titular.nombre, cargo: N(p.titular && p.titular.cargo) || cfg.titular.cargo }, { nombre: N(p.jefe && p.jefe.nombre) || cfg.jefe.nombre, cargo: N(p.jefe && p.jefe.cargo) || cfg.jefe.cargo }],
        ccp: N(cfg.ccp) ? [N(cfg.ccp)] : [], sello: sello.slice(0, 40) };
      parts.push(actaPart(d));
      if (p.anexoBiblio) (AR.biblio ? idsBiblio() : ids).forEach(id => parts.push(Object.assign(parteB(modB(id), { fecha: d.fecha }), { headerLine: 'Anexo del acta ' + folio + ' · Bibliografía · ' + modB(id).nombre })));
      const reg = { id: 'act_' + ctx.rand(8), folio, hospital: hosp, sede, destinatario: dest.nombre, email: dest.email || '', fecha: now(), usuario: u.usuario, modulos: ids, calif: crit, periodo, residentes: resumen.length, presentados: pres, aprobados: aprob, promedio: proms.length ? Math.round(proms.reduce((s, x) => s + x, 0) / proms.length * 10) / 10 : null, sello };
      if (AR.id !== 'neo') reg.area = AR.id;
      await S.put('res_actas', reg); emitidas.push(reg);
    }
    if (!parts.length) throw uerr('No hay calificaciones de residentes de otros hospitales en el periodo y módulos elegidos.');
    const pdf = pdfDe(parts), nombre = ('Acta ' + (emitidas.length === 1 ? emitidas[0].folio : emitidas.length + ' hospitales ' + fecha(now()).replace(/\//g, '-')) + '.pdf');
    await audit({ tipo: 'residentes_acta', folios: emitidas.map(x => x.folio), usuario: u.usuario });
    const out = { actas: emitidas, pdf: b64(pdf), nombre };
    if (p.enviar) {
      const para = correos(p.para || emitidas.map(x => x.email).filter(Boolean).join(','));
      out.enviados = await enviar(para, 'Acta de calificaciones de residentes · ' + emitidas.map(x => x.folio).join(', '),
        'Le enviamos el acta de calificaciones de los residentes (' + emitidas.map(x => x.hospital).join(', ') + ').\nEl documento adjunto lleva folio y huella de verificación.\n\n' + AR.servicio + ' · ' + cfg.sede.nombre, pdf, nombre);
      for (const x of emitidas) { x.enviadoA = para; x.enviado = now(); await S.put('res_actas', x); }
    }
    return out;
  };

  return {
    async handle(action, params, token) {
      const f = A[action];
      if (!f) return { ok: false, error: 'Acción no válida.' };
      try { return Object.assign({ ok: true }, await f(params || {}, token)); }
      catch (e) { if (e.userError) return { ok: false, error: e.message, code: e.code, url: e.url }; throw e; }
    }
  };
}

/* Almacén sobre la tabla records de Netlify Database. */
export function sqlStore(pool) {
  return {
    async list(c) { const { rows } = await pool.query('SELECT data FROM records WHERE collection = $1', [c]); return rows.map(r => r.data); },
    async get(c, id) { const { rows } = await pool.query('SELECT data FROM records WHERE collection = $1 AND id = $2', [c, String(id)]); return rows[0] ? rows[0].data : null; },
    async put(c, o) {
      await pool.query(`INSERT INTO records (collection, id, data, updated_at) VALUES ($1, $2, $3::jsonb, now())
        ON CONFLICT (collection, id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`, [c, String(o.id), JSON.stringify(o)]);
    },
    async remove(c, id) { await pool.query('DELETE FROM records WHERE collection = $1 AND id = $2', [c, String(id)]); }
  };
}
