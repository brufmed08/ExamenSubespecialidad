# ======================= T1 · Atención inmediata, reanimación y evaluación =======================
q(1,T1,'Recién nacido con FC de 90/min, respiración irregular y débil, flexión parcial de extremidades, muecas al estimularlo, cuerpo rosado y extremidades azules. ¿Cuál es su Apgar?',
 ['5','7','3','6'],
 'FC <100 (1), respiración irregular (1), flexión parcial (1), mueca (1) y acrocianosis (1): total 5.','NELSON24')
b('Recién nacido con FC de 130/min, llanto vigoroso, movimientos activos, estornuda al estimularlo y tiene acrocianosis. ¿Cuál es su Apgar?',
 ['9','10','8','7'],
 'FC >100 (2), llanto vigoroso (2), movimiento activo (2), estornudo o llanto (2) y acrocianosis (1): total 9.')
q(1,T1,'Al nacer, ¿qué evaluación rápida plantea el Programa de Reanimación Neonatal (9.ª ed.)?',
 ['¿Es de término, tiene buen tono y respira o llora?','¿Tiene Apgar ≥7 al minuto y buena coloración?','¿Tiene FC >100 y saturación mayor de 90 %?','¿Pesa más de 2500 g y succiona bien?'],
 'Con esas tres preguntas se decide si el bebé permanece con su madre o pasa a la cuna radiante para los pasos iniciales.','NRP9')
b('Recién nacido de término que llora y tiene buen tono. ¿Qué se hace?',
 ['Contacto piel con piel y cuidados de rutina','Llevarlo a la cuna radiante para aspirarlo','Separarlo para colocar oxímetro de pulso','Bañarlo antes de la primera hora de vida'],
 'El bebé vigoroso se queda con su madre: se seca, se mantiene caliente piel con piel y se vigila.')
q(1,T1,'¿Qué profilaxis se aplica a todo recién nacido para prevenir la enfermedad hemorrágica por deficiencia de vitamina K?',
 ['Vitamina K₁ 1 mg IM al nacer','Plasma fresco 10 mL/kg IV','Vitamina K oral si sangra','Ácido fólico IM al nacer'],
 'Una dosis intramuscular de vitamina K₁ (0.5–1 mg) previene las formas clásica y tardía de la enfermedad hemorrágica.','AAP03VITK')
b('¿Qué forma de enfermedad hemorrágica previene sobre todo la vitamina K intramuscular, en comparación con la oral?',
 ['La tardía (2–12 semanas), con sangrado intracraneal','La temprana de las primeras 24 h por fármacos maternos','La hemorragia por trombocitopenia aloinmune','El sangrado por hemofilia A no diagnosticada'],
 'La forma tardía afecta a lactantes alimentados al seno sin profilaxis y causa hemorragia intracraneal; la vía intramuscular es la más eficaz para prevenirla.')
q(2,T1,'¿Cuál de estos parámetros del Nuevo Ballard es neuromuscular?',
 ['Ángulo poplíteo','Lanugo','Superficie plantar','Glándula mamaria'],
 'Los criterios neuromusculares son postura, ventana cuadrada, rebote del brazo, ángulo poplíteo, signo de la bufanda y talón-oreja; el resto son físicos.','NELSON24')
b('¿Desde qué edad gestacional permite estimar la madurez el Nuevo Ballard?',
 ['Desde unas 20 semanas','Solo desde 34 semanas','Solo desde 28 semanas','Solo en el de término'],
 'La versión ampliada incluye puntuaciones negativas para estimar desde unas 20 semanas.')
q(2,T1,'Recién nacido que recibe ventilación con presión positiva. A los 5 minutos de vida, ¿qué SpO₂ preductal se busca?',
 ['80–85 %','60–65 %','90–95 %','70–75 %'],
 'Los valores objetivo aumentan minuto a minuto: 2 min 65–70 %, 3 min 70–75 %, 4 min 75–80 %, 5 min 80–85 % y 10 min 85–95 %.','NRP9')
