/* =====================================================================
   MÓDULO · Exámenes para residentes de Neonatología
   Solo servidor. La clave del banco nunca viaja al navegador.

   Acceso del residente: nombre completo + código de acceso que genera el
   coordinador. Cada residente solo puede ver sus propios resultados.
   Personal (coordinador, enseñanza y jefe/titular de Neonatología): usa su
   sesión del sistema principal para dar acceso y revisar resultados.

   Colecciones (tabla records): res_residents, res_sessions, res_attempts.
   ===================================================================== */
import BANK from './bank.mjs';

const DIA = 86400000;
const SESION_RES = 12 * 3600000;
const MAX_FALLOS = 6, BLOQUEO = 15 * 60000;
const ROLES_ADMIN = ['admin', 'ensenanza', 'calificador'];

function uerr(m, code) { const e = new Error(m); e.userError = true; e.code = code || 'ERROR'; return e; }
const N = s => String(s == null ? '' : s).trim();
export function normName(s) {
  return N(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-zñ0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function createResidentes(ctx) {
  /* ctx: { store:{get,list,put,remove} (async), sha256(s), rand(nBytes)->hex, now() } */
  const S = ctx.store;
  const now = () => ctx.now();
  const exam = id => { const e = BANK[id]; if (!e) throw uerr('Examen no válido.'); return e; };
  const hashCode = (code, salt) => { let h = salt + '|' + code; for (let i = 0; i < 200; i++) h = ctx.sha256(h + '|' + salt); return h; };
  const newCode = () => { let n = parseInt(ctx.rand(4), 16) % 1000000; return String(n).padStart(6, '0'); };

  async function audit(o) { try { o.id = 'au_' + ctx.rand(8); o.fecha = now(); await S.put('audit', o); } catch (_) {} }

  /* ---------- autenticación ---------- */
  /* Personal: el coordinador, enseñanza y el personal de Neonatología administran (escritura).
     Los demás jefes de servicio y titulares consultan: reactivos, calificaciones, retroalimentación, respuestas y hoja de calificaciones. */
  const puedeAdministrar = u => ROLES_ADMIN.includes(u.rol) || ((u.rol === 'jefe' || u.rol === 'titular') && u.especialidad === 'neonatologia');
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
    return r;
  }

  /* ---------- utilidades ---------- */
  /* Grupo para la hoja de calificaciones, según el grado. */
  const grupoDe = g => { g = String(g || '').toUpperCase(); return g === 'MIP' ? 'MIP' : /NEO/.test(g) ? 'Neonatología' : (/PED/.test(g) || /^R[1-3]$/.test(g)) ? 'Pediatría' : 'Otros'; };
  const pubRes = r => ({ id: r.id, nombre: r.nombre, grado: r.grado || '', grupo: grupoDe(r.grado), hospital: r.hospital || '', soloBajo: !!r.soloBajo, activo: r.activo !== false, creado: r.creado, ultimoAcceso: r.ultimoAcceso || null, permitirAntes: r.permitirAntes || {} });
  async function attemptsOf(rid) { return (await S.list('res_attempts')).filter(a => a.residentId === rid).sort((x, y) => x.inicio - y.inicio); }
  /* Formas fijas del examen: todos los residentes presentan la misma forma en el mismo intento.
     Se alterna A → B → A…; la forma B comparte como máximo 25 % de reactivos con la A. */
  const FORMAS = ['A', 'B'];
  const formaIds = (e, f) => (e.formas && e.formas[f]) || e.items.map(q => q.n);
  const formaOf = a => a.forma || 'A';
  function nextForma(ats, examId) {
    const mine = ats.filter(a => a.examId === examId).sort((x, y) => x.inicio - y.inicio);
    if (!mine.length) return 'A';
    const k = FORMAS.indexOf(formaOf(mine[mine.length - 1]));
    return FORMAS[(k + 1) % FORMAS.length];
  }
  function formaItems(e, f, soloBajo) {
    const byN = {}; e.items.forEach(q => { byN[q.n] = q; });
    const sel = formaIds(e, f).map(n => byN[n]);
    return soloBajo ? sel.filter(q => q.l === 1) : sel;
  }
  function catalog() { return Object.values(BANK).map(e => ({ id: e.id, nombre: e.nombre, corto: e.corto || e.nombre, descripcion: e.descripcion, reactivos: formaIds(e, 'A').length, banco: e.items.length, minimo: e.minimo, diasReintento: e.diasReintento })); }
  function summary(a) { return { id: a.id, examId: a.examId, examen: exam(a.examId).nombre, corto: exam(a.examId).corto || exam(a.examId).nombre, num: a.num, forma: formaOf(a), estado: a.estado, inicio: a.inicio, emitido: a.emitido || null, calificacion: a.estado === 'emitido' ? a.reporte.calificacion : null, estatus: a.estado === 'emitido' ? a.reporte.estatus : null, siguiente: a.siguiente || null, revision: !!a.revision }; }
  function statusFor(r, ats, examId) {
    const e = exam(examId), mine = ats.filter(a => a.examId === examId);
    const curso = mine.find(a => a.estado === 'en_curso');
    const last = mine.filter(a => a.estado === 'emitido').sort((x, y) => y.emitido - x.emitido)[0];
    const disponible = last ? last.emitido + e.diasReintento * DIA : 0;
    const antes = !!(r.permitirAntes || {})[examId];
    return { examId, enCurso: curso ? { id: curso.id, inicio: curso.inicio, respondidas: Object.keys(curso.respuestas || {}).length } : null,
      puedeIniciar: !curso && (disponible <= now() || antes), disponibleDesde: !curso && disponible > now() && !antes ? disponible : null,
      intentos: mine.filter(a => a.estado === 'emitido').length, proximaForma: curso ? formaOf(curso) : nextForma(ats, examId), ultima: last ? { id: last.id, calificacion: last.reporte.calificacion, emitido: last.emitido } : null };
  }
  function shuffled(seedHex) {
    let a = parseInt(seedHex, 16) >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const idx = [0, 1, 2, 3]; for (let j = 3; j > 0; j--) { const k = Math.floor(r() * (j + 1)); [idx[j], idx[k]] = [idx[k], idx[j]]; } return idx;
  }
  /* Reactivos del intento en el orden de su forma. Los intentos anteriores a las formas no tienen items: se reconstruyen con las claves de su orden. */
  const itemsOf = a => {
    const e = exam(a.examId);
    if (a.items) { const byN = {}; e.items.forEach(q => { byN[q.n] = q; }); return a.items.map(n => byN[n]).filter(Boolean); }
    return e.items.filter(q => a.orden && a.orden[q.n]);
  };
  const nBajo = e => formaItems(e, 'A', true).length;
  function questionsFor(a) {
    return itemsOf(a).map((q, i) => ({ n: q.n, p: i + 1, l: q.l, t: q.tt, c: q.c ? 1 : 0, en: q.en ? 1 : 0, f: q.f || null, s: q.s, o: a.orden[q.n].map(i => q.o[i]) }));
  }
  function cleanAns(a, ans) {
    const o = {}; if (!ans || typeof ans !== 'object') return o;
    for (const k in ans) { const v = +ans[k]; if (a.orden[k] && v >= 0 && v <= 3 && Number.isInteger(v)) o[k] = v; }
    return o;
  }

  /* ---------- revisión reactivo por reactivo (respuesta elegida, correcta y explicación) ---------- */
  function reviewOf(a) {
    const resp = a.respuestas || {};
    return itemsOf(a).map((q, pos) => {
      const ord = a.orden[q.n], d = resp[q.n], ops = ord.map(i => q.o[i]), clave = ord.indexOf(0);
      const elegida = d == null ? null : d, bien = elegida != null && ord[elegida] === 0;
      return { n: q.n, p: pos + 1, l: q.l, t: q.tt, c: q.c ? 1 : 0, en: q.en ? 1 : 0, f: q.f || null, s: q.s, o: ops, elegida, correcta: clave, bien, explicacion: q.e || '' };
    });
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
    const estatus = cal >= 80 ? 'Aprobado con dominio' : cal >= e.minimo ? 'Aprobado' : 'No aprobado';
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
    if (!hayC) obs.push('Versión de complejidad baja: evalúa conceptos fundamentales de ' + e.nombre.toLowerCase() + '.');
    else if (hayB && basico - complejo >= 20) obs.push('Domina los conceptos básicos (' + basico + '% en niveles bajo y medio), pero el rendimiento baja en los reactivos de mayor complejidad (' + complejo + '%). Conviene practicar razonamiento clínico con casos integrados.');
    else if (complejo >= 70 && basico >= 70) obs.push('Rendimiento homogéneo en todos los niveles de complejidad (' + basico + '% básicos, ' + complejo + '% complejos): buen razonamiento clínico integrado.');
    else if (complejo - basico >= 15) obs.push('Resuelve mejor los casos complejos (' + complejo + '%) que los conceptos básicos (' + basico + '%): repase definiciones, valores normales y dosis.');
    const pe = pctOf(est);
    if (est.total >= 4 && pe <= cal - 15) obs.push('La interpretación de estudios (' + (e.estudiosObs || 'imagen y trazos') + ') quedó por debajo de su promedio (' + pe + '%). Practique lectura sistemática de trazos e imágenes.');
    else if (est.total >= 4 && pe >= cal + 10) obs.push('Buena interpretación de estudios (' + (e.estudiosObs || 'imagen y trazos') + ') (' + pe + '%), por encima de su promedio.');
    if (eng.total >= 4 && pctOf(eng) <= cal - 20) obs.push('Los casos clínicos en inglés tuvieron menor rendimiento (' + pctOf(eng) + '%); conviene leer bibliografía en inglés con regularidad.');
    if (blancos) obs.push(blancos + ' reactivo(s) quedaron sin responder y se contaron como incorrectos.');

    const base = oportunidades.length ? oportunidades : consolidar.length ? consolidar : porTema.slice(-2).reverse();
    const lecturas = base.map(x => ({ tema: x.tema, pct: x.pct, lecturas: (e.temas[x.tema] || {}).lecturas || [] }));
    const siguiente = now() + e.diasReintento * DIA;

    return { examen: e.nombre, version: a.soloBajo || (!a.forma && a.items) ? 'Complejidad baja' : 'Completo', forma: formaOf(a), calificacion: cal, aciertos: ok, total, minimo: e.minimo, estatus, blancos,
      porTema, porNivel, estudios: est.total ? { ok: est.ok, total: est.total, pct: pe } : null, estudiosLabel: e.estudios || 'Interpretación de estudios', ingles: eng.total ? { ok: eng.ok, total: eng.total, pct: pctOf(eng) } : null,
      fortalezas, oportunidades, consolidar, observaciones: obs, lecturas, siguiente, diasReintento: e.diasReintento };
  }

  /* ---------- acciones ---------- */
  const A = {};

  A.catalog = async () => ({ examenes: catalog() });

  A.login = async p => {
    const nn = normName(p.nombre), code = N(p.codigo).replace(/\D/g, '');
    if (!nn || code.length !== 6) throw uerr('Escriba su nombre completo y el código de 6 dígitos que le dio el coordinador.');
    const r = (await S.list('res_residents')).find(x => x.nombreNorm === nn);
    const generic = uerr('Nombre o código incorrecto. Verifique con el coordinador.');
    if (!r) throw generic;
    if (r.bloqueadoHasta && r.bloqueadoHasta > now()) throw uerr('Demasiados intentos fallidos. Espere 15 minutos o pida un código nuevo al coordinador.');
    if (r.activo === false) throw uerr('Su acceso está suspendido. Consulte al coordinador.');
    if (hashCode(code, r.salt) !== r.hash) {
      r.fallos = (r.fallos || 0) + 1;
      if (r.fallos >= MAX_FALLOS) { r.bloqueadoHasta = now() + BLOQUEO; r.fallos = 0; }
      await S.put('res_residents', r); throw generic;
    }
    r.fallos = 0; r.bloqueadoHasta = 0; r.ultimoAcceso = now(); await S.put('res_residents', r);
    const tok = ctx.rand(24);
    await S.put('res_sessions', { id: ctx.sha256('res|' + tok), residentId: r.id, expira: now() + SESION_RES });
    return { token: tok, residente: pubRes(r) };
  };

  A.logout = async (p, t) => { if (t) await S.remove('res_sessions', ctx.sha256('res|' + t)); return { ok: true }; };

  A.me = async (p, t) => {
    const r = await resident(t), ats = await attemptsOf(r.id);
    return { residente: pubRes(r), examenes: catalog().map(e => { const st = statusFor(r, ats, e.id); return Object.assign(e, { estado: st, reactivos: st.enCurso ? itemsOf(ats.find(a => a.id === st.enCurso.id)).length : formaItems(exam(e.id), st.proximaForma, r.soloBajo).length }, r.soloBajo ? { version: 'Complejidad baja' } : {}); }),
      historial: ats.filter(a => a.estado === 'emitido').sort((x, y) => y.emitido - x.emitido).map(summary) };
  };

  A.start = async (p, t) => {
    const r = await resident(t), examId = N(p.examId) || 'cardio', e = exam(examId), ats = await attemptsOf(r.id);
    const st = statusFor(r, ats, examId);
    let a = st.enCurso ? await S.get('res_attempts', st.enCurso.id) : null;
    if (!a) {
      if (!st.puedeIniciar) throw uerr('Podrá presentar de nuevo el examen a partir del ' + new Date(st.disponibleDesde).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Mazatlan' }) + '.');
      const forma = nextForma(ats, examId), sel = formaItems(e, forma, r.soloBajo);
      const orden = {}; sel.forEach(q => { orden[q.n] = shuffled(ctx.rand(4)); });
      a = { id: 'ra_' + ctx.rand(8), residentId: r.id, examId, forma, soloBajo: !!r.soloBajo, items: sel.map(q => q.n), num: ats.filter(x => x.examId === examId).length + 1, estado: 'en_curso', inicio: now(), orden, respuestas: {} };
      await S.put('res_attempts', a);
      if ((r.permitirAntes || {})[examId]) { delete r.permitirAntes[examId]; await S.put('res_residents', r); }
    }
    return { intento: { id: a.id, num: a.num, inicio: a.inicio, examen: e.nombre, minimo: e.minimo, forma: formaOf(a), version: a.soloBajo || (!a.forma && a.items) ? 'Complejidad baja' : 'Completo' }, preguntas: questionsFor(a), respuestas: a.respuestas };
  };

  async function ownOpen(r, id) {
    const a = await S.get('res_attempts', N(id));
    if (!a || a.residentId !== r.id) throw uerr('Intento no encontrado.');
    return a;
  }
  A.save = async (p, t) => {
    const r = await resident(t), a = await ownOpen(r, p.attemptId);
    if (a.estado !== 'en_curso') throw uerr('Este examen ya fue calificado.');
    a.respuestas = cleanAns(a, p.respuestas); a.guardado = now(); await S.put('res_attempts', a);
    return { ok: true, respondidas: Object.keys(a.respuestas).length };
  };
  A.submit = async (p, t) => {
    const r = await resident(t), a = await ownOpen(r, p.attemptId);
    if (a.estado === 'emitido') return { reporte: a.reporte, intento: summary(a) };
    if (p.respuestas) a.respuestas = cleanAns(a, p.respuestas);
    a.estado = 'emitido'; a.emitido = now(); a.duracionMin = Math.round((a.emitido - a.inicio) / 60000);
    a.reporte = grade(a); a.siguiente = a.reporte.siguiente;
    await S.put('res_attempts', a);
    await audit({ tipo: 'residente_examen', residente: r.nombre, examen: a.examId, calificacion: a.reporte.calificacion });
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

  /* ----- personal ----- */
  A['adm.list'] = async (p, t) => {
    const u = await staff(t);
    const ats = await S.list('res_attempts');
    const rows = (await S.list('res_residents')).sort((x, y) => x.nombre.localeCompare(y.nombre, 'es')).map(r => {
      const mine = ats.filter(a => a.residentId === r.id);
      return Object.assign(pubRes(r), { estados: catalog().map(e => statusFor(r, mine, e.id)), intentos: mine.filter(a => a.estado === 'emitido').sort((x, y) => y.emitido - x.emitido).map(a => Object.assign(summary(a), { duracionMin: a.duracionMin || null })) });
    });
    return { residentes: rows, examenes: catalog(), reactivosBajo: Object.fromEntries(Object.values(BANK).map(e => [e.id, nBajo(e)])), puedeBorrar: u.rol === 'admin', soloLectura: !puedeAdministrar(u), yo: { nombre: (u.nombre + ' ' + (u.apellidos || '')).trim(), rol: u.rol } };
  };
  A['adm.create'] = async (p, t) => {
    const u = await staffWrite(t), nombre = N(p.nombre).replace(/\s+/g, ' '), nn = normName(nombre);
    if (nn.split(' ').length < 2) throw uerr('Escriba nombre y apellidos del residente.');
    if ((await S.list('res_residents')).some(x => x.nombreNorm === nn)) throw uerr('Ya existe un residente con ese nombre.');
    const code = newCode(), salt = ctx.rand(12);
    const r = { id: 'rr_' + ctx.rand(8), nombre, nombreNorm: nn, grado: N(p.grado).slice(0, 30), hospital: N(p.hospital).replace(/\s+/g, ' ').slice(0, 120), soloBajo: !!p.soloBajo, activo: true, creado: now(), salt, hash: hashCode(code, salt), fallos: 0, permitirAntes: {}, alta: u.usuario };
    await S.put('res_residents', r);
    await audit({ tipo: 'residente_alta', residente: nombre, usuario: u.usuario });
    return { residente: pubRes(r), codigo: code };
  };
  async function getRes(id) { const r = await S.get('res_residents', N(id)); if (!r) throw uerr('Residente no encontrado.'); return r; }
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
    if (p.grado != null) r.grado = N(p.grado).slice(0, 30);
    if (p.hospital != null) r.hospital = N(p.hospital).replace(/\s+/g, ' ').slice(0, 120);
    if (p.soloBajo != null) r.soloBajo = !!p.soloBajo;
    if (p.permitirAntes) { exam(p.permitirAntes); r.permitirAntes = Object.assign(r.permitirAntes || {}, { [p.permitirAntes]: now() }); }
    await S.put('res_residents', r);
    await audit({ tipo: p.soloBajo != null ? 'residente_actualizado' : p.permitirAntes ? 'residente_reintento' : p.activo === false ? 'residente_suspendido' : 'residente_actualizado', residente: r.nombre, usuario: u.usuario });
    return { residente: pubRes(r) };
  };
  A['adm.delete'] = async (p, t) => {
    const u = await staffWrite(t);
    if (u.rol !== 'admin') throw uerr('Solo el coordinador puede borrar residentes.', 'FORBIDDEN');
    const r = await getRes(p.id);
    for (const a of await S.list('res_attempts')) if (a.residentId === r.id) await S.remove('res_attempts', a.id);
    for (const s of await S.list('res_sessions')) if (s.residentId === r.id) await S.remove('res_sessions', s.id);
    await S.remove('res_residents', r.id);
    await audit({ tipo: 'residente_borrado', residente: r.nombre, usuario: u.usuario });
    return { ok: true };
  };
  A['adm.review'] = async (p, t) => {
    await staff(t);
    const a = await S.get('res_attempts', N(p.attemptId));
    if (!a || a.estado !== 'emitido') throw uerr('Resultado no encontrado.');
    const r = await S.get('res_residents', a.residentId);
    return { intento: summary(a), reporte: a.reporte, residente: r ? pubRes(r) : null, reactivos: reviewOf(a) };
  };
  A['adm.revision'] = async (p, t) => {
    const u = await staffWrite(t);
    const a = await S.get('res_attempts', N(p.attemptId));
    if (!a || a.estado !== 'emitido') throw uerr('Resultado no encontrado.');
    a.revision = !!p.autorizar;
    if (a.revision) { a.revisionFecha = now(); a.revisionPor = u.usuario; } else { delete a.revisionFecha; delete a.revisionPor; }
    await S.put('res_attempts', a);
    const r = await S.get('res_residents', a.residentId);
    await audit({ tipo: a.revision ? 'residente_revision_autorizada' : 'residente_revision_retirada', residente: r ? r.nombre : a.residentId, intento: a.id, usuario: u.usuario });
    return { intento: summary(a) };
  };
  /* Banco de reactivos para el personal: enunciado, opciones (orden fijo), respuesta correcta y explicación. */
  A['adm.bank'] = async (p, t) => {
    await staff(t);
    const e = exam(N(p.examId) || 'cardio');
    const fA = new Set(formaIds(e, 'A')), fB = new Set(formaIds(e, 'B'));
    const reactivos = e.items.map(q => {
      const ord = shuffled((((q.n * 2654435761) ^ e.id.length * 97) >>> 0).toString(16));
      const formas = (fA.has(q.n) ? 'A' : '') + (fB.has(q.n) ? 'B' : '');
      return { n: q.n, formas, par: q.par || null, l: q.l, t: q.t, tt: q.tt, c: q.c ? 1 : 0, en: q.en ? 1 : 0, f: q.f || null, s: q.s, o: ord.map(i => q.o[i]), correcta: ord.indexOf(0), explicacion: q.e || '' };
    });
    return { examen: { id: e.id, nombre: e.nombre, temas: Object.keys(e.temas), formaA: fA.size, formaB: fB.size, comunes: [...fA].filter(n => fB.has(n)).length }, reactivos, examenes: catalog() };
  };
  A['adm.report'] = async (p, t) => {
    await staff(t);
    const a = await S.get('res_attempts', N(p.attemptId));
    if (!a || a.estado !== 'emitido') throw uerr('Resultado no encontrado.');
    const r = await S.get('res_residents', a.residentId);
    return { reporte: a.reporte, intento: summary(a), residente: r ? pubRes(r) : null };
  };
  /* Hoja de calificaciones: por residente y módulo, el primer intento, el último y el número de intentos; agrupada en Pediatría, MIP, Neonatología y otros. */
  A['adm.sheet'] = async (p, t) => {
    const u = await staff(t);
    const ats = (await S.list('res_attempts')).filter(a => a.estado === 'emitido');
    const exs = catalog();
    const ORDEN = ['Pediatría', 'MIP', 'Neonatología', 'Otros'];
    const rows = (await S.list('res_residents')).map(r => {
      const mine = ats.filter(a => a.residentId === r.id).sort((x, y) => x.emitido - y.emitido);
      const mod = {};
      exs.forEach(e => {
        const m = mine.filter(a => a.examId === e.id);
        if (!m.length) return;
        const ult = m[m.length - 1];
        mod[e.id] = { intentos: m.length, primera: m[0].reporte.calificacion, ultima: ult.reporte.calificacion, ultimaId: ult.id, fecha: ult.emitido, aprobado: ult.reporte.calificacion >= e.minimo, version: ult.reporte && ult.reporte.version || '' };
      });
      const cals = Object.values(mod).map(x => x.ultima);
      return Object.assign(pubRes(r), { modulos: mod, presentados: cals.length, aprobados: Object.values(mod).filter(x => x.aprobado).length,
        promedio: cals.length ? Math.round(cals.reduce((s, x) => s + x, 0) / cals.length * 10) / 10 : null });
    }).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    const grupos = ORDEN.map(g => ({ grupo: g, residentes: rows.filter(r => r.grupo === g) })).filter(g => g.residentes.length);
    await audit({ tipo: 'residentes_hoja_calificaciones', usuario: u.usuario });
    return { examenes: exs, grupos, generado: now(), yo: { nombre: (u.nombre + ' ' + (u.apellidos || '')).trim(), rol: u.rol } };
  };

  return {
    async handle(action, params, token) {
      const f = A[action];
      if (!f) return { ok: false, error: 'Acción no válida.' };
      try { return Object.assign({ ok: true }, await f(params || {}, token)); }
      catch (e) { if (e.userError) return { ok: false, error: e.message, code: e.code }; throw e; }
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
