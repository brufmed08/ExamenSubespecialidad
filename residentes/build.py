# Arma las páginas públicas de los dos módulos a partir de la misma plantilla (page.html):   python3 residentes/build.py
#   residentes/index.html · Neonatología        cirugia/index.html · Cirugía Pediátrica
# En la plantilla, {{CLAVE}} toma el texto del área y los bloques <!--neo-->…<!--/neo-->, <!--cir-->…<!--/cir-->
# (o /*neo*/…/*/neo*/ dentro del código) se quedan solo en la página de esa área.
# La clave de los exámenes vive solo en los bank.mjs y en cirugia/oral.mjs, que no se publican.
import os, re
d = os.path.dirname(os.path.abspath(__file__))
r = lambda p: open(os.path.join(d, p), encoding='utf-8').read()

AREAS = {
    'neo': dict(SALIDA='index.html', API='res', URL='/residentes/', AREA='Neonatología', MARCA='RN', PRIMERO='cardio',
        TITULO='Exámenes para residentes de Neonatología', H1='Exámenes para residentes', INICIO='Exámenes', SUBT='Exámenes para residentes', ENCABEZADO='Exámenes para residentes · Neonatología',
        MOD='módulo', MODS='Módulos', BI_ANEXO=' de los módulos incluidos', FORMAS='por nivel', HOJA='Todos los módulos, separados en Pediatría, MIP y Neonatología', DE_AREA='', BI_OCULTO='', MINIMO='mínimo aprobatorio', MINIMO_M='Mínimo aprobatorio',
        REVISION='El coordinador autorizó la revisión: puede ver qué respondió, cuál era la respuesta correcta y por qué.', PESTANA='Residentes', ACCESO='los exámenes para residentes de Neonatología',
        ANTES='antes de que se cumplan los 14 días', ESPERA=' de los 14 días', CSV='Calificaciones residentes', FORMA='Mixto · forma', BK_F=''),
    'cir': dict(SALIDA='../cirugia/index.html', API='cir', URL='/cirugia/', AREA='Cirugía Pediátrica', MARCA='CP', PRIMERO='cir1',
        TITULO='Simulacros de Consejo · Cirugía Pediátrica', H1='Simulacros para el examen de Consejo', INICIO='Simulacros de Consejo', SUBT='Simulacros de Consejo', ENCABEZADO='Simulacros de Consejo · Cirugía Pediátrica',
        MOD='simulacro', MODS='Simulacros', BI_ANEXO='', FORMAS='A y B', HOJA='Los seis simulacros, por año de residencia (R1 a R4)', DE_AREA=' de Cirugía Pediátrica', BI_OCULTO=' style="display:none"', MINIMO='competente desde', MINIMO_M='Competente desde',
        REVISION='Vea qué respondió, cuál era la respuesta correcta, la justificación y la fuente de cada reactivo.', PESTANA='Cirugía Pediátrica', ACCESO='los simulacros para el examen de Consejo de Cirugía Pediátrica',
        ANTES='otra vez sin esperar', ESPERA=' (14 días o simulacros pendientes)', CSV='Calificaciones Cirugia Pediatrica', FORMA='Forma', BK_F='A'),
}
FIGS = {'/*__FIGS__*/': 'figs.js', '/*__FIGS_RESP__*/': 'figs_resp.js', '/*__FIGS_INF__*/': 'figs_inf.js', '/*__FIGS_CIR__*/': '../cirugia/figs_cir.js'}

for area, txt in AREAS.items():
    t = r('page.html')
    for b in AREAS:
        for ini, fin in (('<!--%s-->' % b, '<!--/%s-->' % b), ('/*%s*/' % b, '/*/%s*/' % b)):
            assert t.count(ini) == t.count(fin), ('bloques sin cerrar', b, t.count(ini), t.count(fin))
            t = t.replace(ini, '').replace(fin, '') if b == area else re.sub(re.escape(ini) + '.*?' + re.escape(fin), '', t, flags=re.S)
    for k, v in txt.items(): t = t.replace('{{%s}}' % k, v)
    assert not re.findall(r'\{\{[A-Z_]+\}\}', t), re.findall(r'\{\{[A-Z_]+\}\}', t)
    for k, f in FIGS.items(): t = t.replace(k, r(f))
    open(os.path.join(d, txt['SALIDA']), 'w', encoding='utf-8').write(t)
    print(os.path.normpath(os.path.join('residentes', txt['SALIDA'])), 'OK')
