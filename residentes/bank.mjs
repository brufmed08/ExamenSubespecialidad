/* Banco de exámenes para residentes de Neonatología (generado por residentes/src/genbank.py). SOLO SERVIDOR: contiene la clave (la opción correcta es siempre la primera, o[0]); el servidor baraja las opciones por intento. formas.A y formas.B: lista fija de reactivos de cada forma (igual para todos los residentes). */
export default {
"cardio": {
"id": "cardio",
"nombre": "Cardiología Neonatal",
"corto": "Cardio",
"descripcion": "100 reactivos de cardiología neonatal por examen: preguntas directas y casos clínicos con ECG, radiografía, ecocardiografía y Doppler, en cuatro niveles de complejidad.",
"minimo": 60,
"diasReintento": 14,
"estudios": "Interpretación de estudios (ECG, Rx, eco, Doppler)",
"estudiosObs": "ECG, radiografía, ecocardiograma y Doppler",
"items": [
{
"n": 1,
"l": 1,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "¿Qué estructura fetal desvía la sangre oxigenada de la vena umbilical hacia la vena cava inferior, evitando el parénquima hepático?",
"o": [
"Conducto venoso",
"Conducto arterioso",
"Foramen oval",
"Arterias umbilicales"
],
"e": "El conducto venoso (de Arancio) conecta la vena umbilical con la VCI; su flujo preferencial se dirige luego a través del foramen oval hacia la aurícula izquierda."
},
{
"n": 2,
"l": 1,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "En el feto, la mayor parte del gasto del ventrículo derecho se dirige hacia:",
"o": [
"La aorta descendente a través del conducto arterioso",
"La circulación pulmonar",
"La aurícula izquierda a través del foramen oval",
"Las arterias coronarias"
],
"e": "La resistencia vascular pulmonar fetal es alta; solo ~10–15 % del gasto combinado llega al pulmón y el resto del gasto del VD cruza el ductus hacia la aorta descendente."
},
{
"n": 3,
"l": 1,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "El principal estímulo para el cierre funcional del conducto arterioso tras el nacimiento es:",
"o": [
"El aumento de la PaO₂ y la caída de prostaglandina E₂ circulante",
"El aumento de la prostaglandina E₂ circulante",
"La hipoxemia posnatal",
"El aumento de la resistencia vascular pulmonar"
],
"e": "La oxigenación contrae el músculo liso ductal y, al eliminarse la placenta y aumentar el metabolismo pulmonar de PGE₂, desaparece el principal vasodilatador ductal."
},
{
"n": 4,
"l": 2,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "El cierre funcional del foramen oval después del nacimiento se debe principalmente a:",
"o": [
"Que la presión de la aurícula izquierda supera a la de la derecha al aumentar el retorno venoso pulmonar y suprimirse el flujo placentario",
"La contracción activa del septum primum",
"El aumento de la resistencia vascular pulmonar",
"El efecto directo de la prostaglandina E₂"
],
"e": "El aumento del retorno venoso pulmonar eleva la presión en AI y la pérdida de la circulación placentaria reduce el retorno a AD; el septum primum se aplica contra el secundum."
},
{
"n": 5,
"l": 2,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "Según el Programa de Reanimación Neonatal, el rango objetivo de SpO₂ preductal a los 10 minutos de vida es:",
"o": [
"85–95 %",
"60–65 %",
"70–75 %",
"Mayor de 98 %"
],
"e": "Objetivos NRP: 1 min 60–65 %, 2 min 65–70 %, 3 min 70–75 %, 4 min 75–80 %, 5 min 80–85 %, 10 min 85–95 %."
},
{
"n": 6,
"l": 3,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "RN de término con cianosis central a las 6 h de vida, sin dificultad respiratoria. Gasometría arterial preductal con FiO₂ 1.0 durante 10 minutos: PaO₂ 38 mmHg. ¿Cuál es la interpretación más adecuada?",
"o": [
"Sugiere cardiopatía cianógena con mezcla intracardiaca o circulaciones en paralelo (p. ej., TGA)",
"Descarta cardiopatía y confirma enfermedad pulmonar parenquimatosa",
"Es un resultado normal en las primeras 24 h",
"Indica exclusivamente metahemoglobinemia"
],
"e": "En la prueba de hiperoxia, una PaO₂ <100 mmHg (y en especial <50 mmHg) con FiO₂ 1.0 orienta a cardiopatía cianógena; la enfermedad pulmonar suele superar 150 mmHg. La TGA con septum íntegro da cifras muy bajas.",
"c": 1
},
{
"n": 7,
"l": 1,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "El tamiz con oximetría de pulso para cardiopatía congénita crítica se recomienda realizar:",
"o": [
"A partir de las 24 h de vida, o lo más cerca posible si el egreso es más temprano",
"En las primeras 2 h de vida",
"Únicamente a los 7 días de vida",
"Solo en recién nacidos con soplo"
],
"e": "Antes de las 24 h aumentan los falsos positivos por la transición. Se mide en mano derecha (preductal) y en un pie (posductal)."
},
{
"n": 8,
"l": 2,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "Según el algoritmo actualizado de la AAP (Martin et al., Pediatrics 2020), un recién nacido «pasa» el tamiz cuando:",
"o": [
"SpO₂ ≥95 % en mano derecha o en pie y diferencia ≤3 % entre ambos",
"SpO₂ ≥90 % en ambas extremidades",
"SpO₂ ≥97 % en ambas y diferencia ≤1 %",
"SpO₂ ≥95 % en ambas y diferencia ≤5 %"
],
"e": "Pasa: ≥95 % en mano derecha o pie y diferencia ≤3 %. Positivo inmediato: <90 % en cualquier extremidad. El resto se repite una sola vez en 1 h."
},
{
"n": 9,
"l": 2,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "RN de 30 h, asintomático. Oximetría: mano derecha 93 %, pie 92 %. ¿Cuál es la conducta según el algoritmo de 2020?",
"o": [
"Repetir la medición en 1 hora; si de nuevo no pasa, se considera positivo",
"Considerar que pasó el tamiz y dar de alta",
"Positivo inmediato: ecocardiograma urgente sin repetir",
"Repetir en 3 ocasiones cada hora antes de decidir"
],
"e": "Valores de 90–94 % en ambas extremidades (o diferencia >3 %) obligan a una sola repetición. Si persiste, el tamiz es positivo: valoración clínica completa y ecocardiograma.",
"c": 1
},
{
"n": 10,
"l": 2,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "¿Cuál de las siguientes cardiopatías críticas escapa con MAYOR frecuencia al tamiz con oximetría de pulso?",
"o": [
"Coartación de aorta",
"Transposición de grandes arterias",
"Atresia pulmonar con septum íntegro",
"Atresia tricuspídea"
],
"e": "Las lesiones obstructivas izquierdas (CoAo, IAA) pueden no producir hipoxemia ni diferencia pre-posductal si el ductus está abierto o ya cerrado; por eso no sustituye a la exploración de pulsos."
},
{
"n": 11,
"l": 3,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "Dos recién nacidos tienen la misma SpO₂ de 85 %: uno policitémico (Hb 22 g/dL) y otro anémico (Hb 9 g/dL). ¿Cuál es el enunciado correcto?",
"o": [
"El policitémico se verá más cianótico porque tiene más hemoglobina desoxigenada absoluta",
"El anémico se verá más cianótico",
"Ambos tendrán la misma cianosis clínica",
"Ninguno mostrará cianosis con SpO₂ de 85 %"
],
"e": "Con 15 % de desaturación: 22 × 0.15 = 3.3 g/dL frente a 9 × 0.15 = 1.35 g/dL. La anemia puede enmascarar hipoxemia significativa."
},
{
"n": 12,
"l": 2,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "RN de término con cianosis, SpO₂ 85 % que no mejora con oxígeno, gasometría con PaO₂ 95 mmHg y sangre de color «chocolate». ¿Diagnóstico más probable?",
"o": [
"Metahemoglobinemia",
"Transposición de grandes arterias",
"Hipertensión pulmonar persistente",
"Atresia pulmonar"
],
"e": "La discordancia entre PaO₂ normal y SpO₂ baja (~85 %) con sangre achocolatada orienta a metahemoglobinemia; se confirma por cooximetría.",
"c": 1
},
{
"n": 13,
"l": 1,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "El fármaco de primera elección para mantener permeable el conducto arterioso en una cardiopatía ductodependiente es:",
"o": [
"Alprostadil (prostaglandina E₁)",
"Indometacina",
"Sildenafil",
"Milrinona"
],
"e": "La PGE₁ relaja el músculo liso ductal y puede reabrir un ductus recientemente cerrado."
},
{
"n": 14,
"l": 2,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "Dosis inicial habitual de alprostadil cuando el ductus está cerrado o muy restrictivo en un neonato en choque:",
"o": [
"0.05–0.1 mcg/kg/min",
"0.5–1 mcg/kg/min",
"0.001 mcg/kg/min",
"5 mcg/kg/min"
],
"e": "Se inicia con 0.05–0.1 mcg/kg/min y, una vez abierto el ductus, se reduce a la mínima dosis eficaz (a menudo 0.01–0.03 mcg/kg/min) para disminuir efectos adversos."
},
{
"n": 15,
"l": 1,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "El efecto adverso de la PGE₁ que obliga a tener disponible el manejo avanzado de la vía aérea es:",
"o": [
"Apnea",
"Hipertensión arterial",
"Hipoglucemia",
"Trombocitosis"
],
"e": "La apnea es dosis-dependiente y más frecuente en las primeras horas y en neonatos de bajo peso. Otros efectos: fiebre, rubicundez, hipotensión."
},
{
"n": 16,
"l": 2,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "¿Cuál de las siguientes tiene flujo PULMONAR ductodependiente?",
"o": [
"Atresia pulmonar con septum interventricular íntegro",
"Coartación aórtica crítica",
"Síndrome de ventrículo izquierdo hipoplásico",
"Interrupción del arco aórtico"
],
"e": "En la atresia pulmonar el pulmón se perfunde de la aorta a través del ductus. CoAo, SVIH e IAA dependen del ductus para el flujo sistémico."
},
{
"n": 17,
"l": 2,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "¿Cuál de las siguientes tiene flujo SISTÉMICO ductodependiente?",
"o": [
"Interrupción del arco aórtico",
"Tetralogía de Fallot con estenosis pulmonar leve",
"Atresia tricuspídea con CIV amplia sin estenosis pulmonar",
"Conexión anómala total de venas pulmonares no obstruida"
],
"e": "En la IAA la porción distal de la aorta se perfunde del VD a través del ductus; al cerrarse aparece choque y pulsos femorales ausentes."
},
{
"n": 18,
"l": 3,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "¿En cuál de las siguientes situaciones la PGE₁ puede empeorar el estado clínico y no sustituye al tratamiento definitivo urgente?",
"o": [
"Conexión anómala total de venas pulmonares obstruida",
"Transposición de grandes arterias con septum íntegro",
"Síndrome de ventrículo izquierdo hipoplásico",
"Atresia pulmonar con septum íntegro"
],
"e": "En la CATVP obstruida el problema es el drenaje venoso pulmonar; aumentar el flujo pulmonar vía ductus agrava el edema. Requiere cirugía urgente."
},
{
"n": 19,
"l": 3,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "RN con síndrome de ventrículo izquierdo hipoplásico en PGE₁, ventilado con FiO₂ 1.0 «por cianosis». SpO₂ 97 %, presión diastólica 22 mmHg, lactato en ascenso y oliguria. ¿Cuál es la explicación fisiopatológica?",
"o": [
"El oxígeno reduce la resistencia vascular pulmonar, aumenta Qp/Qs y genera robo de flujo sistémico",
"El ductus se está cerrando por exceso de PGE₁",
"Existe hipertensión pulmonar persistente asociada",
"El ventrículo derecho está en reposo por la hiperoxia"
],
"e": "En fisiología de ventrículo único con ductus, la SpO₂ alta indica sobrecirculación pulmonar. Se busca SpO₂ de ~75–85 %, aire ambiente y evitar hiperventilación.",
"c": 1
},
{
"n": 20,
"l": 1,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "La cardiopatía cianógena que con mayor frecuencia se manifiesta en las primeras horas o días de vida es:",
"o": [
"Transposición de grandes arterias",
"Tetralogía de Fallot",
"Anomalía de Ebstein",
"Tronco arterioso"
],
"e": "La TF es la cianógena más frecuente globalmente, pero la TGA es la que más a menudo debuta con cianosis grave en el periodo neonatal inmediato."
},
{
"n": 21,
"l": 2,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "RN de término con cianosis intensa desde las 4 h de vida, sin dificultad respiratoria, segundo ruido único y sin soplo. Observe la radiografía. ¿Diagnóstico más probable?",
"o": [
"Transposición de grandes arterias",
"Tetralogía de Fallot",
"Conexión anómala total de venas pulmonares supracardiaca",
"Anomalía de Ebstein"
],
"e": "La silueta ovoide con pedículo vascular estrecho («huevo sobre un hilo») y flujo pulmonar normal o aumentado es clásica de TGA; el pedículo estrecho se debe a la disposición anteroposterior de las grandes arterias y a la involución tímica por estrés.",
"c": 1,
"f": {
"k": "cxr",
"s": "egg"
}
},
{
"n": 22,
"l": 3,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "RN de 6 h con TGA y septum interventricular íntegro. Con PGE₁ a 0.05 mcg/kg/min persiste SpO₂ de 55–60 %, lactato 7 mmol/L. El ecocardiograma muestra el foramen oval restrictivo (velocidad de 2 m/s, flujo de AI a AD restringido). ¿Siguiente paso?",
"o": [
"Atrioseptostomía con balón (Rashkind) urgente",
"Aumentar la PGE₁ a 0.5 mcg/kg/min y esperar 24 h",
"Iniciar óxido nítrico inhalado como medida única",
"Cirugía de switch arterial inmediata sin estabilización"
],
"e": "En circulaciones en paralelo la mezcla depende de la comunicación interauricular. Un foramen restrictivo con hipoxemia y acidosis es indicación de septostomía urgente.",
"c": 1,
"f": {
"k": "echo",
"s": "tga",
"a": 1
}
},
{
"n": 23,
"l": 4,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "RN de término con cianosis. Observe las saturaciones preductal y posductal. ¿Qué combinación explica mejor esta «cianosis diferencial inversa»?",
"o": [
"TGA con hipertensión pulmonar o con obstrucción del arco aórtico (CoAo/IAA)",
"Hipertensión pulmonar persistente con anatomía normal",
"Tetralogía de Fallot",
"Coartación aórtica aislada con ductus cerrado"
],
"e": "En TGA la aorta recibe sangre venosa sistémica (preductal baja) y la arteria pulmonar sangre oxigenada que pasa por el ductus a la aorta descendente (posductal más alta). Ocurre con resistencia pulmonar elevada o arco obstruido.",
"c": 1,
"f": {
"k": "sat",
"pre": 72,
"post": 90
}
},
{
"n": 24,
"l": 1,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "Los componentes de la tetralogía de Fallot son:",
"o": [
"CIV, obstrucción del tracto de salida del VD, cabalgamiento aórtico e hipertrofia del VD",
"CIA, CIV, estenosis aórtica e hipertrofia del VI",
"CIV, coartación, estenosis pulmonar y PCA",
"Canal AV, estenosis pulmonar, CIA e hipertrofia del VD"
],
"e": "El defecto central es la desviación anterocefálica del septum infundibular."
},
{
"n": 25,
"l": 2,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "Lactante de 3 semanas con soplo sistólico rudo en borde esternal izquierdo y cianosis leve. Observe la radiografía. ¿Diagnóstico más probable?",
"o": [
"Tetralogía de Fallot",
"Transposición de grandes arterias",
"Anomalía de Ebstein",
"Conexión anómala total de venas pulmonares"
],
"e": "Corazón «en bota» (ápex levantado por la hipertrofia del VD y concavidad del segmento de la arteria pulmonar) con flujo pulmonar disminuido.",
"c": 1,
"f": {
"k": "cxr",
"s": "boot"
}
},
{
"n": 26,
"l": 2,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "Lactante con tetralogía de Fallot presenta, al llanto, cianosis intensa, taquipnea e irritabilidad; el soplo desaparece. ¿Qué medida es CONTRAPRODUCENTE?",
"o": [
"Iniciar dobutamina",
"Posición rodillas-pecho",
"Bolo de solución cristaloide",
"Fenilefrina intravenosa"
],
"e": "Los inotrópicos aumentan la contractilidad infundibular y empeoran la obstrucción. Se usan posición genupectoral, O₂, sedación (morfina/ketamina), volumen, fenilefrina y betabloqueador.",
"c": 1
},
{
"n": 27,
"l": 3,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "En la variante de tetralogía de Fallot con válvula pulmonar ausente, el problema neonatal más grave suele ser:",
"o": [
"Compresión traqueobronquial por arterias pulmonares aneurismáticas",
"Crisis hipercianóticas frecuentes",
"Cierre del ductus con choque sistémico",
"Bloqueo AV completo"
],
"e": "La insuficiencia pulmonar libre dilata masivamente las ramas pulmonares, que comprimen la vía aérea y causan dificultad respiratoria y atrapamiento aéreo."
},
{
"n": 28,
"l": 4,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "En la tetralogía de Fallot con atresia pulmonar y colaterales aortopulmonares mayores (MAPCAs), la alteración genética que debe buscarse sistemáticamente es:",
"o": [
"Microdeleción 22q11.2",
"Trisomía 21",
"Monosomía X",
"Microdeleción 7q11.23"
],
"e": "La asociación con 22q11.2 es especialmente alta en la TF con atresia pulmonar y MAPCAs, en el tronco arterioso y en la IAA tipo B."
},
{
"n": 29,
"l": 2,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "Lactante de 2 meses con cianosis leve, taquipnea y retraso del crecimiento. Observe la radiografía. ¿Diagnóstico más probable?",
"o": [
"Conexión anómala total de venas pulmonares supracardiaca",
"Tetralogía de Fallot",
"Coartación aórtica",
"Transposición de grandes arterias"
],
"e": "La imagen en «muñeco de nieve» (o «8») la forman la vena vertical izquierda, la vena innominada y la VCS dilatadas, sobre el corazón. Suele verse después del periodo neonatal.",
"c": 1,
"f": {
"k": "cxr",
"s": "snowman"
}
},
{
"n": 30,
"l": 3,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "RN de 18 h con cianosis grave progresiva y dificultad respiratoria; SpO₂ 65 % sin diferencia pre-posductal. Observe la radiografía. En el ecocardiograma no se identifican venas pulmonares hacia la AI y hay un vaso que desciende por debajo del diafragma. ¿Conducta?",
"o": [
"Reparación quirúrgica urgente de una conexión anómala total de venas pulmonares infracardiaca obstruida",
"Iniciar PGE₁ y diferir la cirugía 2 semanas",
"Surfactante y ventilación de alta frecuencia como tratamiento definitivo",
"Óxido nítrico inhalado y alta a las 72 h"
],
"e": "Corazón pequeño con edema pulmonar intersticial/vidrio despulido es típico de CATVP obstruida (casi siempre infracardiaca). Es una de las pocas verdaderas urgencias quirúrgicas cardiacas neonatales.",
"c": 1,
"f": {
"k": "cxr",
"s": "obstr"
}
},
{
"n": 31,
"l": 4,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "Neonato hipoxémico grave en quien se duda entre hipertensión pulmonar persistente (HPPRN) y CATVP obstruida. ¿Qué hallazgo ecocardiográfico favorece la CATVP?",
"o": [
"Cortocircuito interauricular exclusivamente de derecha a izquierda con aurícula izquierda pequeña y sin venas pulmonares que lleguen a ella",
"Cortocircuito ductal bidireccional",
"Insuficiencia tricuspídea con velocidad de 4 m/s",
"Septum interventricular aplanado en sístole"
],
"e": "En la CATVP toda la sangre llega a la AD y el llenado izquierdo depende del flujo AD→AI. En la HPPRN con anatomía normal las venas pulmonares drenan a la AI y el flujo auricular suele ser bidireccional o de I→D. La HP y el septum aplanado aparecen en ambas.",
"c": 1
},
{
"n": 32,
"l": 2,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "RN con cianosis y cardiomegalia masiva. Observe la radiografía («corazón de pared a pared»). Soplo holosistólico en borde esternal izquierdo inferior. ¿Diagnóstico más probable?",
"o": [
"Anomalía de Ebstein",
"Tetralogía de Fallot",
"Transposición de grandes arterias",
"Coartación aórtica"
],
"e": "El desplazamiento apical de la válvula tricúspide con insuficiencia grave produce una aurícula derecha masivamente dilatada y silueta en «caja».",
"c": 1,
"f": {
"k": "cxr",
"s": "box"
}
},
{
"n": 33,
"l": 4,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "RN con anomalía de Ebstein grave, insuficiencia tricuspídea libre, insuficiencia pulmonar y ductus amplio, en PGE₁. Choque progresivo con acidosis. ¿Cuál es el mecanismo y la medida inicial más razonable?",
"o": [
"«Cortocircuito circular» (Ao→ductus→AP→VD→AD→AI→VI→Ao): suspender PGE₁ y buscar cerrar el ductus",
"Hipoplasia del VI: aumentar la PGE₁",
"Obstrucción venosa pulmonar: iniciar óxido nítrico",
"Taponamiento por derrame: pericardiocentesis"
],
"e": "La sangre recircula sin llegar a los tejidos. Mantener el ductus abierto perpetúa el ciclo; se suspende la PGE₁ (incluso con inhibidores de la ciclooxigenasa) y suele requerirse intervención (p. ej., procedimiento de Starnes).",
"c": 1
},
{
"n": 34,
"l": 2,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "El hallazgo electrocardiográfico clásico en la atresia tricuspídea es:",
"o": [
"Desviación del eje a la izquierda (superior) con predominio del VI",
"Desviación del eje a la derecha con hipertrofia del VD",
"Bloqueo AV completo",
"Preexcitación ventricular"
],
"e": "Un neonato cianótico con eje superior izquierdo y escaso voltaje del VD orienta fuertemente a atresia tricuspídea."
},
{
"n": 35,
"l": 4,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "Neonato con atresia pulmonar y septum íntegro. El cateterismo muestra fístulas ventrículo-coronarias con estenosis coronarias proximales y circulación coronaria dependiente del VD. ¿Qué procedimiento está CONTRAINDICADO?",
"o": [
"Descompresión del VD mediante perforación/valvotomía pulmonar",
"Fístula sistémico-pulmonar (Blalock-Taussig modificada)",
"Stent ductal",
"Mantener PGE₁"
],
"e": "Si la perfusión coronaria depende de la presión suprasistémica del VD, descomprimirlo provoca isquemia y muerte. Se sigue una vía de ventrículo único.",
"c": 1
},
{
"n": 36,
"l": 2,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "RN de 2 días que llega en choque, con pulsos débiles en las cuatro extremidades. Observe el video ecocardiográfico de cuatro cámaras. ¿Diagnóstico?",
"o": [
"Síndrome de ventrículo izquierdo hipoplásico",
"Canal auriculoventricular completo",
"Anomalía de Ebstein",
"Miocardiopatía dilatada"
],
"e": "VI diminuto que no forma el ápex, AI pequeña y VD dominante. El choque coincide con el cierre del ductus, del que depende todo el flujo sistémico y coronario.",
"c": 1,
"f": {
"k": "echo",
"s": "hlhs",
"a": 1
}
},
{
"n": 37,
"l": 4,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "Feto con SVIH y septum interauricular intacto o muy restrictivo. ¿Por qué requiere planear el nacimiento con intervención inmediata?",
"o": [
"La sangre venosa pulmonar no puede salir de la AI y aparecen hipoxemia refractaria y edema pulmonar al nacer",
"El ductus se cierra en utero",
"Produce bloqueo AV completo",
"Causa obstrucción del tracto de salida del VD"
],
"e": "Requiere septostomía o stent auricular emergente en minutos a horas. La mortalidad es alta incluso con planeación."
},
{
"n": 38,
"l": 1,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "Hallazgo de la exploración física más característico de la coartación aórtica:",
"o": [
"Pulsos femorales débiles o retrasados y gradiente de presión entre brazo derecho y piernas",
"Soplo continuo infraclavicular",
"Desdoblamiento fijo del segundo ruido",
"Pulsos saltones en las cuatro extremidades"
],
"e": "Un gradiente sistólico brazo-pierna >10–20 mmHg es sugestivo, aunque con ductus abierto puede no existir."
},
{
"n": 39,
"l": 3,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "RN de 5 días con choque, pulsos femorales ausentes, calcio sérico de 6.8 mg/dL e infecciones de repetición en la familia. El ecocardiograma muestra discontinuidad entre la subclavia izquierda y la carótida izquierda. ¿Diagnóstico y estudio a solicitar?",
"o": [
"Interrupción del arco aórtico tipo B; buscar microdeleción 22q11.2",
"Coartación preductal; cariotipo para trisomía 21",
"Interrupción tipo A; estudio de síndrome de Williams",
"SVIH; estudio de síndrome de Turner"
],
"e": "La IAA tipo B (entre carótida y subclavia izquierdas) es la más frecuente y se asocia en ~50 % a 22q11.2. Transfundir solo hemoderivados irradiados hasta descartar inmunodeficiencia.",
"c": 1
},
{
"n": 40,
"l": 3,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "Neonato de 8 días con taquipnea. Observe el Doppler pulsado de la aorta abdominal. ¿Qué sugiere el patrón?",
"o": [
"Obstrucción aórtica proximal significativa (coartación): flujo amortiguado, ascenso lento y flujo anterógrado diastólico continuo",
"Patrón normal de aorta abdominal",
"Robo diastólico por ductus amplio con flujo reverso",
"Insuficiencia aórtica grave"
],
"e": "Distal a una obstrucción, el flujo pierde su componente pulsátil («tardus-parvus») y se vuelve continuo. Normalmente hay un pico sistólico agudo y flujo diastólico mínimo.",
"c": 1,
"f": {
"k": "dop",
"s": "coarc"
}
},
{
"n": 41,
"l": 3,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "RN de 1 día con estenosis aórtica crítica, función del VI muy disminuida, flujo de I→D por el foramen oval y flujo reverso en el arco transverso. ¿Qué indica el flujo reverso en el arco?",
"o": [
"Que la circulación sistémica (incluida la coronaria y cerebral retrógrada) depende del ductus; requiere PGE₁",
"Que la estenosis es leve",
"Un ductus restrictivo sin relevancia",
"Insuficiencia aórtica asociada"
],
"e": "Es un signo de estenosis aórtica crítica ductodependiente; se inicia PGE₁ y se planea valvuloplastia con balón o cirugía.",
"c": 1
},
{
"n": 42,
"l": 1,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "La cardiopatía congénita más frecuente en la población general es:",
"o": [
"Comunicación interventricular",
"Comunicación interauricular",
"Persistencia del conducto arterioso",
"Tetralogía de Fallot"
],
"e": "La CIV (sobre todo muscular pequeña) representa ~30–40 % de las cardiopatías congénitas; muchas cierran espontáneamente."
},
{
"n": 43,
"l": 2,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "Un lactante con CIV grande no restrictiva presentará típicamente insuficiencia cardiaca:",
"o": [
"Hacia las 4–8 semanas de vida, al descender la resistencia vascular pulmonar",
"En la sala de partos",
"En las primeras 6 horas",
"Después de los 2 años"
],
"e": "El cortocircuito I→D aumenta conforme cae la RVP. Datos: taquipnea, diaforesis con la alimentación y mala ganancia ponderal."
},
{
"n": 44,
"l": 1,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "La cardiopatía más característica y frecuente en el síndrome de Down es:",
"o": [
"Canal auriculoventricular (defecto septal AV) completo",
"Coartación aórtica",
"Transposición de grandes arterias",
"Estenosis aórtica supravalvular"
],
"e": "Alrededor del 40–50 % de los niños con trisomía 21 tienen cardiopatía; el defecto septal AV es el más característico."
},
{
"n": 45,
"l": 3,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "RN con trisomía 21. Observe el video ecocardiográfico apical de cuatro cámaras. ¿Qué hallazgo ECG espera?",
"o": [
"Eje QRS superior (desviado a la izquierda, entre −40° y −150°)",
"Eje QRS +90° con hipertrofia del VD aislada",
"Preexcitación con PR corto",
"QT largo con bloqueo AV 2:1"
],
"e": "La imagen muestra una válvula AV común con defecto septal auricular primum y ventricular de entrada («ausencia de la cruz»). El desplazamiento del sistema de conducción genera el eje superior.",
"c": 1,
"f": {
"k": "echo",
"s": "avsd",
"a": 1
}
},
{
"n": 46,
"l": 1,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "La anomalía cardiovascular más frecuente en el síndrome de Turner es:",
"o": [
"Válvula aórtica bivalva",
"Tetralogía de Fallot",
"Comunicación interauricular",
"Estenosis pulmonar valvular"
],
"e": "La válvula aórtica bivalva (~30 %) seguida de la coartación aórtica (~10–15 %); también drenaje venoso anómalo parcial y riesgo de dilatación aórtica."
},
{
"n": 47,
"l": 2,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "Soplo sistólico suave en un RN sano, que se ausculta en la base y se irradia a axilas y espalda, y desaparece hacia los 6 meses. ¿Diagnóstico más probable?",
"o": [
"Estenosis fisiológica de ramas pulmonares periféricas",
"Comunicación interventricular perimembranosa",
"Estenosis aórtica valvular",
"Persistencia del conducto arterioso"
],
"e": "Se debe al ángulo y menor calibre relativo de las ramas pulmonares tras el nacimiento. Es un soplo inocente frecuente."
},
{
"n": 48,
"l": 3,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "Hijo de madre con diabetes pregestacional mal controlada, con taquipnea e hipotensión. Eco: septum interventricular de 9 mm, obstrucción dinámica del tracto de salida del VI con gradiente de 50 mmHg. ¿Qué medida debe EVITARSE?",
"o": [
"Inotrópicos (dobutamina, dopamina) y diuréticos agresivos",
"Carga de volumen prudente",
"Betabloqueador (p. ej., propranolol o esmolol) en casos seleccionados",
"Fenilefrina si hay hipotensión"
],
"e": "Aumentar la contractilidad o reducir la precarga empeora la obstrucción dinámica. La miocardiopatía hipertrófica del hijo de madre diabética suele resolverse en semanas o meses.",
"c": 1
},
{
"n": 49,
"l": 3,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "RN de 37 semanas con frecuencia cardiaca de 50 lpm detectada desde la vida fetal. Madre con anticuerpos anti-Ro/SSA. Observe el trazo. ¿Diagnóstico?",
"o": [
"Bloqueo AV completo congénito (ondas P disociadas de los QRS)",
"Bradicardia sinusal",
"Extrasístoles auriculares bloqueadas",
"Bloqueo AV de segundo grado Mobitz I"
],
"e": "Las P marchan a su propia frecuencia (~140 lpm) sin relación con un ritmo de escape más lento. Los anticuerpos maternos anti-Ro/anti-La dañan el sistema de conducción fetal.",
"c": 1,
"f": {
"k": "ecg",
"s": "chb"
}
},
{
"n": 50,
"l": 4,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "¿Cuál de las siguientes es indicación de marcapasos permanente en un neonato con bloqueo AV completo congénito?",
"o": [
"Frecuencia ventricular <50–55 lpm, o <70 lpm con cardiopatía estructural, o ritmo de escape de QRS ancho o disfunción ventricular",
"Frecuencia ventricular de 75 lpm, asintomático, QRS estrecho",
"Cualquier bloqueo AV completo, aun asintomático, en las primeras 24 h",
"Solo si presenta paro cardiaco"
],
"e": "Además: pausas, síntomas de bajo gasto, QT prolongado o ectopia ventricular compleja. Se basa en las guías de dispositivos en pediatría (HRS/PACES)."
},
{
"n": 51,
"l": 1,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "El factor que más se asocia con la persistencia del conducto arterioso es:",
"o": [
"Menor edad gestacional",
"Sexo masculino",
"Macrosomía",
"Parto por cesárea programada"
],
"e": "La incidencia de PCA es inversamente proporcional a la edad gestacional; es muy frecuente en menores de 28 semanas."
},
{
"n": 52,
"l": 2,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "¿Cuál de los siguientes NO es un criterio ecocardiográfico de PCA hemodinámicamente significativa?",
"o": [
"Flujo ductal restrictivo de alta velocidad (>2 m/s) continuo",
"Diámetro ductal ≥1.5 mm",
"Relación AI/Ao >1.5",
"Flujo diastólico ausente o reverso en la aorta descendente"
],
"e": "Un flujo de alta velocidad continuo indica un ductus restrictivo que tiende a cerrarse. Los otros datos reflejan cortocircuito grande y robo sistémico."
},
{
"n": 53,
"l": 2,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "¿Cuál es contraindicación para administrar ibuprofeno para el cierre de la PCA?",
"o": [
"Enterocolitis necrosante establecida",
"Edad posnatal de 5 días",
"Uso de cafeína",
"Peso menor de 1 000 g"
],
"e": "Otras contraindicaciones: sangrado activo, trombocitopenia grave, insuficiencia renal y cardiopatía ductodependiente."
},
{
"n": 54,
"l": 3,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "Prematuro de 25 semanas, día 3 de vida. Observe el Doppler pulsado del ductus (diámetro de 2.4 mm). ¿Cómo interpreta el patrón?",
"o": [
"Patrón pulsátil «en crecimiento» de I→D: ductus amplio, no restrictivo, hemodinámicamente significativo",
"Patrón de cierre (restrictivo)",
"Cortocircuito de derecha a izquierda por hipertensión pulmonar",
"Ductus cerrado"
],
"e": "El pico sistólico alto con caída diastólica marcada indica escasa restricción. El patrón de cierre muestra flujo continuo de alta velocidad (>2 m/s) con poca variación.",
"c": 1,
"f": {
"k": "dop",
"s": "pda"
}
},
{
"n": 55,
"l": 3,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "De acuerdo con los ensayos BeNeDuctus (NEJM 2023) y Baby-OSCAR (NEJM 2024), ¿qué enunciado es correcto?",
"o": [
"El tratamiento farmacológico temprano y rutinario de la PCA no ha demostrado reducir muerte ni displasia broncopulmonar",
"El ibuprofeno temprano reduce a la mitad la displasia broncopulmonar",
"El manejo expectante aumenta de forma significativa la mortalidad",
"La ligadura quirúrgica temprana es superior al tratamiento farmacológico"
],
"e": "BeNeDuctus mostró no inferioridad del manejo expectante; Baby-OSCAR no encontró beneficio del ibuprofeno temprano selectivo sobre muerte o DBP. La tendencia es individualizar."
},
{
"n": 56,
"l": 4,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "Prematuro de 800 g, 8 h después de la ligadura quirúrgica del ductus, presenta hipotensión, mayor requerimiento ventilatorio y disfunción sistólica del VI. ¿Mecanismo principal?",
"o": [
"Aumento súbito de la poscarga del VI con disminución de su precarga (síndrome cardiaco posligadura)",
"Sangrado oculto por la toracotomía",
"Reapertura del ductus",
"Sepsis nosocomial"
],
"e": "Se presenta 6–12 h después del cierre; se maneja con soporte inotrópico/inodilatador (p. ej., milrinona). El cierre transcatéter parece producirlo con menos frecuencia.",
"c": 1
},
{
"n": 57,
"l": 4,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "Un flujo bajo en la vena cava superior (<40 mL/kg/min) en las primeras 24 h de vida de prematuros extremos se ha asociado con:",
"o": [
"Hemorragia intraventricular de aparición posterior y peor neurodesarrollo",
"Mayor riesgo de retinopatía exclusivamente",
"Cierre temprano del ductus",
"Hipertensión pulmonar tardía"
],
"e": "Se usa como marcador del flujo sistémico superior (cerebral). El bajo flujo precede a la HIV, sobre todo con la reperfusión."
},
{
"n": 58,
"l": 1,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "La hipertensión pulmonar persistente del recién nacido se caracteriza por:",
"o": [
"Falla en el descenso de la resistencia vascular pulmonar con cortocircuito de derecha a izquierda por ductus y/o foramen oval e hipoxemia",
"Caída exagerada de la resistencia pulmonar",
"Cortocircuito exclusivo de izquierda a derecha",
"Obstrucción fija del tracto de salida del VD"
],
"e": "Puede ser idiopática o secundaria (aspiración de meconio, sepsis, hernia diafragmática, asfixia)."
},
{
"n": 59,
"l": 2,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "RN de 40 semanas con líquido meconial y dificultad respiratoria. Observe las saturaciones. ¿Qué indica la diferencia?",
"o": [
"Cortocircuito de derecha a izquierda a nivel ductal por hipertensión pulmonar",
"Coartación aórtica aislada",
"Transposición de grandes arterias con septum íntegro",
"Error de medición sin significado"
],
"e": "Una diferencia preductal-posductal >3–5 % en SpO₂ (o >10–20 mmHg en PaO₂) sugiere cortocircuito ductal D→I. Si el cortocircuito es solo auricular, no hay diferencia.",
"c": 1,
"f": {
"k": "sat",
"pre": 96,
"post": 82
}
},
{
"n": 60,
"l": 2,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "La dosis inicial habitual de óxido nítrico inhalado en la HPPRN del RN de término es:",
"o": [
"20 ppm",
"1 ppm",
"80 ppm",
"200 ppm"
],
"e": "Dosis mayores no aumentan la respuesta y elevan la metahemoglobina y el NO₂. Se retira de forma gradual para evitar el rebote."
},
{
"n": 61,
"l": 3,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "RN con HPPRN en ventilación: presión media de la vía aérea 15 cmH₂O, FiO₂ 1.0, PaO₂ preductal 50 mmHg. ¿Cuál es el índice de oxigenación (IO)?",
"o": [
"30",
"15",
"7.5",
"50"
],
"e": "IO = (MAP × FiO₂ × 100) / PaO₂ = (15 × 1 × 100) / 50 = 30. Un IO >25 suele motivar el iNO; >40 sostenido es criterio de referencia a ECMO.",
"c": 1
},
{
"n": 62,
"l": 3,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "RN con HPPRN; presión arterial sistémica sistólica de 58 mmHg. Observe el Doppler continuo de la insuficiencia tricuspídea (presión estimada de AD 5 mmHg). ¿Cómo se clasifica la presión pulmonar?",
"o": [
"Suprasistémica (presión sistólica del VD ≈ 69 mmHg)",
"Normal",
"Subsistémica, menor de la mitad de la sistémica",
"Imposible de estimar con Doppler"
],
"e": "Bernoulli simplificado: 4 × (4.0)² = 64 mmHg + 5 mmHg de AD = 69 mmHg, mayor que la sistólica sistémica de 58 mmHg (en ausencia de obstrucción del TSVD).",
"c": 1,
"f": {
"k": "dop",
"s": "tr",
"a": 1
}
},
{
"n": 63,
"l": 3,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "RN con HPPRN. Observe el video del Doppler color del ductus (vista ductal, azul = se aleja del transductor, de la AP hacia la aorta). ¿Qué representa?",
"o": [
"Cortocircuito ductal de derecha a izquierda (de la arteria pulmonar a la aorta descendente) por presión pulmonar suprasistémica",
"Cortocircuito de izquierda a derecha normal",
"Coartación aórtica yuxtaductal",
"Ductus cerrado"
],
"e": "La dirección del cortocircuito ductal es un estimador directo de la relación entre la presión pulmonar y la sistémica: D→I suprasistémica, bidireccional ≈ sistémica, I→D subsistémica.",
"c": 1,
"f": {
"k": "echo",
"s": "pdarl",
"a": 1
}
},
{
"n": 64,
"l": 4,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "RN de término asfixiado con hipoxemia. Eco: cortocircuito ductal de D→I, cortocircuito auricular de I→D, disfunción sistólica grave del VI con AI dilatada. ¿Conducta más racional?",
"o": [
"Priorizar el soporte del VI (p. ej., milrinona/epinefrina) y mantener el ductus como «válvula de escape» del VD; el iNO puede agravar el edema pulmonar",
"Aumentar el iNO a 80 ppm",
"Cerrar el ductus con ibuprofeno",
"Iniciar sildenafil IV en bolo rápido como primera medida"
],
"e": "El cortocircuito auricular I→D con ductal D→I sugiere hipertensión pulmonar poscapilar por disfunción del VI. Vasodilatar el pulmón sin mejorar el VI aumenta el flujo hacia una AI hipertensa.",
"c": 1
},
{
"n": 65,
"l": 4,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "RN con hernia diafragmática congénita izquierda, ventilación gentil, iNO 20 ppm sin respuesta, VD dilatado con disfunción y ductus con cortocircuito de D→I que comienza a restringirse. ¿Qué medida es razonable?",
"o": [
"Iniciar PGE₁ para mantener el ductus abierto y descargar el VD",
"Cerrar el ductus con paracetamol",
"Aumentar la presión media para «abrir» el pulmón hipoplásico",
"Suspender toda sedación"
],
"e": "En la HDC con falla del VD, un ductus abierto disminuye la poscarga del VD y mantiene el gasto sistémico a costa de la saturación posductal.",
"c": 1
},
{
"n": 66,
"l": 1,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Observe el trazo de un RN sano de 2 días. En el ECG neonatal normal es esperable:",
"o": [
"Predominio del VD: eje QRS desviado a la derecha (+90° a +180°) y onda R dominante en V1",
"Eje QRS de −60°",
"Onda T positiva en V1 después del día 7 de vida",
"Frecuencia normal de 60–80 lpm"
],
"e": "Refleja el predominio fetal del VD. La onda T en V1 se invierte hacia el final de la primera semana; una T positiva persistente en V1 sugiere hipertrofia del VD.",
"f": {
"k": "ecg",
"s": "normal"
}
},
{
"n": 67,
"l": 2,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "RN de 10 días irritable, con rechazo al alimento. Monitor: FC 280 lpm fija, sin variabilidad. Observe el trazo. Hemodinámicamente estable. ¿Diagnóstico y primera medida?",
"o": [
"Taquicardia supraventricular por reentrada; maniobra vagal (bolsa con hielo sobre la cara)",
"Taquicardia sinusal; antipirético",
"Taquicardia ventricular; amiodarona",
"Flutter auricular; digoxina"
],
"e": "QRS estrecho, frecuencia fija >220 lpm y sin P visibles. Si la maniobra vagal falla, adenosina en bolo rápido.",
"c": 1,
"f": {
"k": "ecg",
"s": "svt"
}
},
{
"n": 68,
"l": 2,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Dosis de adenosina para TSV en el neonato:",
"o": [
"0.1 mg/kg IV en bolo rápido con lavado; si no responde, 0.2 mg/kg",
"1 mg/kg IV en infusión de 30 min",
"0.01 mg/kg IM",
"0.5 mg/kg VO"
],
"e": "Su vida media es de segundos, por lo que debe administrarse en la vena más proximal posible con técnica de dos jeringas y registro continuo de ECG."
},
{
"n": 69,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "RN de 1 día con taquicardia de 220 lpm desde la vida fetal. Observe el trazo. Tras adenosina se observan transitoriamente ondas «en dientes de sierra» y la taquicardia reaparece. ¿Tratamiento de elección?",
"o": [
"Cardioversión eléctrica sincronizada o sobreestimulación transesofágica",
"Dosis repetidas y crecientes de adenosina",
"Verapamilo IV",
"Observación: es taquicardia sinusal"
],
"e": "El flutter auricular neonatal no depende del nodo AV; la adenosina solo lo desenmascara. Tras la conversión, la recurrencia es rara y a menudo no requiere tratamiento crónico.",
"c": 1,
"f": {
"k": "ecg",
"s": "flutter"
}
},
{
"n": 70,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Lactante de 3 semanas con un episodio de TSV convertido con adenosina. Observe el trazo en ritmo sinusal. ¿Qué medicamento debe evitarse para la profilaxis?",
"o": [
"Digoxina",
"Propranolol",
"Flecainida bajo supervisión de electrofisiología",
"Sotalol bajo vigilancia del QT"
],
"e": "PR corto, onda delta y QRS ensanchado: preexcitación (WPW). La digoxina puede acortar el periodo refractario de la vía accesoria; en lactantes con WPW se prefiere el propranolol.",
"c": 1,
"f": {
"k": "ecg",
"s": "wpw"
}
},
{
"n": 71,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Observe el video del monitor durante la administración de adenosina a un RN con taquicardia. ¿Qué revela el trazo después de la conversión?",
"o": [
"Ritmo sinusal con preexcitación (PR corto y onda delta): TSV ortodrómica por vía accesoria",
"Bloqueo AV completo permanente",
"Fibrilación ventricular inducida por adenosina",
"Flutter auricular persistente"
],
"e": "Tras la pausa por el bloqueo AV transitorio regresa el ritmo sinusal con onda delta, lo que identifica la vía accesoria como sustrato de la TSV.",
"c": 1,
"f": {
"k": "mon"
}
},
{
"n": 72,
"l": 2,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Prematuro de 34 semanas, asintomático, con alarmas de bradicardia (FC 75 lpm). Observe el trazo: después de cada QRS aparece una P prematura deformando la onda T, no seguida de QRS. ¿Diagnóstico y conducta?",
"o": [
"Bigeminismo auricular con extrasístoles bloqueadas; benigno, vigilancia y retirar estimulantes",
"Bloqueo AV completo; marcapasos",
"Bloqueo AV 2:1 por QT largo; betabloqueador urgente",
"Bradicardia sinusal por hipotiroidismo"
],
"e": "Es la causa más frecuente de «bradicardia» en monitores neonatales. Hay que diferenciarlo del bloqueo 2:1: en las extrasístoles bloqueadas las P son prematuras y de morfología diferente.",
"c": 1,
"f": {
"k": "ecg",
"s": "pac"
}
},
{
"n": 73,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "RN de 2 días con FC de 90 lpm. Observe el trazo: P regulares a 180 lpm, una de cada dos no conducida y cae sobre una onda T prolongada. ¿Cuál es el mecanismo y el riesgo principal?",
"o": [
"Bloqueo AV 2:1 funcional por repolarización ventricular muy prolongada (QT largo); riesgo de torsades de pointes",
"Bloqueo AV de primer grado benigno",
"Extrasístoles auriculares bloqueadas sin importancia",
"Bloqueo de rama derecha"
],
"e": "La P cae en el periodo refractario ventricular. El QT largo con bloqueo 2:1 en el neonato es una forma de alto riesgo (a menudo LQT2 o LQT3); requiere betabloqueador, corrección de electrolitos, evitar fármacos que alargan el QT y a veces marcapasos.",
"c": 1,
"f": {
"k": "ecg",
"s": "lqt"
}
},
{
"n": 74,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Prematuro de 24 semanas, 36 h de vida, con oliguria. Observe el trazo. ¿Primera medida?",
"o": [
"Gluconato de calcio IV para estabilizar la membrana miocárdica",
"Furosemida como única medida",
"Resina de intercambio vía oral",
"Amiodarona IV"
],
"e": "Ondas T altas y picudas, QRS ensanchado y P aplanadas: hiperpotasemia (frecuente en el prematuro extremo no oligúrico u oligúrico). Después: insulina con glucosa, salbutamol y eliminación del potasio.",
"c": 1,
"f": {
"k": "ecg",
"s": "hyperk"
}
},
{
"n": 75,
"l": 4,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "RN de 6 días con miocarditis presenta taquicardia de complejos anchos a 220 lpm, hipotensión y llenado capilar de 5 s, pero con pulso. Observe el trazo (se aprecian P independientes). ¿Conducta inmediata?",
"o": [
"Cardioversión sincronizada 0.5–1 J/kg (aumentar a 2 J/kg si no responde)",
"Desfibrilación no sincronizada 4 J/kg",
"Adenosina como único tratamiento",
"Digoxina IV"
],
"e": "La disociación AV confirma taquicardia ventricular. Con inestabilidad hemodinámica y pulso, la cardioversión sincronizada es de elección; luego amiodarona o lidocaína.",
"c": 1,
"f": {
"k": "ecg",
"s": "vt"
}
},
{
"n": 76,
"l": 4,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Lactante con taquicardia incesante de 200 lpm, RP largo con P negativas en DII, DIII y aVF, y disfunción ventricular progresiva. ¿Diagnóstico más probable?",
"o": [
"Taquicardia reciprocante permanente de la unión (TRPU / PJRT)",
"Taquicardia por reentrada nodal típica",
"Taquicardia sinusal",
"Flutter auricular"
],
"e": "La TRPU usa una vía accesoria posteroseptal de conducción lenta y decremental; al ser incesante produce taquicardiomiopatía. Responde mal a la adenosina (recurre de inmediato)."
},
{
"n": 77,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "RN de 3 días con FC de 150 lpm (RR 0.40 s) y QT medido de 0.30 s. ¿Cuál es el QTc de Bazett y su interpretación?",
"o": [
"≈0.47 s, prolongado",
"≈0.30 s, normal",
"≈0.75 s, prolongado",
"≈0.19 s, corto"
],
"e": "QTc = QT / √RR = 0.30 / √0.40 = 0.30 / 0.632 = 0.474 s. Un QTc >0.45–0.47 s en el neonato amerita repetir el ECG, revisar electrolitos y valorar a los padres.",
"c": 1
},
{
"n": 78,
"l": 2,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "¿Cuál de los siguientes medicamentos usados en la UCIN prolonga el intervalo QT?",
"o": [
"Ondansetrón",
"Ampicilina",
"Cafeína",
"Paracetamol"
],
"e": "También macrólidos (eritromicina, azitromicina), fluconazol, cisaprida y metadona. Hay que revisar el QT antes de usarlos en pacientes de riesgo."
},
{
"n": 79,
"l": 3,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "Prematuro con catéter central (PICC) con punta en la aurícula derecha presenta de forma súbita bradicardia, hipotensión y ruidos cardiacos apagados. ¿Diagnóstico y conducta?",
"o": [
"Derrame pericárdico con taponamiento por extravasación; pericardiocentesis urgente guiada por eco",
"Neumotórax; solo vigilancia",
"Sepsis; antibióticos y esperar",
"Hemorragia intraventricular; ultrasonido cerebral"
],
"e": "La punta intracardiaca del catéter central aumenta el riesgo de taponamiento. Hay que suspender la infusión y drenar sin demora.",
"c": 1
},
{
"n": 80,
"l": 4,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "Neonato con fisiología de ventrículo único y mezcla completa en PGE₁: SaO₂ 85 %, saturación venosa mixta (VCS) 55 %, venosa pulmonar 98 % y arterial pulmonar 85 %. ¿Cuál es el Qp/Qs?",
"o": [
"≈2.3",
"≈1.0",
"≈0.5",
"≈4.5"
],
"e": "Qp/Qs = (SaO₂ − SvO₂) / (SpvO₂ − SpaO₂) = (85 − 55) / (98 − 85) = 30 / 13 ≈ 2.3: sobrecirculación pulmonar.",
"c": 1
},
{
"n": 81,
"l": 1,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "La frecuencia cardiaca normal en reposo de un recién nacido de término despierto es aproximadamente:",
"o": [
"100–180 lpm",
"60–90 lpm",
"180–240 lpm",
"40–60 lpm"
],
"e": "Durante el sueño puede descender a 80–90 lpm de forma transitoria sin significado patológico."
},
{
"n": 82,
"l": 1,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "¿Qué soplo es característico de la persistencia del conducto arterioso en el lactante mayor?",
"o": [
"Continuo, «en maquinaria», infraclavicular izquierdo",
"Holosistólico apical irradiado a la axila",
"Diastólico en la punta",
"Mesosistólico eyectivo en foco aórtico con clic"
],
"e": "En el prematuro con presión pulmonar aún elevada el soplo suele ser solo sistólico."
},
{
"n": 83,
"l": 1,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "¿Cuál de los siguientes datos en un RN con soplo orienta a patología y no a soplo inocente?",
"o": [
"Soplo holosistólico de grado ≥3/6 con frémito y pulsos femorales disminuidos",
"Soplo sistólico suave 1/6 en un RN rosado",
"Soplo que cambia con la posición",
"Soplo que desaparece en 48 h"
],
"e": "Los soplos patológicos suelen ser intensos, holosistólicos o diastólicos, con frémito, ruidos anormales, cianosis o pulsos alterados."
},
{
"n": 84,
"l": 1,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "La comunicación interauricular más frecuente es la de tipo:",
"o": [
"Ostium secundum",
"Ostium primum",
"Seno venoso superior",
"Seno coronario"
],
"e": "Muchos defectos pequeños (<5 mm) se cierran espontáneamente en el primer año."
},
{
"n": 85,
"l": 1,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "En un RN de 10 días en choque con sospecha de cardiopatía ductodependiente y sin ecocardiograma disponible, la conducta correcta es:",
"o": [
"Iniciar PGE₁ de inmediato mientras se confirma el diagnóstico",
"Esperar el ecocardiograma antes de cualquier tratamiento",
"Administrar indometacina",
"Dar oxígeno al 100 % como única medida"
],
"e": "El beneficio potencial supera el riesgo; hay que prever la apnea y asegurar la vía aérea."
},
{
"n": 86,
"l": 1,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "La taquiarritmia sostenida más frecuente en el recién nacido es:",
"o": [
"Taquicardia supraventricular por reentrada (vía accesoria)",
"Taquicardia ventricular",
"Fibrilación auricular",
"Taquicardia ectópica de la unión"
],
"e": "En lactantes, la mayoría de las TSV se deben a reentrada AV por vía accesoria; muchas desaparecen en el primer año."
},
{
"n": 87,
"l": 1,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "En el prematuro, el AINE de uso más extendido para el cierre de la PCA es:",
"o": [
"Ibuprofeno",
"Ácido acetilsalicílico",
"Diclofenaco",
"Ketorolaco"
],
"e": "El ibuprofeno tiene eficacia similar a la indometacina con menor afección renal y de flujo mesentérico."
},
{
"n": 88,
"l": 2,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "En la hidropesía fetal no inmune, una causa cardiovascular frecuente y potencialmente tratable en el útero es:",
"o": [
"Taquicardia supraventricular fetal sostenida",
"Comunicación interauricular pequeña",
"Válvula aórtica bivalva",
"Soplo inocente"
],
"e": "Se trata con antiarrítmicos transplacentarios (digoxina, flecainida, sotalol). La hidropesía empeora el pronóstico."
},
{
"n": 89,
"l": 2,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "¿Qué dato clínico distingue mejor la falla circulatoria por cierre ductal en lesiones obstructivas izquierdas de la sepsis neonatal?",
"o": [
"Diferencia de pulsos o presión entre extremidades superiores e inferiores y hepatomegalia",
"Fiebre",
"Leucocitosis",
"Hipoglucemia"
],
"e": "Ambas pueden presentar choque y acidosis; ante la duda se inician antibióticos y PGE₁ al mismo tiempo."
},
{
"n": 90,
"l": 3,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "Una fístula arteriovenosa cerebral (malformación de la vena de Galeno) en el RN se presenta típicamente con:",
"o": [
"Insuficiencia cardiaca de gasto alto e hipertensión pulmonar con soplo craneal",
"Cianosis diferencial inversa",
"Bloqueo AV completo",
"Choque con pulsos femorales ausentes"
],
"e": "El gran cortocircuito arteriovenoso causa sobrecarga de volumen y flujo reverso diastólico en la aorta descendente. Tratamiento: embolización endovascular."
},
{
"n": 91,
"l": 2,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Pulse oximetry screening",
"s": "A term newborn at 26 hours of life is asymptomatic. Pulse oximetry screening shows SpO₂ 89 % in the right hand and 94 % in the foot. What is the next step?",
"o": [
"Positive screen: perform a full clinical evaluation including an echocardiogram",
"Repeat the screen in 1 hour",
"Pass: discharge home with routine follow-up",
"Repeat the screen at 48 hours"
],
"e": "Any value <90 % in either extremity is an immediate positive screen. Evaluate for infection and lung disease as well, but an echocardiogram is required.",
"c": 1,
"en": 1
},
{
"n": 92,
"l": 2,
"t": "Cortocircuitos y síndromes",
"tt": "Left-to-right shunts",
"s": "A 5-week-old infant with a large perimembranous VSD presents with tachypnea, sweating during feeds and poor weight gain. Symptoms were absent at birth. Why did heart failure appear now?",
"o": [
"Pulmonary vascular resistance fell after birth, increasing the left-to-right shunt",
"The VSD has enlarged",
"The ductus arteriosus has closed",
"Right ventricular outflow obstruction developed"
],
"e": "High neonatal PVR limits the shunt during the first weeks. Management: diuretics, caloric fortification, and surgical repair if refractory.",
"c": 1,
"en": 1
},
{
"n": 93,
"l": 3,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Duct-dependent lesions",
"s": "A 9-day-old boy presents with lethargy, gray color, tachypnea and absent femoral pulses. pH 7.05, lactate 11 mmol/L. Echocardiography will take 2 hours. What should be started immediately?",
"o": [
"Prostaglandin E₁ infusion, with readiness for apnea management",
"High-dose furosemide",
"Indomethacin",
"100 % oxygen alone"
],
"e": "Shock with absent femoral pulses at this age suggests a duct-dependent left-sided obstruction (critical coarctation or interrupted arch). Start PGE₁ and sepsis treatment together.",
"c": 1,
"en": 1
},
{
"n": 94,
"l": 3,
"t": "Hipertensión pulmonar persistente",
"tt": "Persistent pulmonary hypertension",
"s": "A 41-week infant with meconium aspiration on conventional ventilation has preductal SpO₂ 90 % and postductal SpO₂ 78 %. Chest X-ray shows patchy infiltrates with poor lung expansion. Echo: suprasystemic RV pressure, normal LV function. What is the best next step?",
"o": [
"Optimize lung recruitment (e.g., surfactant/HFOV) and start inhaled nitric oxide at 20 ppm",
"Start milrinone alone without changing ventilation",
"Start PGE₁",
"Close the ductus with ibuprofen"
],
"e": "iNO works best when the lung is adequately recruited. Surfactant and high-frequency ventilation improve response in parenchymal disease.",
"c": 1,
"en": 1
},
{
"n": 95,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arrhythmias",
"s": "A 12-day-old has had three episodes of narrow-complex SVT at 290 bpm in 48 hours, each terminated with adenosine. The sinus-rhythm ECG shows no pre-excitation and function is normal. What is the most appropriate maintenance therapy?",
"o": [
"Propranolol",
"Verapamil",
"Digoxin plus verapamil",
"No therapy; recurrences are expected to stop spontaneously within a week"
],
"e": "Beta-blockers are first-line prophylaxis in infants. Many infants outgrow accessory-pathway SVT by 12 months, so therapy is often continued for 6–12 months.",
"c": 1,
"en": 1
},
{
"n": 96,
"l": 3,
"t": "Hemodinamia y miocardio",
"tt": "Cardiomyopathy",
"s": "A macrosomic infant of a mother with poorly controlled diabetes becomes hypotensive after a dobutamine infusion is started. Echo shows asymmetric septal hypertrophy with dynamic LVOT obstruction (peak gradient 60 mmHg). What is the best management?",
"o": [
"Stop dobutamine, give volume and consider a beta-blocker or phenylephrine",
"Increase dobutamine and add milrinone",
"Give furosemide to reduce preload",
"Start digoxin"
],
"e": "Inotropes and preload reduction worsen dynamic obstruction. Volume, afterload support and negative inotropy improve LV filling and reduce the gradient.",
"c": 1,
"en": 1
},
{
"n": 97,
"l": 4,
"t": "Obstrucción del corazón izquierdo",
"tt": "Single-ventricle physiology",
"s": "A 3-day-old with hypoplastic left heart syndrome on PGE₁ 0.01 mcg/kg/min breathes room air. SpO₂ is 94 %, diastolic BP 25 mmHg, lactate rising from 2 to 5 mmol/L, urine output falling. What is the most likely problem and the best response?",
"o": [
"Pulmonary overcirculation: avoid supplemental O₂ and hyperventilation, allow mild hypercapnia, support systemic output and expedite surgery",
"Ductal closure: increase PGE₁ to 0.1 mcg/kg/min only",
"Pulmonary hypertension: start inhaled nitric oxide",
"Septic shock: fluids only"
],
"e": "High saturation with low diastolic pressure and rising lactate indicates high Qp:Qs with systemic steal. Inhaled NO or O₂ would worsen it.",
"c": 1,
"en": 1
},
{
"n": 98,
"l": 4,
"t": "Arritmias y electrocardiograma",
"tt": "Postoperative arrhythmias",
"s": "Six hours after repair of a complete AVSD, a neonate develops a narrow-complex tachycardia at 230 bpm with ventriculoatrial dissociation (fewer P waves than QRS complexes) and hypotension. Adenosine has no effect. What is the most appropriate management?",
"o": [
"Junctional ectopic tachycardia: mild hypothermia (34–35 °C), reduce catecholamines, correct magnesium, amiodarone and/or pacing",
"Synchronized cardioversion repeated until sinus rhythm",
"Verapamil IV",
"Increase epinephrine to improve blood pressure"
],
"e": "JET is an automatic arrhythmia; cardioversion and adenosine do not work. Treatment reduces automaticity and restores AV synchrony.",
"c": 1,
"en": 1
},
{
"n": 99,
"l": 4,
"t": "Hemodinamia y miocardio",
"tt": "Metabolic cardiomyopathy",
"s": "A 6-week-old with profound hypotonia, macroglossia and poor feeding has massive biventricular hypertrophy on echo. ECG shows a short PR interval and giant QRS voltages. CK is elevated. What is the most likely diagnosis and treatment?",
"o": [
"Infantile-onset Pompe disease; start enzyme replacement therapy (alglucosidase/avalglucosidase alfa) promptly",
"Infant of a diabetic mother; expectant management",
"Noonan syndrome; beta-blocker only",
"Myocarditis; IV immunoglobulin"
],
"e": "Acid alpha-glucosidase deficiency causes glycogen storage in heart and muscle. Early enzyme replacement, ideally guided by CRIM status, improves survival. Avoid digoxin and excessive inotropes.",
"c": 1,
"en": 1
},
{
"n": 100,
"l": 4,
"t": "Arritmias y electrocardiograma",
"tt": "Congenital heart block",
"s": "A fetus of a mother with anti-Ro/SSA antibodies is found at 22 weeks with complete heart block, ventricular rate 52 bpm, and endocardial fibroelastosis with reduced ventricular function. After birth the ventricular rate is 48 bpm. What is the best management?",
"o": [
"Prompt pacing (temporary, then permanent) given the low rate and ventricular dysfunction",
"Observation only, because QRS is narrow",
"Atropine as long-term therapy",
"Isoproterenol as definitive treatment"
],
"e": "Rate <50–55 bpm and ventricular dysfunction are clear pacing indications. Isoproterenol is only a bridge. Endocardial fibroelastosis worsens prognosis.",
"c": 1,
"en": 1
},
{
"n": 101,
"l": 1,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "En la circulación fetal, ¿qué vaso transporta la sangre con mayor saturación de oxígeno?",
"o": [
"La vena umbilical",
"Las arterias umbilicales",
"La aorta descendente",
"La vena cava superior"
],
"e": "La vena umbilical lleva sangre oxigenada desde la placenta (SatO₂ ≈80 %). Las arterias umbilicales regresan sangre desoxigenada a la placenta; la vena cava superior trae sangre venosa del territorio cefálico.",
"par": 1
},
{
"n": 102,
"l": 1,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "Durante la vida fetal, la resistencia vascular pulmonar es elevada principalmente porque:",
"o": [
"Los pulmones están llenos de líquido y la hipoxia alveolar produce vasoconstricción pulmonar",
"El conducto arterioso está cerrado",
"La presión de la aurícula izquierda supera a la derecha",
"El flujo pulmonar recibe la mayor parte del gasto combinado"
],
"e": "El pulmón lleno de líquido, la baja PO₂ alveolar y mediadores como la endotelina mantienen la RVP alta; por eso solo ≈10–20 % del gasto combinado llega a los pulmones y el resto se desvía por el ductus.",
"par": 2
},
{
"n": 103,
"l": 1,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "En el recién nacido de término sano, el cierre anatómico (fibrosis) del conducto arterioso suele completarse:",
"o": [
"En las 2–3 primeras semanas de vida, tras un cierre funcional en 24–72 h",
"En los primeros 10 minutos de vida",
"Hasta los 6 meses de edad",
"Nunca; queda permeable como ligamento funcional"
],
"e": "La constricción funcional ocurre en 1–3 días por aumento de PaO₂ y descenso de PGE₂; después el remodelado de la íntima y la fibrosis lo convierten en el ligamento arterioso en semanas.",
"par": 3
},
{
"n": 104,
"l": 2,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "La caída de la resistencia vascular pulmonar al nacer se debe sobre todo a:",
"o": [
"La aireación pulmonar y el aumento de la PO₂ alveolar, con liberación de óxido nítrico y prostaciclina",
"El pinzamiento del cordón umbilical por sí solo",
"El cierre del foramen oval",
"El aumento de la presión aórtica"
],
"e": "La expansión pulmonar con aire, la oxigenación alveolar y la liberación de vasodilatadores endoteliales (NO, PGI₂) reducen la RVP de forma abrupta; el pinzamiento del cordón eleva la resistencia sistémica.",
"par": 4
},
{
"n": 105,
"l": 2,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "Durante la reanimación neonatal, ¿dónde se coloca el sensor de oximetría y cuál es la SpO₂ objetivo a los 5 minutos de vida?",
"o": [
"Mano o muñeca derecha (preductal); 80–85 %",
"Pie izquierdo (posductal); 90–95 %",
"Cualquier extremidad; 95–100 %",
"Mano derecha; 60–65 %"
],
"e": "El sensor preductal refleja la oxigenación cerebral y coronaria. Metas NRP: 1 min 60–65 %, 2 min 65–70 %, 3 min 70–75 %, 4 min 75–80 %, 5 min 80–85 %, 10 min 85–95 %.",
"par": 5
},
{
"n": 106,
"l": 3,
"t": "Circulación fetal y transición",
"tt": "Circulación fetal y transición",
"s": "RN de término con cianosis. Prueba de hiperoxia: la PaO₂ preductal sube de 42 mmHg en aire ambiente a 265 mmHg con FiO₂ 1.0. ¿Cómo la interpreta?",
"o": [
"Hace muy improbable una cardiopatía cianógena con mezcla y orienta a enfermedad pulmonar",
"Confirma transposición de grandes arterias",
"Confirma hipertensión pulmonar persistente grave",
"Indica metahemoglobinemia"
],
"e": "Una PaO₂ >150 mmHg con FiO₂ 1.0 hace poco probable la cardiopatía cianógena; >250 mmHg prácticamente la descarta. En las lesiones con mezcla o cortocircuito D→I fijo la PaO₂ rara vez supera 100 mmHg.",
"par": 6,
"c": 1
},
{
"n": 107,
"l": 1,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "¿En qué sitios se realiza la medición del tamiz con oximetría de pulso para cardiopatía congénita crítica?",
"o": [
"Mano derecha (preductal) y cualquiera de los pies (posductal)",
"Ambas manos",
"Lóbulo de la oreja y mano izquierda",
"Solo en un pie"
],
"e": "Comparar la mano derecha con un pie permite detectar el cortocircuito ductal de D→I que acompaña a lesiones con flujo sistémico ductodependiente.",
"par": 7
},
{
"n": 108,
"l": 2,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "Según el algoritmo de la AAP de 2020, el tamiz con oximetría se considera POSITIVO de inmediato, sin repetir, cuando:",
"o": [
"La SpO₂ es <90 % en la mano derecha o en el pie",
"La SpO₂ es 94 % en ambas extremidades",
"La diferencia mano-pie es de 2 %",
"La SpO₂ es 95 % en el pie y 97 % en la mano"
],
"e": "Cualquier lectura <90 % es positiva y obliga a evaluación clínica y ecocardiograma. Valores de 90–94 % o diferencia >3 % requieren una sola repetición.",
"par": 8
},
{
"n": 109,
"l": 2,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "RN de 31 h. En la primera medición del tamiz tuvo mano derecha 93 % y pie 91 %. Una hora después: mano derecha 94 %, pie 90 %. ¿Conducta?",
"o": [
"Tamiz positivo: valoración clínica completa, descartar causas no cardiacas y realizar ecocardiograma",
"Repetir una tercera vez en una hora",
"Considerar que pasó, porque ninguna lectura fue <90 %",
"Alta con cita a cardiología en un mes"
],
"e": "El algoritmo de 2020 permite una sola repetición. Si en la segunda medición sigue en 90–94 % o con diferencia >3 %, el tamiz es positivo.",
"par": 9,
"c": 1
},
{
"n": 110,
"l": 3,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "La cianosis central se hace clínicamente evidente cuando la concentración de hemoglobina desoxigenada en sangre capilar supera aproximadamente:",
"o": [
"3–5 g/dL",
"0.5 g/dL",
"8–10 g/dL",
"15 g/dL"
],
"e": "Por depender de la cantidad absoluta de Hb desoxigenada, la cianosis se detecta antes en el policitémico y puede pasar inadvertida en el anémico con la misma SpO₂.",
"par": 11
},
{
"n": 111,
"l": 2,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Tamiz y abordaje de la cianosis",
"s": "Tratamiento de una metahemoglobinemia sintomática (MetHb >20 % o con acidosis) en el recién nacido:",
"o": [
"Azul de metileno 1–2 mg/kg IV en 5 minutos, salvo deficiencia de G6PD",
"Óxido nítrico inhalado",
"Bicarbonato de sodio 2 mEq/kg",
"Prostaglandina E₁"
],
"e": "El azul de metileno acelera la reducción de MetHb por la NADPH-metahemoglobina reductasa. En deficiencia de G6PD es ineficaz y puede producir hemólisis; se usa ácido ascórbico o exsanguinotransfusión.",
"par": 12
},
{
"n": 112,
"l": 2,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "RN estable con diagnóstico prenatal de lesión ductodependiente y ductus amplio por ecocardiograma. Dosis de mantenimiento recomendable de alprostadil:",
"o": [
"0.01–0.02 mcg/kg/min, la menor dosis eficaz",
"0.1 mcg/kg/min fija",
"0.5 mcg/kg/min",
"1 mcg/kg/min"
],
"e": "Con ductus abierto bastan dosis bajas; reducir la dosis disminuye la apnea, la fiebre y la hipotensión. Las dosis de 0.05–0.1 se reservan para reabrir un ductus cerrado.",
"par": 14
},
{
"n": 113,
"l": 1,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "Además de la apnea, ¿cuál es un efecto adverso frecuente de la infusión de PGE₁?",
"o": [
"Fiebre y rubicundez cutánea",
"Hipertensión arterial",
"Trombocitosis",
"Hipoglucemia grave"
],
"e": "La PGE₁ produce vasodilatación (rubicundez, hipotensión), fiebre, irritabilidad y, a largo plazo, hiperostosis cortical y engrosamiento de la mucosa gástrica.",
"par": 15
},
{
"n": 114,
"l": 2,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "¿Cuál de las siguientes cardiopatías tiene flujo PULMONAR ductodependiente?",
"o": [
"Estenosis pulmonar valvular crítica",
"Coartación aórtica",
"Conexión anómala total de venas pulmonares supracardiaca",
"Comunicación interventricular grande"
],
"e": "En la estenosis pulmonar crítica el VD casi no expulsa sangre a la arteria pulmonar; el flujo pulmonar depende del cortocircuito aorta→ductus→arteria pulmonar.",
"par": 16
},
{
"n": 115,
"l": 2,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "¿Cuál de las siguientes cardiopatías tiene flujo SISTÉMICO ductodependiente?",
"o": [
"Estenosis aórtica crítica",
"Tetralogía de Fallot con estenosis pulmonar moderada",
"Comunicación interauricular tipo ostium secundum",
"Atresia tricuspídea con CIV amplia y sin estenosis pulmonar"
],
"e": "Cuando el VI no puede sostener el gasto (estenosis aórtica crítica, SVIH, coartación crítica, interrupción del arco), la circulación sistémica depende del flujo ductal AP→aorta.",
"par": 17
},
{
"n": 116,
"l": 3,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "¿En cuál de las siguientes situaciones la PGE₁ es insuficiente y se requiere además una intervención urgente sobre el septum interauricular?",
"o": [
"Síndrome de ventrículo izquierdo hipoplásico con septum interauricular intacto o muy restrictivo",
"Coartación aórtica aislada",
"Estenosis pulmonar crítica",
"Interrupción del arco aórtico tipo B"
],
"e": "En el SVIH la sangre venosa pulmonar debe salir de la AI por el septum; si está intacto hay hipoxemia grave y edema pulmonar que la PGE₁ no corrige. Requiere septostomía o stent auricular urgente.",
"par": 18
},
{
"n": 117,
"l": 3,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "RN con síndrome de ventrículo izquierdo hipoplásico en PGE₁, respirando aire ambiente: SpO₂ 78 %, presión arterial normal, lactato 1.4 mmol/L y diuresis adecuada. ¿Conducta?",
"o": [
"Mantener el manejo actual: estos valores indican una relación Qp/Qs equilibrada",
"Iniciar oxígeno para llevar la SpO₂ a >95 %",
"Hiperventilar para reducir la resistencia pulmonar",
"Suspender la PGE₁"
],
"e": "En el ventrículo único con mezcla completa, una SpO₂ de 75–85 % con buena perfusión refleja Qp/Qs ≈1. Elevar la SpO₂ con oxígeno o hipocapnia aumenta el flujo pulmonar a costa del sistémico.",
"par": 19,
"c": 1
},
{
"n": 118,
"l": 1,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "Fuera del periodo neonatal, la cardiopatía congénita cianógena más frecuente en la infancia es:",
"o": [
"Tetralogía de Fallot",
"Transposición de grandes arterias",
"Tronco arterioso",
"Anomalía de Ebstein"
],
"e": "La TGA es la cardiopatía cianógena más frecuente que se manifiesta en los primeros días; considerando toda la infancia, la tetralogía de Fallot es la más común.",
"par": 20
},
{
"n": 119,
"l": 1,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "En la tetralogía de Fallot, el grado de cianosis depende principalmente de:",
"o": [
"La gravedad de la obstrucción del tracto de salida del ventrículo derecho",
"El tamaño de la comunicación interauricular",
"La posición del arco aórtico",
"La presión de la aurícula izquierda"
],
"e": "A mayor obstrucción infundibular y valvular, mayor cortocircuito de D→I por la CIV y mayor cianosis; con obstrucción leve el niño puede ser acianótico («Fallot rosado»).",
"par": 24
},
{
"n": 120,
"l": 2,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "Lactante con tetralogía de Fallot que presenta una crisis hipoxémica al llanto. ¿Cuál es la primera medida?",
"o": [
"Colocarlo en posición rodillas-pecho y calmarlo, con oxígeno",
"Iniciar dobutamina",
"Administrar furosemida",
"Intubar de inmediato sin otras medidas"
],
"e": "La posición genupectoral aumenta la resistencia sistémica y reduce el cortocircuito D→I. Después: oxígeno, morfina o ketamina, bolo de volumen, fenilefrina y betabloqueador si persiste.",
"par": 26,
"c": 1
},
{
"n": 121,
"l": 3,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "En la tetralogía de Fallot con válvula pulmonar ausente, ¿qué hallazgo auscultatorio es característico?",
"o": [
"Soplo de vaivén (sistólico y diastólico) en el foco pulmonar",
"Soplo continuo en maquinaria infraclavicular",
"Clic de eyección aórtico",
"Ausencia total de soplos"
],
"e": "La válvula pulmonar rudimentaria produce estenosis (soplo sistólico) e insuficiencia libre (soplo diastólico), con gran dilatación de las arterias pulmonares que comprime la vía aérea.",
"par": 27
},
{
"n": 122,
"l": 4,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "RN con tetralogía de Fallot y microdeleción 22q11.2 que requiere transfusión. ¿Qué precaución es indispensable?",
"o": [
"Usar hemoderivados irradiados (y leucorreducidos) por la inmunodeficiencia de linfocitos T",
"Transfundir solo plasma fresco congelado",
"Evitar el calcio en las primeras 72 h",
"Transfundir siempre sangre total fresca no irradiada"
],
"e": "La hipoplasia tímica puede causar inmunodeficiencia de células T y enfermedad injerto contra huésped asociada a transfusión. También debe vigilarse la hipocalcemia por hipoparatiroidismo.",
"par": 28
},
{
"n": 123,
"l": 3,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "RN de 20 h con cianosis grave y taquipnea. Observe la radiografía: corazón de tamaño normal o pequeño con edema pulmonar intersticial. ¿Qué hallazgo ecocardiográfico espera?",
"o": [
"Vena colectora descendente que drena por debajo del diafragma, con flujo obstruido y cortocircuito auricular de D→I",
"Ventrículo izquierdo hipoplásico con flujo retrógrado en el arco",
"Comunicación interventricular amplia con cortocircuito I→D",
"Insuficiencia tricuspídea grave con aurícula derecha gigante"
],
"e": "Corazón pequeño con edema pulmonar en un neonato cianótico sugiere conexión anómala total de venas pulmonares obstruida, a menudo infracardiaca. Es una urgencia quirúrgica.",
"par": 30,
"c": 1,
"f": {
"k": "cxr",
"s": "obstr"
}
},
{
"n": 124,
"l": 4,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "RN con anomalía de Ebstein grave sin flujo anterógrado a la arteria pulmonar. ¿Qué hallazgo en el ecocardiograma indica que la atresia pulmonar es FUNCIONAL y no anatómica?",
"o": [
"La presencia de insuficiencia pulmonar en el Doppler",
"La dilatación de la aurícula derecha",
"El cortocircuito auricular de D→I",
"La ausencia de ductus"
],
"e": "Si hay regurgitación pulmonar, la válvula es permeable y el VD simplemente no genera presión suficiente para abrirla. Al bajar la RVP puede aparecer flujo anterógrado.",
"par": 33
},
{
"n": 125,
"l": 2,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "En la atresia tricuspídea, el retorno venoso sistémico llega al ventrículo izquierdo a través de:",
"o": [
"Una comunicación interauricular obligatoria (foramen oval o CIA)",
"El conducto arterioso",
"La comunicación interventricular",
"Las venas pulmonares"
],
"e": "Sin conexión AD-VD, toda la sangre de la AD debe cruzar a la AI; un septum restrictivo produce congestión venosa sistémica y puede requerir septostomía.",
"par": 34
},
{
"n": 126,
"l": 4,
"t": "Cardiopatías cianógenas",
"tt": "Cardiopatías cianógenas",
"s": "En la atresia pulmonar con septum interventricular íntegro, ¿qué hallazgo favorece la posibilidad de una reparación biventricular?",
"o": [
"Ventrículo derecho tripartito con anillo tricuspídeo de tamaño adecuado y sin circulación coronaria dependiente del VD",
"Anillo tricuspídeo con z-score de −5",
"Fístulas ventrículo-coronarias con estenosis proximales",
"Ventrículo derecho unipartito"
],
"e": "Un VD con sus tres porciones y tricúspide adecuada puede descomprimirse (perforación y valvotomía). La circulación coronaria dependiente del VD contraindica la descompresión.",
"par": 35
},
{
"n": 127,
"l": 4,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "En un feto con síndrome de ventrículo izquierdo hipoplásico, ¿qué patrón Doppler de las venas pulmonares sugiere un septum interauricular restrictivo?",
"o": [
"Flujo bidireccional con reversión prominente durante la contracción auricular",
"Flujo continuo anterógrado de baja velocidad",
"Ausencia de onda A reversa",
"Flujo idéntico al de un feto sano"
],
"e": "Cuando la AI no se descomprime, la contracción auricular empuja sangre de regreso a las venas pulmonares. Un cociente VTI anterógrado/retrógrado bajo (<5) predice necesidad de intervención inmediata al nacer.",
"par": 37
},
{
"n": 128,
"l": 1,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "La coartación aórtica se localiza con mayor frecuencia:",
"o": [
"En la región yuxtaductal, distal al origen de la arteria subclavia izquierda",
"En la aorta ascendente, proximal a las coronarias",
"En la aorta abdominal infrarrenal",
"En el origen del tronco braquiocefálico"
],
"e": "La forma típica es yuxtaductal; por eso puede manifestarse al cerrarse el ductus, cuando el tejido ductal que se extiende a la pared aórtica se contrae.",
"par": 38
},
{
"n": 129,
"l": 3,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "RN de 7 días con coartación crítica en choque; al iniciar PGE₁ mejoran los pulsos femorales aunque el flujo ductal ya no es de derecha a izquierda. ¿Qué explica la mejoría?",
"o": [
"La PGE₁ relaja el tejido ductal de la pared aórtica y amplía la luz yuxtaductal",
"La PGE₁ aumenta la contractilidad del VI",
"La PGE₁ produce vasoconstricción de las arterias renales",
"La PGE₁ cierra el foramen oval"
],
"e": "La «repisa» coartante contiene tejido ductal sensible a prostaglandinas; su relajación disminuye la obstrucción aun sin cortocircuito D→I.",
"par": 39,
"c": 1
},
{
"n": 130,
"l": 3,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "RN de 10 días con presión arterial de 98/60 mmHg en el brazo derecho y 60/40 mmHg en la pierna. Observe el Doppler pulsado de la aorta abdominal. ¿Tratamiento definitivo?",
"o": [
"Reparación quirúrgica (resección con anastomosis término-terminal extendida)",
"Tratamiento antihipertensivo indefinido",
"Ligadura del conducto arterioso",
"Observación hasta los 5 años"
],
"e": "El flujo amortiguado con aceleración lenta y flujo diastólico continuo y el gradiente brazo-pierna confirman coartación significativa. En el neonato se prefiere la reparación quirúrgica; la angioplastia se reserva para recoartación o pacientes de alto riesgo.",
"par": 40,
"c": 1,
"f": {
"k": "dop",
"s": "coarc"
}
},
{
"n": 131,
"l": 3,
"t": "Obstrucción del corazón izquierdo",
"tt": "Obstrucción del corazón izquierdo",
"s": "En la estenosis aórtica valvular crítica del neonato, el tratamiento inicial de elección en la mayoría de los centros es:",
"o": [
"Valvuloplastia aórtica con balón por cateterismo, con PGE₁ previa para estabilizar",
"Reemplazo valvular protésico inmediato",
"Tratamiento médico con digoxina hasta los 6 meses",
"Ligadura del conducto arterioso"
],
"e": "La valvuloplastia con balón (o la valvotomía quirúrgica) alivia la obstrucción; antes se mantiene el ductus abierto con PGE₁ porque la circulación sistémica depende de él.",
"par": 41
},
{
"n": 132,
"l": 2,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "¿Qué tipo de comunicación interventricular tiene la mayor probabilidad de cierre espontáneo?",
"o": [
"Muscular pequeña",
"Subarterial doblemente relacionada",
"De entrada (tipo canal AV)",
"Perimembranosa grande con desalineación"
],
"e": "Las CIV musculares pequeñas se cierran espontáneamente en una proporción alta durante los primeros años. Las de entrada y las subarteriales no se cierran solas.",
"par": 43
},
{
"n": 133,
"l": 1,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "¿Qué grupo de cardiopatías se asocia con más frecuencia a la microdeleción 22q11.2 (síndrome de DiGeorge)?",
"o": [
"Anomalías conotruncales: interrupción del arco tipo B, tronco arterioso y tetralogía de Fallot",
"Defecto septal auriculoventricular completo",
"Estenosis valvular pulmonar displásica",
"Estenosis aórtica supravalvular"
],
"e": "Las anomalías del desarrollo del tracto de salida (conotruncales) son típicas de 22q11.2. El canal AV se asocia a trisomía 21, la estenosis pulmonar displásica a Noonan y la supravalvular a Williams.",
"par": 44
},
{
"n": 134,
"l": 1,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "La cardiopatía más característica del síndrome de Noonan es:",
"o": [
"Estenosis valvular pulmonar con válvula displásica",
"Coartación aórtica",
"Comunicación interauricular tipo seno venoso",
"Transposición de grandes arterias"
],
"e": "Noonan se asocia a estenosis pulmonar displásica y a miocardiopatía hipertrófica. La coartación y la válvula aórtica bivalva son típicas del síndrome de Turner.",
"par": 46
},
{
"n": 135,
"l": 2,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "RN de término asintomático en quien aparece al tercer día un soplo holosistólico 2/6 en el borde esternal izquierdo bajo, con pulsos y SpO₂ normales. ¿Qué explica la aparición tardía?",
"o": [
"Una CIV pequeña restrictiva que se hace audible al descender la resistencia pulmonar",
"Un ductus arterioso que se cierra",
"Una estenosis pulmonar crítica",
"Una coartación que se descompensa"
],
"e": "Al bajar la RVP en los primeros días aumenta el gradiente entre los ventrículos y el flujo I→D por la CIV se vuelve audible.",
"par": 47
},
{
"n": 136,
"l": 3,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "Hijo de madre diabética con miocardiopatía hipertrófica septal y obstrucción del tracto de salida del VI. ¿Cuál es la evolución esperada?",
"o": [
"Regresión espontánea en semanas a pocos meses",
"Progresión a miocardiopatía dilatada en la mayoría",
"Necesidad de miectomía quirúrgica temprana",
"Persistencia de por vida con riesgo de muerte súbita"
],
"e": "La hipertrofia se debe al hiperinsulinismo fetal y se resuelve habitualmente en 2–6 meses. Mientras tanto se evitan inotrópicos y se usan volumen y, si hay obstrucción, betabloqueador.",
"par": 48
},
{
"n": 137,
"l": 1,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "¿Qué datos clínicos sugieren una PCA con cortocircuito significativo en el prematuro?",
"o": [
"Pulsos saltones, precordio hiperdinámico y presión diferencial amplia",
"Pulsos femorales ausentes",
"Cianosis diferencial con SpO₂ posductal baja",
"Bradicardia persistente"
],
"e": "El robo diastólico hacia la circulación pulmonar baja la presión diastólica y amplía la presión diferencial; puede haber soplo sistólico o continuo.",
"par": 51
},
{
"n": 138,
"l": 2,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "¿Cuál de los siguientes es un criterio ecocardiográfico de PCA hemodinámicamente significativa?",
"o": [
"Flujo diastólico ausente o reverso en la aorta descendente",
"Flujo ductal de D→I",
"Diámetro ductal de 0.8 mm",
"Velocidad ductal continua de 3 m/s"
],
"e": "El flujo diastólico reverso en la aorta descendente traduce robo sistémico. Otros criterios: diámetro ≥1.5 mm, AI/Ao >1.5 y flujo pulsátil no restrictivo.",
"par": 52
},
{
"n": 139,
"l": 2,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "Prematuro con PCA significativa en quien el ibuprofeno está contraindicado por trombocitopenia grave. Alternativa farmacológica:",
"o": [
"Paracetamol (acetaminofén) IV u oral",
"Indometacina a dosis altas",
"Digoxina",
"Furosemida como tratamiento de cierre"
],
"e": "El paracetamol inhibe la peroxidasa de la prostaglandina H sintasa y tiene eficacia similar al ibuprofeno con menos efectos renales y plaquetarios.",
"par": 53
},
{
"n": 140,
"l": 3,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "Respecto al cierre percutáneo del conducto arterioso con dispositivo en prematuros, es correcto que:",
"o": [
"Es una alternativa a la ligadura quirúrgica en prematuros a partir de ≈700 g y evita la toracotomía",
"Está contraindicado en todo prematuro menor de 2 kg",
"Requiere circulación extracorpórea",
"Se realiza solo después de los 6 meses de edad"
],
"e": "Los dispositivos diseñados para prematuros (aprobados desde ≈700 g) permiten el cierre transcatéter con menos complicaciones respiratorias que la ligadura.",
"par": 55
},
{
"n": 141,
"l": 4,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "Para prevenir el síndrome posligadura del ductus en prematuros extremos, ¿qué estrategia tiene sustento?",
"o": [
"Ecocardiograma ≈1 h después de la ligadura y milrinona profiláctica si el gasto del VI es bajo",
"Bolos de cristaloide de 40 mL/kg antes de la cirugía",
"Suspender toda inotropía 48 h antes",
"Administrar PGE₁ tras la ligadura"
],
"e": "El síndrome se debe al aumento brusco de poscarga con disminución de precarga del VI. La milrinona dirigida por un gasto ventricular izquierdo bajo (<200 mL/kg/min) reduce la inestabilidad hemodinámica.",
"par": 56
},
{
"n": 142,
"l": 1,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "¿Cuál es la enfermedad pulmonar que con mayor frecuencia se asocia a hipertensión pulmonar persistente en el RN de término?",
"o": [
"Síndrome de aspiración de meconio",
"Taquipnea transitoria leve",
"Atresia de coanas",
"Laringomalacia"
],
"e": "La HPPRN suele ser secundaria a enfermedad parenquimatosa (SAM, neumonía, SDR) o hipoplasia pulmonar (hernia diafragmática); también existe la forma idiopática.",
"par": 58
},
{
"n": 143,
"l": 2,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "RN de 39 semanas con hipoxemia grave y ecocardiograma con presión pulmonar suprasistémica. Observe las saturaciones. ¿Cómo interpreta la ausencia de diferencia pre-posductal?",
"o": [
"No descarta HPPRN: el cortocircuito D→I puede ser solo auricular o el ductus puede estar cerrado",
"Descarta hipertensión pulmonar",
"Indica que el cortocircuito es de I→D",
"Indica error del oxímetro"
],
"e": "La diferencia pre-posductal solo aparece si hay cortocircuito D→I ductal. Con cortocircuito por el foramen oval ambas saturaciones bajan por igual.",
"par": 59,
"c": 1,
"f": {
"k": "sat",
"pre": 86,
"post": 85
}
},
{
"n": 144,
"l": 2,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "¿Por qué el óxido nítrico inhalado debe retirarse gradualmente (p. ej., hasta 1 ppm antes de suspender)?",
"o": [
"Por el riesgo de hipertensión pulmonar de rebote al estar suprimida la producción endógena de NO",
"Porque produce metahemoglobinemia al suspenderlo",
"Porque su retiro brusco causa hipertensión sistémica",
"Porque se acumula en el tejido adiposo"
],
"e": "La exposición prolongada inhibe la NO sintasa endógena; la suspensión súbita puede causar vasoconstricción pulmonar y desaturación grave.",
"par": 60
},
{
"n": 145,
"l": 3,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "RN ventilado con presión media de la vía aérea de 12 cmH₂O, FiO₂ 0.6 y PaO₂ preductal de 40 mmHg. ¿Índice de oxigenación e interpretación?",
"o": [
"18; hipoxemia moderada",
"2; hipoxemia leve",
"0.18; normal",
"30; hipoxemia grave"
],
"e": "IO = (PMVA × FiO₂ × 100) / PaO₂ = (12 × 0.6 × 100) / 40 = 18. En general, 15–25 se considera moderado, >25 grave (indicación de iNO) y >40 sostenido, criterio de ECMO.",
"par": 61,
"c": 1
},
{
"n": 146,
"l": 3,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "RN con HPPRN e hipotensión sistémica (PAM 32 mmHg). Observe el Doppler color del ductus. ¿Qué medida hemodinámica ayuda a disminuir este cortocircuito?",
"o": [
"Elevar la presión sistémica (volumen si hay hipovolemia y vasopresor como noradrenalina o vasopresina)",
"Administrar nitroprusiato para bajar la presión sistémica",
"Iniciar PGE₁ para cerrar el ductus",
"Hiperventilar hasta PaCO₂ de 20 mmHg"
],
"e": "El cortocircuito D→I depende del gradiente entre la presión pulmonar y la sistémica. Sostener una presión sistémica adecuada reduce el cortocircuito y mejora la oxigenación posductal.",
"par": 63,
"c": 1,
"f": {
"k": "echo",
"s": "pdarl",
"a": 1
}
},
{
"n": 147,
"l": 4,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "En un RN con HPPRN, disfunción grave del VI y cortocircuito auricular de izquierda a derecha, ¿por qué el óxido nítrico inhalado puede empeorar el cuadro?",
"o": [
"Aumenta el flujo pulmonar y el retorno a la AI, lo que eleva la presión venosa pulmonar y puede causar edema pulmonar",
"Produce vasoconstricción coronaria",
"Aumenta la poscarga del VD",
"Disminuye la precarga del VD hasta producir choque"
],
"e": "Cuando el VI no tolera el volumen, el aumento del retorno venoso pulmonar inducido por iNO eleva la presión de la AI. Primero se mejora la función del VI (inodilatador) y se mantiene el ductus como «válvula de escape».",
"par": 64,
"c": 1
},
{
"n": 148,
"l": 4,
"t": "Hipertensión pulmonar persistente",
"tt": "Hipertensión pulmonar persistente",
"s": "Respecto al óxido nítrico inhalado en la hernia diafragmática congénita con hipertensión pulmonar, es correcto que:",
"o": [
"No ha demostrado reducir la mortalidad ni la necesidad de ECMO; se usa de forma selectiva cuando la función del VI es adecuada",
"Es el tratamiento de primera elección con eficacia probada",
"Está contraindicado en todos los casos",
"Debe iniciarse en la sala de partos a 80 ppm"
],
"e": "En la HDC la respuesta al iNO es inconstante; la disfunción del VI y la hipoplasia vascular limitan su efecto. Se emplea como prueba terapéutica con ecocardiograma.",
"par": 65,
"c": 1
},
{
"n": 149,
"l": 2,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Antes de la adenosina, en un neonato con TSV hemodinámicamente estable, la maniobra vagal recomendada es:",
"o": [
"Aplicar en la cara una bolsa con agua helada durante 10–15 s sin ocluir la vía aérea",
"Presionar los globos oculares",
"Masaje del seno carotídeo bilateral",
"Maniobra de Valsalva con soplido"
],
"e": "El reflejo de inmersión es eficaz en neonatos. La compresión ocular está contraindicada por riesgo de lesión retiniana.",
"par": 68
},
{
"n": 150,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "RN de 1 día con la arritmia que muestra el trazo, convertida con éxito a ritmo sinusal por cardioversión sincronizada. ¿Cuál es el pronóstico habitual?",
"o": [
"Rara vez recurre y en general no requiere tratamiento antiarrítmico crónico",
"Recurre en casi todos los casos y requiere ablación",
"Evoluciona a fibrilación auricular crónica",
"Se asocia de forma constante a cardiopatía estructural grave"
],
"e": "El flutter auricular neonatal suele presentarse en corazones estructuralmente normales y, una vez revertido, la recurrencia es poco frecuente.",
"par": 69,
"c": 1,
"f": {
"k": "ecg",
"s": "flutter"
}
},
{
"n": 151,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Observe el video del monitor de un RN con taquicardia de QRS estrecho tratada con adenosina. ¿Cuál es el mecanismo más probable de la taquicardia inicial?",
"o": [
"Reentrada auriculoventricular ortodrómica por una vía accesoria",
"Taquicardia sinusal por fiebre",
"Taquicardia ventricular",
"Fibrilación auricular"
],
"e": "Tras la adenosina aparece preexcitación (PR corto y onda delta): existe una vía accesoria. En la TSV ortodrómica el impulso baja por el nodo AV (QRS estrecho) y sube por la vía.",
"par": 71,
"c": 1,
"f": {
"k": "mon"
}
},
{
"n": 152,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "RN con el trazo que se muestra (QT muy prolongado con bloqueo AV 2:1 funcional). Además de corregir electrolitos y evitar fármacos que prolongan el QT, ¿tratamiento de primera línea?",
"o": [
"Betabloqueador (propranolol) y valorar marcapasos",
"Digoxina",
"Adenosina",
"Flecainida"
],
"e": "El QT largo congénito se trata con betabloqueador; el bloqueo 2:1 por refractariedad ventricular marca alto riesgo y puede requerir marcapasos.",
"par": 73,
"c": 1,
"f": {
"k": "ecg",
"s": "lqt"
}
},
{
"n": 153,
"l": 4,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "Neonato con la taquicardia de QRS ancho que se observa, con disociación AV, ahora con presión arterial y perfusión normales. ¿Qué fármaco está contraindicado?",
"o": [
"Verapamilo",
"Amiodarona",
"Lidocaína",
"Procainamida"
],
"e": "El verapamilo puede causar colapso cardiovascular y asistolia en lactantes pequeños. En la taquicardia ventricular estable se consultan amiodarona, procainamida o lidocaína con cardioversión disponible.",
"par": 75,
"c": 1,
"f": {
"k": "ecg",
"s": "vt"
}
},
{
"n": 154,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "RN de 4 días con FC de 120 lpm (RR 0.50 s) y QT medido de 0.24 s. ¿QTc de Bazett e interpretación?",
"o": [
"≈0.34 s, normal",
"≈0.48 s, prolongado",
"≈0.24 s, corto",
"≈0.60 s, muy prolongado"
],
"e": "QTc = QT/√RR = 0.24/√0.50 = 0.24/0.707 ≈ 0.34 s. En el neonato se considera prolongado un QTc >0.45–0.46 s.",
"par": 77,
"c": 1
},
{
"n": 155,
"l": 2,
"t": "Arritmias y electrocardiograma",
"tt": "Arritmias y electrocardiograma",
"s": "¿Cuál de las siguientes alteraciones electrolíticas prolonga el intervalo QT?",
"o": [
"Hipocalcemia",
"Hipercalcemia",
"Hipernatremia",
"Hipercloremia"
],
"e": "La hipocalcemia alarga el segmento ST y el QT. La hipopotasemia y la hipomagnesemia también lo prolongan; la hipercalcemia lo acorta.",
"par": 78
},
{
"n": 156,
"l": 3,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "¿Dónde debe quedar la punta de un catéter central de inserción periférica colocado en un miembro superior para reducir el riesgo de taponamiento?",
"o": [
"En la vena cava superior, fuera de la silueta cardiaca",
"Dentro de la aurícula derecha",
"En el ventrículo derecho",
"En la vena subclavia, a la mitad de su trayecto"
],
"e": "La punta intracardiaca puede erosionar la pared y producir derrame pericárdico con taponamiento. Se recomienda verificar la posición con imagen y reubicarla si migra.",
"par": 79
},
{
"n": 157,
"l": 4,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "Neonato con ventrículo único y mezcla completa: SaO₂ 80 %, saturación de la vena cava superior 50 % y saturación venosa pulmonar 98 %. ¿Qp/Qs aproximado?",
"o": [
"≈1.7",
"≈0.6",
"≈3.0",
"≈1.0"
],
"e": "Qp/Qs = (SaO₂ − SvO₂)/(SvpO₂ − SapO₂). Con mezcla completa la saturación de la arteria pulmonar es igual a la aórtica: (80 − 50)/(98 − 80) = 30/18 ≈ 1.7.",
"par": 80,
"c": 1
},
{
"n": 158,
"l": 1,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "En las primeras 72 h de vida, una regla práctica para la presión arterial media mínima aceptable en el prematuro es:",
"o": [
"PAM en mmHg ≈ edad gestacional en semanas",
"PAM ≥60 mmHg en todos",
"PAM ≈ peso en gramos / 10",
"PAM ≥ frecuencia cardiaca / 2"
],
"e": "Es una aproximación clínica; la evaluación debe integrar perfusión, lactato, diuresis y, si es posible, ecocardiograma funcional.",
"par": 81
},
{
"n": 159,
"l": 1,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "En un hospital sin ecocardiograma, ¿cuál es el abordaje inicial de un RN con soplo y sospecha de cardiopatía?",
"o": [
"Oximetría pre y posductal, presión arterial en las cuatro extremidades, radiografía de tórax y ECG",
"Esperar a que el soplo desaparezca",
"Iniciar digoxina empírica",
"Solicitar solo biometría hemática"
],
"e": "Estos estudios accesibles orientan a lesiones ductodependientes, cortocircuitos o arritmias y definen la urgencia del traslado.",
"par": 83
},
{
"n": 160,
"l": 1,
"t": "Cortocircuitos y síndromes",
"tt": "Cortocircuitos y síndromes",
"s": "La comunicación interauricular tipo ostium primum forma parte de:",
"o": [
"El defecto septal auriculoventricular (canal AV parcial)",
"La anomalía de Ebstein",
"La conexión anómala parcial de venas pulmonares",
"La tetralogía de Fallot"
],
"e": "La CIA ostium primum se acompaña de hendidura de la valva anterior mitral; se asocia a síndrome de Down. La CIA seno venoso se asocia a drenaje anómalo parcial de venas pulmonares.",
"par": 84
},
{
"n": 161,
"l": 1,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "En el RN en choque con sospecha de lesión obstructiva izquierda ductodependiente, mientras se inicia la PGE₁, ¿qué debe evitarse?",
"o": [
"Oxígeno a concentraciones altas e hiperventilación sin indicación",
"Acceso vascular umbilical",
"Corrección de la hipoglucemia",
"Bolo cauteloso de volumen"
],
"e": "El oxígeno y la hipocapnia bajan la RVP y desvían flujo hacia los pulmones a expensas de la circulación sistémica; también favorecen el cierre ductal.",
"par": 85
},
{
"n": 162,
"l": 1,
"t": "Conducto arterioso en el prematuro",
"tt": "Conducto arterioso en el prematuro",
"s": "Efecto adverso renal más frecuente del ibuprofeno usado para el cierre de la PCA:",
"o": [
"Oliguria con disminución transitoria de la filtración glomerular",
"Nefrocalcinosis",
"Síndrome nefrótico",
"Necrosis cortical irreversible"
],
"e": "La inhibición de prostaglandinas reduce el flujo renal; la oliguria suele ser transitoria. Se vigilan diuresis y creatinina.",
"par": 87
},
{
"n": 163,
"l": 2,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "Tratamiento transplacentario de primera línea de la taquicardia supraventricular fetal sostenida SIN hidropesía:",
"o": [
"Digoxina administrada a la madre, con flecainida o sotalol como alternativas",
"Adenosina por cordocentesis como única medida",
"Interrupción inmediata del embarazo en cualquier edad gestacional",
"Observación sin tratamiento"
],
"e": "Sin hidropesía, la digoxina materna tiene buena transferencia placentaria. Con hidropesía su paso disminuye y se prefieren flecainida o sotalol.",
"par": 88
},
{
"n": 164,
"l": 2,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Lesiones ductodependientes y PGE₁",
"s": "En un lactante en choque, ¿qué hallazgo de la radiografía de tórax orienta a causa cardiaca más que a sepsis?",
"o": [
"Cardiomegalia con congestión pulmonar",
"Campos pulmonares normales",
"Neumatosis intestinal",
"Hiperinsuflación sin cardiomegalia"
],
"e": "La cardiomegalia, la congestión y la hepatomegalia sugieren insuficiencia cardiaca (miocarditis, lesiones obstructivas izquierdas, taquiarritmias).",
"par": 89
},
{
"n": 165,
"l": 3,
"t": "Hemodinamia y miocardio",
"tt": "Hemodinamia y miocardio",
"s": "RN con insuficiencia cardiaca de gasto alto. ¿Qué hallazgo de la exploración sugiere una fístula arteriovenosa cerebral (malformación de la vena de Galeno)?",
"o": [
"Soplo continuo audible sobre el cráneo o la fontanela",
"Pulsos femorales ausentes",
"Soplo holosistólico apical",
"Cianosis diferencial"
],
"e": "La auscultación craneal es parte de la exploración del RN con falla cardiaca de gasto alto; el Doppler muestra flujo diastólico reverso en la aorta descendente.",
"par": 90
},
{
"n": 166,
"l": 2,
"t": "Tamiz y abordaje de la cianosis",
"tt": "Pulse oximetry screening",
"s": "A term newborn at 28 hours of life has SpO₂ 96 % in the right hand and 95 % in the foot. What is the result of the pulse oximetry screen?",
"o": [
"Pass: SpO₂ ≥95 % in either extremity with a difference ≤3 %",
"Fail: immediate echocardiogram",
"Repeat in 1 hour",
"Repeat three times before deciding"
],
"e": "Under the 2020 AAP algorithm the screen is passed when SpO₂ is ≥95 % in the right hand or foot and the difference is ≤3 %. A pass does not exclude all heart disease.",
"par": 91,
"en": 1,
"c": 1
},
{
"n": 167,
"l": 2,
"t": "Cortocircuitos y síndromes",
"tt": "Left-to-right shunts",
"s": "A 6-week-old with a large VSD has tachypnea, sweating with feeds and poor weight gain. What is the first-line medical therapy?",
"o": [
"A loop diuretic (furosemide) plus higher-calorie feeds",
"Propranolol",
"Prostaglandin E₁",
"Indomethacin"
],
"e": "Diuretics relieve pulmonary congestion; caloric fortification addresses increased energy expenditure. Persistent failure to thrive or pulmonary hypertension prompts surgical closure.",
"par": 92,
"en": 1,
"c": 1
},
{
"n": 168,
"l": 3,
"t": "Lesiones ductodependientes y PGE₁",
"tt": "Duct-dependent lesions",
"s": "A 2.8-kg neonate with critical coarctation was started on PGE₁ at 0.1 mcg/kg/min. Twelve hours later femoral pulses are strong and lactate is normal. What adjustment is appropriate?",
"o": [
"Reduce PGE₁ to the lowest effective dose (about 0.01–0.03 mcg/kg/min)",
"Stop PGE₁ entirely",
"Increase PGE₁ to 0.3 mcg/kg/min",
"Switch to indomethacin"
],
"e": "Once the ductus is open, lower doses maintain patency with fewer adverse effects such as apnea, fever and hypotension.",
"par": 93,
"en": 1,
"c": 1
},
{
"n": 169,
"l": 3,
"t": "Hipertensión pulmonar persistente",
"tt": "Persistent pulmonary hypertension",
"s": "A term infant with PPHN has an oxygenation index of 28 despite optimized ventilation and surfactant. Blood pressure is normal and the echocardiogram shows normal left ventricular function. What is the next step?",
"o": [
"Start inhaled nitric oxide at 20 ppm",
"Start ECMO immediately",
"Give a bolus of sodium bicarbonate to reach pH 7.6",
"Begin oral sildenafil as the only therapy"
],
"e": "Inhaled NO is indicated for term and late-preterm infants with hypoxemic respiratory failure (OI >25) once lung recruitment is optimized. ECMO is considered when OI stays >40.",
"par": 94,
"en": 1,
"c": 1
},
{
"n": 170,
"l": 3,
"t": "Arritmias y electrocardiograma",
"tt": "Arrhythmias",
"s": "A 2-week-old infant with recurrent SVT is started on oral propranolol. Which adverse effect should parents be taught to recognize?",
"o": [
"Hypoglycemia, especially with poor feeding or illness",
"Hyperkalemia",
"Gingival hyperplasia",
"Hirsutism"
],
"e": "Beta-blockers blunt the counter-regulatory response to hypoglycemia; infants should feed regularly. Bradycardia and bronchospasm are other concerns.",
"par": 95,
"en": 1,
"c": 1
},
{
"n": 171,
"l": 3,
"t": "Hemodinamia y miocardio",
"tt": "Cardiomyopathy",
"s": "In an infant of a diabetic mother with hypertrophic cardiomyopathy, which echocardiographic finding defines dynamic left ventricular outflow tract obstruction?",
"o": [
"Systolic anterior motion of the mitral valve with a late-peaking LVOT gradient",
"A restrictive atrial septum",
"Reversed flow in the ductus arteriosus",
"A dilated, poorly contracting left ventricle"
],
"e": "Septal hypertrophy and SAM produce a dynamic, dagger-shaped late-peaking gradient that worsens with inotropes, tachycardia and hypovolemia.",
"par": 96,
"en": 1,
"c": 1
},
{
"n": 172,
"l": 4,
"t": "Obstrucción del corazón izquierdo",
"tt": "Single-ventricle physiology",
"s": "A newborn with HLHS on PGE₁ has SpO₂ 65–70 % on FiO₂ 0.5, PaCO₂ 38 mmHg and a rising lactate (4.5 mmol/L). Echo shows a restrictive atrial septum with high-velocity flow. What is the best management?",
"o": [
"Urgent atrial septostomy or stent to decompress the left atrium",
"Increase FiO₂ to 1.0 and wait",
"Hyperventilate to PaCO₂ 25 mmHg",
"Stop PGE₁"
],
"e": "A restrictive septum causes pulmonary venous hypertension and severe hypoxemia that oxygen cannot fix. Decompression of the left atrium is the life-saving intervention.",
"par": 97,
"en": 1,
"c": 1
},
{
"n": 173,
"l": 4,
"t": "Arritmias y electrocardiograma",
"tt": "Postoperative arrhythmias",
"s": "After surgery for a ventricular septal defect, a neonate develops complete heart block with a ventricular rate of 55 bpm and low blood pressure. What is the initial management?",
"o": [
"Temporary epicardial pacing; a permanent pacemaker if block persists beyond about 7–10 days",
"Adenosine",
"Digoxin",
"Synchronized cardioversion"
],
"e": "Postoperative AV block may recover within days; temporary wires bridge the period. Persistent block beyond 7–10 days is an indication for permanent pacing.",
"par": 98,
"en": 1,
"c": 1
},
{
"n": 174,
"l": 4,
"t": "Hemodinamia y miocardio",
"tt": "Metabolic cardiomyopathy",
"s": "A 2-month-old with hypotonia and cardiomegaly is suspected of having infantile Pompe disease. Which ECG finding is typical?",
"o": [
"A short PR interval with very large QRS voltages",
"A prolonged PR with low voltages",
"Delta waves with a long PR",
"A normal ECG in most cases"
],
"e": "Glycogen accumulation in the conduction system and myocardium produces a short PR and giant QRS complexes. Early enzyme replacement improves survival.",
"par": 99,
"en": 1,
"c": 1
},
{
"n": 175,
"l": 4,
"t": "Arritmias y electrocardiograma",
"tt": "Congenital heart block",
"s": "A pregnant woman with anti-Ro/SSA antibodies had a previous child with congenital heart block. What is recommended in this pregnancy?",
"o": [
"Serial fetal echocardiography of the mechanical PR interval from about 16 to 26 weeks, and consider hydroxychloroquine to reduce recurrence",
"No surveillance until delivery",
"Routine delivery at 28 weeks",
"Immediate fetal pacemaker implantation"
],
"e": "Recurrence risk is ≈15–20 %. Weekly or biweekly monitoring detects first-degree block early; hydroxychloroquine lowered recurrence in a prospective study.",
"par": 100,
"en": 1,
"c": 1
}
],
"temas": {
"Circulación fetal y transición": {
"foco": "la fisiología de la circulación fetal, los cortocircuitos fetales, la transición al nacer y los objetivos de SpO₂ en la reanimación",
"lecturas": [
"Hooper SB, Te Pas AB, Lang J, et al. Cardiovascular transition at birth: a physiological sequence. Pediatr Res. 2015;77:608–614.",
"Rudolph AM. Congenital Diseases of the Heart: Clinical-Physiological Considerations, 3.ª ed. Wiley-Blackwell; 2009 — capítulos de circulación fetal y cambios al nacer.",
"Weiner GM (ed.). Textbook of Neonatal Resuscitation (NRP), 8.ª ed. AAP; 2021 — fisiología de la transición y objetivos de SpO₂."
]
},
"Tamiz y abordaje de la cianosis": {
"foco": "el algoritmo del tamiz con oximetría de pulso, la prueba de hiperoxia y el diagnóstico diferencial de la cianosis (incluida la metahemoglobinemia)",
"lecturas": [
"Martin GR, Ewer AK, Gaviglio A, et al. Updated strategies for pulse oximetry screening for critical congenital heart disease. Pediatrics. 2020;146(1):e20191650.",
"Kemper AR, Mahle WT, Martin GR, et al. Strategies for implementing screening for critical congenital heart disease. Pediatrics. 2011;128(5):e1259–e1267.",
"Park MK, Salamat M. Park's Pediatric Cardiology for Practitioners, 7.ª ed. Elsevier; 2020 — abordaje del recién nacido cianótico."
]
},
"Lesiones ductodependientes y PGE₁": {
"foco": "la identificación de lesiones con flujo pulmonar o sistémico ductodependiente y el uso seguro de la PGE₁ (dosis, apnea, contraindicaciones)",
"lecturas": [
"Park MK, Salamat M. Park's Pediatric Cardiology for Practitioners, 7.ª ed. Elsevier; 2020 — cardiopatías ductodependientes y manejo neonatal inicial.",
"Allen HD, et al. Moss & Adams' Heart Disease in Infants, Children, and Adolescents, 10.ª ed. Wolters Kluwer; 2021 — capítulo de cuidados del neonato con cardiopatía crítica.",
"Formulario institucional / Neofax vigente: alprostadil (dosis, titulación y efectos adversos)."
]
},
"Cardiopatías cianógenas": {
"foco": "la fisiopatología, la imagen y el manejo inicial de TGA, tetralogía de Fallot, CATVP, anomalía de Ebstein, atresia tricuspídea y atresia pulmonar",
"lecturas": [
"Park MK, Salamat M. Park's Pediatric Cardiology for Practitioners, 7.ª ed. Elsevier; 2020 — capítulo de cardiopatías congénitas cianógenas.",
"Allen HD, et al. Moss & Adams' Heart Disease in Infants, Children, and Adolescents, 10.ª ed. Wolters Kluwer; 2021 — capítulos de TGA, tetralogía de Fallot, CATVP y anomalía de Ebstein.",
"Radiopaedia (radiopaedia.org): casos de «egg on a string», corazón en bota, «snowman» y Ebstein para práctica de imagen."
]
},
"Obstrucción del corazón izquierdo": {
"foco": "el reconocimiento y estabilización de coartación, interrupción del arco, estenosis aórtica crítica y SVIH, incluido el balance Qp/Qs en ventrículo único",
"lecturas": [
"Park MK, Salamat M. Park's Pediatric Cardiology for Practitioners, 7.ª ed. Elsevier; 2020 — lesiones obstructivas izquierdas.",
"Allen HD, et al. Moss & Adams' Heart Disease in Infants, Children, and Adolescents, 10.ª ed. Wolters Kluwer; 2021 — capítulos de coartación, interrupción del arco y síndrome de ventrículo izquierdo hipoplásico.",
"Topjian AA, Raymond TT, Atkins D, et al. Part 4: Pediatric Basic and Advanced Life Support. 2020 AHA Guidelines. Circulation. 2020;142(suppl 2):S469–S523 — apartado de ventrículo único."
]
},
"Cortocircuitos y síndromes": {
"foco": "los cortocircuitos de izquierda a derecha, su cronología clínica y las cardiopatías asociadas a síndromes genéticos y a hijo de madre diabética",
"lecturas": [
"Park MK, Salamat M. Park's Pediatric Cardiology for Practitioners, 7.ª ed. Elsevier; 2020 — lesiones con cortocircuito de izquierda a derecha y cardiopatía en síndromes genéticos.",
"Allen HD, et al. Moss & Adams' Heart Disease in Infants, Children, and Adolescents, 10.ª ed. Wolters Kluwer; 2021 — CIV, CIA y defecto septal AV.",
"Shah MJ, Silka MJ, Silva JNA, et al. 2021 PACES expert consensus statement on cardiovascular implantable electronic devices in pediatric patients. Heart Rhythm. 2021;18:1888–1924 — bloqueo AV congénito."
]
},
"Conducto arterioso en el prematuro": {
"foco": "la evaluación hemodinámica del ductus en el prematuro, sus criterios ecocardiográficos, contraindicaciones farmacológicas y la evidencia actual (BeNeDuctus, Baby-OSCAR)",
"lecturas": [
"Hamrick SEG, Sallmon H, Rose AT, et al. Patent ductus arteriosus of the preterm infant. Pediatrics. 2020;146(5):e20201209.",
"Hundscheid T, Onland W, Kooi EMW, et al. Expectant management or early ibuprofen for patent ductus arteriosus. N Engl J Med. 2023;388:980–990.",
"Gupta S, Subhedar NV, Bell JL, et al. Trial of selective early treatment of patent ductus arteriosus with ibuprofen. N Engl J Med. 2024;390:314–325.",
"Kluckow M, Evans N. Low superior vena cava flow and intraventricular haemorrhage in preterm infants. Arch Dis Child Fetal Neonatal Ed. 2000;82:F188–F194."
]
},
"Hipertensión pulmonar persistente": {
"foco": "el diagnóstico de HPPRN (oximetría pre/posductal, índice de oxigenación, eco y Doppler), el uso de iNO y el manejo según el fenotipo (disfunción del VI, HDC)",
"lecturas": [
"Abman SH, Hansmann G, Archer SL, et al. Pediatric pulmonary hypertension: guidelines from the AHA and ATS. Circulation. 2015;132:2037–2099.",
"Lakshminrusimha S, Keszler M. Persistent pulmonary hypertension of the newborn. NeoReviews. 2015;16(12):e680–e692.",
"de Boode WP, Singh Y, Gupta S, et al. Recommendations for neonatologist performed echocardiography in Europe. Pediatr Res. 2016;80:465–471."
]
},
"Arritmias y electrocardiograma": {
"foco": "la lectura del ECG neonatal y el manejo de TSV, flutter, WPW, QT largo, bloqueos AV, taquicardia ventricular y alteraciones electrolíticas",
"lecturas": [
"Brugada J, Blom N, Sarquella-Brugada G, et al. Pharmacological and non-pharmacological therapy for arrhythmias in the pediatric population: EHRA and AEPC-Arrhythmia Working Group joint consensus statement. Europace. 2013;15:1337–1382.",
"Shah MJ, Silka MJ, Silva JNA, et al. 2021 PACES expert consensus statement on cardiovascular implantable electronic devices in pediatric patients. Heart Rhythm. 2021;18:1888–1924.",
"Topjian AA, Raymond TT, Atkins D, et al. Part 4: Pediatric Basic and Advanced Life Support. 2020 AHA Guidelines. Circulation. 2020;142(suppl 2):S469–S523 — taquiarritmias.",
"LITFL (litfl.com): «Paediatric ECG stepwise approach» y biblioteca de ECG para práctica."
]
},
"Hemodinamia y miocardio": {
"foco": "los cálculos hemodinámicos (Qp/Qs), la exploración cardiovascular, el taponamiento, las miocardiopatías (hijo de madre diabética, Pompe) y el gasto alto",
"lecturas": [
"Park MK, Salamat M. Park's Pediatric Cardiology for Practitioners, 7.ª ed. Elsevier; 2020 — exploración cardiovascular, soplos y miocardiopatías.",
"Kishnani PS, Steiner RD, Bali D, et al. Pompe disease diagnosis and management guideline. Genet Med. 2006;8:267–288.",
"Allen HD, et al. Moss & Adams' Heart Disease in Infants, Children, and Adolescents, 10.ª ed. Wolters Kluwer; 2021 — fisiología hemodinámica y miocardiopatías del recién nacido."
]
}
},
"formas": {
"A": [
1,
2,
3,
4,
5,
6,
7,
8,
9,
10,
11,
12,
13,
14,
15,
16,
17,
18,
19,
20,
21,
22,
23,
24,
25,
26,
27,
28,
29,
30,
31,
32,
33,
34,
35,
36,
37,
38,
39,
40,
41,
42,
43,
44,
45,
46,
47,
48,
49,
50,
51,
52,
53,
54,
55,
56,
57,
58,
59,
60,
61,
62,
63,
64,
65,
66,
67,
68,
69,
70,
71,
72,
73,
74,
75,
76,
77,
78,
79,
80,
81,
82,
83,
84,
85,
86,
87,
88,
89,
90,
91,
92,
93,
94,
95,
96,
97,
98,
99,
100
],
"B": [
101,
102,
103,
104,
105,
106,
107,
108,
109,
10,
110,
111,
13,
112,
113,
114,
115,
116,
117,
118,
21,
22,
23,
119,
25,
120,
121,
122,
29,
123,
31,
32,
124,
125,
126,
36,
127,
128,
129,
130,
131,
42,
132,
133,
45,
134,
135,
136,
49,
50,
137,
138,
139,
54,
140,
141,
57,
142,
143,
144,
145,
62,
146,
147,
148,
66,
67,
149,
150,
70,
151,
72,
152,
74,
153,
76,
154,
155,
156,
157,
158,
82,
159,
160,
161,
86,
162,
163,
164,
165,
166,
167,
168,
169,
170,
171,
172,
173,
174,
175
]
}
},
"resp": {
"id": "resp",
"nombre": "Respiratorio Neonatal",
"corto": "Resp",
"descripcion": "100 reactivos de neumología neonatal por examen: SDR y surfactante, ventilación, fugas aéreas, apnea, DBP, malformaciones y reanimación, con radiografías, ecografía pulmonar, curvas del ventilador y gasometrías, en cuatro niveles de complejidad.",
"minimo": 60,
"diasReintento": 14,
"estudios": "Interpretación de estudios (Rx, ecografía, ventilador, gasometría)",
"estudiosObs": "radiografía, ecografía pulmonar, curvas del ventilador, gasometrías y monitor",
"items": [
{
"n": 1,
"l": 1,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "¿En qué fase del desarrollo pulmonar aparecen la vascularización capilar del parénquima y la primera barrera aire-sangre que hace posible la viabilidad extrauterina?",
"o": [
"Canalicular (≈16–26 semanas)",
"Seudoglandular (≈5–17 semanas)",
"Embrionaria (≈3–7 semanas)",
"Alveolar (≈36 semanas a la infancia)"
],
"e": "En la fase canalicular se diferencian los neumocitos tipo I y II y los capilares se aproximan al epitelio, lo que permite el intercambio gaseoso; por eso marca el límite de la viabilidad (22–24 semanas). La fase sacular (24–38 semanas) amplía los espacios aéreos y la alveolar continúa después del nacimiento."
},
{
"n": 2,
"l": 1,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "El fosfolípido más abundante del surfactante pulmonar y principal responsable de disminuir la tensión superficial es:",
"o": [
"Dipalmitoilfosfatidilcolina (fosfatidilcolina saturada)",
"Fosfatidilglicerol",
"Esfingomielina",
"Colesterol"
],
"e": "La dipalmitoilfosfatidilcolina constituye cerca de la mitad del surfactante; la sintetizan los neumocitos tipo II y se almacena en los cuerpos lamelares. El fosfatidilglicerol aparece tarde y es marcador de madurez, pero no es el componente principal."
},
{
"n": 3,
"l": 1,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "El quejido espiratorio del recién nacido con dificultad respiratoria se produce por:",
"o": [
"Espiración contra una glotis parcialmente cerrada para mantener la capacidad residual funcional",
"Obstrucción de la vía aérea superior por secreciones",
"Broncoespasmo difuso",
"Movilización de líquido pulmonar hacia el intersticio"
],
"e": "El cierre glótico parcial en la espiración genera una presión positiva al final de la espiración «intrínseca» que evita el colapso alveolar; es un mecanismo compensador que indica pérdida de volumen pulmonar."
},
{
"n": 4,
"l": 2,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "¿Qué enunciado define correctamente la constante de tiempo del sistema respiratorio?",
"o": [
"Es el producto de la distensibilidad por la resistencia; en 3 constantes de tiempo se equilibra ≈95 % del volumen",
"Es el cociente de la resistencia entre la distensibilidad; en 1 constante se equilibra el 100 %",
"Es el producto de la frecuencia respiratoria por el volumen corriente",
"Es el tiempo que tarda en eliminarse el 50 % del CO₂ alveolar"
],
"e": "Constante de tiempo = C × R. Tras 1 constante se alcanza ≈63 % del cambio de volumen, tras 3 ≈95 % y tras 5 ≈99 %. Sirve para elegir tiempos inspiratorio y espiratorio que eviten volúmenes incompletos o atrapamiento."
},
{
"n": 5,
"l": 2,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "El principal mecanismo de eliminación del líquido pulmonar fetal durante la transición al nacer es:",
"o": [
"Reabsorción activa de sodio por canales epiteliales (ENaC) estimulada por catecolaminas y glucocorticoides del trabajo de parto",
"Compresión torácica en el canal del parto",
"Drenaje linfático pasivo como única vía",
"Secreción activa de cloro hacia la luz alveolar"
],
"e": "Durante el trabajo de parto el epitelio cambia de secretar cloro a reabsorber sodio por los ENaC; el agua sigue al sodio hacia el intersticio y se elimina por linfáticos y capilares. La compresión vaginal contribuye poco. Por eso la cesárea sin trabajo de parto predispone a taquipnea transitoria."
},
{
"n": 6,
"l": 3,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "En un prematuro con predominio de hemoglobina fetal, ¿cuál de los siguientes enunciados es correcto?",
"o": [
"Una misma SpO₂ corresponde a una PaO₂ menor que en el adulto, porque la curva de disociación está desplazada a la izquierda (P50 ≈19 mmHg)",
"La curva está desplazada a la derecha y libera más oxígeno a los tejidos",
"La HbF une con más avidez el 2,3-DPG que la hemoglobina del adulto",
"Una SpO₂ de 100 % garantiza una PaO₂ dentro de rango normal"
],
"e": "La HbF une menos 2,3-DPG y tiene mayor afinidad por el O₂; su P50 es ≈19 mmHg frente a ≈27 mmHg del adulto. Además, por encima de ≈95 % de SpO₂ la curva es plana: una saturación de 100 % puede ocultar una hiperoxia importante."
},
{
"n": 7,
"l": 4,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "RN de 39 semanas, sin factores de riesgo, con dificultad respiratoria progresiva desde el nacimiento y radiografía con patrón granular difuso similar al del SDR. Mejora de forma transitoria tras surfactante exógeno y recae en pocas horas; requiere ventilación con FiO₂ alta durante semanas. ¿Diagnóstico más probable?",
"o": [
"Trastorno genético del metabolismo del surfactante (p. ej., deficiencia de proteína B o de ABCA3)",
"Taquipnea transitoria del recién nacido",
"Neumonía congénita por estreptococo del grupo B",
"Hipertensión pulmonar persistente idiopática"
],
"e": "El SDR grave en un RN de término, con respuesta transitoria al surfactante, sugiere deficiencia de SP-B (habitualmente letal sin trasplante) o mutaciones de ABCA3; el diagnóstico es genético. La displasia alveolocapilar también es refractaria, pero se presenta como hipertensión pulmonar con radiografía casi normal.",
"c": 1
},
{
"n": 8,
"l": 4,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "Prematuro con SDR: distensibilidad 0.5 mL/cmH₂O y resistencia 100 cmH₂O/L/s. ¿Cuál es su constante de tiempo y el tiempo inspiratorio mínimo para alcanzar ≈95 % del llenado?",
"o": [
"0.05 s; ≈0.15 s",
"0.5 s; ≈1.5 s",
"0.005 s; ≈0.015 s",
"5 s; ≈15 s"
],
"e": "C = 0.5 mL/cmH₂O = 0.0005 L/cmH₂O. τ = C × R = 0.0005 × 100 = 0.05 s; 3τ = 0.15 s. Por eso en el SDR (pulmón rígido, τ corta) bastan tiempos inspiratorios cortos (0.25–0.35 s); prolongarlos solo aumenta el riesgo de fuga aérea.",
"c": 1
},
{
"n": 9,
"l": 1,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Prematuro de 29 semanas con quejido, aleteo y retracciones desde el nacimiento. Observe la radiografía. ¿Diagnóstico más probable?",
"o": [
"Síndrome de dificultad respiratoria (enfermedad de membrana hialina)",
"Taquipnea transitoria del recién nacido",
"Síndrome de aspiración de meconio",
"Neumotórax"
],
"e": "Patrón reticulogranular fino y homogéneo («vidrio esmerilado»), broncograma aéreo que se extiende a la periferia y volúmenes pulmonares bajos: imagen típica de deficiencia de surfactante.",
"c": 1,
"f": {
"k": "rx",
"s": "rds"
}
},
{
"n": 10,
"l": 1,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Esquema de esteroides prenatales recomendado para inducir madurez pulmonar:",
"o": [
"Betametasona 12 mg IM cada 24 h, 2 dosis",
"Betametasona 6 mg IM cada 24 h, 2 dosis",
"Dexametasona 12 mg IV en dosis única",
"Hidrocortisona 100 mg IV cada 8 h por 3 días"
],
"e": "La alternativa es dexametasona 6 mg IM cada 12 h, 4 dosis. El beneficio máximo se observa entre 24 h y 7 días después de la primera dosis; reducen SDR, hemorragia intraventricular, enterocolitis y mortalidad."
},
{
"n": 11,
"l": 2,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "De acuerdo con el Consenso Europeo de SDR (actualización 2022), en un prematuro con respiración espontánea se recomienda:",
"o": [
"Iniciar CPAP de al menos 6 cmH₂O y administrar surfactante si la FiO₂ es >0.30 con esa presión",
"Intubar y dar surfactante profiláctico a todos los menores de 30 semanas",
"Administrar surfactante solo si la FiO₂ supera 0.60",
"Esperar a tener una gasometría con pH <7.20 para dar surfactante"
],
"e": "El consenso favorece la estabilización con CPAP y el surfactante «de rescate temprano» con un umbral de FiO₂ >0.30, de preferencia por técnica mínimamente invasiva (LISA/MIST)."
},
{
"n": 12,
"l": 2,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "La dosis inicial recomendada de poractant alfa en el SDR es:",
"o": [
"200 mg/kg (2.5 mL/kg)",
"50 mg/kg",
"400 mg/kg",
"20 mg/kg"
],
"e": "La dosis inicial de 200 mg/kg de poractant reduce la necesidad de redosificar y se asoció con menor mortalidad frente a 100 mg/kg. El beractant se usa a 100 mg/kg (4 mL/kg)."
},
{
"n": 13,
"l": 2,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Respecto a la administración de surfactante por catéter fino (LISA/MIST) en un prematuro en CPAP, es correcto que:",
"o": [
"Se asocia con menor riesgo de muerte o displasia broncopulmonar que la administración por tubo endotraqueal con ventilación",
"Requiere ventilación con presión positiva durante la instilación",
"Solo está indicada en mayores de 34 semanas",
"Aumenta la frecuencia de neumotórax respecto a la intubación"
],
"e": "En LISA se instila el surfactante por un catéter fino a través de las cuerdas vocales mientras el niño respira en CPAP, evitando la ventilación mecánica. Los metaanálisis muestran menor riesgo de muerte o DBP y menor necesidad de ventilación mecánica."
},
{
"n": 14,
"l": 2,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "¿Por qué el hijo de madre diabética tiene mayor riesgo de SDR que otro RN de la misma edad gestacional?",
"o": [
"La hiperinsulinemia fetal retrasa la maduración y síntesis de surfactante",
"La macrosomía comprime mecánicamente el tórax",
"La hiperglucemia materna destruye los neumocitos tipo II",
"Por la mayor frecuencia de aspiración de meconio"
],
"e": "La insulina antagoniza el efecto de los glucocorticoides sobre los neumocitos tipo II y retrasa la aparición de fosfatidilglicerol; por eso los marcadores de madurez pueden ser engañosos en la diabetes materna."
},
{
"n": 15,
"l": 3,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Prematuro de 26 semanas, ventilado con presión limitada (PIP 22 cmH₂O, FR 50). Una hora después del surfactante: SpO₂ 99 % con FiO₂ 0.40, PaCO₂ 25 mmHg. ¿Qué debe hacerse?",
"o": [
"Disminuir rápidamente PIP (o volumen) y FiO₂: la mejoría de la distensibilidad produce sobredistensión e hipocapnia",
"Aumentar la frecuencia para consolidar la mejoría",
"Redosificar surfactante de inmediato",
"Iniciar óxido nítrico inhalado"
],
"e": "Tras el surfactante la distensibilidad mejora en minutos; con presiones fijas aumenta el volumen corriente, con riesgo de volutrauma, neumotórax e hipocapnia (asociada a leucomalacia periventricular). La ventilación con volumen garantizado ajusta la presión automáticamente.",
"c": 1
},
{
"n": 16,
"l": 4,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Prematuro de 25 semanas, día 2 de vida, ventilado tras surfactante. De forma súbita sale secreción sanguinolenta abundante por el tubo endotraqueal, desatura y la radiografía muestra opacificación bilateral. ¿Conducta más adecuada?",
"o": [
"Aumentar la PEEP, optimizar la ventilación y buscar una PCA hemodinámicamente significativa",
"Lavado broncoalveolar con solución salina",
"Disminuir la PEEP a 3 cmH₂O para reducir el sangrado",
"Extubar a CPAP"
],
"e": "La hemorragia pulmonar suele ser un edema pulmonar hemorrágico por aumento súbito del flujo pulmonar (PCA con cortocircuito izquierda-derecha) tras el surfactante. Se maneja con PEEP alta (8–10 cmH₂O o VAFO), corrección de coagulopatía, valoración de la PCA y, en algunos casos, surfactante adicional.",
"c": 1
},
{
"n": 17,
"l": 3,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "En embarazadas con riesgo de parto pretérmino tardío (34 a 36.6 semanas) sin esquema previo, la betametasona (ensayo ALPS):",
"o": [
"Redujo la necesidad de soporte respiratorio, pero aumentó la hipoglucemia neonatal",
"Redujo la mortalidad neonatal a la mitad",
"Aumentó el SDR grave",
"No modificó ningún desenlace respiratorio"
],
"e": "En ALPS (Gyamfi-Bannerman, NEJM 2016) disminuyó el compuesto de soporte respiratorio; la hipoglucemia fue más frecuente, por lo que debe vigilarse la glucosa. No se recomienda en diabetes pregestacional sin valoración individual."
},
{
"n": 18,
"l": 3,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Prematuro de 27 semanas en CPAP 7 cmH₂O con FiO₂ 0.35 a las 2 h de vida. Observe la ecografía pulmonar. ¿Interpretación y conducta?",
"o": [
"Patrón de «pulmón blanco» (líneas B coalescentes y pleura irregular): puntaje ecográfico alto que predice necesidad de surfactante; administrarlo",
"Patrón de líneas A normal: mantener CPAP sin cambios",
"Signo de neumotórax: colocar sonda pleural",
"Derrame pleural: punción diagnóstica"
],
"e": "Las líneas B confluentes en todos los campos y la línea pleural engrosada indican pérdida de aireación por deficiencia de surfactante. El puntaje de ecografía pulmonar predice la necesidad de surfactante y permite administrarlo antes de llegar a FiO₂ más altas.",
"c": 1,
"f": {
"k": "lus",
"s": "white"
}
},
{
"n": 19,
"l": 1,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "RN de 38 semanas por cesárea electiva sin trabajo de parto, con taquipnea de 80/min a las 2 h y FiO₂ 0.25. Observe la radiografía. ¿Diagnóstico más probable?",
"o": [
"Taquipnea transitoria del recién nacido",
"Síndrome de dificultad respiratoria",
"Síndrome de aspiración de meconio",
"Hernia diafragmática congénita"
],
"e": "Líquido en las cisuras, trama perihiliar prominente, discreta hiperinsuflación y a veces pequeño derrame: retención de líquido pulmonar fetal. Suele resolverse en 24–72 h.",
"c": 1,
"f": {
"k": "rx",
"s": "ttn"
}
},
{
"n": 20,
"l": 1,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "El factor de riesgo más importante para taquipnea transitoria del recién nacido es:",
"o": [
"Cesárea electiva sin trabajo de parto",
"Embarazo postérmino",
"Restricción del crecimiento intrauterino",
"Sexo femenino"
],
"e": "Sin el trabajo de parto no se activa plenamente la reabsorción de líquido por los canales de sodio. Otros factores: diabetes materna, asma materna, macrosomía y nacimiento pretérmino tardío."
},
{
"n": 21,
"l": 2,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "Según el Programa de Reanimación Neonatal (8.ª ed.), ante un RN no vigoroso con líquido amniótico teñido de meconio:",
"o": [
"Se realizan los pasos iniciales y VPP si es necesaria; no se recomienda la intubación rutinaria para aspiración traqueal",
"Se intuba siempre para aspirar la tráquea antes de cualquier otra maniobra",
"Se aspira la orofaringe antes de que salgan los hombros",
"Se administra surfactante en la sala de partos"
],
"e": "La intubación sistemática retrasa la ventilación sin demostrar beneficio. La aspiración traqueal queda reservada para obstrucción de la vía aérea que impide ventilar."
},
{
"n": 22,
"l": 1,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "RN de 42 semanas con líquido meconial espeso y dificultad respiratoria grave. Observe la radiografía. ¿Diagnóstico más probable?",
"o": [
"Síndrome de aspiración de meconio",
"Síndrome de dificultad respiratoria",
"Taquipnea transitoria",
"Displasia broncopulmonar"
],
"e": "Opacidades gruesas, parcheadas y asimétricas alternando con zonas hiperclaras e hiperinsuflación (atrapamiento por mecanismo de válvula). Es frecuente la fuga aérea asociada.",
"c": 1,
"f": {
"k": "rx",
"s": "mas"
}
},
{
"n": 23,
"l": 2,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "¿Cuál de los siguientes NO forma parte de la fisiopatología del síndrome de aspiración de meconio?",
"o": [
"Deficiencia primaria de síntesis de surfactante por inmadurez de los neumocitos tipo II",
"Obstrucción de la vía aérea con efecto de válvula y atrapamiento aéreo",
"Inactivación del surfactante por el meconio",
"Neumonitis química e hipertensión pulmonar persistente"
],
"e": "En el SAM el surfactante se inactiva (no falta por inmadurez). Los otros mecanismos —obstrucción, neumonitis inflamatoria, inactivación del surfactante e hipertensión pulmonar— explican la hipoxemia y las fugas aéreas."
},
{
"n": 24,
"l": 2,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "Prematuro de 33 semanas, madre con ruptura de membranas de 30 h y fiebre intraparto. Dificultad respiratoria con radiografía de patrón granular difuso. Además del soporte respiratorio, ¿qué es indispensable?",
"o": [
"Hemocultivo e inicio de ampicilina y gentamicina",
"Solo surfactante, porque la imagen es típica de SDR",
"Furosemida",
"Esperar la proteína C reactiva a las 48 h para decidir antibióticos"
],
"e": "La neumonía congénita (sobre todo por estreptococo del grupo B) puede ser radiológicamente indistinguible del SDR. Con factores de riesgo infeccioso deben tomarse cultivos e iniciar antibióticos empíricos.",
"c": 1
},
{
"n": 25,
"l": 3,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "En el síndrome de aspiración de meconio grave en ventilación mecánica, el surfactante exógeno:",
"o": [
"En bolo o como lavado diluido, reduce la necesidad de ECMO",
"Está contraindicado porque empeora la obstrucción",
"Solo es útil si se da de forma profiláctica en sala de partos",
"Sustituye al óxido nítrico inhalado"
],
"e": "El meconio inactiva el surfactante endógeno; el surfactante en bolo o el lavado con surfactante diluido mejoran la oxigenación y disminuyen la necesidad de ECMO, sin efecto claro en la mortalidad."
},
{
"n": 26,
"l": 3,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "RN de 36 semanas con taquipnea leve. Observe la ecografía pulmonar (campos superiores e inferiores). ¿Qué signo muestra y qué diagnóstico sugiere?",
"o": [
"Doble punto pulmonar: transición nítida entre zona de líneas B compactas y zona de líneas A; sugiere taquipnea transitoria",
"Pulmón blanco bilateral: sugiere SDR grave",
"Signo del código de barras: neumotórax",
"Consolidación con broncograma dinámico: neumonía"
],
"e": "El «doble punto pulmonar» —límite nítido entre campos inferiores con líneas B y superiores más aireados— es muy específico de la taquipnea transitoria; en el SDR el patrón es homogéneo y la pleura irregular.",
"c": 1,
"f": {
"k": "lus",
"s": "dlp"
}
},
{
"n": 27,
"l": 4,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "RN de 41 semanas con SAM en ventilación convencional: PIP 28, PEEP 6, FR 60, Ti 0.5 s. Empeoran la hipercapnia y la hiperinsuflación radiológica. ¿Qué ajuste es el más adecuado?",
"o": [
"Disminuir la frecuencia para alargar el tiempo espiratorio y reducir el atrapamiento aéreo",
"Aumentar la frecuencia a 80 para eliminar CO₂",
"Aumentar la PEEP a 10 cmH₂O",
"Alargar el Ti a 0.8 s"
],
"e": "Con FR 60 y Ti 0.5 s el Te es solo 0.5 s. En el SAM la resistencia está aumentada (constante de tiempo larga): un Te corto impide vaciar el pulmón, genera PEEP inadvertida e hipercapnia. Alargar el Te mejora el vaciamiento y la ventilación.",
"c": 1
},
{
"n": 28,
"l": 1,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "Prueba a la cabecera que permite sospechar rápidamente un neumotórax en un prematuro:",
"o": [
"Transiluminación del tórax con fuente de luz fría",
"Prueba de hiperoxia",
"Gasometría capilar",
"Prueba de Apt"
],
"e": "El hemitórax con aire libre transmite más luz. Es útil en prematuros con pared delgada; no debe retrasar la descompresión si el niño está inestable. La ecografía pulmonar es otra herramienta rápida."
},
{
"n": 29,
"l": 2,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "RN en ventilación mecánica con deterioro súbito: bradicardia, hipotensión y ruidos respiratorios disminuidos a la izquierda. Observe la radiografía. ¿Conducta inmediata?",
"o": [
"Punción con aguja (2.º espacio intercostal en línea medioclavicular o 4.º en línea axilar anterior) y después sonda pleural",
"Esperar el control radiológico en 6 h",
"Aumentar la PIP para reexpandir el pulmón",
"Intubación selectiva del bronquio derecho"
],
"e": "Hiperlucidez del hemitórax izquierdo sin trama, pulmón colapsado hacia el hilio, desplazamiento del mediastino y descenso del diafragma: neumotórax a tensión. Con compromiso hemodinámico, la descompresión no debe esperar la imagen.",
"c": 1,
"f": {
"k": "rx",
"s": "ptx"
}
},
{
"n": 30,
"l": 2,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "RN de término, sin ventilación previa, con neumotórax pequeño, eupneico y SpO₂ normal en aire ambiente. ¿Conducta?",
"o": [
"Observación clínica sin drenaje",
"Sonda pleural de inmediato",
"Oxígeno al 100 % para «lavado de nitrógeno»",
"Punción con aguja profiláctica"
],
"e": "La mayoría de los neumotórax espontáneos pequeños y asintomáticos se reabsorben solos. El oxígeno al 100 % para acelerar la reabsorción no tiene evidencia sólida y expone a hiperoxia."
},
{
"n": 31,
"l": 3,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "Prematuro de 25 semanas en ventilación convencional, día 3 de vida. Observe la radiografía (lucencias lineales y quísticas en el pulmón izquierdo). ¿Diagnóstico y manejo?",
"o": [
"Enfisema intersticial pulmonar: reducir presiones/volumen, considerar ventilación de alta frecuencia y decúbito lateral sobre el lado afectado",
"Neumonía necrotizante: cambiar antibióticos",
"Displasia broncopulmonar establecida: iniciar esteroides",
"Malformación adenomatoidea quística: resección quirúrgica urgente"
],
"e": "El aire disecado en el intersticio forma lucencias lineales radiadas desde el hilio y pequeños quistes. Se asocia a presiones altas en pulmones inmaduros; la estrategia es «pulmón abierto con presiones bajas», a menudo con VAFO o jet.",
"c": 1,
"f": {
"k": "rx",
"s": "pie"
}
},
{
"n": 32,
"l": 2,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "Observe la radiografía de un RN con dificultad respiratoria leve: los lóbulos tímicos aparecen elevados y delimitados por aire («vela de spinnaker»). ¿Diagnóstico y manejo habitual?",
"o": [
"Neumomediastino; manejo expectante en la mayoría de los casos",
"Neumotórax a tensión; punción urgente",
"Neumopericardio; pericardiocentesis",
"Hernia diafragmática; cirugía urgente"
],
"e": "El aire en el mediastino levanta el timo y lo dibuja como una vela. Rara vez compromete la hemodinamia y suele resolverse solo; hay que vigilar la progresión a neumotórax.",
"c": 1,
"f": {
"k": "rx",
"s": "pneumomed"
}
},
{
"n": 33,
"l": 3,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "Prematuro ventilado con hipotensión súbita, ruidos cardiacos apagados y una radiografía con un halo radiolúcido que rodea completamente al corazón, incluido su borde inferior. ¿Conducta?",
"o": [
"Neumopericardio con taponamiento: pericardiocentesis urgente",
"Neumomediastino: observación",
"Neumotórax bilateral: sondas pleurales",
"Cardiomegalia: inotrópicos"
],
"e": "El aire que rodea el borde diafragmático del corazón distingue al neumopericardio del neumomediastino (que no lo rodea por abajo). Con taponamiento se drena de inmediato por vía subxifoidea.",
"c": 1
},
{
"n": 34,
"l": 3,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "Prematuro en ventilación con desaturación súbita. Observe la ecografía pulmonar del hemitórax derecho anterior (modo B y modo M). ¿Interpretación?",
"o": [
"Ausencia de deslizamiento pleural con signo del código de barras en modo M: neumotórax (el punto pulmonar lo confirma)",
"Patrón de «orilla de mar» normal",
"Líneas B difusas por edema pulmonar",
"Consolidación pulmonar"
],
"e": "Normalmente el modo M muestra el patrón de «orilla de mar» (arena granular bajo la pleura por el deslizamiento). En el neumotórax solo hay líneas horizontales («código de barras/estratosfera»). El punto pulmonar —donde reaparece el deslizamiento— es casi 100 % específico.",
"c": 1,
"f": {
"k": "lus",
"s": "barcode"
}
},
{
"n": 35,
"l": 4,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "Prematuro con enfisema intersticial unilateral grave que progresa pese a ventilación de alta frecuencia y decúbito sobre el lado afectado. ¿Qué medida de rescate se ha usado para dejar en reposo el pulmón afectado?",
"o": [
"Intubación selectiva del bronquio principal contralateral por 24–48 h",
"Aumentar la PEEP a 12 cmH₂O",
"Toracotomía y lobectomía inmediata en todos los casos",
"Surfactante en dosis repetidas como única medida"
],
"e": "La ventilación unipulmonar del lado sano permite que el aire intersticial del pulmón afectado se reabsorba. Tiene riesgos (atelectasia, obstrucción del lóbulo superior derecho) y se reserva para casos refractarios.",
"c": 1
},
{
"n": 36,
"l": 1,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "En ventilación mecánica convencional, los dos determinantes principales de la oxigenación son:",
"o": [
"La FiO₂ y la presión media de la vía aérea",
"La frecuencia y el volumen corriente",
"El tiempo espiratorio y la frecuencia",
"El flujo y el tiempo espiratorio"
],
"e": "La oxigenación depende de la FiO₂ y del volumen pulmonar, que refleja la presión media (PEEP, PIP y Ti). La eliminación de CO₂ depende del volumen minuto (VT × FR)."
},
{
"n": 37,
"l": 2,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Comparada con la ventilación limitada por presión, la ventilación con objetivo de volumen (4–6 mL/kg) en prematuros:",
"o": [
"Reduce muerte o DBP, neumotórax, hipocapnia y hemorragia intraventricular grave",
"Aumenta la duración de la ventilación",
"Aumenta el riesgo de neumotórax",
"No tiene diferencias en ningún desenlace"
],
"e": "La revisión Cochrane (Klingenberg 2017) mostró menos muerte o DBP, menos neumotórax, hipocapnia y HIV grado 3–4, y menor duración de la ventilación."
},
{
"n": 38,
"l": 1,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "RN de 1.5 kg y 31 semanas que requiere intubación. ¿Tubo endotraqueal y profundidad aproximada al labio?",
"o": [
"3.0 mm; ≈7.5 cm",
"2.5 mm; ≈6 cm",
"3.5 mm; ≈9 cm",
"4.0 mm; ≈10 cm"
],
"e": "Guía práctica: <1 kg o <28 sem 2.5 mm; 1–2 kg o 28–34 sem 3.0 mm; >2 kg 3.5 mm. Profundidad ≈ peso (kg) + 6 cm, o según la tabla por edad gestacional del NRP; confirmar con CO₂ exhalado y radiografía (punta en T1–T2)."
},
{
"n": 39,
"l": 2,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Rango de hipercapnia permisiva aceptado habitualmente en el prematuro ventilado:",
"o": [
"PaCO₂ 45–60 mmHg (hasta ≈65) con pH ≥7.22, evitando PaCO₂ <35 mmHg",
"PaCO₂ 25–35 mmHg para favorecer la vasodilatación pulmonar",
"PaCO₂ >80 mmHg con cualquier pH",
"PaCO₂ 35–40 mmHg estrictamente"
],
"e": "La hipercapnia moderada permite volúmenes y presiones menores. La hipocapnia disminuye el flujo sanguíneo cerebral y se asocia a leucomalacia periventricular; las fluctuaciones amplias de PaCO₂ se asocian a HIV."
},
{
"n": 40,
"l": 3,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "RN en ventilación convencional con PIP 20, PEEP 5, Ti 0.4 s y FR 50 (onda cuadrada). ¿Cuál es la presión media aproximada?",
"o": [
"≈10 cmH₂O",
"≈7 cmH₂O",
"≈12.5 cmH₂O",
"≈15 cmH₂O"
],
"e": "Ciclo = 60/50 = 1.2 s; Ti/(Ti+Te) = 0.4/1.2 = 0.33. MAP ≈ (PIP − PEEP) × Ti/Ttot + PEEP = 15 × 0.33 + 5 = 10 cmH₂O.",
"c": 1
},
{
"n": 41,
"l": 3,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Observe las curvas del ventilador de un RN con SAM. ¿Qué muestran y cómo se corrige?",
"o": [
"Atrapamiento aéreo: el flujo espiratorio no regresa a cero antes del siguiente ciclo; alargar el tiempo espiratorio (bajar FR o acortar Ti)",
"Fuga peritubular: cambiar el tubo",
"Asincronía por esfuerzo del paciente: sedar",
"Funcionamiento normal"
],
"e": "Si el flujo espiratorio no llega a la línea basal, el pulmón no se vació: se genera PEEP inadvertida, hiperinsuflación, hipercapnia y riesgo de fuga aérea y de bajo gasto.",
"c": 1,
"f": {
"k": "vent",
"s": "trap"
}
},
{
"n": 42,
"l": 4,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Prematuro en ventilación con volumen garantizado. Observe la curva de volumen y los valores. ¿Interpretación?",
"o": [
"Fuga peritubular importante (≈40 %): el volumen espirado es mucho menor que el inspirado y el volumen garantizado pierde precisión; valorar reposicionar o cambiar el tubo",
"Atrapamiento aéreo",
"Distensibilidad normal sin problemas",
"Volumen corriente excesivo"
],
"e": "Una fuga >30–40 % hace que la curva de volumen no regrese a cero (el ventilador la «reinicia» al iniciar el siguiente ciclo) y altera la medición; los equipos suelen regular con el volumen espirado. Se valora posición de la cabeza, tubo de mayor calibre o con globo.",
"c": 1,
"f": {
"k": "vent",
"s": "leak"
}
},
{
"n": 43,
"l": 3,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Observe la curva presión-volumen de un RN ventilado: en la parte final de la inspiración la presión sigue subiendo con mínimo aumento de volumen («pico de pato»). ¿Qué indica?",
"o": [
"Sobredistensión: disminuir PIP o volumen corriente",
"Reclutamiento insuficiente: aumentar PIP",
"Fuga peritubular",
"Obstrucción espiratoria"
],
"e": "El aplanamiento superior de la curva («beaking») indica que los alvéolos ya no se distienden: más presión solo produce volutrauma. Lo opuesto, una rama inspiratoria inicial plana, sugiere PEEP insuficiente.",
"c": 1,
"f": {
"k": "vent",
"s": "overdist"
}
},
{
"n": 44,
"l": 3,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Al iniciar ventilación de alta frecuencia oscilatoria en un prematuro con SDR (estrategia de volumen pulmonar óptimo), ¿cuál es el objetivo radiológico?",
"o": [
"Expansión de 8–9 costillas posteriores con diafragma no aplanado",
"Expansión de 5–6 costillas posteriores",
"Más de 10 costillas con diafragma aplanado",
"No se necesita control radiológico"
],
"e": "Se inicia con presión media 1–2 cmH₂O por encima de la convencional y se recluta en pasos hasta mejorar la oxigenación. 8–9 costillas indica volumen adecuado; >9–10 con diafragma plano sugiere sobredistensión."
},
{
"n": 45,
"l": 3,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Prematuro de 900 g en asistida/controlada con volumen garantizado de 5 mL/kg. En 6 h la PIP que entrega el ventilador sube de 16 a 28 cmH₂O para alcanzar el volumen. ¿Interpretación?",
"o": [
"Empeoró la distensibilidad o aumentó la resistencia (atelectasia, edema, secreciones u obstrucción del tubo): buscar la causa",
"El ventilador está defectuoso: cambiarlo de inmediato",
"Es la evolución normal y no requiere evaluación",
"Indica sobredistensión por exceso de PEEP exclusivamente"
],
"e": "En modos de objetivo de volumen la presión es la variable que refleja la mecánica pulmonar: si sube, el sistema necesita más presión para el mismo volumen. Hay que revisar tubo (obstrucción, posición), auscultar y considerar radiografía.",
"c": 1
},
{
"n": 46,
"l": 4,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "RN en VAFO con PaCO₂ de 68 mmHg; la amplitud ya está en un valor alto y la oxigenación es adecuada. ¿Qué ajuste adicional disminuirá la PaCO₂?",
"o": [
"Disminuir la frecuencia (Hz), porque aumenta el volumen corriente y la eliminación de CO₂ (≈ f × VT²)",
"Aumentar la frecuencia (Hz)",
"Aumentar la presión media",
"Aumentar la FiO₂"
],
"e": "En VAFO el volumen corriente disminuye al aumentar la frecuencia (menos tiempo por ciclo). Como la eliminación de CO₂ depende más del VT al cuadrado que de la frecuencia, bajar los Hz aumenta el VT y la ventilación: es contraintuitivo respecto a la ventilación convencional.",
"c": 1
},
{
"n": 47,
"l": 4,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Prematuro de 27 semanas, 5 días de ventilación, listo para extubar. ¿Qué estrategia tiene la mejor evidencia para disminuir el fracaso de la extubación?",
"o": [
"Cafeína previa y extubar a ventilación nasal con presión positiva intermitente (NIPPV) o CPAP de presión moderada-alta",
"Extubar a cánula nasal de bajo flujo",
"Dexametasona a dosis altas desde el día 1 de vida a todos",
"Extubar a oxígeno en casco"
],
"e": "La cafeína reduce el fracaso de extubación; la NIPPV disminuye el fracaso comparada con CPAP (Cochrane). Presiones de CPAP de 7–9 cmH₂O también se asocian con menos fracaso que presiones bajas.",
"c": 1
},
{
"n": 48,
"l": 2,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "Observe la gasometría arterial de un RN de 2 días ventilado. ¿Interpretación?",
"o": [
"Acidosis respiratoria aguda no compensada",
"Acidosis metabólica",
"Alcalosis respiratoria",
"Acidosis respiratoria crónica compensada"
],
"e": "pH bajo con PaCO₂ elevada y bicarbonato normal: la compensación renal todavía no ocurre. En agudo, por cada 10 mmHg de aumento de PaCO₂ el HCO₃⁻ sube solo ≈1 mEq/L.",
"f": {
"k": "gas",
"v": {
"pH": "7.18",
"PaCO₂": "72 mmHg",
"PaO₂": "58 mmHg",
"HCO₃⁻": "26 mEq/L",
"EB": "−2"
}
}
},
{
"n": 49,
"l": 1,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "Rango de SpO₂ objetivo recomendado para prematuros que reciben oxígeno:",
"o": [
"90–95 %",
"85–89 %",
"96–100 %",
"80–85 %"
],
"e": "Tras los ensayos NeOProM se recomiendan límites de alarma estrechos alrededor de 90–94/95 %; las saturaciones más bajas aumentaron la mortalidad y las más altas la retinopatía."
},
{
"n": 50,
"l": 2,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "Observe la gasometría de un prematuro de 3 días con hipotensión y mala perfusión. ¿Interpretación?",
"o": [
"Acidosis metabólica con compensación respiratoria parcial; buscar hipoperfusión, sepsis u otra causa",
"Acidosis respiratoria aguda",
"Alcalosis metabólica",
"Gasometría normal"
],
"e": "pH bajo, bicarbonato y exceso de base muy disminuidos y PaCO₂ baja-normal (compensación). En el neonato las causas frecuentes son choque, sepsis, enterocolitis, cardiopatía ductodependiente o errores innatos.",
"c": 1,
"f": {
"k": "gas",
"v": {
"pH": "7.15",
"PaCO₂": "35 mmHg",
"PaO₂": "62 mmHg",
"HCO₃⁻": "12 mEq/L",
"EB": "−16"
}
}
},
{
"n": 51,
"l": 2,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "Respecto a la gasometría capilar arterializada en el RN, es correcto que:",
"o": [
"Es aceptable para estimar pH y PCO₂, pero no para estimar la PaO₂",
"Es equivalente a la arterial para los tres valores",
"Sobreestima siempre el pH en 0.3",
"Solo sirve para medir lactato"
],
"e": "Con buena perfusión y talón calentado, pH y PCO₂ capilares se correlacionan con los arteriales; la PO₂ capilar no es confiable. Para oxigenación se usa SpO₂ o gasometría arterial."
},
{
"n": 52,
"l": 3,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "Prematuro de 2 meses con DBP, en tratamiento con diuréticos. Observe la gasometría. ¿Interpretación?",
"o": [
"Acidosis respiratoria crónica con compensación metabólica (contribuye la alcalosis por contracción de los diuréticos)",
"Acidosis respiratoria aguda",
"Acidosis metabólica pura",
"Alcalosis respiratoria"
],
"e": "La PaCO₂ elevada con pH casi normal y bicarbonato alto indica cronicidad. Los diuréticos de asa favorecen la alcalosis hipoclorémica, que puede deprimir el impulso respiratorio; vigilar cloro y potasio.",
"c": 1,
"f": {
"k": "gas",
"v": {
"pH": "7.34",
"PaCO₂": "62 mmHg",
"PaO₂": "55 mmHg",
"HCO₃⁻": "33 mEq/L",
"EB": "+7"
}
}
},
{
"n": 53,
"l": 3,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "En el ensayo SUPPORT, comparar una SpO₂ objetivo de 85–89 % frente a 91–95 % en prematuros extremos mostró:",
"o": [
"Mayor mortalidad y menor retinopatía grave con la saturación baja",
"Menor mortalidad y mayor retinopatía con la saturación baja",
"Ninguna diferencia en mortalidad ni en retinopatía",
"Más DBP con la saturación baja"
],
"e": "SUPPORT (NEJM 2010) y el metaanálisis NeOProM confirmaron más muerte (y enterocolitis) con 85–89 % y más retinopatía tratada con 91–95 %. De ahí los objetivos actuales de 90–95 %."
},
{
"n": 54,
"l": 3,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "RN con insuficiencia respiratoria: presión media 18 cmH₂O, FiO₂ 0.8, PaO₂ preductal 45 mmHg. ¿Índice de oxigenación?",
"o": [
"≈32",
"≈18",
"≈8",
"≈45"
],
"e": "IO = (MAP × FiO₂ × 100) / PaO₂ = (18 × 0.8 × 100) / 45 = 32. Un IO >25 sugiere óxido nítrico; >40 sostenido es criterio de ECMO. El índice de saturación de oxígeno (OSI) usa SpO₂ en lugar de PaO₂.",
"c": 1
},
{
"n": 55,
"l": 4,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "RN al nivel del mar con FiO₂ 1.0, PaCO₂ 40 mmHg y PaO₂ 60 mmHg (cociente respiratorio 0.8; presión de vapor de agua 47 mmHg). ¿Gradiente alvéolo-arterial aproximado?",
"o": [
"≈600 mmHg",
"≈100 mmHg",
"≈300 mmHg",
"≈700 mmHg"
],
"e": "PAO₂ = FiO₂ × (760 − 47) − PaCO₂/0.8 = 713 − 50 = 663 mmHg. Gradiente = 663 − 60 = 603 mmHg: cortocircuito intrapulmonar o extrapulmonar grave.",
"c": 1
},
{
"n": 56,
"l": 1,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "Se define apnea en el recién nacido como:",
"o": [
"Pausa respiratoria ≥20 s, o más corta si se acompaña de bradicardia, cianosis o desaturación",
"Cualquier pausa respiratoria ≥5 s",
"Respiración periódica con pausas de 5–10 s",
"Frecuencia respiratoria menor de 40/min"
],
"e": "La respiración periódica (pausas de 5–10 s seguidas de respiraciones rápidas, sin repercusión) es normal en el prematuro y no requiere tratamiento."
},
{
"n": 57,
"l": 1,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "Dosificación habitual de citrato de cafeína para apnea del prematuro:",
"o": [
"Carga 20 mg/kg y mantenimiento 5–10 mg/kg/día",
"Carga 2 mg/kg y mantenimiento 0.5 mg/kg/día",
"Carga 100 mg/kg y mantenimiento 50 mg/kg/día",
"Solo mantenimiento de 1 mg/kg cada 8 h"
],
"e": "Equivale a 10 mg/kg y 2.5–5 mg/kg/día de cafeína base. Tiene amplio margen terapéutico; rara vez se requieren niveles. Dosis más altas se han usado en casos seleccionados."
},
{
"n": 58,
"l": 2,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "En el ensayo CAP (Caffeine for Apnea of Prematurity), la cafeína en RN de 500–1250 g:",
"o": [
"Redujo la displasia broncopulmonar y mejoró la supervivencia sin discapacidad del neurodesarrollo a los 18–21 meses",
"Aumentó la enterocolitis necrosante",
"No tuvo efecto sobre ningún desenlace",
"Aumentó la retinopatía grave"
],
"e": "CAP (Schmidt, NEJM 2006 y 2007) mostró menos DBP, menos días de ventilación, menos ligaduras de PCA y menor tasa de parálisis cerebral y retraso cognitivo."
},
{
"n": 59,
"l": 2,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "El tipo de apnea más frecuente en el prematuro es:",
"o": [
"Mixta (componente central y obstructivo)",
"Central pura",
"Obstructiva pura",
"Apnea por reflujo gastroesofágico"
],
"e": "Alrededor de la mitad de los episodios son mixtos. Las apneas obstructivas puras no se detectan con la impedancia torácica porque persisten los movimientos del tórax."
},
{
"n": 60,
"l": 2,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "RN de término con apnea a las 20 h de vida. ¿Cuál es el enfoque correcto?",
"o": [
"Buscar una causa: sepsis, crisis convulsivas, hipoglucemia, hemorragia intracraneal, fármacos maternos o cardiopatía",
"Diagnosticar apnea del prematuro e iniciar cafeína",
"Considerarla normal en las primeras 48 h",
"Indicar monitor domiciliario sin estudios"
],
"e": "La apnea del prematuro es un diagnóstico de exclusión en prematuros. En el RN de término la apnea siempre es patológica y obliga a una evaluación completa."
},
{
"n": 61,
"l": 2,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "Observe el registro del monitor de un prematuro de 29 semanas. ¿Interpretación y primera acción?",
"o": [
"Apnea central con bradicardia y desaturación: estimulación táctil y, si no responde, ventilación con presión positiva",
"Artefacto del monitor: ignorar",
"Respiración periódica normal",
"Taquicardia supraventricular: adenosina"
],
"e": "La impedancia plana >20 s con caída de la frecuencia cardiaca y de la SpO₂ es un evento clínicamente significativo. La mayoría responde a estimulación; los eventos frecuentes obligan a revisar la cafeína y descartar causas secundarias.",
"c": 1,
"f": {
"k": "apnea"
}
},
{
"n": 62,
"l": 3,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "Prematuro de 28 semanas, ahora con 32 semanas corregidas y en cafeína, estable. En el día 25 aumentan bruscamente las apneas, está letárgico y con distensión abdominal. ¿Conducta?",
"o": [
"Evaluar sepsis tardía y enterocolitis (hemocultivo, radiografía de abdomen) e iniciar tratamiento empírico",
"Aumentar la cafeína y continuar la alimentación",
"Atribuirlo a anemia del prematuro y transfundir sin más estudio",
"Iniciar doxapram"
],
"e": "Un aumento súbito de las apneas en un prematuro previamente estable es un signo temprano de sepsis o enterocolitis necrosante; deben descartarse antes de ajustar el tratamiento de la apnea.",
"c": 1
},
{
"n": 63,
"l": 3,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "Sobre la evolución de la apnea del prematuro, es correcto que:",
"o": [
"Suele resolverse hacia las 36–37 semanas posmenstruales, pero en nacidos antes de 28 semanas puede persistir hasta las 43–44 semanas",
"Siempre desaparece al suspender la cafeína",
"Desaparece en la primera semana de vida en todos los casos",
"Predispone de forma comprobada al síndrome de muerte súbita"
],
"e": "La maduración del control respiratorio es más lenta en los más inmaduros. Antes del alta se suele exigir un periodo sin eventos (habitualmente 5–8 días) tras suspender la cafeína. No se ha demostrado relación causal con muerte súbita."
},
{
"n": 64,
"l": 1,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Según la definición del NICHD (2001), en un RN de <32 semanas la DBP se diagnostica cuando:",
"o": [
"Requirió oxígeno al menos 28 días y se clasifica según el soporte a las 36 semanas posmenstruales",
"Requiere oxígeno a los 7 días de vida",
"Tiene una radiografía anormal a los 14 días",
"Requirió ventilación mecánica más de 3 días"
],
"e": "La gravedad se define a las 36 semanas: leve (aire ambiente), moderada (FiO₂ <0.30) o grave (FiO₂ ≥0.30 y/o presión positiva)."
},
{
"n": 65,
"l": 1,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Prematuro de 25 semanas, ahora de 38 semanas corregidas y con oxígeno suplementario. Observe la radiografía. ¿Diagnóstico?",
"o": [
"Displasia broncopulmonar",
"Síndrome de dificultad respiratoria",
"Taquipnea transitoria",
"Neumotórax"
],
"e": "Opacidades lineales gruesas, áreas quísticas e hiperinsuflación con zonas de atelectasia: patrón de DBP grave (forma «clásica»). En la DBP «nueva» la imagen puede ser menos llamativa.",
"c": 1,
"f": {
"k": "rx",
"s": "bpd"
}
},
{
"n": 66,
"l": 2,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Prematuro de 27 semanas que a las 36 semanas posmenstruales requiere CPAP con FiO₂ 0.25. Según la definición NICHD 2001, su DBP es:",
"o": [
"Grave",
"Leve",
"Moderada",
"No cumple criterios de DBP"
],
"e": "Cualquier presión positiva a las 36 semanas la clasifica como grave, independientemente de la FiO₂.",
"c": 1
},
{
"n": 67,
"l": 3,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Según la clasificación de Jensen (2019), un prematuro que a las 36 semanas recibe oxígeno por cánula nasal a 1 L/min tiene DBP:",
"o": [
"Grado 1",
"Grado 2",
"Grado 3",
"No se clasifica como DBP"
],
"e": "Jensen: grado 1 = cánula nasal ≤2 L/min; grado 2 = cánula >2 L/min o presión positiva no invasiva; grado 3 = ventilación invasiva. Esta clasificación predice mejor la morbilidad respiratoria y del neurodesarrollo."
},
{
"n": 68,
"l": 3,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Prematuro de 26 semanas, 3 semanas en ventilación mecánica con FiO₂ 0.45 y sin posibilidad de extubar. ¿Qué opción farmacológica tiene mejor evidencia para facilitar la extubación?",
"o": [
"Dexametasona a dosis bajas en esquema corto (DART: 0.89 mg/kg en 10 días)",
"Dexametasona 0.5 mg/kg/día iniciada en el primer día de vida",
"Furosemida en infusión continua por semanas",
"Budesonida nebulizada como única medida"
],
"e": "El esquema DART facilitó la extubación sin aumento demostrado de parálisis cerebral (aunque el estudio no tuvo poder para ello). La dexametasona temprana y a dosis altas se asoció con perforación intestinal y parálisis cerebral.",
"c": 1
},
{
"n": 69,
"l": 1,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "En un lactante con DBP moderada o grave, ¿qué estudio de tamizaje se recomienda a las 36 semanas posmenstruales?",
"o": [
"Ecocardiograma para buscar hipertensión pulmonar",
"Tomografía de tórax en todos",
"Broncoscopia rutinaria",
"Prueba de sudor"
],
"e": "La hipertensión pulmonar asociada a DBP aumenta mucho la mortalidad; las guías AHA/ATS recomiendan tamizarla por ecocardiograma y repetirlo según evolución."
},
{
"n": 70,
"l": 4,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Sobre la hidrocortisona profiláctica temprana a dosis bajas en prematuros extremos (PREMILOC), es correcto que:",
"o": [
"Aumentó la supervivencia sin DBP, pero con riesgo de perforación intestinal espontánea, sobre todo junto con inhibidores de la COX",
"Aumentó la parálisis cerebral de forma significativa",
"No tuvo ningún efecto sobre la DBP",
"Se recomienda en todos los prematuros de 32 semanas"
],
"e": "PREMILOC (Baud, Lancet 2016) mostró beneficio modesto en supervivencia sin DBP. La combinación con indometacina o ibuprofeno aumenta la perforación intestinal; en 24–25 semanas se observó más sepsis tardía."
},
{
"n": 71,
"l": 4,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "El ensayo PLUSS (NEJM 2023), que añadió budesonida al surfactante en prematuros extremos, mostró que:",
"o": [
"No aumentó la supervivencia sin DBP a las 36 semanas",
"Redujo la DBP a la mitad",
"Aumentó la supervivencia sin secuelas",
"Disminuyó la necesidad de ventilación a las 72 h como desenlace principal"
],
"e": "Pese a resultados prometedores de estudios previos más pequeños, PLUSS no mostró beneficio en el desenlace principal; no se recomienda de rutina fuera de investigación."
},
{
"n": 72,
"l": 4,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Lactante de 4 meses con DBP grave e hipertensión pulmonar confirmada, con episodios de desaturación intermitente. ¿Cuál es el objetivo de oxigenación recomendado?",
"o": [
"SpO₂ 92–95 %, evitando la hipoxemia intermitente, además de evaluar aspiración y obstrucción de la vía aérea",
"SpO₂ 85–89 % para evitar la toxicidad del oxígeno",
"SpO₂ >99 % en todo momento con FiO₂ alta",
"Sin oxígeno, porque empeora la hipertensión pulmonar"
],
"e": "Las guías AHA/ATS recomiendan mantener SpO₂ 92–95 % en la HP asociada a DBP; la hipoxemia episódica perpetúa la vasoconstricción. Se buscan comorbilidades (aspiración, traqueobroncomalacia, cortocircuitos) y se valora sildenafil.",
"c": 1
},
{
"n": 73,
"l": 1,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "RN con cianosis y dificultad respiratoria que mejoran cuando llora y empeoran cuando se alimenta o está en reposo; no pasa una sonda por ninguna fosa nasal. ¿Diagnóstico?",
"o": [
"Atresia de coanas bilateral",
"Laringomalacia",
"Parálisis de cuerdas vocales",
"Fístula traqueoesofágica en H"
],
"e": "El RN es respirador nasal obligado; al llorar respira por la boca. Se coloca una cánula orofaríngea o chupón de McGovern y se busca la asociación CHARGE.",
"c": 1
},
{
"n": 74,
"l": 1,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "La causa más frecuente de estridor congénito es:",
"o": [
"Laringomalacia",
"Estenosis subglótica",
"Anillo vascular",
"Parálisis bilateral de cuerdas vocales"
],
"e": "Estridor inspiratorio que aparece en las primeras semanas, empeora en decúbito supino, con el llanto y la alimentación, y mejora en prono. La mayoría se resuelve a los 12–24 meses."
},
{
"n": 75,
"l": 2,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "RN con diagnóstico prenatal de hernia diafragmática izquierda. Observe la radiografía. En la sala de partos, ¿qué es correcto?",
"o": [
"Intubación inmediata, evitar ventilación con bolsa y mascarilla y descomprimir el estómago con sonda",
"Ventilación con mascarilla prolongada antes de intubar",
"Ventilar con PIP alta para expandir el pulmón hipoplásico",
"Colocar sonda pleural izquierda"
],
"e": "Asas intestinales llenas de aire en el hemitórax izquierdo con desplazamiento del mediastino. La ventilación con mascarilla distiende las asas y comprime más el pulmón; se ventila con presiones bajas (PIP ≤25 cmH₂O).",
"c": 1,
"f": {
"k": "rx",
"s": "cdh"
}
},
{
"n": 76,
"l": 2,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "RN con salivación excesiva y atragantamiento con la primera toma. Observe la radiografía tras intentar pasar una sonda orogástrica. ¿Diagnóstico?",
"o": [
"Atresia esofágica con fístula traqueoesofágica distal (tipo C)",
"Atresia esofágica pura sin fístula",
"Fístula en H sin atresia",
"Estenosis hipertrófica de píloro"
],
"e": "La sonda se enrolla en el bolsón esofágico superior y hay aire en el estómago, lo que indica fístula distal (≈85 % de los casos). La atresia pura muestra abdomen sin aire. Hay que buscar asociación VACTERL.",
"c": 1,
"f": {
"k": "rx",
"s": "tef"
}
},
{
"n": 77,
"l": 1,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "Lactante con secuencia de Pierre Robin y obstrucción de la vía aérea leve a moderada. ¿Primera medida?",
"o": [
"Posición prona y, si no basta, cánula nasofaríngea",
"Traqueostomía inmediata",
"Intubación orotraqueal de rutina",
"Cirugía de distracción mandibular en las primeras 24 h en todos"
],
"e": "La glosoptosis por micrognatia mejora en prono. Si persiste la obstrucción se usa cánula nasofaríngea; la distracción mandibular o la traqueostomía quedan para casos graves."
},
{
"n": 78,
"l": 3,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "Sobre las metas de manejo de la hernia diafragmática congénita en las primeras horas (consenso CDH EURO), es correcto:",
"o": [
"Aceptar SpO₂ preductal de 80–95 % y PaCO₂ de 50–70 mmHg con PIP ≤25 cmH₂O",
"Buscar SpO₂ posductal >95 %",
"Hiperventilar para PaCO₂ <30 mmHg",
"Iniciar VAFO en todos antes de intentar ventilación convencional"
],
"e": "La estrategia es «ventilación gentil»: tolerar saturaciones preductales bajas en las primeras horas e hipercapnia moderada para evitar el barotrauma del pulmón hipoplásico. La reparación quirúrgica se difiere hasta la estabilización."
},
{
"n": 79,
"l": 3,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "RN de 2 semanas en nutrición enteral con dificultad respiratoria y derrame pleural derecho. Observe la radiografía. El líquido es lechoso, con triglicéridos de 250 mg/dL y 90 % de linfocitos. ¿Diagnóstico y manejo inicial?",
"o": [
"Quilotórax: drenaje, fórmula con triglicéridos de cadena media o ayuno con nutrición parenteral; considerar octreotida",
"Empiema: cambiar antibióticos",
"Hemotórax: transfusión",
"Derrame paraneumónico: solo observación"
],
"e": "Triglicéridos >110 mg/dL y linfocitos >80 % confirman quilotórax (con alimentación enteral). Puede ser congénito o posquirúrgico. Los triglicéridos de cadena media se absorben directamente a la porta y reducen el flujo linfático.",
"c": 1,
"f": {
"k": "rx",
"s": "eff"
}
},
{
"n": 80,
"l": 3,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "Feto con malformación congénita de la vía aérea pulmonar (MCVAP). ¿Qué hallazgo prenatal se asocia a mayor riesgo de hidropesía?",
"o": [
"Índice volumen-cabeza de la lesión (CVR) >1.6",
"Lesión microquística pequeña con CVR 0.3",
"Lesión que disminuye de tamaño después de la semana 28",
"Ausencia de desplazamiento del mediastino"
],
"e": "Un CVR >1.6 se asocia con alto riesgo de hidropesía y puede orientar al uso de esteroides prenatales (lesiones microquísticas) o intervención fetal (lesiones macroquísticas)."
},
{
"n": 81,
"l": 4,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "En la hernia diafragmática izquierda aislada, ¿qué combinación prenatal predice el peor pronóstico y en qué casos mostró beneficio la oclusión traqueal fetal (FETO)?",
"o": [
"Relación pulmón-cabeza observada/esperada <25 % con hígado intratorácico; FETO aumentó la supervivencia en hernia izquierda grave (ensayo TOTAL)",
"LHR o/e >45 % con hígado abdominal; FETO beneficia a todos",
"Lado derecho con LHR normal; FETO está contraindicada en todos",
"El pronóstico no puede estimarse antes del nacimiento"
],
"e": "O/E LHR <25 % e hígado «arriba» indican hipoplasia grave. En el ensayo TOTAL (NEJM 2021) la FETO mejoró la supervivencia en HDC izquierda grave (≈40 % vs 15 %), a costa de más parto pretérmino.",
"c": 1
},
{
"n": 82,
"l": 4,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "RN de término con hipertensión pulmonar grave refractaria a óxido nítrico y ECMO, radiografía casi normal y malformaciones gastrointestinales asociadas. ¿Qué diagnóstico debe considerarse?",
"o": [
"Displasia alveolocapilar con desalineación de las venas pulmonares (FOXF1)",
"Taquipnea transitoria",
"Deficiencia de surfactante por inmadurez",
"Neumotórax oculto"
],
"e": "Es una causa letal de hipertensión pulmonar neonatal refractaria; se asocia a anomalías gastrointestinales, cardiacas y genitourinarias. Se diagnostica por biopsia o estudio genético de FOXF1, lo que evita tratamientos fútiles prolongados.",
"c": 1
},
{
"n": 83,
"l": 1,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "Concentración inicial de oxígeno recomendada al iniciar VPP en la reanimación de un RN de 38 semanas:",
"o": [
"21 %",
"100 %",
"60 %",
"40 %"
],
"e": "En ≥35 semanas se inicia con aire ambiente; en <35 semanas con 21–30 %, ajustando según la SpO₂ preductal y los objetivos por minuto de vida."
},
{
"n": 84,
"l": 1,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "Durante la ventilación con presión positiva, el indicador más importante de que la ventilación es eficaz es:",
"o": [
"El aumento de la frecuencia cardiaca",
"El cambio de coloración de la piel",
"La presencia de movimientos de las extremidades",
"La normalización de la glucosa"
],
"e": "Si la FC no mejora se revisa la ventilación (pasos correctivos MR. SOPA) y se confirma el movimiento del tórax."
},
{
"n": 85,
"l": 2,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "RN intubado con frecuencia cardiaca de 50 lpm tras 30 s de ventilación eficaz. ¿Siguiente paso?",
"o": [
"Iniciar compresiones torácicas coordinadas 3:1, aumentar FiO₂ a 100 % y colocar acceso umbilical",
"Administrar adrenalina antes de las compresiones",
"Continuar solo con VPP otros 2 minutos",
"Administrar bicarbonato"
],
"e": "Las compresiones se inician si la FC es <60 lpm después de al menos 30 s de VPP eficaz, idealmente por vía aérea alternativa. Se realizan 90 compresiones y 30 ventilaciones por minuto."
},
{
"n": 86,
"l": 2,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "Dosis de adrenalina intravenosa en la reanimación neonatal:",
"o": [
"0.01–0.03 mg/kg (0.1–0.3 mL/kg de la solución de 0.1 mg/mL)",
"0.1–0.3 mg/kg intravenosa",
"1 mg en bolo",
"0.5 mg/kg por vía endotraqueal"
],
"e": "Por vía endotraqueal se usa una dosis mayor (0.05–0.1 mg/kg), con absorción menos confiable. Puede repetirse cada 3–5 minutos si la FC sigue <60 lpm."
},
{
"n": 87,
"l": 2,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "¿En qué situación está indicada la mascarilla laríngea en la reanimación neonatal?",
"o": [
"RN de ≥34 semanas cuando la ventilación con mascarilla facial no es eficaz o la intubación no es posible",
"En todos los prematuros de menos de 28 semanas",
"Para aspirar meconio de la tráquea",
"Para administrar adrenalina en primera línea"
],
"e": "Es una vía aérea alternativa eficaz en RN de ≥34 semanas (≈2 kg o más). No se recomienda para aspirar secreciones traqueales ni para administrar medicamentos."
},
{
"n": 88,
"l": 4,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "Como soporte primario para dificultad respiratoria en prematuros de ≥28 semanas (ensayo HIPSTER), la cánula nasal de alto flujo comparada con CPAP:",
"o": [
"Tuvo mayor tasa de fracaso del tratamiento, aunque la mayoría se rescató con CPAP",
"Tuvo menor fracaso y menor necesidad de intubación",
"Fue equivalente en todos los desenlaces",
"Aumentó la mortalidad"
],
"e": "HIPSTER (Roberts, NEJM 2016) se detuvo por mayor fracaso con alto flujo; la tasa de intubación no difirió porque se usó CPAP de rescate. El alto flujo es más útil después de la extubación o en el destete."
},
{
"n": 89,
"l": 3,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "En el ensayo SAIL, la insuflación sostenida inicial en prematuros extremos:",
"o": [
"Se asoció con mayor mortalidad temprana y no se recomienda",
"Redujo la displasia broncopulmonar a la mitad",
"Disminuyó la necesidad de intubación sin efectos adversos",
"Es la maniobra inicial de elección según el NRP"
],
"e": "SAIL (Kirpalani, JAMA 2019) se suspendió por exceso de muertes en las primeras 48 h sin beneficio en muerte o DBP. Las guías desaconsejan su uso rutinario."
},
{
"n": 90,
"l": 3,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "Tras intubar a un RN en paro cardiaco, el detector colorimétrico de CO₂ no cambia de color pese a que el tubo se visualizó entre las cuerdas. ¿Explicación más probable?",
"o": [
"Flujo pulmonar muy bajo por gasto cardiaco mínimo: falso negativo con el tubo en tráquea",
"El tubo está necesariamente en el esófago",
"El detector siempre cambia de color en cualquier circunstancia",
"Exceso de CO₂ que satura el detector"
],
"e": "Sin flujo pulmonar no llega CO₂ al detector. En el paro o la bradicardia extrema se confirma la posición por visualización, movimiento del tórax, auscultación y mejoría de la FC.",
"c": 1
},
{
"n": 91,
"l": 2,
"t": "SDR y surfactante",
"tt": "Respiratory distress syndrome",
"s": "A 30-week infant is placed on CPAP 6 cmH₂O at birth. At 1 hour of life the FiO₂ requirement is 0.40 and work of breathing is increasing. What is the best next step?",
"o": [
"Give surfactant, preferably by a less invasive technique (LISA/MIST) while on CPAP",
"Continue CPAP and wait until FiO₂ exceeds 0.60",
"Switch to low-flow nasal cannula",
"Start inhaled nitric oxide"
],
"e": "European guidelines recommend surfactant when FiO₂ exceeds 0.30 on CPAP of at least 6 cmH₂O; early rescue surfactant reduces air leak and death or BPD compared with delayed treatment.",
"c": 1,
"en": 1
},
{
"n": 92,
"l": 3,
"t": "TTRN, SAM y neumonía",
"tt": "Transient tachypnea vs pneumonia",
"s": "A 39-week infant born by elective cesarean has had tachypnea of 70–80/min since birth. At 18 hours she needs FiO₂ 0.45, has temperature instability and poor perfusion. Maternal GBS status is unknown. What is the best next step?",
"o": [
"Obtain a blood culture and start ampicillin and gentamicin; do not attribute the picture to TTN",
"Reassure: TTN can worsen for up to 72 hours",
"Give furosemide to clear lung fluid",
"Start nebulized salbutamol"
],
"e": "TTN improves over the first day; rising oxygen needs with systemic signs suggest pneumonia or sepsis. Early-onset sepsis must be treated empirically while cultures are pending.",
"c": 1,
"en": 1
},
{
"n": 93,
"l": 4,
"t": "Fugas aéreas",
"tt": "Air leak and pulmonary hypoplasia",
"s": "A term infant with a history of severe oligohydramnios develops a spontaneous pneumothorax at 2 hours of life and needs high pressures to oxygenate. Which evaluation is most important?",
"o": [
"Renal ultrasound and assessment for pulmonary hypoplasia (renal agenesis or dysplasia, prolonged rupture of membranes)",
"Sweat chloride test",
"Barium swallow",
"Cranial ultrasound only"
],
"e": "Pulmonary hypoplasia from oligohydramnios (Potter sequence, obstructive uropathy, prolonged rupture) predisposes to air leak and persistent pulmonary hypertension. Identifying it changes prognosis and counseling.",
"c": 1,
"en": 1
},
{
"n": 94,
"l": 3,
"t": "Ventilación mecánica",
"tt": "Mechanical ventilation troubleshooting",
"s": "A ventilated preterm infant suddenly desaturates. Chest rise is poor, the high-pressure alarm sounds, expired tidal volume falls to near zero and the CO₂ detector shows no color change. Breath sounds are equal and faint. What is the most likely cause?",
"o": [
"Endotracheal tube obstruction: suction or replace the tube",
"Bilateral tension pneumothorax",
"Ventilator power failure",
"Pulmonary hemorrhage"
],
"e": "Use the DOPE mnemonic (Displacement, Obstruction, Pneumothorax, Equipment). High pressure with no delivered volume and no exhaled CO₂ points to an obstructed tube; hand-bag and replace it if suction fails.",
"c": 1,
"en": 1
},
{
"n": 95,
"l": 4,
"t": "Ventilación mecánica",
"tt": "High-frequency ventilation",
"s": "A 26-week infant on HFOV has FiO₂ 0.65 with adequate PaCO₂. The chest X-ray shows lung expansion to 6 posterior ribs with no air leak. What is the most appropriate adjustment?",
"o": [
"Increase mean airway pressure stepwise to recruit lung volume until oxygenation improves",
"Increase the frequency (Hz)",
"Decrease mean airway pressure",
"Increase amplitude only"
],
"e": "Under-inflation (6 ribs) with high FiO₂ indicates lung volume below the optimal point. Oxygenation on HFOV depends on MAP; recruit in 1–2 cmH₂O steps, then wean MAP once FiO₂ falls to avoid overdistension.",
"c": 1,
"en": 1
},
{
"n": 96,
"l": 2,
"t": "Apnea del prematuro",
"tt": "Apnea of prematurity",
"s": "A 27-week infant has frequent apnea and bradycardia episodes on day 2. What is the recommended caffeine citrate regimen?",
"o": [
"Loading dose 20 mg/kg, then 5–10 mg/kg once daily",
"Loading dose 2 mg/kg, then 0.5 mg/kg daily",
"10 mg/kg every 8 hours without loading",
"Single dose of 50 mg/kg"
],
"e": "Caffeine citrate 20 mg/kg is equivalent to 10 mg/kg caffeine base. Its long half-life in preterm infants allows once-daily dosing; serum levels are rarely needed.",
"c": 1,
"en": 1
},
{
"n": 97,
"l": 3,
"t": "Displasia broncopulmonar",
"tt": "Bronchopulmonary dysplasia",
"s": "A former 25-week infant at 36 weeks postmenstrual age is on nasal CPAP 6 cmH₂O with FiO₂ 0.25. According to the Jensen (2019) grading, how is his BPD classified?",
"o": [
"Grade 2",
"Grade 1",
"Grade 3",
"No BPD"
],
"e": "Jensen grading: grade 1, nasal cannula ≤2 L/min; grade 2, nasal cannula >2 L/min or non-invasive positive pressure; grade 3, invasive ventilation — regardless of FiO₂.",
"c": 1,
"en": 1
},
{
"n": 98,
"l": 4,
"t": "Malformaciones y vía aérea",
"tt": "Congenital diaphragmatic hernia",
"s": "A term infant with left CDH is intubated at birth. At 40 minutes: preductal SpO₂ 86 %, postductal SpO₂ 70 %, pH 7.24, PaCO₂ 62 mmHg on PIP 24 cmH₂O, PEEP 4 and FiO₂ 0.6. Blood pressure is normal. What is the best management?",
"o": [
"Accept these values and continue gentle ventilation; avoid escalating pressures or hyperventilation",
"Increase PIP to 32 cmH₂O to normalize PaCO₂",
"Start ECMO immediately",
"Perform urgent surgical repair"
],
"e": "CDH EURO targets accept preductal SpO₂ 80–95 % and PaCO₂ 50–70 mmHg in the first hours. Chasing postductal saturation or normocapnia causes barotrauma to the hypoplastic lungs.",
"c": 1,
"en": 1
},
{
"n": 99,
"l": 3,
"t": "Malformaciones y vía aérea",
"tt": "Airway anomalies",
"s": "A 6-week-old infant has recurrent coughing and choking with feeds and two episodes of right upper lobe pneumonia. The esophagus was patent at birth. Which diagnosis must be excluded?",
"o": [
"H-type tracheoesophageal fistula, using a prone pull-back esophagram or bronchoscopy",
"Laryngomalacia",
"Choanal atresia",
"Congenital lobar emphysema"
],
"e": "An H-type fistula without atresia presents late with feeding-associated cough and recurrent aspiration. Standard contrast studies may miss it; bronchoscopy with esophagoscopy is often diagnostic.",
"c": 1,
"en": 1
},
{
"n": 100,
"l": 2,
"t": "Reanimación y soporte no invasivo",
"tt": "Neonatal resuscitation",
"s": "A term newborn is apneic with a heart rate of 80 bpm. After 15 seconds of face-mask PPV the heart rate is unchanged and the chest is not moving. What should be done next?",
"o": [
"Perform ventilation corrective steps (MR. SOPA): mask adjustment, reposition, suction, open mouth, increase pressure, alternative airway",
"Start chest compressions",
"Give epinephrine through the umbilical vein",
"Increase FiO₂ to 100 % and continue the same ventilation"
],
"e": "Without chest movement the ventilation is ineffective; compressions are not indicated until the heart rate is <60 bpm after 30 seconds of ventilation that moves the chest.",
"c": 1,
"en": 1
},
{
"n": 101,
"l": 1,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "¿En qué etapa del desarrollo pulmonar se forman los alveolos verdaderos?",
"o": [
"Alveolar (≈36 semanas de gestación en adelante, continúa en la infancia)",
"Embrionaria",
"Seudoglandular",
"Canalicular"
],
"e": "La alveolarización inicia al final de la gestación y continúa durante los primeros años. La prematurez y la ventilación la interrumpen, base de la «nueva» DBP.",
"par": 1
},
{
"n": 102,
"l": 1,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "¿Qué célula sintetiza y secreta el surfactante pulmonar?",
"o": [
"Neumocito tipo II",
"Neumocito tipo I",
"Macrófago alveolar",
"Célula caliciforme bronquial"
],
"e": "El neumocito tipo II almacena el surfactante en cuerpos lamelares y lo secreta al alveolo; también es progenitor del neumocito tipo I.",
"par": 2
},
{
"n": 103,
"l": 1,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "¿Qué evalúa la escala de Silverman-Andersen?",
"o": [
"La gravedad de la dificultad respiratoria: a mayor puntuación, mayor gravedad",
"La madurez neurológica del recién nacido",
"El riesgo de sepsis temprana",
"La adaptación cardiovascular al minuto 5"
],
"e": "Califica de 0 a 2 cinco signos: movimientos toracoabdominales, tiraje intercostal, retracción xifoidea, aleteo nasal y quejido espiratorio.",
"par": 3
},
{
"n": 104,
"l": 2,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "En el síndrome de dificultad respiratoria por déficit de surfactante (distensibilidad baja), la constante de tiempo es:",
"o": [
"Corta, lo que permite frecuencias altas con tiempos inspiratorios cortos sin atrapamiento",
"Larga, por lo que se requieren tiempos espiratorios prolongados",
"Igual a la del pulmón sano",
"Imposible de estimar"
],
"e": "Constante de tiempo = distensibilidad × resistencia. Con distensibilidad baja el pulmón se llena y vacía rápido; en el SAM o la DBP (resistencia alta) la constante es larga y hay riesgo de atrapamiento.",
"par": 4
},
{
"n": 105,
"l": 2,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "Tras la aireación pulmonar al nacer, el líquido pulmonar fetal se desplaza primero hacia:",
"o": [
"El intersticio perialveolar, desde donde se elimina en horas por linfáticos y capilares",
"La tráquea, para salir por la boca",
"La cavidad pleural de forma permanente",
"El tubo digestivo"
],
"e": "Las primeras inspiraciones empujan el líquido de la vía aérea al intersticio; mientras se reabsorbe puede aumentar transitoriamente la presión intersticial, lo que explica la taquipnea transitoria.",
"par": 5
},
{
"n": 106,
"l": 3,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "¿Cuál de los siguientes desplaza la curva de disociación de la hemoglobina hacia la DERECHA (menor afinidad por el oxígeno)?",
"o": [
"Acidosis, hipercapnia, hipertermia y aumento del 2,3-DPG",
"Alcalosis y hipotermia",
"Predominio de hemoglobina fetal",
"Hipocapnia"
],
"e": "El desplazamiento a la derecha facilita la liberación tisular de oxígeno. La HbF, la alcalosis y la hipotermia lo desplazan a la izquierda.",
"par": 6
},
{
"n": 107,
"l": 4,
"t": "Desarrollo y fisiología pulmonar",
"tt": "Desarrollo y fisiología pulmonar",
"s": "RN de término con SDR grave sin respuesta sostenida al surfactante; un hermano falleció por un cuadro similar. ¿Qué gen es la causa más frecuente de deficiencia grave de surfactante con herencia autosómica recesiva?",
"o": [
"ABCA3",
"SFTPC con herencia dominante",
"CFTR",
"NKX2-1 por deleción paterna"
],
"e": "Las variantes bialélicas de ABCA3 (y de SFTPB) causan insuficiencia respiratoria neonatal grave y a menudo letal; SFTPC suele ser dominante y de inicio más tardío.",
"par": 7,
"c": 1
},
{
"n": 108,
"l": 1,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Esquema alternativo de esteroides prenatales con dexametasona:",
"o": [
"6 mg IM cada 12 h, 4 dosis",
"12 mg IV dosis única",
"24 mg IM cada 24 h, 2 dosis",
"2 mg VO cada 8 h por 7 días"
],
"e": "La betametasona 12 mg IM cada 24 h por 2 dosis o la dexametasona 6 mg IM cada 12 h por 4 dosis son los esquemas aceptados.",
"par": 10
},
{
"n": 109,
"l": 2,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Según el Consenso Europeo de SDR (2022), en un prematuro con SDR que empeora en CPAP ≥6 cmH₂O, ¿a partir de qué FiO₂ se recomienda surfactante de rescate?",
"o": [
"FiO₂ >0.30",
"FiO₂ >0.60",
"FiO₂ >0.21",
"FiO₂ >0.80"
],
"e": "El umbral de 0.30 permite tratar temprano; la ecografía pulmonar puede ayudar a decidirlo antes.",
"par": 11
},
{
"n": 110,
"l": 2,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Durante la administración de surfactante por catéter fino (LISA/MIST), el recién nacido:",
"o": [
"Mantiene la respiración espontánea y permanece en CPAP durante y después de la administración",
"Debe estar paralizado y ventilado con bolsa",
"Recibe ventilación de alta frecuencia por el catéter",
"Debe permanecer intubado al menos 24 h"
],
"e": "La técnica evita la ventilación con presión positiva invasiva; el surfactante se distribuye con las respiraciones espontáneas.",
"par": 13
},
{
"n": 111,
"l": 2,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Además de la hiperinsulinemia fetal, ¿qué otro factor aumenta el riesgo de SDR a igual edad gestacional?",
"o": [
"Sexo masculino",
"Restricción del crecimiento con estrés crónico",
"Ruptura prolongada de membranas",
"Exposición a esteroides prenatales"
],
"e": "Los andrógenos retrasan la maduración del surfactante. El estrés crónico y la ruptura prolongada pueden acelerar la maduración pulmonar.",
"par": 14
},
{
"n": 112,
"l": 3,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Prematuro de 27 semanas en ventilación con volumen garantizado de 5 mL/kg. Dos horas después del surfactante, la PIP entregada bajó de 22 a 13 cmH₂O. ¿Interpretación y conducta?",
"o": [
"Mejoró la distensibilidad; bajar la FiO₂ y planear la extubación temprana a soporte no invasivo",
"Hay obstrucción del tubo; cambiarlo de inmediato",
"Hay neumotórax; colocar sonda pleural",
"Aumentar el volumen objetivo a 8 mL/kg"
],
"e": "En volumen garantizado el ventilador reduce automáticamente la presión cuando mejora la distensibilidad («autodestete»).",
"par": 15,
"c": 1
},
{
"n": 113,
"l": 4,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "¿Cuál es el principal factor de riesgo de hemorragia pulmonar en prematuros extremos tras recibir surfactante?",
"o": [
"Persistencia del conducto arterioso con cortocircuito de izquierda a derecha",
"Uso de esteroides prenatales",
"Hipocapnia",
"Alimentación enteral trófica"
],
"e": "Al bajar la resistencia pulmonar tras el surfactante aumenta el flujo ductal I→D y la presión capilar pulmonar, con edema hemorrágico. Otros factores: RCIU, coagulopatía y sepsis.",
"par": 16
},
{
"n": 114,
"l": 3,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "En el ensayo de betametasona para parto pretérmino tardío (ALPS), ¿cuál fue el efecto adverso neonatal más frecuente?",
"o": [
"Hipoglucemia neonatal",
"Hemorragia intraventricular",
"Enterocolitis necrosante",
"Sepsis temprana"
],
"e": "Por eso, si se administra betametasona después de las 34 semanas, el RN requiere vigilancia de glucosa.",
"par": 17
},
{
"n": 115,
"l": 3,
"t": "SDR y surfactante",
"tt": "SDR y surfactante",
"s": "Prematuro de 28 semanas en CPAP 6 cmH₂O con FiO₂ 0.27 a la hora de vida. Observe la ecografía pulmonar. ¿Qué indica este patrón?",
"o": [
"Puntuación ecográfica alta que predice la necesidad de surfactante; es razonable administrarlo sin esperar más FiO₂",
"Pulmón normal aireado",
"Neumotórax",
"Derrame pleural"
],
"e": "El patrón de líneas B coalescentes con pleura engrosada indica déficit de surfactante. Una puntuación ecográfica elevada predice el fracaso del CPAP antes de que suba la FiO₂.",
"par": 18,
"c": 1,
"f": {
"k": "lus",
"s": "white"
}
},
{
"n": 116,
"l": 1,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "Evolución típica de la taquipnea transitoria del recién nacido:",
"o": [
"Mejoría progresiva en 24–72 h con soporte mínimo",
"Empeoramiento progresivo durante la primera semana",
"Evolución habitual a displasia broncopulmonar",
"Requiere siempre ventilación mecánica"
],
"e": "Si la dificultad aumenta o persiste más de 72 h, deben buscarse otras causas: neumonía/sepsis, SDR, cardiopatía o hipertensión pulmonar.",
"par": 20
},
{
"n": 117,
"l": 2,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "RN de término VIGOROSO con líquido amniótico teñido de meconio. ¿Conducta?",
"o": [
"Cuidados de rutina junto a la madre; no se aspira la tráquea",
"Intubación y aspiración traqueal inmediata",
"Aspiración gástrica obligatoria",
"Lavado broncoalveolar con solución salina"
],
"e": "El RN vigoroso con meconio se maneja como cualquier otro; se puede aspirar boca y nariz con pera si hay secreciones abundantes.",
"par": 21
},
{
"n": 118,
"l": 2,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "¿Cuál es la complicación por fuga aérea más frecuente del síndrome de aspiración de meconio?",
"o": [
"Neumotórax",
"Quilotórax",
"Hemotórax",
"Neumoperitoneo"
],
"e": "La obstrucción parcial por meconio produce un mecanismo de válvula con atrapamiento y sobredistensión alveolar, que favorece el neumotórax.",
"par": 23
},
{
"n": 119,
"l": 2,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "¿Cuál es el microorganismo más frecuente de neumonía congénita y sepsis temprana en el prematuro de muy bajo peso?",
"o": [
"Escherichia coli",
"Staphylococcus epidermidis",
"Pseudomonas aeruginosa",
"Candida albicans"
],
"e": "En el RN de término predomina el estreptococo del grupo B; en el prematuro de muy bajo peso, E. coli, con proporción creciente de cepas resistentes a ampicilina.",
"par": 24
},
{
"n": 120,
"l": 3,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "¿Por qué ya no se recomienda la intubación con aspiración traqueal rutinaria en el RN no vigoroso con meconio?",
"o": [
"No redujo el síndrome de aspiración ni la mortalidad y retrasa el inicio de la ventilación",
"Porque aumenta el riesgo de sepsis",
"Porque el meconio no causa enfermedad pulmonar",
"Porque solo se recomienda en prematuros"
],
"e": "La evidencia no mostró beneficio; la prioridad es ventilar con eficacia en el primer minuto. La aspiración traqueal se reserva para obstrucción de la vía aérea.",
"par": 25
},
{
"n": 121,
"l": 4,
"t": "TTRN, SAM y neumonía",
"tt": "TTRN, SAM y neumonía",
"s": "RN de 41 semanas con SAM en ventilación de alta frecuencia, óxido nítrico 20 ppm y surfactante. A las 6 h el índice de oxigenación es 42 y 45 en dos gasometrías. ¿Siguiente paso?",
"o": [
"Consultar y preparar traslado para ECMO",
"Aumentar el óxido nítrico a 80 ppm",
"Hiperventilar hasta PaCO₂ de 20 mmHg",
"Suspender el surfactante"
],
"e": "Un IO >40 sostenido pese a manejo óptimo es criterio de ECMO. El iNO por encima de 20 ppm no ofrece beneficio adicional y aumenta la metahemoglobina.",
"par": 27,
"c": 1
},
{
"n": 122,
"l": 1,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "El neumotórax espontáneo del RN de término sin ventilación asistida ocurre con mayor frecuencia:",
"o": [
"En las primeras horas de vida, por las presiones transpulmonares altas de las primeras respiraciones",
"Después del primer mes",
"Solo en RN con malformaciones pulmonares",
"Exclusivamente en prematuros"
],
"e": "Ocurre en ≈1–2 % de los RN, en su mayoría asintomáticos o con síntomas leves.",
"par": 28
},
{
"n": 123,
"l": 2,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "¿Está indicado el oxígeno al 100 % («lavado de nitrógeno») en un RN de término con neumotórax pequeño y estable?",
"o": [
"No se recomienda de rutina: la evidencia es escasa y expone a hiperoxia",
"Sí, siempre durante 24 h",
"Sí, solo si la SpO₂ es normal",
"Sí, en lugar de cualquier drenaje"
],
"e": "Los estudios no muestran que acelere la resolución de forma relevante; se prefiere observación con oxígeno solo para mantener la SpO₂ objetivo.",
"par": 30
},
{
"n": 124,
"l": 3,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "¿Qué diferencia radiológica distingue el neumopericardio del neumomediastino?",
"o": [
"En el neumopericardio el aire rodea todo el corazón, incluida la cara diafragmática, sin elevar el timo",
"En el neumopericardio el timo aparece elevado en «vela»",
"El neumomediastino rodea la cara inferior del corazón",
"No existen diferencias radiológicas"
],
"e": "El aire pericárdico queda limitado por el pericardio y no se extiende por encima de la raíz de los grandes vasos; el neumomediastino eleva los lóbulos tímicos.",
"par": 33
},
{
"n": 125,
"l": 4,
"t": "Fugas aéreas",
"tt": "Fugas aéreas",
"s": "En el enfisema intersticial pulmonar difuso de un prematuro ventilado, ¿qué estrategia ventilatoria puede limitar su progresión?",
"o": [
"Ventilación de alta frecuencia con la menor presión media posible, aceptando FiO₂ más alta",
"Aumentar el tiempo inspiratorio",
"Aumentar la PEEP a 10 cmH₂O",
"Aumentar la PIP para reclutar"
],
"e": "Reducir la presión media y el volumen corriente disminuye la fuga hacia el intersticio. La alta frecuencia (jet u oscilatoria) entrega volúmenes muy pequeños.",
"par": 35
},
{
"n": 126,
"l": 1,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "En ventilación mecánica convencional, los determinantes principales de la eliminación de CO₂ son:",
"o": [
"El volumen corriente y la frecuencia respiratoria (ventilación minuto)",
"La FiO₂ y la PEEP",
"El tiempo inspiratorio y la FiO₂",
"La presión media y la FiO₂"
],
"e": "La ventilación minuto (VT × FR) determina la PaCO₂; la oxigenación depende de la FiO₂ y de la presión media de la vía aérea.",
"par": 36
},
{
"n": 127,
"l": 2,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Volumen corriente objetivo inicial habitual en la ventilación con objetivo de volumen en un prematuro con SDR:",
"o": [
"4–6 mL/kg (≈5 mL/kg)",
"10–12 mL/kg",
"1–2 mL/kg",
"8–10 mL/kg"
],
"e": "Volúmenes de 4–6 mL/kg limitan el volutrauma; en prematuros muy pequeños puede requerirse algo más por el espacio muerto del sensor.",
"par": 37
},
{
"n": 128,
"l": 1,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "RN de 1 kg y 28 semanas que requiere intubación. ¿Tubo endotraqueal y profundidad aproximada al labio?",
"o": [
"2.5 mm; ≈7 cm",
"3.5 mm; ≈9 cm",
"3.0 mm; ≈8.5 cm",
"2.0 mm; ≈5 cm"
],
"e": "Para <1 kg o <28 semanas se usa tubo de 2.5 mm. La profundidad puede estimarse por peso (peso en kg + 6) o, mejor, por longitud nasotragal/edad gestacional.",
"par": 38
},
{
"n": 129,
"l": 2,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "¿Qué riesgo implica la hipocapnia (PaCO₂ <30 mmHg) en el prematuro ventilado?",
"o": [
"Leucomalacia periventricular por vasoconstricción cerebral",
"Hemorragia pulmonar",
"Cierre prematuro del ductus",
"Hipercalcemia"
],
"e": "La hipocapnia reduce el flujo sanguíneo cerebral y se asocia a leucomalacia periventricular y a displasia broncopulmonar; por ello se vigila la PaCO₂ con frecuencia.",
"par": 39
},
{
"n": 130,
"l": 3,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Al cambiar de ventilación convencional a alta frecuencia oscilatoria en un prematuro con SDR, la presión media inicial suele ajustarse:",
"o": [
"2–3 cmH₂O por encima de la presión media en convencional, con reclutamiento progresivo según la oxigenación",
"5 cmH₂O por debajo de la presión media en convencional",
"Al mismo valor que la PIP previa",
"A 30 cmH₂O en todos los casos"
],
"e": "La estrategia de volumen pulmonar óptimo recluta con incrementos escalonados y luego desciende hasta la presión de cierre, guiada por FiO₂ y radiografía.",
"par": 44
},
{
"n": 131,
"l": 3,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "Prematuro en volumen garantizado: aparece la alarma de «volumen corriente bajo» y la PIP entregada está en el límite máximo programado. ¿Primera conducta?",
"o": [
"Evaluar al paciente y el tubo (obstrucción, desplazamiento, neumotórax, atelectasia) antes de subir el límite de PIP",
"Subir el límite de PIP de inmediato al máximo",
"Cambiar a ventilación limitada por presión sin evaluar",
"Disminuir la PEEP"
],
"e": "La alarma indica que el ventilador no puede entregar el volumen con la presión permitida: hay que identificar la causa (DONE: desplazamiento, obstrucción, neumotórax, equipo).",
"par": 45,
"c": 1
},
{
"n": 132,
"l": 4,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "RN en ventilación de alta frecuencia oscilatoria con PaCO₂ de 30 mmHg y oxigenación adecuada. ¿Ajuste?",
"o": [
"Disminuir la amplitud (o aumentar la frecuencia en Hz)",
"Aumentar la amplitud",
"Disminuir la presión media",
"Aumentar la FiO₂"
],
"e": "En VAFO la eliminación de CO₂ depende sobre todo del volumen oscilatorio: menor amplitud o mayor frecuencia reducen la ventilación.",
"par": 46,
"c": 1
},
{
"n": 133,
"l": 4,
"t": "Ventilación mecánica",
"tt": "Ventilación mecánica",
"s": "En prematuros extremos que se extuban a CPAP, ¿qué nivel de presión posextubación se ha asociado con menor fracaso de la extubación?",
"o": [
"7–9 cmH₂O frente a 4–6 cmH₂O",
"2–3 cmH₂O",
"12–15 cmH₂O",
"El nivel de CPAP no influye"
],
"e": "Presiones de CPAP más altas mantienen mejor la capacidad residual funcional; la ventilación nasal (NIPPV) también reduce la reintubación frente al CPAP.",
"par": 47,
"c": 1
},
{
"n": 134,
"l": 1,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "¿Cuáles son las principales toxicidades de la hiperoxia en el prematuro?",
"o": [
"Retinopatía del prematuro y displasia broncopulmonar",
"Hipoglucemia e hipocalcemia",
"Enterocolitis necrosante y colestasis",
"Hidrocefalia y convulsiones"
],
"e": "El oxígeno genera radicales libres que dañan tejidos inmaduros; por eso se fijan límites de alarma de SpO₂ y se evitan picos de hiperoxia.",
"par": 49
},
{
"n": 135,
"l": 2,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "Observe la gasometría arterial de un prematuro de 2 días en ventilación convencional. ¿Interpretación y conducta?",
"o": [
"Alcalosis respiratoria por hiperventilación; disminuir la frecuencia o el volumen corriente",
"Acidosis metabólica; administrar bicarbonato",
"Acidosis respiratoria; aumentar la frecuencia",
"Gasometría normal; sin cambios"
],
"e": "pH alto con PaCO₂ baja y HCO₃⁻ normal indica alcalosis respiratoria aguda por ventilación excesiva; la hipocapnia se asocia a daño de sustancia blanca.",
"par": 50,
"c": 1,
"f": {
"k": "gas",
"v": {
"pH": "7.49",
"PaCO₂": "27 mmHg",
"PaO₂": "82 mmHg",
"HCO₃⁻": "20 mEq/L",
"EB": "−2"
}
}
},
{
"n": 136,
"l": 2,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "Respecto a la medición transcutánea de CO₂ (TcPCO₂) en el recién nacido, es correcto que:",
"o": [
"Sigue bien la tendencia de la PaCO₂, pero requiere calibración y rotar el sitio para evitar quemaduras",
"Sustituye por completo a la gasometría arterial",
"Es imprecisa en todo recién nacido y no debe usarse",
"Mide la oxigenación tisular cerebral"
],
"e": "La TcPCO₂ es útil para monitoreo continuo y ajustes ventilatorios; la mala perfusión cutánea y el edema reducen su exactitud.",
"par": 51
},
{
"n": 137,
"l": 3,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "Lactante de 3 meses con DBP grave en tratamiento con furosemida y clorotiazida. Observe la gasometría (cloro sérico 82 mEq/L, K⁺ 2.9 mEq/L). ¿Interpretación y conducta?",
"o": [
"Alcalosis metabólica hipoclorémica por diuréticos con hipercapnia compensadora; suplementar cloruro de potasio",
"Acidosis respiratoria aguda; intubar",
"Acidosis metabólica; dar bicarbonato",
"Gasometría normal para DBP"
],
"e": "La pérdida de cloro y potasio por diuréticos produce alcalosis metabólica, que provoca hipoventilación compensadora y puede dificultar el destete del soporte.",
"par": 52,
"c": 1,
"f": {
"k": "gas",
"v": {
"pH": "7.50",
"PaCO₂": "58 mmHg",
"PaO₂": "60 mmHg",
"HCO₃⁻": "44 mEq/L",
"EB": "+17"
}
}
},
{
"n": 138,
"l": 3,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "¿Qué mostró el metaanálisis prospectivo NeOProM al comparar SpO₂ objetivo de 85–89 % frente a 91–95 % en prematuros <28 semanas?",
"o": [
"Mayor mortalidad y más enterocolitis necrosante con el objetivo bajo, con menos retinopatía tratada",
"Menor mortalidad con el objetivo bajo",
"Ninguna diferencia en ningún desenlace",
"Más displasia broncopulmonar con el objetivo bajo"
],
"e": "Por estos resultados se recomienda un objetivo de SpO₂ de 90–94/95 % en prematuros que reciben oxígeno.",
"par": 53
},
{
"n": 139,
"l": 3,
"t": "Gasometría y oxigenoterapia",
"tt": "Gasometría y oxigenoterapia",
"s": "RN ventilado con presión media de 14 cmH₂O, FiO₂ 0.7 y SpO₂ preductal de 88 %. ¿Índice de saturación de oxígeno (OSI)?",
"o": [
"≈11",
"≈4",
"≈25",
"≈0.11"
],
"e": "OSI = (PMVA × FiO₂ × 100) / SpO₂ = (14 × 70) / 88 ≈ 11. Es una alternativa no invasiva al índice de oxigenación (aproximadamente la mitad del IO).",
"par": 54,
"c": 1
},
{
"n": 140,
"l": 1,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "La respiración periódica del prematuro se caracteriza por:",
"o": [
"Pausas de 5–10 s que alternan con respiración regular, sin bradicardia ni desaturación significativas",
"Pausas de más de 20 s con bradicardia",
"Respiración rápida y superficial continua",
"Apnea exclusivamente obstructiva"
],
"e": "Es un patrón benigno por inmadurez del control respiratorio; no requiere tratamiento.",
"par": 56
},
{
"n": 141,
"l": 1,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "¿Cuál es el mecanismo de acción principal de la cafeína en la apnea del prematuro?",
"o": [
"Antagonismo de los receptores de adenosina",
"Agonismo β₂ adrenérgico",
"Inhibición de la acetilcolinesterasa",
"Bloqueo de canales de calcio"
],
"e": "Al bloquear la adenosina aumenta el impulso respiratorio central, la sensibilidad al CO₂ y la contractilidad diafragmática.",
"par": 57
},
{
"n": 142,
"l": 2,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "¿Cuál es el efecto adverso más frecuente de la cafeína a dosis habituales?",
"o": [
"Taquicardia e irritabilidad, con menor ganancia de peso transitoria",
"Convulsiones",
"Insuficiencia renal aguda",
"Hipoglucemia grave"
],
"e": "La cafeína tiene un margen terapéutico amplio; ante taquicardia sostenida (>180 lpm) se omite o reduce la dosis.",
"par": 58
},
{
"n": 143,
"l": 2,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "En el registro de monitoreo, ¿qué hallazgo caracteriza una apnea OBSTRUCTIVA?",
"o": [
"Persisten los movimientos torácicos (impedancia) sin flujo aéreo nasal",
"Ausencia de movimientos torácicos y de flujo",
"Frecuencia cardiaca constante y SpO₂ normal siempre",
"Aumento de la frecuencia respiratoria"
],
"e": "El monitor de impedancia detecta movimiento torácico, por lo que no reconoce la apnea obstructiva; puede manifestarse solo como bradicardia y desaturación.",
"par": 59
},
{
"n": 144,
"l": 2,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "Prematuro con apnea, bradicardia de 70 lpm y desaturación que no cede con estimulación táctil. ¿Siguiente paso?",
"o": [
"Ventilación con presión positiva con bolsa-mascarilla",
"Administrar cafeína IV y esperar",
"Compresiones torácicas",
"Aspirar el estómago"
],
"e": "Si la estimulación no restablece la respiración, se ventila de inmediato; la cafeína es tratamiento de mantenimiento, no de rescate.",
"par": 60,
"c": 1
},
{
"n": 145,
"l": 3,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "¿Cuál de las siguientes estrategias NO ha demostrado beneficio para reducir la apnea del prematuro?",
"o": [
"Tratamiento empírico del reflujo gastroesofágico (antiácidos o procinéticos)",
"Citrato de cafeína",
"CPAP nasal",
"Ventilación nasal con presión positiva intermitente"
],
"e": "Los estudios con monitoreo simultáneo no muestran relación temporal entre reflujo y apnea; los antiácidos se asocian a infecciones y enterocolitis.",
"par": 62
},
{
"n": 146,
"l": 3,
"t": "Apnea del prematuro",
"tt": "Apnea del prematuro",
"s": "¿Cuándo se suele suspender la cafeína en un prematuro estable?",
"o": [
"Hacia las 33–35 semanas posmenstruales, tras 5–7 días sin apneas, con vigilancia posterior",
"A las 28 semanas posmenstruales sin importar los eventos",
"Al cumplir 6 meses de edad cronológica",
"Hasta que se retire el oxígeno suplementario, aunque persistan apneas"
],
"e": "Por su vida media larga, el efecto persiste varios días; se vigila al menos 5–7 días tras suspenderla antes del alta.",
"par": 63
},
{
"n": 147,
"l": 1,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "¿Cuál es el principal factor de riesgo de displasia broncopulmonar?",
"o": [
"Menor edad gestacional y peso al nacer",
"Sexo femenino",
"Nacimiento por cesárea",
"Esteroides prenatales"
],
"e": "La inmadurez pulmonar es el determinante principal; se suman ventilación mecánica, hiperoxia, infección y PCA.",
"par": 64
},
{
"n": 148,
"l": 2,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Prematuro de 29 semanas que a las 36 semanas posmenstruales respira aire ambiente, pero requirió oxígeno durante 35 días. Según la definición NIH (2001), ¿qué grado de DBP tiene?",
"o": [
"Leve",
"Moderada",
"Grave",
"No tiene DBP"
],
"e": "Requirió oxígeno ≥28 días; la gravedad se asigna a las 36 semanas: aire ambiente = leve, FiO₂ <0.30 = moderada, FiO₂ ≥0.30 o presión positiva = grave.",
"par": 66,
"c": 1
},
{
"n": 149,
"l": 3,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Según la clasificación de Jensen (2019), un prematuro que a las 36 semanas posmenstruales sigue con ventilación mecánica invasiva tiene DBP:",
"o": [
"Grado 3",
"Grado 1",
"Grado 2",
"No clasificable"
],
"e": "Jensen gradúa según el soporte a las 36 semanas: grado 1 cánula ≤2 L/min, grado 2 cánula >2 L/min o presión positiva no invasiva, grado 3 ventilación invasiva.",
"par": 67
},
{
"n": 150,
"l": 3,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "Esquema de dexametasona a dosis bajas del estudio DART para facilitar la extubación:",
"o": [
"0.15 mg/kg/día por 3 días con descenso progresivo hasta completar 10 días (dosis total ≈0.89 mg/kg)",
"0.5 mg/kg/día por 42 días",
"1 mg/kg dosis única",
"0.05 mg/kg/día por 3 meses"
],
"e": "El esquema corto de dosis bajas facilitó la extubación sin aumentar la parálisis cerebral, a diferencia de los esquemas altos y prolongados.",
"par": 68
},
{
"n": 151,
"l": 1,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "¿Qué medida nutricional es fundamental en el lactante con DBP?",
"o": [
"Aporte calórico alto (≈120–150 kcal/kg/día) con restricción hídrica moderada",
"Restricción calórica para reducir CO₂",
"Dieta exclusiva de soluciones glucosadas",
"Aumento del líquido a 200 mL/kg/día"
],
"e": "El trabajo respiratorio aumenta el gasto energético; un crecimiento adecuado favorece la reparación pulmonar.",
"par": 69
},
{
"n": 152,
"l": 4,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "En prematuros ventilados entre los días 14 y 28 de vida, ¿qué mostró la hidrocortisona del ensayo de la NICHD (Watterberg, 2022)?",
"o": [
"No aumentó la supervivencia sin DBP moderada o grave",
"Redujo la mortalidad a la mitad",
"Aumentó la parálisis cerebral",
"Duplicó la perforación intestinal"
],
"e": "La hidrocortisona tardía facilitó en algunos casos la extubación, pero no mejoró el desenlace principal.",
"par": 70
},
{
"n": 153,
"l": 4,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "¿Qué mostró el ensayo NEUROSIS con budesonida inhalada temprana en prematuros extremos?",
"o": [
"Redujo la DBP, pero con una tendencia a mayor mortalidad",
"Aumentó la DBP",
"Redujo la mortalidad sin cambiar la DBP",
"No tuvo ningún efecto"
],
"e": "A los 2 años la mortalidad fue mayor en el grupo de budesonida, por lo que no se recomienda su uso rutinario.",
"par": 71
},
{
"n": 154,
"l": 4,
"t": "Displasia broncopulmonar",
"tt": "Displasia broncopulmonar",
"s": "¿Cuál es el vasodilatador pulmonar oral de uso más frecuente en lactantes con DBP e hipertensión pulmonar?",
"o": [
"Sildenafil",
"Nifedipino",
"Bosentán como primera línea universal",
"Propranolol"
],
"e": "El sildenafil (inhibidor de PDE-5) es el más utilizado tras optimizar el soporte respiratorio y descartar cortocircuitos y aspiración.",
"par": 72
},
{
"n": 155,
"l": 1,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "¿Qué prueba a la cabecera orienta al diagnóstico de atresia de coanas?",
"o": [
"Imposibilidad de pasar una sonda de 5–6 Fr por cada narina",
"Transiluminación del tórax",
"Prueba de hiperoxia",
"Radiografía de abdomen"
],
"e": "La confirmación es por tomografía. En la forma bilateral se coloca una cánula orofaríngea (o chupón tipo McGovern) mientras se resuelve.",
"par": 73
},
{
"n": 156,
"l": 1,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "La secuencia de Pierre Robin se caracteriza por:",
"o": [
"Micrognatia, glosoptosis y obstrucción de la vía aérea (con frecuencia paladar hendido)",
"Atresia de coanas, coloboma y cardiopatía",
"Fístula traqueoesofágica y atresia anal",
"Macroglosia, onfalocele e hipoglucemia"
],
"e": "La retrognatia desplaza la lengua hacia atrás y obstruye la faringe. Puede asociarse a síndrome de Stickler o 22q11.2.",
"par": 77
},
{
"n": 157,
"l": 3,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "En la hernia diafragmática congénita, ¿cuándo se realiza la reparación quirúrgica?",
"o": [
"De forma diferida, tras lograr la estabilización fisiológica",
"En las primeras 2 h de vida como urgencia",
"Solo después de los 6 meses",
"Antes de intubar al paciente"
],
"e": "La HDC es una urgencia fisiológica, no quirúrgica; la cirugía se realiza cuando la hipertensión pulmonar y la hemodinamia están controladas.",
"par": 78
},
{
"n": 158,
"l": 3,
"t": "Malformaciones y vía aérea",
"tt": "Malformaciones y vía aérea",
"s": "Feto de 24 semanas con malformación congénita de la vía aérea pulmonar microquística, índice CVR de 2.0 y ascitis incipiente. ¿Tratamiento prenatal con sustento?",
"o": [
"Betametasona materna",
"Derivación toracoamniótica como primera opción",
"Interrupción inmediata del embarazo",
"Observación sin tratamiento"
],
"e": "Las lesiones microquísticas grandes o con hidrops responden con frecuencia a esteroides maternos; la derivación toracoamniótica se usa en lesiones macroquísticas dominantes.",
"par": 80
},
{
"n": 159,
"l": 1,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "Concentración inicial de oxígeno recomendada al iniciar VPP en un prematuro de menos de 35 semanas:",
"o": [
"21–30 %",
"100 %",
"60 %",
"40–50 % fija"
],
"e": "Después se ajusta según la SpO₂ preductal objetivo por minuto de vida.",
"par": 83
},
{
"n": 160,
"l": 1,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "¿Cuál es el método más preciso para evaluar la frecuencia cardiaca durante la reanimación neonatal avanzada?",
"o": [
"Monitor cardiaco (ECG) con electrodos",
"Palpación del pulso umbilical",
"Auscultación intermitente por 6 s",
"Pulsioximetría en el pie"
],
"e": "La palpación y la auscultación subestiman la FC; el oxímetro tarda en captar la señal con mala perfusión. Se recomienda el ECG cuando se requiere ventilación prolongada o compresiones.",
"par": 84
},
{
"n": 161,
"l": 2,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "Al iniciar compresiones torácicas en la reanimación neonatal, ¿qué ajustes corresponden?",
"o": [
"Aumentar la FiO₂ al 100 % y coordinar 3 compresiones por 1 ventilación (90 compresiones y 30 ventilaciones por minuto)",
"Mantener FiO₂ 21 % y 15:2",
"Ventilar a 60 por minuto sin pausas para compresiones",
"Usar compresiones continuas sin ventilación"
],
"e": "Se intuba o se coloca mascarilla laríngea antes de las compresiones. Se suspende el oxígeno al 100 % en cuanto la FC se recupere y se mida la SpO₂.",
"par": 85
},
{
"n": 162,
"l": 2,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "¿Cuál es una limitación de la mascarilla laríngea en la reanimación neonatal?",
"o": [
"No se recomienda para administrar adrenalina ni para aspirar meconio, y hay pocos datos en <34 semanas",
"No permite ventilar con presión positiva",
"Requiere laringoscopio para colocarla",
"Está contraindicada en RN de término"
],
"e": "Es una alternativa eficaz cuando la VPP con mascarilla falla y la intubación no es posible, en RN de ≥34 semanas o ≥2 kg.",
"par": 87
},
{
"n": 163,
"l": 4,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "¿Qué mostró el ensayo de Manley (2013) sobre la cánula nasal de alto flujo como soporte POSEXTUBACIÓN en prematuros de <32 semanas?",
"o": [
"Fue no inferior al CPAP para evitar el fracaso de extubación y causó menos trauma nasal",
"Fue claramente inferior al CPAP",
"Aumentó la mortalidad",
"Redujo la DBP a la mitad"
],
"e": "A diferencia de su uso como soporte primario (HIPSTER), el alto flujo es una opción razonable posextubación.",
"par": 88
},
{
"n": 164,
"l": 3,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "En prematuros, el pinzamiento tardío del cordón (≥30–60 s) frente al inmediato:",
"o": [
"Reduce la mortalidad hospitalaria y la necesidad de transfusiones",
"Aumenta la hemorragia intraventricular grave",
"Retrasa la reanimación y aumenta la mortalidad",
"Produce policitemia sintomática en la mayoría"
],
"e": "Se recomienda en prematuros que no requieren reanimación inmediata; el ordeño del cordón no se recomienda en <28 semanas por riesgo de hemorragia intraventricular.",
"par": 89
},
{
"n": 165,
"l": 3,
"t": "Reanimación y soporte no invasivo",
"tt": "Reanimación y soporte no invasivo",
"s": "¿Qué puede producir un cambio de color FALSO positivo en el detector colorimétrico de CO₂ cuando el tubo está en el esófago?",
"o": [
"Contaminación del detector con adrenalina o surfactante",
"Gasto cardiaco muy bajo",
"Obstrucción del tubo",
"Tubo de diámetro pequeño"
],
"e": "La adrenalina y el surfactante pueden virar el indicador. El falso negativo (sin cambio con tubo en tráquea) ocurre con flujo pulmonar muy bajo u obstrucción.",
"par": 90
},
{
"n": 166,
"l": 2,
"t": "SDR y surfactante",
"tt": "Respiratory distress syndrome",
"s": "A 28-week infant on CPAP 7 cmH₂O received surfactant by LISA. Four hours later the FiO₂ requirement is again 0.45 with increasing work of breathing and a white-out pattern on lung ultrasound. What is the next step?",
"o": [
"Give a second dose of surfactant",
"Stop CPAP and observe",
"Start inhaled nitric oxide",
"Give furosemide"
],
"e": "European guidelines support a second, and occasionally a third, surfactant dose when there is ongoing evidence of RDS with persistent oxygen requirement.",
"par": 91,
"en": 1,
"c": 1
},
{
"n": 167,
"l": 3,
"t": "TTRN, SAM y neumonía",
"tt": "Transient tachypnea vs pneumonia",
"s": "A 39-week infant born by elective cesarean has tachypnea of 70/min at 2 hours of life with FiO₂ 0.25. There are no maternal risk factors for infection and she is improving at 6 hours. What is the most appropriate management?",
"o": [
"Supportive care with close observation; evaluate for sepsis if symptoms persist or worsen",
"Immediate intubation and surfactant",
"Routine 10-day course of antibiotics",
"Chest tube placement"
],
"e": "This presentation fits transient tachypnea of the newborn. Well-appearing infants with improving distress and no risk factors can be observed; persistent or worsening distress requires reassessment.",
"par": 92,
"en": 1,
"c": 1
},
{
"n": 168,
"l": 4,
"t": "Fugas aéreas",
"tt": "Air leak and pulmonary hypoplasia",
"s": "A term infant has bilateral pneumothoraces and severe hypoxemia. The chest X-ray shows a small, bell-shaped thorax. The mother had rupture of membranes at 18 weeks. What is the underlying diagnosis?",
"o": [
"Pulmonary hypoplasia",
"Transient tachypnea of the newborn",
"Meconium aspiration syndrome",
"Congenital lobar emphysema"
],
"e": "Prolonged oligohydramnios in the canalicular stage limits lung growth; hypoplastic lungs are prone to air leaks and pulmonary hypertension.",
"par": 93,
"en": 1,
"c": 1
},
{
"n": 169,
"l": 3,
"t": "Ventilación mecánica",
"tt": "Mechanical ventilation troubleshooting",
"s": "A 1-kg ventilated preterm infant suddenly desaturates. Breath sounds are decreased on the left and the endotracheal tube is taped at 9 cm at the lip. What is the most likely cause and action?",
"o": [
"Right mainstem intubation: withdraw the tube to the correct depth",
"Left pneumothorax: needle aspiration",
"Tube obstruction: replace the tube",
"Pulmonary hemorrhage: increase PEEP"
],
"e": "For a 1-kg infant the lip depth is about 7 cm; 9 cm is likely in the right mainstem bronchus, ventilating only the right lung.",
"par": 94,
"en": 1,
"c": 1
},
{
"n": 170,
"l": 4,
"t": "Ventilación mecánica",
"tt": "High-frequency ventilation",
"s": "An infant on HFOV becomes hypotensive. The chest X-ray shows lung expansion to 10–11 posterior ribs, flattened diaphragms and a small heart. What is the appropriate adjustment?",
"o": [
"Decrease the mean airway pressure",
"Increase the mean airway pressure",
"Increase the amplitude",
"Increase the frequency"
],
"e": "Overinflation impairs venous return and cardiac output. Reducing mean airway pressure restores optimal lung volume (about 8–9 posterior ribs).",
"par": 95,
"en": 1,
"c": 1
},
{
"n": 171,
"l": 2,
"t": "Apnea del prematuro",
"tt": "Apnea of prematurity",
"s": "When should caffeine citrate ideally be started in a 26-week infant?",
"o": [
"Early, within the first days of life, particularly before extubation",
"Only after the first apnea requiring bag-mask ventilation",
"At 34 weeks postmenstrual age",
"Never in infants younger than 28 weeks"
],
"e": "Early caffeine is associated with shorter ventilation and less BPD; it improves extubation success.",
"par": 96,
"en": 1,
"c": 1
},
{
"n": 172,
"l": 3,
"t": "Displasia broncopulmonar",
"tt": "Bronchopulmonary dysplasia",
"s": "A former 27-week infant at 36 weeks postmenstrual age is on nasal cannula at 1.5 L/min with FiO₂ 0.30. According to the Jensen (2019) grading, how is his BPD classified?",
"o": [
"Grade 1",
"Grade 2",
"Grade 3",
"No BPD"
],
"e": "Jensen grading depends on the mode of support, not FiO₂: nasal cannula ≤2 L/min is grade 1.",
"par": 97,
"en": 1,
"c": 1
},
{
"n": 173,
"l": 4,
"t": "Malformaciones y vía aérea",
"tt": "Congenital diaphragmatic hernia",
"s": "A term infant with left CDH on HFOV and inhaled NO has preductal SpO₂ persistently below 80 %, rising lactate and an oxygenation index of 45 despite optimized therapy. What should be considered?",
"o": [
"ECMO, if there are no contraindications",
"Immediate surgical repair",
"Increase inhaled NO to 80 ppm",
"Hyperventilation to PaCO₂ 25 mmHg"
],
"e": "CDH EURO criteria for ECMO include inability to maintain preductal SpO₂ >85 %, OI ≥40 and metabolic acidosis with rising lactate.",
"par": 98,
"en": 1,
"c": 1
},
{
"n": 174,
"l": 3,
"t": "Malformaciones y vía aérea",
"tt": "Airway anomalies",
"s": "A newborn with esophageal atresia should be evaluated for associated VACTERL anomalies. Which set is correct?",
"o": [
"Vertebral, anal, cardiac, tracheoesophageal, renal and limb anomalies",
"Ventricular, aortic, coronary, thymic, eye and lung anomalies",
"Vascular, adrenal, cerebral, thyroid, ear and liver anomalies",
"Valvular, airway, cleft, teeth, eye and lip anomalies"
],
"e": "Screening includes echocardiography, renal ultrasound, spinal imaging, limb examination and anal inspection before surgery.",
"par": 99,
"en": 1,
"c": 1
},
{
"n": 175,
"l": 2,
"t": "Reanimación y soporte no invasivo",
"tt": "Neonatal resuscitation",
"s": "A term newborn receives effective face-mask PPV with chest movement for 30 seconds. The heart rate rises from 50 to 80 bpm. What is the next step?",
"o": [
"Continue effective ventilation and reassess; compressions are not indicated",
"Start chest compressions",
"Give intravenous epinephrine",
"Stop ventilation because the heart rate is above 60 bpm"
],
"e": "With a heart rate of 60–100 bpm, effective ventilation continues; compressions are needed only if the heart rate stays below 60 bpm after 30 s of ventilation that moves the chest.",
"par": 100,
"en": 1,
"c": 1
}
],
"temas": {
"Desarrollo y fisiología pulmonar": {
"foco": "las etapas del desarrollo pulmonar, la composición del surfactante, la transición al nacer y la mecánica respiratoria (constante de tiempo, curva de disociación de la HbF)",
"lecturas": [
"Hooper SB, Te Pas AB, Lang J, et al. Cardiovascular transition at birth: a physiological sequence. Pediatr Res. 2015;77:608–614.",
"Goldsmith JP, Karotkin EH, Keszler M, Suresh GK. Assisted Ventilation of the Neonate, 7.ª ed. Elsevier; 2022 — capítulos de fisiología y mecánica pulmonar.",
"Wert SE, Whitsett JA, Nogee LM. Genetic disorders of surfactant dysfunction. Pediatr Dev Pathol. 2009;12:253–274."
]
},
"SDR y surfactante": {
"foco": "la prevención del SDR con esteroides prenatales, la estabilización con CPAP, las indicaciones, dosis y técnicas de surfactante y sus complicaciones",
"lecturas": [
"Sweet DG, Carnielli VP, Greisen G, et al. European Consensus Guidelines on the Management of Respiratory Distress Syndrome: 2022 Update. Neonatology. 2023;120:3–23.",
"McGoldrick E, Stewart F, Parker R, Dalziel SR. Antenatal corticosteroids for accelerating fetal lung maturation for women at risk of preterm birth. Cochrane Database Syst Rev. 2020;12:CD004454.",
"Gyamfi-Bannerman C, Thom EA, Blackwell SC, et al. Antenatal betamethasone for women at risk for late preterm delivery. N Engl J Med. 2016;374:1311–1320.",
"Abdel-Latif ME, Davis PG, Wheeler KI, De Paoli AG, Dargaville PA. Surfactant therapy via thin catheter in preterm infants with or at risk of respiratory distress syndrome. Cochrane Database Syst Rev. 2021;5:CD011672."
]
},
"TTRN, SAM y neumonía": {
"foco": "el diagnóstico diferencial de la dificultad respiratoria del RN de término (TTRN, SAM, neumonía), el manejo del líquido meconial y el uso de surfactante y ecografía pulmonar",
"lecturas": [
"Weiner GM (ed.). Textbook of Neonatal Resuscitation (NRP), 8.ª ed. American Academy of Pediatrics; 2021 — líquido amniótico teñido de meconio.",
"Natarajan CK, Sankar MJ, Jain K, Agarwal R, Paul VK. Surfactant therapy and antibiotics in neonates with meconium aspiration syndrome: a systematic review and meta-analysis. J Perinatol. 2016;36(Suppl 1):S49–S54.",
"Puopolo KM, Benitz WE, Zaoutis TE; Committee on Fetus and Newborn. Management of neonates born at ≥35 0/7 weeks' gestation with suspected or proven early-onset bacterial sepsis. Pediatrics. 2018;142(6):e20182894.",
"Copetti R, Cattarossi L. The «double lung point»: an ultrasound sign diagnostic of transient tachypnea of the newborn. Neonatology. 2007;91:203–209."
]
},
"Fugas aéreas": {
"foco": "el reconocimiento clínico, radiológico y ecográfico de neumotórax, enfisema intersticial, neumomediastino y neumopericardio, y su manejo urgente",
"lecturas": [
"Goldsmith JP, Karotkin EH, Keszler M, Suresh GK. Assisted Ventilation of the Neonate, 7.ª ed. Elsevier; 2022 — capítulo de síndromes de fuga aérea.",
"Cattarossi L, Copetti R, Brusa G, Pintaldi S. Lung ultrasound diagnostic accuracy in neonatal pneumothorax. Can Respir J. 2016;2016:6515069.",
"Jeng MJ, Lee YS, Tsao PC, Soong WJ. Neonatal air leak syndrome and the role of high-frequency ventilation in its prevention. J Chin Med Assoc. 2012;75:551–559."
]
},
"Ventilación mecánica": {
"foco": "los determinantes de oxigenación y ventilación, la ventilación con objetivo de volumen, la interpretación de curvas, la VAFO y la extubación",
"lecturas": [
"Goldsmith JP, Karotkin EH, Keszler M, Suresh GK. Assisted Ventilation of the Neonate, 7.ª ed. Elsevier; 2022 — ventilación convencional, con objetivo de volumen y de alta frecuencia; gráficas del ventilador.",
"Klingenberg C, Wheeler KI, McCallion N, Morley CJ, Davis PG. Volume-targeted versus pressure-limited ventilation in neonates. Cochrane Database Syst Rev. 2017;10:CD003666.",
"Lemyre B, Davis PG, De Paoli AG, Kirpalani H. Nasal intermittent positive pressure ventilation (NIPPV) versus nasal continuous positive airway pressure (NCPAP) for preterm neonates after extubation. Cochrane Database Syst Rev. 2017;2:CD003212."
]
},
"Gasometría y oxigenoterapia": {
"foco": "la interpretación de gasometrías, los índices de oxigenación y los objetivos de saturación en el prematuro",
"lecturas": [
"SUPPORT Study Group of the NICHD Neonatal Research Network. Target ranges of oxygen saturation in extremely preterm infants. N Engl J Med. 2010;362:1959–1969.",
"Askie LM, Darlow BA, Finer N, et al. Association between oxygen saturation targeting and death or disability in extremely preterm infants in the NeOProM Collaboration. JAMA. 2018;319:2190–2201.",
"Goldsmith JP, Karotkin EH, Keszler M, Suresh GK. Assisted Ventilation of the Neonate, 7.ª ed. Elsevier; 2022 — gasometría, monitoreo de oxígeno y CO₂."
]
},
"Apnea del prematuro": {
"foco": "la definición y clasificación de la apnea, el uso de cafeína y la búsqueda de causas secundarias",
"lecturas": [
"Eichenwald EC; Committee on Fetus and Newborn. Apnea of prematurity. Pediatrics. 2016;137(1):e20153757.",
"Schmidt B, Roberts RS, Davis P, et al. Caffeine therapy for apnea of prematurity. N Engl J Med. 2006;354:2112–2121.",
"Schmidt B, Roberts RS, Davis P, et al. Long-term effects of caffeine therapy for apnea of prematurity. N Engl J Med. 2007;357:1893–1902."
]
},
"Displasia broncopulmonar": {
"foco": "las definiciones y gravedad de la DBP (NICHD 2001, Jensen 2019), los esteroides posnatales y la hipertensión pulmonar asociada",
"lecturas": [
"Jobe AH, Bancalari E. Bronchopulmonary dysplasia. Am J Respir Crit Care Med. 2001;163:1723–1729.",
"Jensen EA, Dysart K, Gantz MG, et al. The diagnosis of bronchopulmonary dysplasia in very preterm infants: an evidence-based approach. Am J Respir Crit Care Med. 2019;200:751–759.",
"Doyle LW, Davis PG, Morley CJ, McPhee A, Carlin JB; DART Study Investigators. Low-dose dexamethasone facilitates extubation among chronically ventilator-dependent infants. Pediatrics. 2006;117:75–83.",
"Baud O, Maury L, Lebail F, et al. Effect of early low-dose hydrocortisone on survival without bronchopulmonary dysplasia in extremely preterm infants (PREMILOC). Lancet. 2016;387:1827–1836.",
"Abman SH, Hansmann G, Archer SL, et al. Pediatric pulmonary hypertension: guidelines from the AHA and ATS. Circulation. 2015;132:2037–2099 — hipertensión pulmonar asociada a DBP."
]
},
"Malformaciones y vía aérea": {
"foco": "el abordaje de hernia diafragmática, atresia esofágica, malformaciones pulmonares, quilotórax y obstrucción de la vía aérea superior",
"lecturas": [
"Snoek KG, Reiss IK, Greenough A, et al. Standardized postnatal management of infants with congenital diaphragmatic hernia in Europe: the CDH EURO Consortium Consensus — 2015 update. Neonatology. 2016;110:66–74.",
"Deprest JA, Nicolaides KH, Benachi A, et al. Randomized trial of fetal surgery for severe left diaphragmatic hernia. N Engl J Med. 2021;385:107–118.",
"Spitz L. Oesophageal atresia. Orphanet J Rare Dis. 2007;2:24."
]
},
"Reanimación y soporte no invasivo": {
"foco": "el algoritmo de reanimación neonatal (oxígeno, ventilación, compresiones, adrenalina, vías aéreas alternativas) y la evidencia del soporte no invasivo",
"lecturas": [
"Weiner GM (ed.). Textbook of Neonatal Resuscitation (NRP), 8.ª ed. American Academy of Pediatrics; 2021.",
"Aziz K, Lee HC, Escobedo MB, et al. Part 5: Neonatal Resuscitation: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16 Suppl 2):S524–S550.",
"Roberts CT, Owen LS, Manley BJ, et al. Nasal high-flow therapy for primary respiratory support in preterm infants. N Engl J Med. 2016;375:1142–1151.",
"Kirpalani H, Ratcliffe SJ, Keszler M, et al. Effect of sustained inflations vs intermittent positive pressure ventilation on bronchopulmonary dysplasia or death among extremely preterm infants: the SAIL randomized clinical trial. JAMA. 2019;321:1165–1175."
]
}
},
"formas": {
"A": [
1,
2,
3,
4,
5,
6,
7,
8,
9,
10,
11,
12,
13,
14,
15,
16,
17,
18,
19,
20,
21,
22,
23,
24,
25,
26,
27,
28,
29,
30,
31,
32,
33,
34,
35,
36,
37,
38,
39,
40,
41,
42,
43,
44,
45,
46,
47,
48,
49,
50,
51,
52,
53,
54,
55,
56,
57,
58,
59,
60,
61,
62,
63,
64,
65,
66,
67,
68,
69,
70,
71,
72,
73,
74,
75,
76,
77,
78,
79,
80,
81,
82,
83,
84,
85,
86,
87,
88,
89,
90,
91,
92,
93,
94,
95,
96,
97,
98,
99,
100
],
"B": [
101,
102,
103,
104,
105,
106,
107,
8,
9,
108,
109,
12,
110,
111,
112,
113,
114,
115,
19,
116,
117,
22,
118,
119,
120,
26,
121,
122,
29,
123,
31,
32,
124,
34,
125,
126,
127,
128,
129,
40,
41,
42,
43,
130,
131,
132,
133,
48,
134,
135,
136,
137,
138,
139,
55,
140,
141,
142,
143,
144,
61,
145,
146,
147,
65,
148,
149,
150,
151,
152,
153,
154,
155,
74,
75,
76,
156,
157,
79,
158,
81,
82,
159,
160,
161,
86,
162,
163,
164,
165,
166,
167,
168,
169,
170,
171,
172,
173,
174,
175
]
}
},
"inf": {
"id": "inf",
"nombre": "Infectología Neonatal",
"corto": "Infecto",
"descripcion": "100 reactivos de sepsis neonatal, choque séptico y su manejo hemodinámico: riesgo y prevención, microbiología, diagnóstico, antimicrobianos, monitorización, líquidos y vasoactivos, con biometrías, LCR, gasometrías, monitor y ecocardiograma funcional, en cuatro niveles de complejidad.",
"minimo": 60,
"diasReintento": 14,
"estudios": "Interpretación de estudios (laboratorio, LCR, gasometría, monitor y eco funcional)",
"estudiosObs": "biometrías, LCR, gasometrías, monitor y ecocardiograma funcional",
"items": [
{
"n": 1,
"l": 1,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "Según la convención más utilizada, la sepsis neonatal de inicio TEMPRANO es la que se manifiesta:",
"o": [
"En las primeras 72 h de vida",
"Después de los 7 días de vida",
"Solo en las primeras 6 h",
"Entre los 7 y los 28 días"
],
"e": "La sepsis temprana (≤72 h; para estreptococo del grupo B suele usarse <7 días) refleja transmisión vertical. La tardía (>72 h) se asocia a adquisición horizontal y a cuidados hospitalarios."
},
{
"n": 2,
"l": 1,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "¿En qué grupo de recién nacidos es más alta la incidencia de sepsis temprana con hemocultivo positivo?",
"o": [
"Prematuros de muy bajo peso al nacer",
"RN de término por cesárea electiva",
"RN postérmino sanos",
"RN de término con lactancia exclusiva"
],
"e": "La incidencia es de ≈0.5–1 por 1000 nacidos vivos en RN de término y aumenta más de 10 veces en los de muy bajo peso, en quienes la mortalidad también es mucho mayor."
},
{
"n": 3,
"l": 1,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "Se define choque séptico neonatal, en términos clínicos, como:",
"o": [
"Sepsis con disfunción cardiovascular (hipotensión o hipoperfusión) que requiere volumen y/o fármacos vasoactivos",
"Cualquier fiebre con hemocultivo positivo",
"Taquicardia aislada de 170 lpm",
"Leucocitosis mayor de 30 000/mm³"
],
"e": "No hay una definición neonatal de consenso universal; en la práctica se reconoce por hipoperfusión (llenado capilar prolongado, lactato alto, oliguria) o hipotensión que exige soporte hemodinámico."
},
{
"n": 4,
"l": 2,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "El puntaje nSOFA (neonatal SOFA) para prematuros con sospecha de sepsis tardía evalúa:",
"o": [
"Disfunción respiratoria, cardiovascular y hematológica (plaquetas)",
"Temperatura, frecuencia cardiaca y leucocitos",
"Apgar, peso y edad gestacional",
"Bilirrubina, creatinina y escala de Glasgow"
],
"e": "El nSOFA suma puntos por soporte respiratorio y relación SpO₂/FiO₂, uso de vasoactivos o esteroides, y cifra de plaquetas; puntuaciones altas se asocian a mayor mortalidad."
},
{
"n": 5,
"l": 3,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "Un RN de 4 días tiene hemocultivo positivo a estreptococo del grupo B. Según la clasificación por edad de presentación del EGB, ¿cómo se clasifica?",
"o": [
"Enfermedad temprana por EGB (0–6 días)",
"Enfermedad tardía por EGB (7–89 días)",
"Enfermedad de inicio muy tardío",
"No puede clasificarse sin punción lumbar"
],
"e": "Para EGB se usa la clasificación temprana (0–6 días) y tardía (7–89 días); la profilaxis intraparto reduce solo la enfermedad temprana.",
"c": 1
},
{
"n": 6,
"l": 3,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "¿Qué distingue a la sepsis neonatal del concepto de «sepsis» pediátrica basado en criterios de SIRS?",
"o": [
"En el neonato los signos son inespecíficos y los criterios de SIRS no discriminan bien; se privilegian disfunción orgánica, riesgo y cultivos",
"En el neonato la fiebre está presente en más del 90 % de los casos",
"Los criterios de SIRS neonatales son idénticos a los del adulto",
"En el neonato la sepsis solo se diagnostica con leucocitosis"
],
"e": "El RN puede presentarse con hipotermia, apnea, intolerancia alimentaria o letargia; la taquicardia y la leucocitosis tienen bajo valor predictivo. Por eso los consensos recientes se centran en disfunción orgánica."
},
{
"n": 7,
"l": 4,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "¿Por qué el hemocultivo positivo como estándar de oro subestima la carga real de sepsis neonatal?",
"o": [
"Los volúmenes de muestra pequeños, la bacteriemia de baja densidad y los antibióticos intraparto reducen la sensibilidad",
"Porque los hemocultivos tienen especificidad muy baja",
"Porque las bacterias neonatales no crecen en medios estándar",
"Porque el hemocultivo solo detecta hongos"
],
"e": "Con 0.5 mL la sensibilidad disminuye notablemente ante bacteriemias de baja densidad; los antibióticos maternos esterilizan cultivos. Aun así, la «sepsis con cultivo negativo» tratada prolongadamente es un problema de uso excesivo de antibióticos."
},
{
"n": 8,
"l": 1,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "La profilaxis antibiótica intraparto contra el estreptococo del grupo B se considera ADECUADA cuando:",
"o": [
"Se administra penicilina, ampicilina o cefazolina al menos 4 h antes del nacimiento",
"Se administra cualquier antibiótico 1 h antes del nacimiento",
"Se administra clindamicina 2 h antes",
"Se administra vancomicina oral durante el embarazo"
],
"e": "Solo la penicilina G, la ampicilina o la cefazolina IV ≥4 h antes del parto se consideran adecuadas para el RN. Clindamicina y vancomicina no se consideran adecuadas para fines de evaluación neonatal."
},
{
"n": 9,
"l": 1,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "¿Cuándo se recomienda realizar el cultivo vaginal-rectal de tamizaje para EGB en la embarazada (ACOG, 2020)?",
"o": [
"Entre las 36 0/7 y 37 6/7 semanas de gestación",
"En la primera consulta prenatal",
"A las 28 semanas",
"Solo si hay fiebre intraparto"
],
"e": "El tamizaje universal a las 36–37 semanas predice mejor la colonización al momento del parto, que puede ocurrir hasta 5 semanas después."
},
{
"n": 10,
"l": 2,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "¿Cuál de los siguientes es un factor de riesgo materno de sepsis temprana?",
"o": [
"Ruptura de membranas de 18 h o más",
"Diabetes gestacional controlada con dieta",
"Cesárea electiva sin trabajo de parto",
"Hipotiroidismo materno tratado"
],
"e": "Los principales factores son colonización por EGB sin profilaxis adecuada, infección intraamniótica, fiebre materna, ruptura de membranas ≥18 h y prematurez."
},
{
"n": 11,
"l": 2,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "¿Qué datos maternos emplea la calculadora de riesgo de sepsis temprana (Kaiser) para estimar el riesgo previo al examen del RN?",
"o": [
"Edad gestacional, temperatura máxima intraparto, horas de ruptura de membranas, estado de EGB y tipo y momento de los antibióticos intraparto",
"Edad materna, paridad y tipo de parto",
"Peso materno, glucemia y presión arterial",
"Grupo sanguíneo y anticuerpos irregulares"
],
"e": "La calculadora combina el riesgo previo (incidencia local y datos maternos) con la clasificación clínica del RN; se validó en RN de ≥34–35 semanas."
},
{
"n": 12,
"l": 2,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "Según la AAP (2018), en el RN de ≥35 semanas, ¿cuáles son los tres enfoques aceptados para evaluar el riesgo de sepsis temprana?",
"o": [
"Categorización por factores de riesgo, evaluación multivariada (calculadora) y observación clínica seriada",
"Hemocultivo universal, PCR seriada y punción lumbar",
"Antibióticos a todo RN con madre colonizada",
"Biometría a las 6 h, 12 h y 24 h a todos los RN"
],
"e": "Cada centro elige el enfoque; los tres buscan identificar al RN infectado reduciendo la exposición innecesaria a antibióticos."
},
{
"n": 13,
"l": 3,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "La infección intraamniótica («triple I») se sospecha clínicamente cuando hay fiebre materna intraparto ≥39 °C, o ≥38 °C persistente, acompañada de:",
"o": [
"Leucocitosis materna, secreción cervical purulenta o taquicardia fetal (>160 lpm)",
"Hipertensión arterial materna",
"Glucosuria materna",
"Polihidramnios"
],
"e": "La fiebre materna aislada no equivale a infección intraamniótica; el diagnóstico confirmado requiere estudio del líquido amniótico o la placenta."
},
{
"n": 14,
"l": 3,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "RN de 37 semanas, 3 h de vida, asintomático. Madre con EGB positivo que recibió ampicilina 2 h antes del parto; ruptura de membranas de 10 h, sin fiebre. ¿Conducta?",
"o": [
"Vigilancia clínica intrahospitalaria al menos 36–48 h; sin estudios ni antibióticos de rutina",
"Hemocultivo y antibióticos empíricos",
"Alta a las 12 h",
"Punción lumbar inmediata"
],
"e": "La profilaxis inadecuada (<4 h) sin otros factores en un RN de buen aspecto requiere observación; si aparece algún signo se evalúa y trata.",
"c": 1
},
{
"n": 15,
"l": 4,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "RN de 33 semanas, nacido por trabajo de parto pretérmino espontáneo con ruptura de membranas de 30 h y madre febril. ¿Recomendación de la AAP (2019) para prematuros ≤34 6/7 semanas?",
"o": [
"Hemocultivo e inicio de ampicilina y gentamicina (considerar punción lumbar)",
"Solo observación clínica",
"Usar la calculadora de Kaiser y decidir",
"Iniciar vancomicina y meropenem"
],
"e": "El parto pretérmino espontáneo con ruptura prolongada e infección intraamniótica sospechada es de alto riesgo; se cultivan y se inician antibióticos empíricos de primera línea.",
"c": 1
},
{
"n": 16,
"l": 4,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "¿Cuál de las siguientes estrategias NO ha mostrado reducir la sepsis temprana por EGB?",
"o": [
"Lavado vaginal con clorhexidina durante el trabajo de parto",
"Profilaxis intraparto con penicilina",
"Tamizaje universal a las 36–37 semanas",
"Profilaxis en madres con bacteriuria por EGB"
],
"e": "La clorhexidina vaginal no redujo la sepsis neonatal en ensayos controlados. Las vacunas maternas contra EGB están en desarrollo."
},
{
"n": 17,
"l": 2,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "RN de término con madre con infección intraamniótica que ahora tiene buen aspecto. Si se usa el enfoque por categorías de riesgo, ¿qué corresponde?",
"o": [
"Hemocultivo e inicio de antibióticos empíricos",
"Solo observación por 12 h",
"Alta temprana con cita en 48 h",
"Biometría hemática a las 24 h sin cultivo"
],
"e": "En el enfoque categórico, la infección intraamniótica materna indica cultivo y antibióticos; con la calculadora o la observación seriada muchos de estos RN pueden evitar el tratamiento.",
"c": 1
},
{
"n": 18,
"l": 1,
"t": "Microbiología",
"tt": "Microbiología",
"s": "El agente más frecuente de sepsis temprana en RN de término en la mayoría de los países con tamizaje es:",
"o": [
"Estreptococo del grupo B (Streptococcus agalactiae)",
"Staphylococcus epidermidis",
"Pseudomonas aeruginosa",
"Candida albicans"
],
"e": "Pese a la profilaxis, el EGB sigue siendo el principal agente en RN de término; E. coli predomina en prematuros de muy bajo peso."
},
{
"n": 19,
"l": 1,
"t": "Microbiología",
"tt": "Microbiología",
"s": "Listeria monocytogenes presenta resistencia intrínseca a:",
"o": [
"Cefalosporinas",
"Ampicilina",
"Gentamicina combinada con ampicilina",
"Penicilina a dosis altas"
],
"e": "Por eso la ampicilina forma parte del esquema empírico neonatal; una cefalosporina sola no cubre Listeria ni enterococo."
},
{
"n": 20,
"l": 2,
"t": "Microbiología",
"tt": "Microbiología",
"s": "RN prematuro con sepsis temprana, líquido amniótico teñido de color café, exantema granulomatoso y hepatoesplenomegalia. ¿Agente más probable?",
"o": [
"Listeria monocytogenes",
"Estreptococo del grupo B",
"Staphylococcus aureus",
"Klebsiella pneumoniae"
],
"e": "La granulomatosis infantiséptica con microabscesos y el meconio en prematuros sugieren Listeria. En el Gram se ven bacilos grampositivos que pueden confundirse con difteroides.",
"c": 1
},
{
"n": 21,
"l": 2,
"t": "Microbiología",
"tt": "Microbiología",
"s": "¿Cuál de los siguientes agentes produce con mayor frecuencia sepsis tardía con alta mortalidad y obliga a retirar el catéter central?",
"o": [
"Staphylococcus aureus",
"Estafilococo coagulasa negativo con un hemocultivo aislado",
"Corynebacterium en un solo cultivo",
"Micrococcus"
],
"e": "En bacteriemias por S. aureus, gramnegativos o Candida se recomienda retirar el catéter central; con estafilococos coagulasa negativos puede intentarse conservarlo si hay respuesta rápida."
},
{
"n": 22,
"l": 2,
"t": "Microbiología",
"tt": "Microbiología",
"s": "Las enterobacterias productoras de betalactamasas de espectro extendido (BLEE) son resistentes a:",
"o": [
"Cefalosporinas de tercera generación como la cefotaxima",
"Carbapenémicos como el meropenem",
"Colistina",
"Amikacina en todos los casos"
],
"e": "En brotes por BLEE (Klebsiella, E. coli) el tratamiento de elección es un carbapenémico; los aminoglucósidos pueden conservar actividad según el antibiograma."
},
{
"n": 23,
"l": 3,
"t": "Microbiología",
"tt": "Microbiología",
"s": "RN de 10 días con fiebre, convulsiones y vesículas en la piel cabelluda. ¿Agente que debe tratarse de inmediato?",
"o": [
"Virus del herpes simple",
"Estreptococo del grupo B exclusivamente",
"Citomegalovirus",
"Rubéola"
],
"e": "El herpes neonatal se manifiesta entre los días 5 y 21; las vesículas pueden faltar en la enfermedad diseminada o del SNC. Se inicia aciclovir sin esperar resultados.",
"c": 1
},
{
"n": 24,
"l": 3,
"t": "Microbiología",
"tt": "Microbiología",
"s": "En la época de enterovirus (verano-otoño), un RN de 2 semanas con fiebre, exantema, miocarditis y hepatitis con cultivos bacterianos negativos probablemente tiene:",
"o": [
"Infección por enterovirus (o parechovirus)",
"Sepsis por EGB oculta",
"Toxoplasmosis congénita",
"Sífilis congénita temprana"
],
"e": "Los enterovirus y parechovirus causan cuadros sépticos con miocarditis, hepatitis y meningoencefalitis; la PCR en sangre y LCR confirma y evita antibióticos prolongados.",
"c": 1
},
{
"n": 25,
"l": 3,
"t": "Microbiología",
"tt": "Microbiología",
"s": "En prematuros de <1000 g, ¿qué factor favorece más la candidiasis invasiva?",
"o": [
"Uso de cefalosporinas de tercera generación y catéter central prolongado",
"Lactancia materna exclusiva",
"Alimentación enteral temprana",
"Contacto piel con piel"
],
"e": "Otros factores: antagonistas H₂/inhibidores de bomba, esteroides posnatales, nutrición parenteral, intubación y cirugía abdominal."
},
{
"n": 26,
"l": 4,
"t": "Microbiología",
"tt": "Microbiología",
"s": "Prematuro con sepsis tardía por Klebsiella pneumoniae productora de carbapenemasa (KPC). ¿Cuál es la mejor opción según el antibiograma habitual?",
"o": [
"Ceftazidima-avibactam (con o sin un aminoglucósido activo)",
"Meropenem en monoterapia",
"Ampicilina",
"Cefotaxima"
],
"e": "Las KPC hidrolizan carbapenémicos; ceftazidima-avibactam conserva actividad contra KPC (no contra metalobetalactamasas). La colistina es alternativa con más toxicidad."
},
{
"n": 27,
"l": 1,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "¿Cuál es el volumen mínimo de sangre recomendado para un hemocultivo neonatal?",
"o": [
"1 mL",
"0.1 mL",
"0.3 mL",
"5 mL obligatoriamente"
],
"e": "Con ≥1 mL la sensibilidad es alta incluso con bacteriemias de baja densidad; volúmenes de 0.5 mL pierden casos."
},
{
"n": 28,
"l": 1,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "La proteína C reactiva en la sepsis neonatal:",
"o": [
"Se eleva tarde (6–12 h) y su utilidad principal es la normalidad seriada para suspender antibióticos",
"Es el mejor marcador para iniciar antibióticos al nacer",
"Tiene valor predictivo positivo mayor de 95 %",
"Nunca se eleva por causas no infecciosas"
],
"e": "La PCR aumenta también por asfixia, ruptura prolongada de membranas, SAM o cirugía. Dos valores normales separados 24 h tienen alto valor predictivo negativo."
},
{
"n": 29,
"l": 2,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "El índice de neutrófilos inmaduros/totales (I/T) sugestivo de infección es:",
"o": [
"≥0.2",
"≥0.02",
"≥0.8",
"≤0.1"
],
"e": "El I/T tiene buen valor predictivo negativo pero bajo positivo; puede elevarse por estrés perinatal. La neutropenia es más específica que la leucocitosis."
},
{
"n": 30,
"l": 2,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "Observe la biometría hemática de un RN de 34 semanas con 18 h de vida, letárgico y con mala perfusión. ¿Interpretación?",
"o": [
"Neutropenia con desviación a la izquierda (I/T elevado) y trombocitopenia: muy sugestivas de sepsis",
"Biometría normal para la edad",
"Leucemia congénita",
"Anemia por pérdida aguda como único problema"
],
"e": "Neutrófilos totales bajos, bandas altas e I/T de 0.44 indican consumo y liberación de formas inmaduras; la trombocitopenia apoya el diagnóstico.",
"c": 1,
"f": {
"k": "lab",
"h": "Biometría hemática",
"v": {
"Leucocitos": "3 400 /mm³",
"Neutrófilos totales": "900 /mm³",
"Bandas + metamielocitos": "400 /mm³",
"Índice I/T": "0.44",
"Hemoglobina": "15.8 g/dL",
"Plaquetas": "86 000 /mm³"
}
}
},
{
"n": 31,
"l": 2,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "¿En qué RN con sospecha de sepsis temprana está indicada la punción lumbar?",
"o": [
"Con hemocultivo positivo, signos neurológicos o alta sospecha clínica de sepsis",
"En todo RN con madre colonizada por EGB",
"En todo RN asintomático con ruptura de 18 h",
"Nunca en las primeras 72 h"
],
"e": "Hasta un tercio de las meningitis neonatales tienen hemocultivo negativo; si el RN está inestable, la punción se difiere y se dan dosis meníngeas."
},
{
"n": 32,
"l": 3,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "Observe el estudio citoquímico del LCR de un RN de 10 días con fiebre e irritabilidad. ¿Diagnóstico y conducta?",
"o": [
"Meningitis bacteriana probable por EGB: ampicilina a dosis meníngeas más gentamicina o cefotaxima, por al menos 14 días",
"LCR normal para la edad",
"Meningitis viral: suspender antibióticos",
"Hemorragia intraventricular sin infección"
],
"e": "Pleocitosis con predominio de PMN, hipoglucorraquia e hiperproteinorraquia indican meningitis bacteriana; los cocos grampositivos en cadenas sugieren EGB.",
"c": 1,
"f": {
"k": "lab",
"h": "Líquido cefalorraquídeo",
"v": {
"Aspecto": "Turbio",
"Leucocitos": "1 250 /mm³ (PMN 88 %)",
"Glucosa LCR / sérica": "14 / 82 mg/dL",
"Proteínas": "290 mg/dL",
"Eritrocitos": "40 /mm³",
"Tinción de Gram": "Cocos grampositivos en cadenas"
}
}
},
{
"n": 33,
"l": 3,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "RN de término asintomático en antibióticos empíricos por factores de riesgo. Hemocultivo sin crecimiento a las 36 h y PCR de 0.4 y 0.6 mg/dL a las 12 y 36 h. ¿Conducta?",
"o": [
"Suspender los antibióticos",
"Completar 7 días por «sepsis con cultivo negativo»",
"Agregar vancomicina",
"Realizar punción lumbar antes de suspender"
],
"e": "Con hemocultivo negativo a 36–48 h y RN clínicamente bien, la recomendación es suspender. La mayoría de los hemocultivos positivos crecen en menos de 36 h.",
"c": 1
},
{
"n": 34,
"l": 3,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "En la sepsis tardía del prematuro con catéter central, la toma correcta de cultivos incluye:",
"o": [
"Hemocultivo periférico y del catéter, y valorar urocultivo por sondeo o punción y punción lumbar",
"Solo hemocultivo por el catéter",
"Urocultivo por bolsa colectora",
"Cultivo de la punta del catéter sin hemocultivo"
],
"e": "En la sepsis tardía las infecciones urinarias y la meningitis son más frecuentes que en la temprana; la bolsa colectora no es válida para urocultivo."
},
{
"n": 35,
"l": 4,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "Un RN con meningitis por gramnegativos ya tratado presenta fiebre persistente, aumento del perímetro cefálico y convulsiones focales. ¿Qué estudio solicita y qué busca?",
"o": [
"Imagen cerebral (ecografía, TC o RM) para buscar absceso, ventriculitis o hidrocefalia",
"Electrocardiograma para QT largo",
"Biometría para descartar anemia",
"Radiografía de cráneo para fracturas"
],
"e": "Citrobacter koseri y Cronobacter se asocian a abscesos cerebrales. En la meningitis por gramnegativos se recomienda neuroimagen y repetir LCR a las 24–48 h para documentar esterilización.",
"c": 1
},
{
"n": 36,
"l": 4,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "Interpretación de un LCR traumático en un RN: 12 000 eritrocitos/mm³ y 60 leucocitos/mm³, con biometría de 5 000 000 eritrocitos y 10 000 leucocitos. ¿Qué es correcto?",
"o": [
"Los leucocitos esperados por contaminación son ≈24/mm³, por lo que persiste pleocitosis; los ajustes son poco fiables y debe tratarse como posible meningitis",
"La pleocitosis se explica por completo por la sangre",
"Un LCR traumático descarta meningitis",
"Debe repetirse la punción en 2 semanas antes de tratar"
],
"e": "Esperado = eritrocitos LCR × (leucocitos/eritrocitos en sangre) = 12 000 × 10 000/5 000 000 = 24. Las fórmulas de corrección pierden casos; el cultivo y la PCR son decisivos.",
"c": 1
},
{
"n": 37,
"l": 1,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Esquema empírico de primera línea para la sepsis temprana:",
"o": [
"Ampicilina más gentamicina",
"Vancomicina más meropenem",
"Ceftriaxona sola",
"Clindamicina más metronidazol"
],
"e": "Cubre EGB, Listeria, enterococo y la mayoría de E. coli; se ajusta según cultivos y se suspende si son negativos a las 36–48 h."
},
{
"n": 38,
"l": 1,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "¿Por qué se evita la ceftriaxona en el recién nacido?",
"o": [
"Desplaza la bilirrubina de la albúmina y precipita con calcio intravenoso",
"Porque no penetra al sistema nervioso central",
"Porque produce ototoxicidad grave",
"Porque no cubre gramnegativos"
],
"e": "En neonatos con hiperbilirrubinemia o que reciben calcio IV se usa cefotaxima o, si no está disponible, cefepima o ceftazidima."
},
{
"n": 39,
"l": 2,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Dosis de gentamicina en un RN de término de 3 días de vida:",
"o": [
"4–5 mg/kg cada 24 h",
"7.5 mg/kg cada 8 h",
"1 mg/kg cada 6 h",
"15 mg/kg cada 12 h"
],
"e": "En el neonato se usan dosis altas con intervalos prolongados (24–48 h según edad gestacional y posnatal) por su mayor volumen de distribución y menor depuración renal."
},
{
"n": 40,
"l": 2,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Duración recomendada del tratamiento de una bacteriemia por EGB sin foco meníngeo:",
"o": [
"10 días",
"3 días",
"21 días",
"6 semanas"
],
"e": "La meningitis por EGB se trata al menos 14 días; la osteomielitis o la ventriculitis requieren más tiempo."
},
{
"n": 41,
"l": 2,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "¿En qué plazo se recomienda administrar antibióticos a un RN con choque séptico?",
"o": [
"Dentro de la primera hora del reconocimiento, idealmente tras tomar cultivos sin retrasar el tratamiento",
"En las primeras 6 h",
"Después de tener el resultado de la PCR",
"Al recibir el Gram del hemocultivo"
],
"e": "Cada hora de retraso en antibióticos en el choque séptico se asocia a mayor mortalidad; si la toma de cultivos se complica, no debe demorar la primera dosis."
},
{
"n": 42,
"l": 3,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "RN de 8 días con meningitis por EGB. Dosis de ampicilina recomendada (AAP):",
"o": [
"300 mg/kg/día divididos cada 6 h",
"50 mg/kg/día cada 24 h",
"100 mg/kg/día cada 12 h",
"25 mg/kg dosis única"
],
"e": "Para meningitis por EGB la AAP recomienda 300 mg/kg/día (cada 8 h en ≤7 días de vida y cada 6 h después), en combinación inicial con gentamicina.",
"c": 1
},
{
"n": 43,
"l": 3,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Ante un brote por Klebsiella BLEE en la UCIN, ¿cuál es el tratamiento de elección para la sepsis tardía por este agente?",
"o": [
"Meropenem",
"Cefotaxima",
"Ampicilina",
"Cefazolina"
],
"e": "Los carbapenémicos son estables frente a BLEE. El control del brote incluye aislamiento de contacto, higiene de manos y restricción de cefalosporinas."
},
{
"n": 44,
"l": 3,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Dosis y duración de aciclovir en herpes neonatal diseminado o del sistema nervioso central:",
"o": [
"60 mg/kg/día IV divididos cada 8 h por 21 días",
"10 mg/kg/día por 5 días",
"20 mg/kg dosis única",
"60 mg/kg/día por 3 días"
],
"e": "La enfermedad limitada a piel, ojo y boca se trata 14 días. En SNC se repite la PCR de LCR al final; si es positiva se prolonga. Después se da supresión oral por 6 meses."
},
{
"n": 45,
"l": 4,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Prematuro de 26 semanas con candidemia. Además del antifúngico y el retiro del catéter central, ¿qué evaluación está indicada?",
"o": [
"Punción lumbar, examen oftalmológico, ecografía renal y ecocardiograma",
"Solo control de hemocultivo al final",
"Tomografía de tórax",
"Biopsia hepática"
],
"e": "La candidiasis neonatal disemina con frecuencia al SNC, ojo, riñón y endocardio; el tratamiento dura 14 días después del primer hemocultivo negativo y la resolución de signos."
},
{
"n": 46,
"l": 4,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "¿Qué fundamento tiene la vigilancia de la concentración valle de vancomicina (o del AUC) en el neonato?",
"o": [
"Lograr exposición eficaz contra S. aureus y limitar la nefrotoxicidad, dada la gran variabilidad farmacocinética",
"Evitar la ototoxicidad irreversible, que es el principal efecto adverso",
"Asegurar la penetración al tubo digestivo",
"Prevenir el síndrome de Stevens-Johnson"
],
"e": "La depuración depende de la edad posmenstrual y la creatinina; las guías actuales favorecen dosificar por AUC/CMI (≈400) en infecciones graves."
},
{
"n": 47,
"l": 1,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "La medida más eficaz para prevenir infecciones asociadas a la atención en la UCIN es:",
"o": [
"La higiene de manos en los cinco momentos",
"El uso rutinario de antibióticos profilácticos",
"El baño diario con jabón antiséptico en todos los RN",
"Cambiar los catéteres centrales cada 72 h"
],
"e": "La higiene de manos con alcohol gel o agua y jabón es la intervención más costo-efectiva; los paquetes de medidas (bundles) para catéteres complementan."
},
{
"n": 48,
"l": 1,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "¿Qué intervención nutricional se asocia con menor sepsis tardía y enterocolitis en prematuros?",
"o": [
"Alimentación con leche humana (materna o donada)",
"Fórmula de prematuro exclusiva desde el día 1",
"Ayuno prolongado de 10 días",
"Nutrición parenteral sin vía enteral durante semanas"
],
"e": "La leche humana aporta IgA, lactoferrina, oligosacáridos y células; el avance enteral oportuno reduce la duración de los catéteres centrales."
},
{
"n": 49,
"l": 2,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "¿En qué prematuros se recomienda la profilaxis con fluconazol?",
"o": [
"En los de <1000 g en unidades con incidencia moderada o alta de candidiasis invasiva",
"En todos los RN de término con antibióticos",
"En todos los prematuros de 34 semanas",
"En RN con candidiasis oral leve"
],
"e": "El fluconazol 3–6 mg/kg dos veces por semana durante 4–6 semanas reduce la candidiasis invasiva en prematuros extremos en unidades con incidencia alta."
},
{
"n": 50,
"l": 2,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "Prematuro de 25 días con catéter central, bacteriemia por estafilococo coagulasa negativo en dos hemocultivos y buena respuesta clínica a vancomicina en 48 h. ¿Conducta respecto al catéter?",
"o": [
"Puede intentarse conservarlo si el hemocultivo de control es negativo y el RN mejora",
"Retirarlo de inmediato en todos los casos",
"Cambiarlo sobre guía metálica",
"Sellarlo con heparina sin antibióticos"
],
"e": "Con estafilococos coagulasa negativos la conservación del catéter es aceptable si hay mejoría rápida; la bacteriemia persistente (>48–72 h) obliga a retirarlo.",
"c": 1
},
{
"n": 51,
"l": 3,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "¿Qué mostró el ensayo ELFIN sobre la lactoferrina bovina enteral en prematuros?",
"o": [
"No redujo la sepsis tardía",
"Redujo la sepsis tardía a la mitad",
"Aumentó la enterocolitis necrosante",
"Redujo la mortalidad de forma significativa"
],
"e": "Aunque estudios pequeños sugerían beneficio, el ensayo ELFIN (más de 2 000 prematuros) no mostró efecto en la sepsis tardía ni en otros desenlaces."
},
{
"n": 52,
"l": 3,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "Brote de Serratia marcescens en la UCIN. ¿Cuál es la medida de control prioritaria además del tratamiento de los casos?",
"o": [
"Cohortes y precauciones de contacto, reforzar la higiene de manos y buscar el reservorio ambiental",
"Antibióticos profilácticos a todos los RN de la unidad",
"Cerrar la unidad sin investigación",
"Cambiar el esquema empírico a ceftriaxona"
],
"e": "Los brotes por gramnegativos se asocian a fuentes comunes (jabones, soluciones, equipos); la vigilancia de colonización y el cohorteo cortan la transmisión."
},
{
"n": 53,
"l": 3,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "Prematuro de 4 semanas con bacteriemia por S. aureus resistente a meticilina, sin catéter. A pesar de vancomicina presenta fiebre persistente y aumento de volumen del muslo con dolor a la movilización. ¿Diagnóstico a investigar?",
"o": [
"Osteomielitis con artritis séptica de cadera",
"Hematoma por vacuna",
"Celulitis superficial sin importancia",
"Fractura obstétrica"
],
"e": "En el neonato la osteomielitis afecta con frecuencia la articulación vecina; la ecografía y la RM orientan y puede requerirse drenaje quirúrgico urgente.",
"c": 1
},
{
"n": 54,
"l": 4,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "¿Cuál de las siguientes afirmaciones sobre la descolonización de S. aureus en la UCIN es correcta?",
"o": [
"La mupirocina nasal en portadores puede reducir infecciones por S. aureus en ciertos contextos, con riesgo de resistencia",
"Está indicada en todos los RN como medida universal",
"Elimina por completo la colonización de forma permanente",
"Sustituye a la higiene de manos"
],
"e": "La descolonización se usa de forma dirigida (portadores, brotes); la recolonización es frecuente y el uso masivo favorece resistencia."
},
{
"n": 55,
"l": 1,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "El patrón hemodinámico más frecuente del choque séptico en el recién nacido de término es:",
"o": [
"Choque «frío»: gasto cardiaco bajo con resistencia vascular sistémica alta",
"Choque «caliente»: gasto alto con resistencia baja en todos los casos",
"Choque cardiogénico por arritmia",
"Choque obstructivo por neumotórax"
],
"e": "En el neonato predominan la disfunción miocárdica y la vasoconstricción; el choque caliente con vasodilatación ocurre con más frecuencia en la sepsis tardía por gramnegativos."
},
{
"n": 56,
"l": 1,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "¿Por qué el neonato con sepsis tiene riesgo de hipertensión pulmonar persistente?",
"o": [
"La acidosis, la hipoxemia y los mediadores inflamatorios elevan la resistencia vascular pulmonar",
"Porque la sepsis cierra el foramen oval",
"Porque la sepsis disminuye la presión pulmonar",
"Porque los antibióticos producen vasoconstricción pulmonar"
],
"e": "La resistencia vascular pulmonar del RN es lábil; en la sepsis puede volver a niveles fetales, con cortocircuito D→I y falla del VD."
},
{
"n": 57,
"l": 2,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "¿Por qué la hipocalcemia ionizada empeora el choque en el neonato?",
"o": [
"Porque la contractilidad del miocardio neonatal depende del calcio extracelular",
"Porque el calcio produce vasodilatación",
"Porque aumenta la poscarga del VD",
"Porque disminuye la frecuencia cardiaca de forma fisiológica"
],
"e": "El retículo sarcoplásmico del neonato es inmaduro; la hipocalcemia ionizada reduce la contractilidad y el tono vascular. Se corrige en el choque."
},
{
"n": 58,
"l": 2,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "¿Qué mecanismo explica el choque «caliente» (vasodilatado) en algunos neonatos con sepsis por gramnegativos?",
"o": [
"Liberación de endotoxina y citocinas con producción excesiva de óxido nítrico y vasodilatación",
"Disminución de la frecuencia cardiaca",
"Aumento de catecolaminas endógenas",
"Hipovolemia aislada por diarrea"
],
"e": "La vasoplejía reduce la presión diastólica; requiere vasopresores que restablezcan el tono (noradrenalina, vasopresina) además del volumen."
},
{
"n": 59,
"l": 2,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "¿Qué es la insuficiencia suprarrenal relativa en el neonato con choque?",
"o": [
"Producción de cortisol insuficiente para la gravedad del estrés, que contribuye a hipotensión resistente a catecolaminas",
"Ausencia congénita de glándulas suprarrenales",
"Exceso de cortisol por estrés",
"Hiperplasia suprarrenal siempre presente"
],
"e": "La inmadurez del eje y la regulación a la baja de receptores adrenérgicos explican la buena respuesta a hidrocortisona en algunos neonatos con choque refractario."
},
{
"n": 60,
"l": 3,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "En el choque séptico, ¿por qué la disminución del flujo esplácnico es especialmente perjudicial en el prematuro?",
"o": [
"Favorece la isquemia intestinal y la translocación bacteriana, con riesgo de enterocolitis",
"Mejora la tolerancia enteral",
"Aumenta el flujo cerebral de manera protectora",
"Reduce el riesgo de hemorragia intraventricular"
],
"e": "La redistribución del flujo prioriza cerebro y corazón; el intestino del prematuro es vulnerable a la hipoperfusión."
},
{
"n": 61,
"l": 4,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "En el choque séptico neonatal con disfunción del VI y resistencia vascular sistémica alta, ¿qué efecto tiene un vasopresor alfa puro a dosis altas?",
"o": [
"Aumenta la poscarga y puede disminuir aún más el gasto del VI",
"Mejora siempre el gasto cardiaco",
"Reduce la resistencia pulmonar de forma selectiva",
"No modifica la poscarga"
],
"e": "En el choque frío con disfunción miocárdica se prioriza la inotropía (p. ej., adrenalina a dosis bajas, dobutamina) y, con presión adecuada, un inodilatador."
},
{
"n": 62,
"l": 4,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "¿Qué fenómeno explica la menor respuesta a catecolaminas exógenas en el choque séptico prolongado?",
"o": [
"Regulación a la baja y desensibilización de receptores adrenérgicos, con insuficiencia suprarrenal relativa",
"Aumento de la sensibilidad de los receptores β",
"Exceso de calcio intracelular",
"Aumento de la densidad de receptores α"
],
"e": "Los corticoides aumentan la expresión de receptores adrenérgicos y la síntesis de catecolaminas; por eso la hidrocortisona puede restaurar la respuesta."
},
{
"n": 63,
"l": 1,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "¿Cuál es el valor de llenado capilar que sugiere hipoperfusión en el recién nacido?",
"o": [
"Mayor de 3 segundos",
"Mayor de 1 segundo",
"Menor de 2 segundos",
"Exactamente 2 segundos"
],
"e": "Debe medirse en el tórax o la frente, con luz y temperatura adecuadas; su interpretación mejora integrándolo con lactato, diuresis y frecuencia cardiaca."
},
{
"n": 64,
"l": 1,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "¿Qué valor de lactato sérico se asocia con hipoperfusión tisular en el neonato?",
"o": [
"Mayor de 2–4 mmol/L, con mayor gravedad a mayor valor y si no desciende",
"Mayor de 0.5 mmol/L",
"Menor de 1 mmol/L",
"El lactato no tiene utilidad en el neonato"
],
"e": "El lactato persistente o en aumento indica reanimación insuficiente; su descenso es un objetivo de la reanimación junto con la perfusión clínica."
},
{
"n": 65,
"l": 2,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "Observe los signos vitales de un RN de 38 semanas con 3 días de vida, letárgico. ¿Interpretación?",
"o": [
"Choque séptico con hipotensión e hipoperfusión: iniciar reanimación y antibióticos de inmediato",
"Signos vitales normales para la edad",
"Hipertensión pulmonar sin choque",
"Deshidratación leve sin repercusión"
],
"e": "Taquicardia, hipotensión para la edad, llenado capilar de 5 s, lactato alto y oliguria indican choque. Se actúa en minutos: acceso, volumen, antibióticos, glucosa y calcio.",
"c": 1,
"f": {
"k": "vit",
"v": {
"FC": "198 lpm",
"PA (PAM)": "42/22 (29) mmHg",
"SpO₂": "92 %",
"Temperatura": "38.4 °C",
"Llenado capilar": "5 s",
"Lactato": "6.8 mmol/L",
"Diuresis": "0.4 mL/kg/h"
}
}
},
{
"n": 66,
"l": 2,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "¿Por qué la presión arterial normal NO descarta choque en el recién nacido?",
"o": [
"Porque la vasoconstricción compensadora mantiene la presión pese a gasto cardiaco bajo; la hipotensión es tardía",
"Porque los monitores neonatales son imprecisos siempre",
"Porque el neonato nunca presenta hipotensión",
"Porque la presión arterial no se relaciona con el flujo"
],
"e": "Presión = gasto × resistencia: con resistencia alta, la presión puede ser normal con flujo sistémico bajo; por eso se evalúan marcadores de perfusión y flujo."
},
{
"n": 67,
"l": 2,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "¿Qué ventaja ofrece el ecocardiograma funcional realizado por el neonatólogo en el choque séptico?",
"o": [
"Identifica el fenotipo hemodinámico (disfunción miocárdica, vasoplejía, hipovolemia, hipertensión pulmonar, ductus) para elegir el tratamiento",
"Diagnostica el agente infeccioso",
"Sustituye la toma de cultivos",
"Permite suspender el monitoreo de la presión"
],
"e": "La elección entre volumen, inotrópico, vasopresor o vasodilatador pulmonar depende de la fisiología subyacente, que varía entre pacientes."
},
{
"n": 68,
"l": 3,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "Valores normales aproximados del gasto del ventrículo izquierdo en el recién nacido de término:",
"o": [
"150–300 mL/kg/min",
"20–40 mL/kg/min",
"500–800 mL/kg/min",
"1000 mL/kg/min"
],
"e": "El gasto del VI sobreestima el flujo sistémico si hay cortocircuito ductal I→D; en ese caso el gasto del VD o el flujo de VCS reflejan mejor la perfusión sistémica."
},
{
"n": 69,
"l": 3,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "Observe la gasometría de un RN con choque séptico. ¿Interpretación?",
"o": [
"Acidosis metabólica con hiperlactatemia y compensación respiratoria insuficiente",
"Alcalosis respiratoria aguda",
"Acidosis respiratoria crónica compensada",
"Gasometría normal"
],
"e": "pH bajo, bicarbonato y exceso de base muy bajos con lactato elevado indican hipoperfusión. Una PaCO₂ normal no compensa el grado de acidosis. El tratamiento es restablecer la perfusión, no el bicarbonato de rutina.",
"c": 1,
"f": {
"k": "gas",
"v": {
"pH": "7.08",
"PaCO₂": "41 mmHg",
"PaO₂": "68 mmHg",
"HCO₃⁻": "12 mEq/L",
"EB": "−17",
"Lactato": "9.2 mmol/L"
}
}
},
{
"n": 70,
"l": 3,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "¿Qué refleja la espectroscopia cercana al infrarrojo (NIRS) cerebral en el neonato en choque?",
"o": [
"La saturación regional de oxígeno tisular, que disminuye cuando el aporte es insuficiente para la demanda",
"La presión intracraneal",
"La concentración de lactato cerebral",
"El gasto cardiaco exacto"
],
"e": "Una saturación regional baja con extracción fraccional alta sugiere hipoperfusión; complementa la evaluación clínica y ecocardiográfica."
},
{
"n": 71,
"l": 3,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "Prematuro de 26 semanas, 8 h de vida, PAM 24 mmHg, llenado capilar de 2 s, diuresis de 1.5 mL/kg/h, lactato 1.2 mmol/L y ecocardiograma con buen gasto. ¿Conducta?",
"o": [
"Vigilancia sin tratamiento: hipotensión «permisiva» con perfusión adecuada",
"Bolo de 20 mL/kg de inmediato",
"Iniciar adrenalina",
"Iniciar hidrocortisona"
],
"e": "Tratar cifras de presión aisladas en prematuros sin datos de hipoperfusión no mejora desenlaces y puede aumentar la exposición a fármacos y volumen.",
"c": 1
},
{
"n": 72,
"l": 4,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "¿Qué limitación tiene la presión arterial invasiva por catéter arterial umbilical respecto a la evaluación de la perfusión?",
"o": [
"Mide la presión, pero no el flujo; puede ser normal con gasto cardiaco bajo y resistencia alta",
"Siempre sobreestima la presión en 30 mmHg",
"No permite medir la presión media",
"Es menos exacta que la oscilometría en todos los casos"
],
"e": "La presión invasiva es más exacta que la oscilometría en el prematuro hipotenso, pero el flujo sistémico se evalúa con ecocardiograma o marcadores indirectos."
},
{
"n": 73,
"l": 4,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "RN con choque séptico, ventilado, con variación respiratoria de la presión de pulso. ¿Qué tan útil es este signo para predecir respuesta al volumen en el neonato?",
"o": [
"Tiene validación limitada en el neonato por volúmenes corrientes pequeños y frecuencias altas",
"Es un predictor perfecto en todos los neonatos",
"Solo es útil en ventilación de alta frecuencia",
"Indica siempre sobrecarga de volumen"
],
"e": "Los índices dinámicos se validaron en adultos con volúmenes corrientes mayores; en el neonato se prefieren la evaluación clínica, la ecocardiografía y la respuesta a un bolo pequeño."
},
{
"n": 74,
"l": 1,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "Volumen habitual de un bolo de cristaloide en la reanimación del choque séptico neonatal:",
"o": [
"10 mL/kg, reevaluando después de cada bolo",
"50 mL/kg en 5 minutos",
"1 mL/kg",
"100 mL/kg en una hora sin reevaluar"
],
"e": "En el neonato se usan bolos de 10 mL/kg en 10–30 minutos con reevaluación (perfusión, hepatomegalia, estertores, ecocardiograma). En prematuros se administran con mayor cautela."
},
{
"n": 75,
"l": 1,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "¿Qué signo obliga a SUSPENDER los bolos de volumen durante la reanimación del neonato séptico?",
"o": [
"Aparición de hepatomegalia o estertores (signos de sobrecarga)",
"Mejoría del llenado capilar",
"Aumento de la diuresis",
"Descenso del lactato"
],
"e": "La sobrecarga de volumen empeora la función pulmonar y se asocia a mayor mortalidad; si persiste la hipoperfusión se inician vasoactivos."
},
{
"n": 76,
"l": 1,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "¿Qué corrección metabólica es prioritaria desde el inicio de la reanimación del neonato séptico?",
"o": [
"Glucosa (evitar hipoglucemia) y calcio ionizado",
"Potasio a dosis altas",
"Bicarbonato rutinario",
"Albúmina"
],
"e": "La hipoglucemia y la hipocalcemia deprimen la función miocárdica; el bicarbonato no mejora la hemodinamia y puede aumentar la producción de CO₂."
},
{
"n": 77,
"l": 2,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "Según las guías pediátricas de la Campaña Sobreviviendo a la Sepsis (2020), ¿qué vasoactivos se prefieren como primera línea en niños con choque séptico?",
"o": [
"Adrenalina o noradrenalina, más que dopamina",
"Dopamina como único fármaco",
"Milrinona sola",
"Fenilefrina"
],
"e": "La recomendación aplica a niños desde las 37 semanas; en prematuros la evidencia es escasa y la elección se individualiza según el fenotipo hemodinámico."
},
{
"n": 78,
"l": 2,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "¿Cuál es el efecto adverso metabólico característico de la adrenalina en el neonato?",
"o": [
"Hiperglucemia y aumento del lactato (efecto β₂)",
"Hipoglucemia grave",
"Hiponatremia",
"Hipercalcemia"
],
"e": "El lactato elevado por adrenalina no necesariamente indica hipoperfusión; se interpreta junto con otros marcadores."
},
{
"n": 79,
"l": 2,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "¿Qué ventaja tiene la noradrenalina en el neonato con choque séptico e hipertensión pulmonar?",
"o": [
"Aumenta la presión sistémica más que la pulmonar y mejora el cociente presión pulmonar/sistémica",
"Reduce la presión sistémica",
"Es un inotrópico puro sin efecto vasopresor",
"Cierra el conducto arterioso"
],
"e": "En el neonato la noradrenalina puede provocar vasodilatación pulmonar mediada por receptores α₂ y NO, además de elevar la resistencia sistémica."
},
{
"n": 80,
"l": 3,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "¿Qué fenotipo de choque es el más apropiado para la dobutamina?",
"o": [
"Disfunción miocárdica con flujo sistémico bajo y presión arterial aceptable",
"Choque vasodilatado con hipotensión grave",
"Hipovolemia aguda",
"Taponamiento cardiaco"
],
"e": "La dobutamina mejora la contractilidad (β₁) con leve vasodilatación (β₂); en prematuros aumenta el flujo de VCS más que la dopamina, que eleva más la presión."
},
{
"n": 81,
"l": 3,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "RN de término con choque séptico que recibió 30 mL/kg de cristaloide y ahora tiene hepatomegalia nueva, llenado capilar de 4 s y PAM de 34 mmHg. ¿Siguiente paso?",
"o": [
"Iniciar un vasoactivo (p. ej., adrenalina) por vía periférica o umbilical sin esperar más volumen",
"Administrar otro bolo de 20 mL/kg",
"Iniciar furosemida a dosis altas",
"Esperar al catéter central para iniciar cualquier fármaco"
],
"e": "La hepatomegalia indica que no hay reserva para más volumen. Los vasoactivos diluidos pueden iniciarse por vía periférica o intraósea mientras se coloca un acceso central.",
"c": 1
},
{
"n": 82,
"l": 3,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "RN de término con choque séptico e hipertensión pulmonar (SpO₂ preductal 94 %, posductal 80 %, PAM 35 mmHg). ¿Combinación de tratamiento más adecuada?",
"o": [
"Sostener la presión sistémica (noradrenalina o vasopresina), optimizar la ventilación y añadir óxido nítrico inhalado",
"Milrinona en bolo con nitroprusiato",
"Bolos de volumen hasta 100 mL/kg",
"Hiperventilar hasta PaCO₂ de 20 mmHg"
],
"e": "Elevar la presión sistémica reduce el cortocircuito D→I; el iNO reduce selectivamente la resistencia pulmonar. Los vasodilatadores sistémicos empeoran la hipotensión.",
"c": 1
},
{
"n": 83,
"l": 4,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "Un RN séptico en adrenalina 0.2 mcg/kg/min mejora la presión, pero el lactato sube de 3 a 6 mmol/L con glucosa de 260 mg/dL y llenado capilar de 2 s. ¿Interpretación?",
"o": [
"Probable hiperlactatemia por efecto β₂ de la adrenalina, no necesariamente hipoperfusión",
"Choque refractario que exige aumentar la adrenalina",
"Sobrecarga de volumen",
"Insuficiencia hepática fulminante"
],
"e": "La adrenalina estimula la glucólisis aerobia; si los demás marcadores de perfusión mejoran, el lactato aislado no obliga a escalar el tratamiento.",
"c": 1
},
{
"n": 84,
"l": 1,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "¿Qué fármaco se recomienda en el neonato con choque séptico resistente a catecolaminas y sospecha de insuficiencia suprarrenal?",
"o": [
"Hidrocortisona",
"Dexametasona a dosis altas",
"Fludrocortisona sola",
"Prednisona oral"
],
"e": "La hidrocortisona tiene efecto glucocorticoide y mineralocorticoide; se toma cortisol basal antes de la primera dosis si es posible."
},
{
"n": 85,
"l": 1,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "¿Qué terapia de soporte se considera en el neonato con choque séptico refractario a todo el tratamiento médico?",
"o": [
"Oxigenación por membrana extracorpórea (ECMO)",
"Exsanguinotransfusión rutinaria",
"Plasmaféresis diaria",
"Hipotermia profunda a 30 °C"
],
"e": "La supervivencia de los neonatos con sepsis tratados con ECMO ronda 70–75 % según registros; requiere ≥34 semanas y ≥2 kg en la mayoría de los centros."
},
{
"n": 86,
"l": 2,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "¿Qué mostró el ensayo INIS sobre la inmunoglobulina IV en neonatos con sospecha o confirmación de sepsis?",
"o": [
"No redujo la muerte ni la discapacidad mayor",
"Redujo la mortalidad a la mitad",
"Aumentó la enterocolitis",
"Solo fue útil en sepsis por EGB"
],
"e": "Con más de 3 000 neonatos, INIS no mostró beneficio; la IGIV no se recomienda como tratamiento adyuvante de la sepsis neonatal."
},
{
"n": 87,
"l": 2,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "Umbral de plaquetas para transfusión profiláctica en prematuros sin sangrado activo según el ensayo PlaNeT-2:",
"o": [
"25 000/mm³ (mejor que 50 000/mm³)",
"100 000/mm³",
"150 000/mm³",
"5 000/mm³ en todos los casos"
],
"e": "El umbral alto se asoció a más muerte o sangrado mayor; las transfusiones liberales no son inocuas."
},
{
"n": 88,
"l": 2,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "¿Cuál es la indicación correcta del plasma fresco congelado en el neonato séptico?",
"o": [
"Coagulopatía con sangrado activo o antes de un procedimiento invasivo",
"Como expansor de volumen de primera línea",
"Para prevenir hemorragia intraventricular en todos los prematuros",
"Para aumentar la albúmina"
],
"e": "El plasma no es un expansor de volumen y su uso profiláctico no mejora desenlaces; la coagulación intravascular diseminada se trata corrigiendo la causa."
},
{
"n": 89,
"l": 3,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "RN de término con choque séptico en adrenalina 0.3 mcg/kg/min y noradrenalina 0.3 mcg/kg/min, PAM de 30 mmHg. Ecocardiograma con buena función. ¿Siguiente medida?",
"o": [
"Hidrocortisona y considerar vasopresina; preparar la valoración para ECMO",
"Bolos de 20 mL/kg hasta 120 mL/kg",
"Iniciar milrinona",
"Suspender los vasoactivos"
],
"e": "El choque resistente a catecolaminas puede responder a hidrocortisona y vasopresina; si persiste, se considera ECMO.",
"c": 1
},
{
"n": 90,
"l": 3,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "¿Qué es el «síndrome de fuga capilar» en el choque séptico y cómo se refleja?",
"o": [
"Paso de líquido al intersticio por daño endotelial, con edema, hipoalbuminemia y necesidad de volumen pese a la sobrecarga",
"Hemorragia por trombocitopenia",
"Perforación intestinal",
"Fuga de aire del pulmón"
],
"e": "La disfunción endotelial explica el edema generalizado y la hipovolemia intravascular relativa; el balance hídrico positivo excesivo empeora el pronóstico."
},
{
"n": 91,
"l": 4,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "En el neonato con choque séptico y fracaso multiorgánico, ¿qué criterio pesa más para indicar ECMO venoarterial?",
"o": [
"Choque o hipoxemia refractarios con alto riesgo de muerte pese a tratamiento máximo, en ausencia de contraindicaciones",
"Hemocultivo positivo a EGB",
"Necesidad de un solo vasoactivo",
"Fiebre persistente por 48 h"
],
"e": "En la sepsis se prefiere la modalidad venoarterial por el soporte cardiovascular; la decisión se toma antes de que aparezca daño irreversible."
},
{
"n": 92,
"l": 2,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Early-onset sepsis risk",
"s": "A well-appearing 38-week infant was born to a GBS-positive mother who received penicillin G 6 hours before delivery. Rupture of membranes lasted 8 hours and there was no fever. What is the appropriate management?",
"o": [
"Routine newborn care without laboratory testing or antibiotics",
"Blood culture and empiric antibiotics",
"Complete blood count at 6 and 24 hours",
"Lumbar puncture"
],
"e": "Adequate intrapartum prophylaxis (penicillin, ampicillin or cefazolin ≥4 hours) with no other risk factors places the infant at very low risk.",
"c": 1,
"en": 1
},
{
"n": 93,
"l": 3,
"t": "Diagnóstico de laboratorio",
"tt": "Laboratory diagnosis",
"s": "A 12-day-old with fever has a lumbar puncture: CSF white cells 8/mm³, protein 70 mg/dL, glucose 48 mg/dL (serum 85 mg/dL), negative Gram stain. Enterovirus PCR is negative. Blood culture is pending. What is the interpretation?",
"o": [
"Normal CSF parameters for age; meningitis is unlikely but cultures should be followed",
"Bacterial meningitis requiring 21 days of therapy",
"Viral encephalitis requiring acyclovir for 21 days",
"Traumatic tap that must be repeated immediately"
],
"e": "Neonatal CSF normally contains more cells and protein than in older infants; culture results guide therapy duration.",
"c": 1,
"en": 1
},
{
"n": 94,
"l": 3,
"t": "Tratamiento antimicrobiano",
"tt": "Antimicrobial therapy",
"s": "A 9-day-old preterm infant has Escherichia coli meningitis. The isolate is ampicillin-resistant and cefotaxime-susceptible. Cefotaxime is not available. Which regimen is appropriate?",
"o": [
"Cefepime (or ceftazidime) at meningitic doses, adjusted to susceptibility",
"Ceftriaxone with intravenous calcium",
"Ampicillin alone",
"Oral amoxicillin"
],
"e": "Cefepime and ceftazidime penetrate the CSF and are alternatives when cefotaxime is unavailable; therapy lasts at least 21 days for Gram-negative meningitis.",
"c": 1,
"en": 1
},
{
"n": 95,
"l": 4,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Invasive candidiasis",
"s": "A 24-day-old former 25-week infant with a PICC has Candida albicans in two blood cultures. Which measures are essential?",
"o": [
"Prompt removal of the central catheter, antifungal therapy and evaluation for end-organ dissemination",
"Keep the catheter and give oral nystatin",
"Treat for 5 days with fluconazole",
"Repeat cultures only after 2 weeks of therapy"
],
"e": "Delayed catheter removal is associated with persistent candidemia and higher mortality. Evaluation includes LP, eye exam, renal ultrasound and echocardiography.",
"c": 1,
"en": 1
},
{
"n": 96,
"l": 3,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Hemodynamic assessment",
"s": "A term infant with late-onset sepsis has warm extremities, bounding pulses, capillary refill of 1 second, blood pressure 50/18 mmHg and lactate 5 mmol/L after 40 mL/kg of crystalloid. What is the hemodynamic phenotype?",
"o": [
"Vasodilatory (warm) shock with low systemic vascular resistance",
"Cold shock with high systemic vascular resistance",
"Cardiac tamponade",
"Hypovolemic shock that needs more fluid"
],
"e": "A low diastolic pressure with bounding pulses and fast capillary refill indicates vasoplegia; norepinephrine or vasopressin is appropriate.",
"c": 1,
"en": 1
},
{
"n": 97,
"l": 2,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Fluid resuscitation",
"s": "A term neonate in septic shock received two 10 mL/kg boluses. Capillary refill improved from 5 to 2 seconds, heart rate fell from 200 to 160 bpm and urine output started. What is the next step?",
"o": [
"Reassess frequently; further fluid is not needed now",
"Give another 40 mL/kg rapidly",
"Start norepinephrine immediately",
"Start furosemide"
],
"e": "Fluids are titrated to perfusion endpoints; once perfusion is restored, more boluses add the risk of fluid overload without benefit.",
"c": 1,
"en": 1
},
{
"n": 98,
"l": 4,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Vasoactive therapy",
"s": "A 3-day-old term infant with GBS sepsis is on epinephrine 0.3 mcg/kg/min and norepinephrine 0.2 mcg/kg/min. Mean arterial pressure is 32 mmHg and the infant also has PPHN with an OI of 30. What is the most appropriate next combination?",
"o": [
"Add vasopressin and hydrocortisone, start inhaled NO and contact the ECMO team",
"Give 60 mL/kg of fluid",
"Add milrinone bolus and nitroprusside",
"Stop vasoactive drugs and give bicarbonate"
],
"e": "Catecholamine-resistant shock with PPHN benefits from agents that raise systemic pressure without raising pulmonary pressure, selective pulmonary vasodilation and early ECMO consultation.",
"c": 1,
"en": 1
},
{
"n": 99,
"l": 3,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Refractory shock",
"s": "A septic term neonate on two catecholamines remains hypotensive. A random cortisol drawn before treatment is 2 mcg/dL. What is the best next step?",
"o": [
"Start stress-dose hydrocortisone",
"Increase norepinephrine to 2 mcg/kg/min",
"Give intravenous immunoglobulin",
"Start dexamethasone 0.5 mg/kg/day for 14 days"
],
"e": "A very low cortisol in catecholamine-resistant shock supports adrenal insufficiency; hydrocortisone often improves blood pressure within hours.",
"c": 1,
"en": 1
},
{
"n": 100,
"l": 4,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Refractory shock",
"s": "A 39-week neonate with septic shock and PPHN has an oxygenation index of 42, lactate of 11 mmol/L and hypotension despite three vasoactive drugs and hydrocortisone. Head ultrasound is normal. What is the next step?",
"o": [
"Venoarterial ECMO",
"Exchange transfusion",
"Intravenous immunoglobulin",
"Increase inhaled NO to 80 ppm"
],
"e": "Refractory shock and hypoxemia are indications for ECMO in neonates of ≥34 weeks and ≥2 kg without intracranial hemorrhage.",
"c": 1,
"en": 1
},
{
"n": 101,
"l": 1,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "La sepsis neonatal de inicio TARDÍO se adquiere con mayor frecuencia por:",
"o": [
"Transmisión horizontal: ambiente hospitalario, manos del personal y dispositivos invasivos",
"Transmisión transplacentaria exclusiva",
"Ascenso desde el tracto genital materno durante el trabajo de parto",
"Aspiración de líquido amniótico infectado"
],
"e": "La sepsis tardía se relaciona con catéteres centrales, ventilación, nutrición parenteral y estancia prolongada; la temprana, con la colonización y la infección intraamniótica materna.",
"par": 1
},
{
"n": 102,
"l": 1,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "¿Cuál de los siguientes es el principal factor del RN asociado a mayor riesgo de sepsis?",
"o": [
"La prematurez, por inmadurez inmunológica y menor paso transplacentario de IgG",
"El sexo femenino",
"El nacimiento por cesárea electiva",
"La lactancia materna exclusiva"
],
"e": "La IgG materna cruza la placenta sobre todo en el tercer trimestre; el prematuro además tiene piel inmadura y requiere más procedimientos invasivos.",
"par": 2
},
{
"n": 103,
"l": 2,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "¿Para qué fue diseñado el puntaje nSOFA en la UCIN?",
"o": [
"Para estimar el riesgo de mortalidad por disfunción orgánica en prematuros con sospecha de sepsis tardía",
"Para decidir el inicio de antibióticos en la sala de partos",
"Para calcular el riesgo de sepsis temprana a partir de datos maternos",
"Para diagnosticar meningitis sin punción lumbar"
],
"e": "Es una herramienta de disfunción orgánica (respiratoria, cardiovascular y plaquetas), no de diagnóstico de infección; el riesgo de sepsis temprana se estima con otros instrumentos.",
"par": 4
},
{
"n": 104,
"l": 3,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "Lactante de 5 semanas con meningitis por estreptococo del grupo B. Su madre recibió profilaxis intraparto adecuada. ¿Cómo se interpreta?",
"o": [
"Enfermedad tardía por EGB, que la profilaxis intraparto no previene",
"Falla de la profilaxis que obliga a investigar alergia materna",
"Enfermedad temprana por EGB",
"Contaminación del cultivo"
],
"e": "La enfermedad tardía (7–89 días) puede adquirirse de la madre o de la comunidad después del parto; su incidencia no disminuyó con la profilaxis intraparto y la meningitis es frecuente.",
"par": 5,
"c": 1
},
{
"n": 105,
"l": 3,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "¿Cuál de las siguientes manifestaciones puede ser la ÚNICA señal inicial de sepsis en un prematuro?",
"o": [
"Aumento de apneas y bradicardias",
"Fiebre mayor de 39 °C en todos los casos",
"Exantema petequial generalizado siempre presente",
"Rigidez de nuca"
],
"e": "Los signos de sepsis neonatal son sutiles: apneas, inestabilidad térmica, intolerancia alimentaria, hiperglucemia, letargia o mala perfusión. La fiebre alta y la rigidez de nuca son poco frecuentes.",
"par": 6
},
{
"n": 106,
"l": 4,
"t": "Definiciones y epidemiología",
"tt": "Definiciones y epidemiología",
"s": "La llamada «sepsis con cultivo negativo» tratada por 7 días o más en RN asintomáticos se asocia con:",
"o": [
"Más enterocolitis necrosante, sepsis tardía, candidiasis invasiva y mortalidad en prematuros",
"Menor riesgo de displasia broncopulmonar",
"Mejor neurodesarrollo",
"Ningún efecto adverso conocido"
],
"e": "Los cursos prolongados de antibióticos empíricos alteran el microbioma y se asocian a desenlaces adversos; por eso se recomienda suspender a las 36–48 h si los cultivos son negativos y el RN está bien.",
"par": 7
},
{
"n": 107,
"l": 1,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "Madre colonizada por EGB que recibió clindamicina IV 6 h antes del parto por alergia a penicilina. Para la evaluación del RN, esta profilaxis se considera:",
"o": [
"Inadecuada",
"Adecuada, por haberse dado más de 4 h antes",
"Adecuada solo si el RN es prematuro",
"Equivalente a dos dosis de penicilina"
],
"e": "Para el algoritmo neonatal solo cuentan penicilina, ampicilina o cefazolina ≥4 h. En alergia de bajo riesgo de anafilaxia se prefiere cefazolina.",
"par": 8
},
{
"n": 108,
"l": 1,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "¿En cuál de las siguientes situaciones está indicada la profilaxis intraparto para EGB sin importar el resultado del tamizaje?",
"o": [
"Antecedente de un hijo previo con enfermedad invasiva por EGB",
"Cesárea programada sin trabajo de parto ni ruptura de membranas",
"Embarazo de término con cultivo negativo a las 36 semanas",
"Madre con lactancia previa exitosa"
],
"e": "También está indicada con bacteriuria por EGB en el embarazo actual. En la cesárea sin trabajo de parto ni ruptura de membranas no se requiere aunque la madre esté colonizada.",
"par": 9
},
{
"n": 109,
"l": 2,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "¿En qué población está validada la calculadora de riesgo de sepsis temprana de Kaiser Permanente?",
"o": [
"RN de 34 semanas o más",
"Prematuros menores de 30 semanas",
"Lactantes de 1 a 3 meses",
"Únicamente RN de madres sin EGB"
],
"e": "No debe aplicarse a prematuros <34 semanas, en quienes la AAP propone un abordaje basado en las circunstancias del nacimiento pretérmino.",
"par": 11
},
{
"n": 110,
"l": 2,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "En la estrategia de «observación clínica seriada» para RN de ≥35 semanas con factores de riesgo, ¿qué es indispensable?",
"o": [
"Exploraciones estandarizadas y frecuentes por personal capacitado, con un plan claro de escalamiento",
"Biometría hemática cada 6 h",
"Antibióticos profilácticos por 48 h",
"Separar al RN de la madre en la UCIN"
],
"e": "La vigilancia estructurada en las primeras 24–48 h permite detectar signos tempranos; requiere recursos y protocolos definidos.",
"par": 12
},
{
"n": 111,
"l": 3,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "RN de 39 semanas, asintomático a las 2 h de vida. Su madre tuvo fiebre de 38.2 °C aislada que no se repitió, sin otros datos. ¿Cuál es el abordaje más adecuado?",
"o": [
"Estimar el riesgo (p. ej., con la calculadora) y vigilar clínicamente; no iniciar antibióticos de forma automática",
"Hemocultivo, punción lumbar y antibióticos de 10 días",
"Antibióticos sin cultivos por 48 h",
"Exsanguinotransfusión"
],
"e": "Una fiebre materna aislada y transitoria no cumple criterios de triple I; la estimación de riesgo individual evita tratar innecesariamente a RN sanos.",
"par": 13,
"c": 1
},
{
"n": 112,
"l": 4,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "Prematuro de 32 semanas con trabajo de parto pretérmino espontáneo, sin ruptura prolongada, madre afebril y sin datos de infección intraamniótica. ¿Abordaje recomendado?",
"o": [
"Individualizar: el riesgo es intermedio; puede observarse o, si hay datos clínicos, cultivar e iniciar antibióticos",
"Antibióticos de amplio espectro por 14 días",
"Punción lumbar universal",
"Considerarlo de riesgo nulo sin vigilancia"
],
"e": "El trabajo de parto pretérmino espontáneo puede deberse a infección intraamniótica oculta; sin otros factores, la decisión se individualiza según el estado del RN.",
"par": 15,
"c": 1
},
{
"n": 113,
"l": 4,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "Respecto a la sepsis temprana por EGB tras la implementación del tamizaje universal y la profilaxis intraparto, es correcto que:",
"o": [
"Su incidencia disminuyó más de 80 %, pero la enfermedad tardía no cambió",
"Desapareció la sepsis temprana por EGB",
"Aumentó la sepsis tardía por EGB al doble",
"Aumentó la sepsis temprana por Listeria de forma notable"
],
"e": "La profilaxis evita la transmisión vertical durante el parto; los casos tardíos no se previenen. Persisten casos tempranos por falsos negativos del tamizaje o profilaxis omitida.",
"par": 16
},
{
"n": 114,
"l": 2,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Sepsis temprana: riesgo y prevención",
"s": "RN de término, buen aspecto, madre con infección intraamniótica. Con la calculadora de Kaiser el riesgo estimado es 0.6/1000 después de la exploración. ¿Recomendación de la calculadora?",
"o": [
"Vigilancia clínica de rutina sin cultivos ni antibióticos",
"Hemocultivo y antibióticos empíricos",
"Hemocultivo sin antibióticos y signos vitales cada 4 h",
"Punción lumbar inmediata"
],
"e": "Con riesgo <1/1000 y RN de buen aspecto la calculadora recomienda cuidados de rutina; con 1–3/1000, cultivo y vigilancia; ≥3/1000, antibióticos empíricos.",
"par": 17,
"c": 1
},
{
"n": 115,
"l": 1,
"t": "Microbiología",
"tt": "Microbiología",
"s": "¿Cuál es el agente más frecuente de sepsis TARDÍA en prematuros de muy bajo peso?",
"o": [
"Estafilococos coagulasa negativos",
"Estreptococo del grupo B",
"Listeria monocytogenes",
"Haemophilus influenzae"
],
"e": "Los estafilococos coagulasa negativos se asocian a catéteres centrales; aunque su mortalidad es menor, aumentan la estancia y la morbilidad neurológica.",
"par": 18
},
{
"n": 116,
"l": 2,
"t": "Microbiología",
"tt": "Microbiología",
"s": "En un RN con sepsis, el Gram del hemocultivo muestra bacilos grampositivos cortos. La madre tuvo un cuadro febril «gripal» una semana antes del parto. ¿Qué antibiótico NO debe faltar?",
"o": [
"Ampicilina",
"Cefotaxima sola",
"Vancomicina sola",
"Metronidazol"
],
"e": "Los bacilos grampositivos en un neonato séptico deben tratarse como Listeria hasta demostrar lo contrario; la ampicilina (con gentamicina para sinergia) es el tratamiento de elección.",
"par": 20,
"c": 1
},
{
"n": 117,
"l": 2,
"t": "Microbiología",
"tt": "Microbiología",
"s": "En un prematuro con catéter central, ¿cuál de los siguientes aislamientos en hemocultivo obliga a retirar el catéter?",
"o": [
"Candida spp.",
"Estafilococo coagulasa negativo con respuesta clínica rápida",
"Un solo cultivo con Bacillus spp. considerado contaminante",
"Micrococcus en un frasco aislado"
],
"e": "La candidemia con catéter retenido se asocia a fungemia persistente, mayor mortalidad y peor neurodesarrollo.",
"par": 21
},
{
"n": 118,
"l": 2,
"t": "Microbiología",
"tt": "Microbiología",
"s": "¿Qué práctica en la UCIN favorece la aparición de enterobacterias BLEE?",
"o": [
"El uso empírico amplio de cefalosporinas de tercera generación",
"El lavado de manos con alcohol gel",
"La alimentación con leche humana",
"El contacto piel con piel"
],
"e": "El uso rutinario de cefalosporinas de tercera generación selecciona BLEE y Candida; por eso la ampicilina con gentamicina sigue siendo el esquema empírico de primera línea.",
"par": 22
},
{
"n": 119,
"l": 3,
"t": "Microbiología",
"tt": "Microbiología",
"s": "RN de 9 días con cuadro séptico, transaminasas de 1200 UI/L, coagulopatía y cultivos bacterianos negativos, sin lesiones cutáneas. ¿Qué diagnóstico debe considerarse y tratarse empíricamente?",
"o": [
"Herpes simple diseminado; iniciar aciclovir IV",
"Ictericia por leche materna",
"Hepatitis B aguda",
"Atresia de vías biliares"
],
"e": "La hepatitis con coagulopatía en un neonato séptico sugiere herpes diseminado; más de un tercio de los casos no tiene vesículas. Se envían PCR de sangre, LCR y superficies.",
"par": 23,
"c": 1
},
{
"n": 120,
"l": 3,
"t": "Microbiología",
"tt": "Microbiología",
"s": "Prematuro de 760 g, día 18, con catéter central y cefalosporina de tercera generación. Presenta hiperglucemia, trombocitopenia de 35 000/mm³ e inestabilidad. ¿Qué infección debe cubrirse empíricamente además de bacterias?",
"o": [
"Candidiasis invasiva",
"Toxoplasmosis",
"Rubéola",
"Sífilis"
],
"e": "La trombocitopenia y la hiperglucemia en un prematuro extremo con factores de riesgo orientan a candidemia; se toman cultivos y se inicia antifúngico.",
"par": 25,
"c": 1
},
{
"n": 121,
"l": 1,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "¿Cuál es la principal causa de hemocultivos falsamente negativos en el neonato?",
"o": [
"Volumen de sangre insuficiente",
"Uso de botellas pediátricas",
"Toma de la muestra por vena periférica",
"Procesamiento en sistema automatizado"
],
"e": "Inocular al menos 1 mL mejora la sensibilidad; los antibióticos intraparto también reducen la positividad.",
"par": 27
},
{
"n": 122,
"l": 1,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "¿Qué marcador aumenta de forma FISIOLÓGICA en las primeras 24–48 h de vida, lo que limita su interpretación en la sepsis temprana?",
"o": [
"Procalcitonina",
"Hemoglobina",
"Glucosa",
"Sodio"
],
"e": "La procalcitonina tiene un pico fisiológico posnatal; deben usarse valores de referencia por hora de vida. Es más útil en sepsis tardía.",
"par": 28
},
{
"n": 123,
"l": 2,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "Observe la biometría de un prematuro de 29 semanas a las 4 h de vida, hijo de madre con preeclampsia grave, con buena perfusión y sin otros factores de riesgo. ¿Interpretación?",
"o": [
"Neutropenia probablemente por preeclampsia materna, con I/T normal; vigilar y repetir",
"Sepsis confirmada: iniciar meropenem",
"Leucemia congénita",
"Biometría que obliga a punción lumbar inmediata"
],
"e": "La preeclampsia suprime la producción medular de neutrófilos en las primeras 72 h. Con I/T normal y sin factores infecciosos, el patrón no indica sepsis por sí solo.",
"par": 30,
"c": 1,
"f": {
"k": "lab",
"h": "Biometría hemática",
"v": {
"Leucocitos": "4 100 /mm³",
"Neutrófilos totales": "1 000 /mm³",
"Bandas + metamielocitos": "40 /mm³",
"Índice I/T": "0.04",
"Hemoglobina": "17.5 g/dL",
"Plaquetas": "110 000 /mm³"
}
}
},
{
"n": 124,
"l": 2,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "RN séptico inestable (requiere adrenalina y ventilación) en quien no es seguro realizar punción lumbar. ¿Conducta?",
"o": [
"Iniciar antibióticos a dosis para meningitis y diferir la punción hasta que esté estable",
"Retrasar los antibióticos hasta hacer la punción",
"Dar antibióticos a dosis bajas hasta contar con el LCR",
"No hacer nunca la punción"
],
"e": "Los antibióticos no deben retrasarse. El LCR obtenido después puede conservar la pleocitosis y permitir detectar el agente por PCR.",
"par": 31,
"c": 1
},
{
"n": 125,
"l": 3,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "Observe el LCR de un RN de 6 días con sepsis. ¿Diagnóstico más probable y esquema empírico?",
"o": [
"Meningitis por gramnegativo: cefalosporina de 3.ª/4.ª generación (cefotaxima o cefepima) con ampicilina hasta tener la identificación",
"LCR normal para la edad",
"Meningitis por EGB: ampicilina sola por 7 días",
"Meningitis tuberculosa"
],
"e": "Bacilos gramnegativos en el LCR obligan a una cefalosporina con buena penetración (cefotaxima, o cefepima/ceftazidima si no hay cefotaxima). La duración es de al menos 21 días.",
"par": 32,
"c": 1,
"f": {
"k": "lab",
"h": "Líquido cefalorraquídeo",
"v": {
"Aspecto": "Turbio",
"Leucocitos": "2 100 /mm³ (PMN 90 %)",
"Glucosa LCR / sérica": "10 / 76 mg/dL",
"Proteínas": "410 mg/dL",
"Eritrocitos": "25 /mm³",
"Tinción de Gram": "Bacilos gramnegativos"
}
}
},
{
"n": 126,
"l": 3,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "¿Cuánto tiempo suele requerir un hemocultivo neonatal verdaderamente positivo para crecer en sistemas automatizados?",
"o": [
"La gran mayoría crece en menos de 36 h",
"Al menos 5 días",
"Al menos 72 h en todos los casos",
"Más de 7 días"
],
"e": "Más del 90 % de los patógenos se detectan antes de 36 h; por eso se justifica la suspensión a las 36–48 h si el RN está bien.",
"par": 33
},
{
"n": 127,
"l": 3,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "¿Por qué el urocultivo NO forma parte de la evaluación de la sepsis TEMPRANA (primeras 72 h)?",
"o": [
"La infección urinaria es rara en las primeras 72 h y el rendimiento es muy bajo",
"Porque la orina del RN es estéril aun con infección",
"Porque la punción suprapúbica está contraindicada",
"Porque el urocultivo tarda 2 semanas"
],
"e": "La bacteriuria en la sepsis temprana suele reflejar siembra hematógena; en la tardía la pielonefritis es una causa relevante.",
"par": 34
},
{
"n": 128,
"l": 4,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "En la meningitis neonatal por gramnegativos, ¿por qué se recomienda repetir la punción lumbar a las 24–48 h de tratamiento?",
"o": [
"Para documentar la esterilización del LCR; un cultivo persistentemente positivo cambia el pronóstico y el manejo",
"Para medir niveles de gentamicina",
"Para descartar hemorragia por la primera punción",
"No se recomienda repetirla"
],
"e": "La persistencia de cultivo positivo sugiere foco parameníngeo, resistencia o dosis insuficiente; la duración del tratamiento se cuenta a partir del primer cultivo negativo.",
"par": 35
},
{
"n": 129,
"l": 4,
"t": "Diagnóstico de laboratorio",
"tt": "Diagnóstico de laboratorio",
"s": "¿Cuál es el rango aproximado de leucocitos en LCR considerado normal en un RN de término en la primera semana de vida?",
"o": [
"Hasta ≈20 células/mm³",
"Siempre 0 células/mm³",
"Hasta 200 células/mm³",
"Hasta 1000 células/mm³"
],
"e": "Los neonatos tienen celularidad y proteínas mayores que los lactantes; las proteínas pueden ser normales hasta ≈100–150 mg/dL (más en prematuros).",
"par": 36
},
{
"n": 130,
"l": 1,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Esquema empírico más utilizado para sepsis tardía en la UCIN cuando no hay brote por multirresistentes:",
"o": [
"Vancomicina (u oxacilina) más un aminoglucósido, ajustado a la epidemiología local",
"Ampicilina sola",
"Ceftriaxona sola",
"Fluconazol solo"
],
"e": "El esquema cubre estafilococos y gramnegativos; la vancomicina se suspende si los cultivos no muestran estafilococo resistente a meticilina.",
"par": 37
},
{
"n": 131,
"l": 1,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "¿Qué toxicidad de los aminoglucósidos obliga a vigilar niveles séricos en tratamientos de más de 48 h?",
"o": [
"Nefrotoxicidad y ototoxicidad",
"Síndrome del hombre rojo",
"Hepatitis fulminante",
"Prolongación del QT"
],
"e": "Los niveles valle altos se asocian a nefrotoxicidad; la ototoxicidad puede ser irreversible y se potencia con diuréticos de asa.",
"par": 38
},
{
"n": 132,
"l": 2,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Duración mínima habitual del tratamiento de la meningitis neonatal por bacilos gramnegativos:",
"o": [
"21 días (o 14 días a partir del primer cultivo de LCR negativo, lo que sea mayor)",
"7 días",
"10 días",
"3 días"
],
"e": "Las meningitis por gramnegativos tienen mayor riesgo de complicaciones; por ello se tratan más tiempo y con neuroimagen de control.",
"par": 40
},
{
"n": 133,
"l": 2,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "RN con sospecha de sepsis en quien la canalización periférica falla repetidamente. ¿Cuál es la mejor opción para administrar la primera dosis de antibióticos sin demora?",
"o": [
"Colocar un catéter venoso umbilical o un acceso intraóseo",
"Esperar a que llegue el equipo de catéter central percutáneo",
"Administrar los antibióticos por vía oral",
"Esperar al resultado del hemocultivo"
],
"e": "En el neonato el catéter venoso umbilical es un acceso rápido; el intraóseo es alternativa en emergencias. La primera dosis no debe retrasarse.",
"par": 41,
"c": 1
},
{
"n": 134,
"l": 3,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "En la meningitis por EGB, la penicilina G cristalina a dosis meníngeas en un RN de más de 7 días es:",
"o": [
"450–500 mil UI/kg/día divididas cada 4–6 h",
"50 mil UI/kg dosis única",
"25 mil UI/kg/día cada 24 h",
"1 millón de UI/kg cada 12 h"
],
"e": "La penicilina G es alternativa a la ampicilina para EGB confirmado; la gentamicina puede suspenderse una vez documentada la mejoría y la esterilización del LCR.",
"par": 42,
"c": 1
},
{
"n": 135,
"l": 3,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Prematuro con meningitis por Enterobacter cloacae. ¿Por qué se evita la cefotaxima como monoterapia aunque el antibiograma inicial sea sensible?",
"o": [
"Enterobacter tiene AmpC inducible y puede desarrollar resistencia durante el tratamiento; se prefiere cefepima o meropenem",
"Porque la cefotaxima no penetra al LCR",
"Porque Enterobacter es siempre BLEE",
"Porque es un grampositivo"
],
"e": "Enterobacter, Citrobacter freundii y Serratia pueden desreprimir AmpC durante el tratamiento con cefalosporinas de tercera generación.",
"par": 43,
"c": 1
},
{
"n": 136,
"l": 4,
"t": "Tratamiento antimicrobiano",
"tt": "Tratamiento antimicrobiano",
"s": "Tratamiento antifúngico de primera línea para candidemia en un prematuro sin exposición previa a fluconazol:",
"o": [
"Anfotericina B desoxicolato 1 mg/kg/día o fluconazol (carga 25 mg/kg y luego 12 mg/kg/día)",
"Nistatina oral sola",
"Caspofungina como primera opción por su penetración al SNC",
"Fluconazol 3 mg/kg dos veces por semana"
],
"e": "La anfotericina desoxicolato es bien tolerada en neonatos y penetra al LCR y al riñón; las equinocandinas tienen poca penetración al SNC y la orina.",
"par": 45
},
{
"n": 137,
"l": 1,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "¿Por qué la alimentación enteral oportuna reduce la sepsis tardía?",
"o": [
"Acorta la duración de la nutrición parenteral y del catéter central y favorece un microbioma más protector",
"Porque la leche contiene antibióticos",
"Porque aumenta la hemoglobina",
"Porque disminuye la frecuencia cardiaca"
],
"e": "Cada día de catéter central y nutrición parenteral incrementa el riesgo de bacteriemia; la leche humana además modula la microbiota intestinal.",
"par": 48
},
{
"n": 138,
"l": 2,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "Prematuro con bacteriemia por estafilococo coagulasa negativo y hemocultivos persistentemente positivos después de 4 días de vancomicina con niveles adecuados. ¿Conducta?",
"o": [
"Retirar el catéter central y buscar trombos infectados o endocarditis",
"Agregar gentamicina y mantener el catéter",
"Cambiar a ampicilina",
"Suspender los antibióticos"
],
"e": "La bacteriemia persistente sugiere biopelícula en el catéter, trombo infectado o endocarditis; se retira el catéter y se realiza ecocardiograma.",
"par": 50,
"c": 1
},
{
"n": 139,
"l": 3,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "Respecto al uso de antagonistas H₂ e inhibidores de bomba de protones en prematuros, es correcto que:",
"o": [
"Se asocian a mayor riesgo de sepsis tardía, candidiasis y enterocolitis necrosante",
"Reducen la sepsis tardía",
"No tienen efectos adversos",
"Son el tratamiento de elección de las apneas"
],
"e": "La acidez gástrica es una barrera contra la colonización; su supresión altera la microbiota. Su uso rutinario no se recomienda.",
"par": 51
},
{
"n": 140,
"l": 3,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "Prematuro con bacteriemia persistente por S. aureus a pesar de tratamiento adecuado y retiro del catéter. ¿Qué estudio es prioritario?",
"o": [
"Ecocardiograma para buscar endocarditis o trombo infectado",
"Electroencefalograma",
"Ultrasonido de cadera solamente",
"Radiografía de abdomen"
],
"e": "La bacteriemia persistente por S. aureus sugiere un foco endovascular (endocarditis, trombo séptico) u osteoarticular; también se valoran focos profundos.",
"par": 53,
"c": 1
},
{
"n": 141,
"l": 4,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Sepsis tardía e infecciones asociadas a la atención",
"s": "¿Qué estrategia de uso racional de antimicrobianos tiene mejor impacto en la UCIN?",
"o": [
"Revisar los antibióticos a las 36–48 h y suspenderlos si los cultivos son negativos y el RN está bien",
"Iniciar meropenem en toda sospecha de sepsis tardía",
"Mantener vancomicina 10 días aunque los cultivos sean negativos",
"Usar antifúngicos en todo RN con antibióticos"
],
"e": "Los programas de optimización de antimicrobianos reducen uso innecesario, resistencia y desenlaces adversos sin aumentar la mortalidad.",
"par": 54
},
{
"n": 142,
"l": 1,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "¿Por qué el recién nacido tiene una reserva limitada para aumentar el gasto cardiaco ante la sepsis?",
"o": [
"Su miocardio inmaduro tiene menos elementos contráctiles y opera cerca del límite de la curva de Frank-Starling, por lo que depende de la frecuencia cardiaca",
"Porque tiene una frecuencia cardiaca baja en reposo",
"Porque su volumen sanguíneo es mayor que el del adulto",
"Porque su resistencia vascular sistémica es nula"
],
"e": "El miocardio neonatal tolera mal el aumento de poscarga y responde poco al volumen; depende de la frecuencia y del calcio extracelular para su contractilidad.",
"par": 55
},
{
"n": 143,
"l": 1,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "En un RN séptico con hipertensión pulmonar, el aumento de la poscarga del VD puede producir:",
"o": [
"Dilatación y falla del VD con desplazamiento del septum que compromete el llenado del VI",
"Hipertrofia aguda del VI",
"Aumento del gasto sistémico",
"Cierre del conducto arterioso con mejoría"
],
"e": "La interdependencia ventricular hace que la falla del VD reduzca también el gasto del VI; el manejo busca bajar la resistencia pulmonar y sostener la presión sistémica.",
"par": 56
},
{
"n": 144,
"l": 2,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "Prematuro séptico con presión diastólica muy baja (18 mmHg), extremidades calientes, pulsos saltones y llenado capilar rápido. ¿Qué patrón sugiere?",
"o": [
"Choque vasodilatado («caliente») con resistencia sistémica baja",
"Choque cardiogénico por taponamiento",
"Hipovolemia pura",
"Estado hemodinámico normal"
],
"e": "La presión diastólica baja refleja tono vascular disminuido (o robo ductal). Debe considerarse un vasopresor más que un inotrópico.",
"par": 58,
"c": 1
},
{
"n": 145,
"l": 3,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "¿Qué relación existe entre la inestabilidad hemodinámica de la sepsis y la hemorragia intraventricular en el prematuro?",
"o": [
"La autorregulación cerebral está limitada y las fluctuaciones de presión y flujo dañan la matriz germinal",
"No hay relación",
"La hipotensión protege de la hemorragia",
"Solo la hipertensión causa hemorragia"
],
"e": "La circulación cerebral del prematuro es presión-pasiva; los cambios bruscos (bolos rápidos, hipercapnia, hipotensión y reperfusión) aumentan el riesgo.",
"par": 60
},
{
"n": 146,
"l": 4,
"t": "Fisiopatología del choque séptico",
"tt": "Fisiopatología del choque séptico",
"s": "¿Por qué la vasopresina puede ser útil en el choque séptico con hipertensión pulmonar?",
"o": [
"Produce vasoconstricción sistémica mediada por receptores V1 con efecto vasodilatador pulmonar mediado por óxido nítrico",
"Porque es un inotrópico puro",
"Porque reduce la presión arterial sistémica",
"Porque cierra el conducto arterioso"
],
"e": "Aumenta la presión sistémica sin elevar la pulmonar y puede mejorar el cociente presión pulmonar/sistémica; vigilar hiponatremia y trombocitopenia.",
"par": 61
},
{
"n": 147,
"l": 1,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "El aclaramiento de lactato durante la reanimación del choque séptico indica:",
"o": [
"Mejoría de la perfusión tisular y mejor pronóstico",
"Empeoramiento de la función hepática",
"Sobrecarga de líquidos",
"Necesidad de suspender los antibióticos"
],
"e": "Un descenso de lactato en las primeras horas se asocia a menor mortalidad. La adrenalina puede elevarlo por efecto β₂ sin hipoperfusión.",
"par": 64
},
{
"n": 148,
"l": 2,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "Observe los signos vitales de un RN de 40 semanas con 5 días de vida, hipoactivo y con piel marmórea. ¿Interpretación?",
"o": [
"Choque compensado: presión normal con hipoperfusión; iniciar reanimación sin esperar hipotensión",
"Estado normal porque la presión arterial es normal",
"Fiebre sin repercusión hemodinámica",
"Hipotermia ambiental aislada"
],
"e": "La hipotensión es un signo tardío en el neonato; la taquicardia, el llenado capilar prolongado, el lactato alto y la oliguria identifican el choque compensado.",
"par": 65,
"c": 1,
"f": {
"k": "vit",
"v": {
"FC": "192 lpm",
"PA (PAM)": "70/44 (52) mmHg",
"SpO₂": "95 %",
"Temperatura": "35.9 °C",
"Llenado capilar": "4.5 s",
"Lactato": "4.6 mmol/L",
"Diuresis": "0.6 mL/kg/h"
}
}
},
{
"n": 149,
"l": 2,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "En el prematuro en las primeras 24 h, el flujo de la vena cava superior (VCS) es útil porque:",
"o": [
"Estima el flujo sanguíneo sistémico (y cerebral) sin la interferencia de los cortocircuitos ductal y auricular",
"Mide directamente la presión arterial",
"Estima la presión pulmonar",
"Sustituye al hemocultivo"
],
"e": "Un flujo de VCS <40–45 mL/kg/min en prematuros extremos se asocia a hemorragia intraventricular y peor neurodesarrollo, aun con presión arterial normal.",
"par": 66
},
{
"n": 150,
"l": 2,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "Observe los hallazgos del ecocardiograma funcional en un RN séptico con presión arterial baja. ¿Qué tratamiento es el más adecuado?",
"o": [
"Inotrópico (p. ej., adrenalina a dosis bajas o dobutamina), con cautela en el volumen",
"Vasopresor alfa puro a dosis altas",
"Bolos repetidos de 20 mL/kg hasta 80 mL/kg",
"Vasodilatador sistémico"
],
"e": "Fracción de eyección baja y gasto del VI bajo con buena precarga indican disfunción miocárdica; el soporte inotrópico es prioritario.",
"par": 67,
"c": 1,
"f": {
"k": "lab",
"h": "Ecocardiograma funcional",
"v": {
"Fracción de eyección del VI": "32 %",
"Gasto del VI": "110 mL/kg/min",
"Flujo de VCS": "38 mL/kg/min",
"Vena cava inferior": "Distendida, poco colapsable",
"Ductus / foramen oval": "Cerrado / I→D pequeño",
"Presión pulmonar estimada": "Normal"
}
}
},
{
"n": 151,
"l": 3,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "En presencia de un conducto arterioso con cortocircuito I→D amplio, ¿por qué el gasto del VI sobreestima el flujo sistémico?",
"o": [
"Porque parte del volumen expulsado por el VI regresa a los pulmones a través del ductus",
"Porque el VI se contrae menos",
"Porque el VD recibe el cortocircuito",
"Porque la frecuencia cardiaca disminuye"
],
"e": "El gasto del VI incluye el flujo que se desvía al circuito pulmonar; el gasto del VD refleja mejor el retorno sistémico si el foramen oval es pequeño.",
"par": 68
},
{
"n": 152,
"l": 3,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "RN con choque séptico y la gasometría que se muestra tras una hora de reanimación. ¿Qué indica?",
"o": [
"Mejoría de la perfusión: descenso del lactato y del déficit de base",
"Empeoramiento por sobrecarga de volumen",
"Acidosis respiratoria que requiere intubar",
"Alcalosis metabólica grave"
],
"e": "El aclaramiento de lactato y la corrección del exceso de base son objetivos de la reanimación junto con llenado capilar, diuresis y estado neurológico.",
"par": 69,
"c": 1,
"f": {
"k": "gas",
"v": {
"pH": "7.29",
"PaCO₂": "38 mmHg",
"PaO₂": "74 mmHg",
"HCO₃⁻": "18 mEq/L",
"EB": "−7",
"Lactato": "3.1 mmol/L"
}
}
},
{
"n": 153,
"l": 3,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "Prematuro de 25 semanas, 6 h de vida, PAM 26 mmHg con lactato de 5.2 mmol/L, oliguria y flujo de VCS de 30 mL/kg/min. ¿Conducta?",
"o": [
"Tratar la hipoperfusión: soporte inotrópico guiado por ecocardiograma y volumen solo si hay hipovolemia",
"Observar porque la PAM es igual a la edad gestacional",
"Iniciar furosemida",
"Iniciar indometacina"
],
"e": "Con evidencia de flujo sistémico bajo e hipoperfusión, la intervención está justificada aunque la presión parezca aceptable.",
"par": 71,
"c": 1
},
{
"n": 154,
"l": 4,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Reconocimiento y monitorización hemodinámica",
"s": "En un prematuro con hipotensión, ¿por qué la medición oscilométrica de la presión puede ser engañosa?",
"o": [
"Tiende a sobreestimar la presión media en hipotensión y depende del tamaño del brazalete",
"Siempre subestima la presión",
"Mide el flujo y no la presión",
"No es útil en ningún neonato"
],
"e": "Con presiones bajas la oscilometría pierde exactitud; un manguito de ancho ≈40–50 % de la circunferencia del brazo es necesario.",
"par": 72
},
{
"n": 155,
"l": 1,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "¿Qué tipo de líquido se prefiere para los bolos de reanimación en el choque séptico?",
"o": [
"Cristaloide isotónico (solución salina 0.9 % o balanceada)",
"Albúmina al 25 % como primera opción",
"Solución glucosada al 10 %",
"Almidones (hidroxietilalmidón)"
],
"e": "Los almidones aumentan la lesión renal y la mortalidad; la albúmina no ofrece ventaja como primera línea. Los cristaloides balanceados pueden reducir la acidosis hiperclorémica.",
"par": 74
},
{
"n": 156,
"l": 1,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "¿Qué se define como choque refractario a líquidos en el neonato?",
"o": [
"Hipoperfusión persistente pese a 40–60 mL/kg de volumen (o antes si aparece sobrecarga)",
"Choque que responde al primer bolo",
"Hipotensión que se corrige con 10 mL/kg",
"Taquicardia aislada sin hipoperfusión"
],
"e": "En ese punto se requieren fármacos vasoactivos; en prematuros y en disfunción miocárdica el umbral de volumen es menor.",
"par": 75
},
{
"n": 157,
"l": 2,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "En el choque séptico neonatal frío con hipotensión y disfunción miocárdica refractario a volumen, ¿qué fármaco es una opción de primera línea?",
"o": [
"Adrenalina en infusión a 0.05–0.3 mcg/kg/min",
"Milrinona sin vasopresor",
"Nitroprusiato",
"Fenilefrina"
],
"e": "La adrenalina a dosis bajas tiene efecto inotrópico (β₁) y vasopresor moderado; puede elevar la glucosa y el lactato.",
"par": 77
},
{
"n": 158,
"l": 2,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "¿Qué efecto adverso de la dopamina en el neonato debe tenerse en cuenta?",
"o": [
"Supresión de la secreción de prolactina y de TSH, además de taquicardia y aumento de la resistencia pulmonar",
"Hipotiroidismo permanente",
"Bradicardia grave",
"Hipoglucemia por hiperinsulinismo"
],
"e": "La dopamina puede elevar la resistencia pulmonar y empeorar el cortocircuito D→I en la hipertensión pulmonar; su efecto depende de la liberación de noradrenalina endógena.",
"par": 78
},
{
"n": 159,
"l": 2,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "RN con choque séptico vasodilatado (presión diastólica baja, extremidades calientes) e hipotensión pese a 40 mL/kg de cristaloide. ¿Vasoactivo más adecuado?",
"o": [
"Noradrenalina",
"Milrinona",
"Dobutamina sola",
"Nitroglicerina"
],
"e": "En el choque caliente se requiere restablecer el tono vascular; los inodilatadores empeorarían la hipotensión.",
"par": 79,
"c": 1
},
{
"n": 160,
"l": 3,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "En prematuros con flujo sistémico bajo en las primeras horas de vida, ¿qué efecto relativo tiene la dobutamina frente a la dopamina?",
"o": [
"La dobutamina aumenta más el flujo de la VCS; la dopamina eleva más la presión arterial",
"Ambas tienen efectos idénticos",
"La dopamina aumenta más el flujo de la VCS",
"La dobutamina reduce el gasto cardiaco"
],
"e": "Los estudios de Osborn y Evans mostraron este efecto diferencial; ninguno de los dos fármacos ha demostrado mejorar desenlaces a largo plazo.",
"par": 80
},
{
"n": 161,
"l": 3,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "RN de término con choque séptico refractario a líquidos sin acceso venoso central. ¿Es aceptable iniciar adrenalina por vía periférica?",
"o": [
"Sí, en concentración diluida y con vigilancia estrecha del sitio, mientras se obtiene un acceso central",
"No; debe esperarse siempre el catéter central",
"Solo por vía intramuscular",
"Solo si el RN pesa más de 4 kg"
],
"e": "Retrasar el soporte vasoactivo aumenta la mortalidad; la extravasación se vigila y puede tratarse con fentolamina.",
"par": 81,
"c": 1
},
{
"n": 162,
"l": 3,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "RN con choque séptico, hipertensión pulmonar y disfunción del VD con presión sistémica ya normalizada con noradrenalina. ¿Qué agregar para mejorar la función del VD?",
"o": [
"Milrinona con vigilancia de la presión, junto al óxido nítrico inhalado",
"Fenilefrina a dosis altas",
"Bolo de 40 mL/kg",
"Suspender la noradrenalina"
],
"e": "Una vez asegurada la presión sistémica, el inodilatador mejora la función ventricular y reduce la poscarga del VD.",
"par": 82,
"c": 1
},
{
"n": 163,
"l": 4,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Reanimación: líquidos y vasoactivos",
"s": "RN séptico con adrenalina en quien aparece hiperglucemia de 300 mg/dL. ¿Conducta más adecuada?",
"o": [
"Reducir el aporte de glucosa (sin bajar a <4 mg/kg/min) y valorar insulina si persiste",
"Suspender la adrenalina de inmediato sin sustituto",
"Administrar bicarbonato",
"Iniciar furosemida"
],
"e": "La hiperglucemia por catecolaminas y estrés se asocia a peores desenlaces; la insulina se usa con precaución por riesgo de hipoglucemia.",
"par": 83,
"c": 1
},
{
"n": 164,
"l": 1,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "Dosis habitual de hidrocortisona en el choque neonatal resistente a catecolaminas:",
"o": [
"≈1 mg/kg cada 6–8 h (o 20–50 mg/m²/día)",
"10 mg/kg cada 4 h",
"0.01 mg/kg diario",
"100 mg/kg dosis única"
],
"e": "Suele haber respuesta de la presión en 2–6 h; se vigilan glucosa y sodio y se reduce al estabilizarse.",
"par": 84
},
{
"n": 165,
"l": 1,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "¿Cuál es una contraindicación relativa habitual para ECMO en el neonato?",
"o": [
"Edad gestacional menor de 34 semanas o peso menor de 2 kg",
"Edad mayor de 7 días",
"Sepsis por gramnegativos",
"Hipertensión pulmonar"
],
"e": "El riesgo de hemorragia intracraneal con anticoagulación es alto en prematuros y el calibre de las cánulas limita su uso en RN pequeños.",
"par": 85
},
{
"n": 166,
"l": 2,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "¿Qué mostraron los ensayos con factores estimulantes de colonias (GM-CSF, G-CSF) en la sepsis neonatal?",
"o": [
"No redujeron la mortalidad ni la sepsis",
"Eliminaron la sepsis tardía",
"Aumentaron la supervivencia en todos los grupos",
"Solo fueron útiles en RN de término"
],
"e": "El ensayo PROGRAMS con GM-CSF profiláctico no mostró beneficio; pueden considerarse solo en neutropenias congénitas específicas.",
"par": 86
},
{
"n": 167,
"l": 3,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "Neonato con choque refractario a catecolaminas en quien se inicia hidrocortisona. ¿Qué respuesta y efectos adversos deben vigilarse?",
"o": [
"Mejoría de la presión en horas, con vigilancia de hiperglucemia, hipertensión y perforación intestinal si se combina con indometacina",
"Ningún efecto en la presión arterial",
"Hipoglucemia y bradicardia constantes",
"Hipotiroidismo inmediato"
],
"e": "La combinación de hidrocortisona temprana con indometacina se ha asociado a perforación intestinal espontánea en prematuros.",
"par": 89,
"c": 1
},
{
"n": 168,
"l": 3,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "RN que se recupera del choque séptico con balance hídrico positivo de 20 % del peso, edema generalizado y oliguria. ¿Opción terapéutica si no responde a diuréticos?",
"o": [
"Terapia de reemplazo renal (diálisis peritoneal o hemofiltración)",
"Más bolos de volumen",
"Restringir por completo la nutrición",
"Transfundir plasma"
],
"e": "La sobrecarga de líquidos >10–20 % se asocia a mayor mortalidad; la terapia de reemplazo renal permite remover volumen y dar nutrición.",
"par": 90,
"c": 1
},
{
"n": 169,
"l": 4,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Choque refractario y terapias adyuvantes",
"s": "Durante ECMO en un neonato séptico, ¿cuál es la complicación más temida?",
"o": [
"Hemorragia intracraneal por la anticoagulación",
"Hipoglucemia",
"Hipotermia leve",
"Hiperbilirrubinemia"
],
"e": "La anticoagulación sistémica, la coagulopatía de la sepsis y la trombocitopenia aumentan el riesgo; se vigila con ecografía transfontanelar.",
"par": 91
},
{
"n": 170,
"l": 2,
"t": "Sepsis temprana: riesgo y prevención",
"tt": "Early-onset sepsis risk",
"s": "A well-appearing term infant was born to a GBS-positive mother who received vancomycin 5 hours before delivery because of severe penicillin allergy. How should the prophylaxis be classified for neonatal management?",
"o": [
"Inadequate prophylaxis; the infant requires observation for at least 36–48 hours",
"Adequate prophylaxis; routine care only",
"Equivalent to cefazolin",
"Indication for empiric antibiotics in all cases"
],
"e": "Only penicillin, ampicillin or cefazolin given ≥4 hours before delivery count as adequate for neonatal risk assessment.",
"par": 92,
"en": 1,
"c": 1
},
{
"n": 171,
"l": 3,
"t": "Diagnóstico de laboratorio",
"tt": "Laboratory diagnosis",
"s": "A 7-day-old with sepsis has a lumbar puncture performed 24 hours after starting antibiotics. CSF shows 420 white cells/mm³ (80 % neutrophils), protein 180 mg/dL and a negative culture. How should this be interpreted?",
"o": [
"Probable bacterial meningitis partially treated; continue meningitic dosing and consider PCR testing",
"Normal CSF for age; stop antibiotics",
"Viral meningitis; stop antibiotics",
"Traumatic tap"
],
"e": "Antibiotics sterilize CSF within hours, but pleocytosis and protein changes persist; molecular tests can still identify the pathogen.",
"par": 93,
"en": 1,
"c": 1
},
{
"n": 172,
"l": 4,
"t": "Sepsis tardía e infecciones asociadas a la atención",
"tt": "Invasive candidiasis",
"s": "A 26-week infant is treated for candidemia. Blood cultures become negative on day 3 of therapy and the infant has no end-organ involvement. What is the recommended duration of antifungal therapy?",
"o": [
"14 days after the first negative blood culture and resolution of signs",
"5 days in total",
"Until discharge from the NICU",
"6 months"
],
"e": "Uncomplicated candidemia is treated for 2 weeks after documented clearance; longer therapy is needed for meningitis, endocarditis or renal fungus balls.",
"par": 95,
"en": 1,
"c": 1
},
{
"n": 173,
"l": 3,
"t": "Reconocimiento y monitorización hemodinámica",
"tt": "Hemodynamic assessment",
"s": "A term infant with sepsis has cold mottled extremities, weak pulses, capillary refill of 5 seconds and a normal blood pressure. Echocardiography shows reduced contractility. What is the hemodynamic phenotype?",
"o": [
"Cold shock with myocardial dysfunction and high systemic vascular resistance",
"Warm vasodilatory shock",
"Normal circulation",
"Pure hypovolemia with normal contractility"
],
"e": "Normal pressure does not exclude shock; with high resistance and poor contractility an inotrope (and later an inodilator) is preferred.",
"par": 96,
"en": 1,
"c": 1
},
{
"n": 174,
"l": 2,
"t": "Reanimación: líquidos y vasoactivos",
"tt": "Fluid resuscitation",
"s": "A neonate in septic shock has received 50 mL/kg of crystalloid. The liver edge is now 4 cm below the costal margin, crackles are heard and perfusion remains poor. What is the next step?",
"o": [
"Stop fluid boluses and start a vasoactive infusion",
"Give another 20 mL/kg bolus",
"Give albumin 25 % rapidly",
"Start milrinone without other support"
],
"e": "Signs of fluid overload mean fluid-refractory shock; vasoactive support is required.",
"par": 97,
"en": 1,
"c": 1
},
{
"n": 175,
"l": 4,
"t": "Choque refractario y terapias adyuvantes",
"tt": "Refractory shock",
"s": "Which factor is most strongly associated with worse survival among neonates placed on ECMO for sepsis?",
"o": [
"Longer duration of refractory shock and higher lactate before cannulation",
"Birth weight above 3 kg",
"Term gestation",
"Group B streptococcal infection"
],
"e": "Late cannulation after prolonged hypoperfusion is associated with multiorgan failure and lower survival; early referral is key.",
"par": 100,
"en": 1,
"c": 1
}
],
"temas": {
"Definiciones y epidemiología": {
"foco": "las definiciones de sepsis temprana y tardía, la epidemiología por edad gestacional, los puntajes de disfunción orgánica (nSOFA) y el problema de la «sepsis con cultivo negativo»",
"lecturas": [
"Shane AL, Sánchez PJ, Stoll BJ. Neonatal sepsis. Lancet. 2017;390(10104):1770–1780.",
"Stoll BJ, Puopolo KM, Hansen NI, et al. Early-onset neonatal sepsis 2015 to 2017, the rise of Escherichia coli, and the need for novel prevention strategies. JAMA Pediatr. 2020;174(7):e200593.",
"Wynn JL, Polin RA. A neonatal sequential organ failure assessment score predicts mortality to late-onset sepsis in preterm very low birth weight infants. Pediatr Res. 2020;88:85–90.",
"Cotten CM, Taylor S, Stoll B, et al. Prolonged duration of initial empirical antibiotic treatment is associated with increased rates of necrotizing enterocolitis and death for extremely low birth weight infants. Pediatrics. 2009;123(1):58–66."
]
},
"Sepsis temprana: riesgo y prevención": {
"foco": "la profilaxis intraparto contra EGB, los factores de riesgo maternos, la infección intraamniótica y los enfoques de la AAP (categorías, calculadora de Kaiser y observación seriada)",
"lecturas": [
"Puopolo KM, Benitz WE, Zaoutis TE; Committee on Fetus and Newborn; Committee on Infectious Diseases. Management of neonates born at ≥35 0/7 weeks' gestation with suspected or proven early-onset bacterial sepsis. Pediatrics. 2018;142(6):e20182894.",
"Puopolo KM, Benitz WE, Zaoutis TE, et al. Management of neonates born at ≤34 6/7 weeks' gestation with suspected or proven early-onset bacterial sepsis. Pediatrics. 2018;142(6):e20182896.",
"Puopolo KM, Lynfield R, Cummings JJ; Committee on Fetus and Newborn; Committee on Infectious Diseases. Management of infants at risk for group B streptococcal disease. Pediatrics. 2019;144(2):e20191881.",
"Prevention of Group B Streptococcal Early-Onset Disease in Newborns: ACOG Committee Opinion No. 797. Obstet Gynecol. 2020;135(2):e51–e72.",
"Kuzniewicz MW, Puopolo KM, Fischer A, et al. A quantitative, risk-based approach to the management of neonatal early-onset sepsis. JAMA Pediatr. 2017;171(4):365–371."
]
},
"Microbiología": {
"foco": "los agentes de la sepsis temprana y tardía (EGB, E. coli, Listeria, estafilococos, gramnegativos multirresistentes, Candida) y las infecciones virales que simulan sepsis (herpes, enterovirus, parechovirus)",
"lecturas": [
"American Academy of Pediatrics. Red Book: 2024–2027 Report of the Committee on Infectious Diseases, 33.ª ed. AAP; 2024 — capítulos de estreptococo del grupo B, Listeria, herpes simple y enterovirus.",
"Stoll BJ, Puopolo KM, Hansen NI, et al. Early-onset neonatal sepsis 2015 to 2017, the rise of Escherichia coli, and the need for novel prevention strategies. JAMA Pediatr. 2020;174(7):e200593.",
"Shane AL, Sánchez PJ, Stoll BJ. Neonatal sepsis. Lancet. 2017;390(10104):1770–1780."
]
},
"Diagnóstico de laboratorio": {
"foco": "la toma correcta de hemocultivos, la interpretación de biometría, I/T, PCR y procalcitonina, la punción lumbar y el citoquímico del LCR neonatal",
"lecturas": [
"Puopolo KM, Benitz WE, Zaoutis TE, et al. Management of neonates born at ≥35 0/7 weeks' gestation with suspected or proven early-onset bacterial sepsis. Pediatrics. 2018;142(6):e20182894 — apartados de laboratorio y punción lumbar.",
"Shane AL, Sánchez PJ, Stoll BJ. Neonatal sepsis. Lancet. 2017;390(10104):1770–1780 — diagnóstico.",
"American Academy of Pediatrics. Red Book: 2024–2027 Report of the Committee on Infectious Diseases, 33.ª ed. AAP; 2024 — evaluación del LCR y valores de referencia neonatales."
]
},
"Tratamiento antimicrobiano": {
"foco": "los esquemas empíricos, las dosis neonatales (ampicilina, gentamicina, vancomicina, aciclovir, antifúngicos), la duración según foco y la suspensión oportuna a las 36–48 h",
"lecturas": [
"American Academy of Pediatrics. Red Book: 2024–2027 Report of the Committee on Infectious Diseases, 33.ª ed. AAP; 2024 — tablas de dosificación neonatal y duración del tratamiento.",
"Kimberlin DW, Whitley RJ, Wan W, et al. Oral acyclovir suppression and neurodevelopment after neonatal herpes. N Engl J Med. 2011;365:1284–1292.",
"Pappas PG, Kauffman CA, Andes DR, et al. Clinical practice guideline for the management of candidiasis: 2016 update by the Infectious Diseases Society of America. Clin Infect Dis. 2016;62(4):e1–e50 — candidiasis neonatal."
]
},
"Sepsis tardía e infecciones asociadas a la atención": {
"foco": "la prevención de infecciones asociadas a catéter, la higiene de manos, la profilaxis con fluconazol, el manejo del catéter según el agente y el uso racional de antimicrobianos",
"lecturas": [
"Benjamin DK Jr, Hudak ML, Duara S, et al. Effect of fluconazole prophylaxis on candidiasis and mortality in premature infants: a randomized clinical trial. JAMA. 2014;311(17):1742–1749.",
"ELFIN trial investigators group. Enteral lactoferrin supplementation for very preterm infants: a randomised placebo-controlled trial. Lancet. 2019;393:423–433.",
"Cotten CM, Taylor S, Stoll B, et al. Prolonged duration of initial empirical antibiotic treatment is associated with increased rates of necrotizing enterocolitis and death for extremely low birth weight infants. Pediatrics. 2009;123(1):58–66."
]
},
"Fisiopatología del choque séptico": {
"foco": "las particularidades del miocardio y la circulación neonatal en la sepsis: choque frío y caliente, hipertensión pulmonar, dependencia del calcio, insuficiencia suprarrenal relativa y riesgo cerebral e intestinal",
"lecturas": [
"Wynn JL, Wong HR. Pathophysiology and treatment of septic shock in neonates. Clin Perinatol. 2010;37(2):439–479.",
"Giesinger RE, McNamara PJ. Hemodynamic instability in the critically ill neonate: an approach to cardiovascular support based on disease pathophysiology. Semin Perinatol. 2016;40(3):174–188.",
"Davis AL, Carcillo JA, Aneja RK, et al. American College of Critical Care Medicine clinical practice parameters for hemodynamic support of pediatric and neonatal septic shock. Crit Care Med. 2017;45(6):1061–1093."
]
},
"Reconocimiento y monitorización hemodinámica": {
"foco": "el reconocimiento del choque compensado, los marcadores de perfusión (llenado capilar, lactato, diuresis), la presión arterial neonatal y el ecocardiograma funcional (gasto del VI, flujo de VCS)",
"lecturas": [
"de Boode WP, Singh Y, Gupta S, et al. Recommendations for neonatologist performed echocardiography in Europe. Pediatr Res. 2016;80:465–471.",
"Kluckow M, Evans N. Low superior vena cava flow and intraventricular haemorrhage in preterm infants. Arch Dis Child Fetal Neonatal Ed. 2000;82:F188–F194.",
"Giesinger RE, McNamara PJ. Hemodynamic instability in the critically ill neonate: an approach to cardiovascular support based on disease pathophysiology. Semin Perinatol. 2016;40(3):174–188."
]
},
"Reanimación: líquidos y vasoactivos": {
"foco": "la reanimación con bolos de 10 mL/kg y sus límites, la corrección de glucosa y calcio, y la elección del vasoactivo según el fenotipo (adrenalina, noradrenalina, dopamina, dobutamina, milrinona, vasopresina)",
"lecturas": [
"Davis AL, Carcillo JA, Aneja RK, et al. American College of Critical Care Medicine clinical practice parameters for hemodynamic support of pediatric and neonatal septic shock. Crit Care Med. 2017;45(6):1061–1093.",
"Weiss SL, Peters MJ, Alhazzani W, et al. Surviving Sepsis Campaign international guidelines for the management of septic shock and sepsis-associated organ dysfunction in children. Pediatr Crit Care Med. 2020;21(2):e52–e106.",
"Osborn D, Evans N, Kluckow M. Randomized trial of dobutamine versus dopamine in preterm infants with low systemic blood flow. J Pediatr. 2002;140(2):183–191.",
"Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection. N Engl J Med. 2011;364:2483–2495."
]
},
"Choque refractario y terapias adyuvantes": {
"foco": "el choque resistente a catecolaminas (hidrocortisona, vasopresina), la ECMO, la sobrecarga hídrica, la transfusión de plaquetas y plasma, y las terapias adyuvantes sin beneficio demostrado (IGIV, factores estimulantes)",
"lecturas": [
"Davis AL, Carcillo JA, Aneja RK, et al. American College of Critical Care Medicine clinical practice parameters for hemodynamic support of pediatric and neonatal septic shock. Crit Care Med. 2017;45(6):1061–1093.",
"INIS Collaborative Group. Treatment of neonatal sepsis with intravenous immune globulin. N Engl J Med. 2011;365:1201–1211.",
"Curley A, Stanworth SJ, Willoughby K, et al. Randomized trial of platelet-transfusion thresholds in neonates. N Engl J Med. 2019;380:242–251.",
"Extracorporeal Life Support Organization (ELSO). Guías vigentes de ECMO neonatal — indicaciones y contraindicaciones en choque séptico."
]
}
},
"formas": {
"A": [
1,
2,
3,
4,
5,
6,
7,
8,
9,
10,
11,
12,
13,
14,
15,
16,
17,
18,
19,
20,
21,
22,
23,
24,
25,
26,
27,
28,
29,
30,
31,
32,
33,
34,
35,
36,
37,
38,
39,
40,
41,
42,
43,
44,
45,
46,
47,
48,
49,
50,
51,
52,
53,
54,
55,
56,
57,
58,
59,
60,
61,
62,
63,
64,
65,
66,
67,
68,
69,
70,
71,
72,
73,
74,
75,
76,
77,
78,
79,
80,
81,
82,
83,
84,
85,
86,
87,
88,
89,
90,
91,
92,
93,
94,
95,
96,
97,
98,
99,
100
],
"B": [
101,
102,
3,
103,
104,
105,
106,
107,
108,
10,
109,
110,
111,
14,
112,
113,
114,
115,
19,
116,
117,
118,
119,
24,
120,
26,
121,
122,
29,
123,
124,
125,
126,
127,
128,
129,
130,
131,
39,
132,
133,
134,
135,
44,
136,
46,
47,
137,
49,
138,
139,
52,
140,
141,
142,
143,
57,
144,
59,
145,
146,
62,
63,
147,
148,
149,
150,
151,
152,
70,
153,
154,
73,
155,
156,
76,
157,
158,
159,
160,
161,
162,
163,
164,
165,
166,
87,
88,
167,
168,
169,
170,
171,
94,
172,
173,
174,
98,
99,
175
]
}
}
};
