/* Banco de exámenes para residentes de Neonatología (generado por residentes/src/genbank.py). SOLO SERVIDOR: contiene la clave (la opción correcta es siempre la primera, o[0]); el servidor baraja las opciones por intento. */
export default {
"cardio": {
"id": "cardio",
"nombre": "Cardiología Neonatal",
"corto": "Cardio",
"descripcion": "100 reactivos de cardiología neonatal: preguntas directas y casos clínicos con ECG, radiografía, ecocardiografía y Doppler, en cuatro niveles de complejidad.",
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
}
},
"resp": {
"id": "resp",
"nombre": "Respiratorio Neonatal",
"corto": "Resp",
"descripcion": "100 reactivos de neumología neonatal: SDR y surfactante, ventilación, fugas aéreas, apnea, DBP, malformaciones y reanimación, con radiografías, ecografía pulmonar, curvas del ventilador y gasometrías, en cuatro niveles de complejidad.",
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
}
}
};