b('Durante la reanimación, ¿qué SpO₂ preductal se busca a los 10 minutos de vida?',
 ['85–95 %','65–70 %','75–80 %','98–100 %'],
 'A los 10 minutos la meta es 85–95 %; el oxímetro se coloca en la mano o muñeca derecha.')
q(2,T1,'Recién nacido de término que tras los pasos iniciales sigue en apnea, con FC de 80/min. ¿Qué sigue?',
 ['Ventilación con presión positiva a 30–60 por minuto','Compresiones torácicas a 120 por minuto de inmediato','Oxígeno a flujo libre y observación por 5 minutos','Adrenalina intravenosa de inmediato por la bradicardia'],
 'La apnea, la respiración agónica o la FC <100/min indican VPP; ventilar de forma eficaz es la medida más importante de la reanimación neonatal.','NRP9')
b('Recién nacido que boquea (respiración agónica) con FC de 90/min tras los pasos iniciales. ¿Qué procede?',
 ['Ventilación con presión positiva','Estimulación táctil prolongada','Oxígeno a flujo libre al 100 %','CPAP con mascarilla a 5 cm H₂O'],
 'La respiración agónica equivale a apnea: requiere VPP de inmediato.')
q(3,T1,'Recién nacido con FC de 50/min tras 30 segundos de VPP que mueve el tórax, de preferencia con vía aérea alternativa. ¿Qué procede?',
 ['Compresiones 3:1 coordinadas con VPP y O₂ al 100 %','Adrenalina endotraqueal sin iniciar compresiones','Aumentar la frecuencia de la VPP a 100 por minuto','Compresiones 15:2 como en el lactante mayor'],
 'Con FC <60/min pese a VPP eficaz se inician compresiones con la técnica de dos pulgares, relación 3:1 y oxígeno al 100 %.','NRP9')
b('Durante las compresiones torácicas neonatales, ¿cuántos eventos se dan por minuto?',
 ['90 compresiones y 30 ventilaciones','100 compresiones y 10 ventilaciones','60 compresiones y 60 ventilaciones','120 compresiones sin ventilación'],
 'La relación 3:1 da 120 eventos por minuto: 90 compresiones y 30 ventilaciones.')
q(3,T1,'FC <60/min pese a 60 segundos de compresiones coordinadas con VPP eficaz y O₂ al 100 %. Ya hay catéter venoso umbilical. ¿Qué procede?',
 ['Adrenalina IV 0.02 mg/kg y lavado con 3 mL de SSN','Adrenalina IV 0.1 mg/kg sin lavado posterior','Atropina IV 0.02 mg/kg en bolo rápido','Bicarbonato de sodio IV 2 mEq/kg en bolo'],
 'La dosis IV es 0.02 mg/kg (0.01–0.03 mg/kg) de la solución 0.1 mg/mL, seguida de 3 mL de solución salina; se repite cada 3–5 minutos si es necesario.','AHA25')
b('Si aún no hay acceso vascular, ¿qué dosis de adrenalina endotraqueal se usa en el recién nacido?',
 ['0.05–0.1 mg/kg','0.001 mg/kg','1 mg/kg','0.5 mg en total'],
 'Por vía endotraqueal se usan 0.05–0.1 mg/kg; la vía intravenosa (umbilical) o intraósea es preferible.')
q(3,T1,'En el ensayo PREMOD2 (prematuros de 23–31 semanas), ¿qué estrategia de cordón se asoció con hemorragia intraventricular grave en los menores de 28 semanas?',
 ['El ordeñamiento del cordón','El pinzamiento diferido de 60 s','El pinzamiento inmediato','La ligadura con cinta umbilical'],
 'El ordeñamiento se asoció con más hemorragia intraventricular grave en los de 23–27 semanas; por eso no se recomienda en menores de 28 semanas.','KATHERIA19')
