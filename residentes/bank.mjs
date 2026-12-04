/* Banco de exámenes para residentes de Neonatología. SOLO SERVIDOR: contiene la clave (la opción correcta es siempre la primera, o[0]); el servidor baraja las opciones por intento. */
export default {
"cardio": {
"id": "cardio",
"nombre": "Cardiología Neonatal",
"descripcion": "100 reactivos de cardiología neonatal: preguntas directas y casos clínicos con ECG, radiografía, ecocardiografía y Doppler, en cuatro niveles de complejidad.",
"minimo": 60,
"diasReintento": 14,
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
}
};
