/* =====================================================================
   Documentos PDF del módulo de residentes: acta de calificaciones por
   hospital (oficio dirigido al jefe de enseñanza) y bibliografía completa
   de cada módulo. Usa el generador sin dependencias de pdf.js.
   ===================================================================== */

/* Acta de calificaciones por hospital.
   d = { hospital, ciudad, folio, fecha, periodo, destinatario:{nombre,cargo,hospital}, cuerpo,
         resumen:[[...]], detalle:[[...]], modulos:[nombre], criterio, observaciones, firmas:[{nombre,cargo}],
         ccp:[texto], sello, totales:{residentes, aprobados, presentados, promedio}, sede, servicio,
         sinNivel (Cirugía Pediátrica: sus simulacros no tienen niveles) } */
export function actaPart(d) {
  const firmas = d.firmas.map(f => ({ nombre: f.nombre || '________________________', cargo: f.cargo, detalle: 'Nombre y firma' }));
  const secciones = [
    { plain: true, gap: 4, items: [
      { t: 'r', text: d.ciudad + ', a ' + d.fecha },
      { t: 'r', text: 'Folio: ' + d.folio },
      { t: 'r', text: 'Asunto: calificaciones de los exámenes de residentes', after: 8 }
    ] },
    { plain: true, gap: 6, items: [
      { t: 'b', text: d.destinatario.nombre || '________________________________' },
      { t: 'p', text: d.destinatario.cargo },
      { t: 'p', text: d.destinatario.hospital },
      { t: 'b', text: 'P r e s e n t e', after: 6 }
    ] },
    { plain: true, gap: 4, items: [{ t: 'p', text: d.cuerpo }] },
    { h: 'Relación de calificaciones', items: d.resumen.length ? [
      { t: 'table', head: ['No.', 'Residente', 'Grado', 'Módulos presentados', 'Aprobados', 'Promedio'], rows: d.resumen, widths: [22, 170, 78, 66, 58, 52], align: { 0: 'c', 3: 'c', 4: 'c', 5: 'c' }, size: 8.4 },
      { t: 'note', text: 'Promedio de los módulos presentados en el periodo. Calificación en escala de 0 a 100; mínimo aprobatorio de cada módulo: ' + d.minimoTxt + '.' }
    ] : [{ t: 'p', text: 'No hay calificaciones registradas para los residentes de este hospital en el periodo y los módulos seleccionados.' }] }
  ];
  if (d.detalle.length && d.sinNivel) secciones.push({ h: 'Detalle por simulacro', items: [
    { t: 'table', head: ['No.', 'Residente', 'Simulacro', 'Intentos', 'Fecha', 'Calificación', 'Resultado'], rows: d.detalle.map(r => r.filter((x, i) => i !== 3)), widths: [20, 122, 118, 40, 58, 50, 84], align: { 0: 'c', 3: 'c', 4: 'c', 5: 'c', 6: 'c' }, size: 7.8 },
    { t: 'note', text: d.criterio }
  ] });
  else if (d.detalle.length) secciones.push({ h: 'Detalle por módulo', items: [
    { t: 'table', head: ['No.', 'Residente', 'Módulo', 'Nivel', 'Intentos', 'Fecha', 'Calificación', 'Resultado'], rows: d.detalle, widths: [20, 116, 98, 52, 38, 58, 48, 62], align: { 0: 'c', 3: 'c', 4: 'c', 5: 'c', 6: 'c', 7: 'c' }, size: 7.8 },
    { t: 'note', text: d.criterio }
  ] });
  if (d.observaciones) secciones.push({ h: 'Observaciones', items: [{ t: 'p', text: d.observaciones }] });
  secciones.push({ plain: true, gap: 10, items: [
    { t: 'p', text: 'Sin otro particular, le enviamos un cordial saludo.', after: 4 },
    { t: 'b', text: 'A t e n t a m e n t e', after: 2 }
  ] });
  secciones.push({ plain: true, gap: 2, items: [{ t: 'sig', cols: 2, blocks: firmas }] });
  const pie = [];
  (d.ccp || []).forEach(c => pie.push({ t: 'note', text: 'c.c.p. ' + c }));
  pie.push({ t: 'note', text: 'Documento generado por el sistema de exámenes para residentes a partir del registro electrónico de respuestas. Folio ' + d.folio + ' · Huella de verificación (SHA-256): ' + d.sello + '. La huella permite comprobar que el contenido no se modificó después de su emisión.' });
  secciones.push({ plain: true, gap: 6, items: pie });
  return {
    compact: true,
    eyebrow: (d.sede || d.servicio || 'Servicio de Neonatología').toUpperCase() + ' · ' + (d.servicio || 'Servicio de Neonatología').toUpperCase(),
    title: 'Acta de calificaciones de residentes',
    subtitle: d.destinatario.hospital + ' · ' + d.periodo,
    meta: [],
    headerLine: 'Acta de calificaciones · ' + d.destinatario.hospital + ' · Folio ' + d.folio,
    footer: 'Acta de calificaciones de residentes · Folio ' + d.folio,
    sections: secciones
  };
}

/* Bibliografía completa de un módulo: fuentes de los reactivos y lecturas por tema.
   e = { nombre, descripcion, biblio:[{n, ref, temas?}], temas:{tema:{lecturas:[]}} } */
export function biblioPart(e, opts) {
  const o = opts || {};
  const fuentes = (e.biblio || []).map((b, i) => ({ t: 'li', mark: (i + 1) + '.', text: b.ref }));
  const porTema = Object.keys(e.temas || {}).map(t => ({ h: t, items: ((e.temas[t] || {}).lecturas || []).map(l => ({ t: 'li', text: l })) }));
  return {
    compact: true,
    eyebrow: 'EXÁMENES PARA RESIDENTES · BIBLIOGRAFÍA',
    title: 'Bibliografía completa · ' + e.nombre,
    subtitle: (e.biblio || []).length + ' fuentes de los reactivos · lecturas recomendadas por tema',
    meta: [o.para ? 'Para: ' + o.para : '', 'Fecha: ' + (o.fecha || ''), e.descripcion || ''].filter(Boolean),
    headerLine: 'Bibliografía · ' + e.nombre,
    footer: 'Bibliografía completa · ' + e.nombre,
    sections: [
      { h: 'Fuentes de las que se elaboraron los reactivos', items: fuentes.length ? fuentes.concat([{ t: 'note', text: 'Cada reactivo del banco indica la fuente en la que se basa; el coordinador puede consultarla en el banco de reactivos y el residente en la revisión autorizada de su examen.' }]) : [{ t: 'p', text: 'Sin fuentes registradas.' }] }
    ].concat(porTema.length ? [{ h: 'Lecturas recomendadas por tema', items: [{ t: 'note', text: 'Lecturas sugeridas para preparar cada tema; son las mismas que aparecen en la lista de lectura del resultado.' }] }].concat(porTema) : [])
  };
}