b('Recién nacido de término vigoroso. Según la guía AHA/AAP 2025, ¿cuándo se pinza el cordón?',
 ['Después de al menos 60 segundos','Antes de los primeros 15 segundos','Inmediatamente después de secarlo','Solo hasta que se expulse la placenta'],
 'En el recién nacido vigoroso el pinzamiento diferido de al menos 60 segundos es razonable y mejora las reservas de hierro.','AHA25')
q(4,T1,'Recién nacido de término sin FC detectable tras 20 minutos de reanimación completa (VPP eficaz, vía aérea avanzada, compresiones y adrenalina), sin causas reversibles. ¿Qué es razonable?',
 ['Valorar con el equipo y la familia la suspensión de la reanimación','Continuar sin ningún límite de tiempo hasta cumplir 60 minutos','Dar bicarbonato y calcio de rutina y continuar sin cambios','Suspender la reanimación sin informar a la familia ni al equipo'],
 'Si no hay FC tras unos 20 minutos de reanimación completa, es razonable redirigir los cuidados; la decisión se individualiza y se comunica a la familia.','AHA25')
b('¿Qué principio guía la consejería prenatal ante un parto en el límite de la viabilidad?',
 ['Decisión compartida e individualizada con la familia','Reanimación obligatoria de todos sin consultar','Cuidados paliativos en todos sin excepción','Decisión exclusiva del obstetra de guardia'],
 'Se informa a la familia con datos locales y se toman decisiones compartidas considerando la edad gestacional, el peso, los esteroides y sus valores.','CUMMINGS15')

# ======================= T2 · Problemas respiratorios del recién nacido =======================
q(1,T2,'RN de 38 semanas por cesárea electiva sin trabajo de parto, con FR de 80/min, quejido leve y FiO₂ de 0.25; la radiografía muestra líquido en las cisuras y congestión perihiliar. ¿Cuál es el diagnóstico?',
 ['Taquipnea transitoria del recién nacido','Déficit de surfactante del prematuro','Síndrome de aspiración de meconio','Hipoplasia pulmonar por oligohidramnios'],
 'La reabsorción lenta del líquido pulmonar produce taquipnea que suele resolverse en 24–72 horas con apoyo mínimo.','HERMANSEN15')
b('¿Qué antecedente aumenta el riesgo de taquipnea transitoria del recién nacido?',
 ['Cesárea electiva sin trabajo de parto','Ruptura de membranas de 20 horas','Postmadurez con líquido meconial','Fiebre materna durante el parto'],
 'Sin trabajo de parto no se activan los canales de sodio que eliminan el líquido pulmonar; también influyen la diabetes materna y la macrosomía.')
q(1,T2,'RN de 42 semanas con líquido meconial espeso, dificultad respiratoria y radiografía con infiltrados gruesos en parches e hiperinsuflación. ¿Cuál es el diagnóstico?',
 ['Síndrome de aspiración de meconio','Taquipnea transitoria del recién nacido','Neumotórax a tensión izquierdo','Hernia diafragmática congénita'],
 'El meconio obstruye la vía aérea (atrapamiento aéreo), inactiva el surfactante y produce neumonitis química; puede complicarse con hipertensión pulmonar.','HERMANSEN15')
b('Recién nacido no vigoroso con líquido meconial. Según el PRN, ¿qué se hace?',
 ['Pasos iniciales y VPP si no respira, sin intubar para aspirar','Intubar y aspirar la tráquea antes de cualquier ventilación','Aspirar boca y nariz antes de que salgan los hombros','Lavado traqueal con solución salina antes de ventilar'],
 'La intubación de rutina para aspirar meconio retrasa la ventilación sin beneficio; solo se aspira si hay obstrucción de la vía aérea.','NRP9')
q(1,T2,'¿Qué evalúa la escala de Silverman-Andersen en el recién nacido?',
 ['La dificultad respiratoria','La edad gestacional','La adaptación al nacer','El riesgo de hipotermia'],
 'Evalúa movimientos toracoabdominales, tiraje intercostal, retracción xifoidea, aleteo nasal y quejido (0–10 puntos; más puntos, más dificultad).','NELSON24')
b('¿Qué indica una puntuación de Silverman-Andersen de 0?',
 ['Sin dificultad respiratoria','Dificultad respiratoria grave','Apnea que requiere VPP','Hipoxemia que requiere oxígeno'],
 'Una puntuación de 0 significa ausencia de dificultad; 7–10 indica dificultad grave.')
q(2,T2,'RN en CPAP que se deteriora de forma súbita: hipoxemia, bradicardia, hemitórax derecho abombado con ruidos disminuidos y transiluminación positiva. ¿Qué procede?',
 ['Descompresión con aguja de inmediato','Radiografía antes de cualquier acción','Aumentar la presión del CPAP a 10','Intubar y subir la presión inspiratoria'],
 'El neumotórax a tensión con inestabilidad se descomprime de inmediato; después se coloca sonda pleural.','CLOHERTY22')
b('¿Dónde se punciona para descomprimir un neumotórax en el recién nacido?',
 ['2.º espacio intercostal, línea medioclavicular','5.º espacio intercostal, junto al esternón','8.º espacio intercostal, línea axilar posterior','Subxifoideo, dirigido al hombro izquierdo'],
 'Se usa el 2.º espacio intercostal en la línea medioclavicular (o el 4.º en la axilar anterior), por arriba de la costilla.')
q(2,T2,'RN de 40 semanas con aspiración de meconio; SpO₂ en la mano derecha 95 % y en un pie 82 %. ¿Qué indica?',
 ['Cortocircuito de derecha a izquierda por el conducto','Coartación de aorta sin repercusión clínica','Error del oxímetro sin importancia clínica','Cortocircuito de izquierda a derecha auricular'],
 'Una SpO₂ posductal menor indica sangre desoxigenada que pasa de la arteria pulmonar a la aorta por el conducto: hipertensión pulmonar persistente.',['ABMAN15','CLOHERTY22'])
b('En la hipertensión pulmonar persistente, ¿qué diferencia de SpO₂ pre y posductal sugiere cortocircuito por el conducto?',
 ['Más de 5–10 puntos','Menos de 1 punto','Exactamente 2 puntos','Cualquier diferencia'],
 'Una diferencia mayor de 5–10 puntos sugiere cortocircuito de derecha a izquierda a nivel del conducto arterioso.')
q(2,T2,'¿Qué beneficio mostró el surfactante en el síndrome de aspiración de meconio grave?',
 ['Menor necesidad de ECMO','Menor mortalidad a 28 días','Prevención del neumotórax','Curación de la hipertensión'],
 'El surfactante redujo la gravedad de la enfermedad respiratoria y la necesidad de ECMO, sin efecto claro en la mortalidad.','ELSHAHED14')
b('RN con aspiración de meconio grave en ventilación mecánica. ¿Qué terapia reduce la necesidad de ECMO?',
 ['Surfactante exógeno','Esteroides inhalados','Fisioterapia torácica','Antibióticos de rutina'],
 'El meconio inactiva el surfactante; reponerlo mejora la oxigenación y reduce la necesidad de ECMO.')
q(3,T2,'RN con hipertensión pulmonar en ventilación: presión media de la vía aérea 15 cm H₂O, FiO₂ 1.0 y PaO₂ de 50 mm Hg. ¿Cuál es su índice de oxigenación?',
 ['30','3.3','75','15'],
 'IO = (PMVA × FiO₂ × 100) / PaO₂ = (15 × 1.0 × 100) / 50 = 30.','CLOHERTY22',f=gas({'pH':'7.28','PaCO₂':'48 mm Hg','PaO₂':'50 mm Hg','HCO₃⁻':'22 mEq/L','FiO₂':'1.0','PMVA':'15 cm H₂O'}))
b('RN en ventilación con presión media de 12 cm H₂O, FiO₂ de 0.8 y PaO₂ de 48 mm Hg. ¿Cuál es su índice de oxigenación?',
 ['20','8','40','12'],
 'IO = (12 × 0.8 × 100) / 48 = 20.')
q(3,T2,'RN de 39 semanas con hipertensión pulmonar persistente e índice de oxigenación de 28 pese a ventilación optimizada y surfactante. ¿Qué tratamiento está indicado?',
 ['Óxido nítrico inhalado a 20 ppm','Sildenafil oral como primera línea','Hiperventilar hasta PaCO₂ de 25','Bicarbonato hasta un pH de 7.55'],
 'En RN ≥34 semanas con falla hipoxémica el óxido nítrico inhalado mejora la oxigenación y reduce la necesidad de ECMO; la hiperventilación y la alcalinización ya no se recomiendan.','BARRINGTON17')
b('En RN ≥34 semanas con falla respiratoria hipoxémica, ¿qué reduce el óxido nítrico inhalado?',
 ['La necesidad de ECMO','La mortalidad total','La displasia pulmonar','La hemorragia cerebral'],
 'Reduce el desenlace combinado de muerte o ECMO a expensas de menos ECMO; no reduce por sí solo la mortalidad.')
q(3,T2,'RN con dificultad respiratoria al nacer, abdomen excavado, ruidos intestinales en el hemitórax izquierdo y latido desplazado a la derecha. ¿Qué se hace en la sala de partos?',
 ['Intubar de inmediato, sin VPP con mascarilla, y colocar sonda gástrica','VPP con bolsa y mascarilla durante 5 minutos antes de intubar','CPAP nasal con presión alta y observación por una hora','Reducir manualmente la hernia a través del abdomen'],
 'En la hernia diafragmática la ventilación con mascarilla distiende el intestino intratorácico; se intuba de inmediato y se descomprime el estómago.','SNOEK16')
b('En la hernia diafragmática congénita, ¿qué SpO₂ preductal se busca según el consenso CDH EURO?',
 ['80–95 %','60–70 %','96–100 %','70–75 %'],
 'Se acepta una SpO₂ preductal de 80–95 % (y posductal >70 %), evitando la hiperoxia y el barotrauma.')
q(4,T2,'RN de término con aspiración de meconio e hipertensión pulmonar, en alta frecuencia con óxido nítrico: PMVA 18 cm H₂O, FiO₂ 1.0 y PaO₂ de 40 mm Hg en gasometrías repetidas. ¿Qué procede?',
 ['Referir a ECMO por índice de oxigenación persistente >40','Suspender el óxido nítrico por falta de respuesta','Bajar la presión media a 8 cm H₂O de inmediato','Dar bicarbonato para llevar el pH a 7.60'],
 'IO = (18 × 1.0 × 100) / 40 = 45; un IO persistente >40 pese a tratamiento óptimo es criterio para considerar ECMO.','CLOHERTY22',f=gas({'pH':'7.22','PaCO₂':'55 mm Hg','PaO₂':'40 mm Hg','HCO₃⁻':'22 mEq/L','FiO₂':'1.0','PMVA':'18 cm H₂O'}))
b('RN con hipertensión pulmonar refractaria: índice de oxigenación de 42 y 44 en dos gasometrías pese a óxido nítrico y ventilación óptima. ¿Qué procede?',
 ['Valorar ECMO en un centro con el recurso','Retirar la ventilación y pasar a CPAP','Aumentar la FiO₂ por encima de 1.0','Esperar 72 horas sin cambios'],
 'Un IO persistentemente mayor de 40 indica falla del tratamiento máximo; se valora ECMO o el traslado a un centro que la ofrezca.')
