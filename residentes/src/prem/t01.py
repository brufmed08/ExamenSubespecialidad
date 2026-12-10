# ======================= T1 · Definiciones, epidemiología y edad corregida =======================
q(1,T1,'¿Qué recién nacido se define como prematuro?',
 ['El nacido antes de las 37 semanas','El que pesa menos de 2500 g','El nacido antes de las 40 semanas','El que pesa menos de 1500 g'],
 'La prematurez se define por la edad gestacional (<37 semanas completas); el peso define las categorías de bajo peso, independientes de la edad gestacional.','ENGLE04')
b('¿Qué edad gestacional define al prematuro extremo?',
 ['Menos de 28 semanas','Menos de 32 semanas','Menos de 34 semanas','Menos de 30 semanas'],
 'Prematuro extremo: <28 semanas; muy prematuro: 28–31+6; moderado: 32–33+6; tardío: 34–36+6 semanas.')
q(1,T1,'¿Qué peso al nacer define al recién nacido de muy bajo peso?',
 ['Menos de 1500 g','Menos de 2500 g','Menos de 1000 g','Menos de 2000 g'],
 'Bajo peso: <2500 g; muy bajo peso: <1500 g; peso extremadamente bajo: <1000 g.','ENGLE04')
b('¿Qué peso al nacer define al recién nacido de peso extremadamente bajo?',
 ['Menos de 1000 g','Menos de 1500 g','Menos de 800 g','Menos de 1200 g'],
 'El peso extremadamente bajo (<1000 g) concentra la mayor mortalidad y morbilidad neonatal.')
q(1,T1,'¿Qué rango de edad gestacional corresponde al prematuro tardío?',
 ['34+0 a 36+6 semanas','32+0 a 33+6 semanas','36+0 a 37+6 semanas','30+0 a 33+6 semanas'],
 'El término «prematuro tardío» sustituyó a «casi término» para subrayar que estos niños tienen más riesgos que los de término.','ENGLE07')
b('¿Qué rango de edad gestacional corresponde al prematuro moderado?',
 ['32+0 a 33+6 semanas','28+0 a 31+6 semanas','34+0 a 36+6 semanas','30+0 a 31+6 semanas'],
 'Entre los muy prematuros (28–31+6) y los tardíos (34–36+6) se ubica el prematuro moderado.')
q(2,T1,'Lactante nacido a las 28 semanas que hoy tiene 6 meses de edad cronológica. ¿Cuál es su edad corregida?',
 ['3 meses','6 meses','4 meses','2 meses'],
 'Edad corregida = edad cronológica − semanas que faltaron para las 40: nació 12 semanas (≈3 meses) antes, así que 6 − 3 = 3 meses.','ENGLE04')
b('Lactante nacido a las 32 semanas con 4 meses de edad cronológica. ¿Cuál es su edad corregida?',
 ['2 meses','4 meses','3 meses','1 mes'],
 'Faltaron 8 semanas (≈2 meses) para el término: 4 − 2 = 2 meses de edad corregida.')
q(2,T1,'Prematuro nacido a las 26 semanas que tiene 8 semanas de vida. ¿Cuál es su edad posmenstrual?',
 ['34 semanas','26 semanas','8 semanas','42 semanas'],
 'La edad posmenstrual es la edad gestacional al nacer más la edad cronológica: 26 + 8 = 34 semanas; se usa durante la hospitalización.','ENGLE04')
b('Prematuro nacido a las 30 semanas con 3 semanas de vida. ¿Cuál es su edad posmenstrual?',
 ['33 semanas','30 semanas','27 semanas','37 semanas'],
 '30 + 3 = 33 semanas de edad posmenstrual.')
q(2,T1,'¿Hasta qué edad se recomienda usar la edad corregida para valorar el crecimiento y el desarrollo del prematuro?',
 ['Hasta los 2–3 años','Hasta los 6 meses','Hasta los 10 años','Solo durante la hospitalización'],
 'La corrección se usa en los primeros 2–3 años; después la diferencia deja de ser relevante para la mayoría de las mediciones.','ENGLE04')
q(3,T1,'En comparación con el RN de término, ¿qué riesgos tiene el prematuro tardío?',
 ['Hipoglucemia, hipotermia, ictericia y problemas de alimentación','Solo un riesgo mayor de displasia broncopulmonar grave','Ninguno, si pesa más de 2500 g','Solo un mayor riesgo de retinopatía grave'],
 'El prematuro tardío tiene más hipoglucemia, hipotermia, dificultad respiratoria, ictericia, problemas de alimentación y reingresos que el de término.','ENGLE07')
b('¿Qué dato ilustra la inmadurez cerebral del prematuro tardío?',
 ['A las 34 semanas el cerebro pesa alrededor de 65 % del de término','A las 34 semanas el cerebro ya alcanzó su tamaño y peso finales','A las 34 semanas la mielinización cerebral ya está completa','No hay diferencias anatómicas con el cerebro de término'],
 'El cerebro crece y se pliega mucho en las últimas semanas; por eso el prematuro tardío tiene más riesgo de dificultades del neurodesarrollo.')
q(3,T1,'Según la cohorte de la red del NICHD 2013–2018 (Bell y cols.), ¿qué ocurrió con el prematuro extremo?',
 ['Mejoró la supervivencia, pero la morbilidad mayor sigue siendo frecuente','La supervivencia disminuyó, aunque la morbilidad mayor desapareció','La displasia broncopulmonar prácticamente dejó de diagnosticarse','No hubo ningún cambio respecto a los resultados de los años noventa'],
 'La supervivencia aumentó, en particular en las edades gestacionales más bajas, pero la displasia y otras morbilidades siguen siendo comunes.','BELL22')
b('¿Qué factor influye más en la supervivencia del prematuro extremo?',
 ['La edad gestacional al nacer','El color de la piel al nacer','La vía de nacimiento en todos los casos','El sexo del médico tratante'],
 'Cada semana adicional de gestación aumenta de forma importante la supervivencia; también influyen el peso, los esteroides prenatales y el sexo.')
q(3,T1,'RN de 34 semanas que pesa 1400 g. ¿Cómo se clasifica?',
 ['Prematuro tardío pequeño para la edad gestacional','Prematuro tardío con peso adecuado para la edad','Prematuro moderado con peso adecuado para la edad','Recién nacido de término con bajo peso al nacer'],
 'A las 34 semanas el percentil 10 del peso es cercano a 1.8 kg; 1400 g está por debajo, por lo que es pequeño para la edad gestacional.','FENTON13')
b('RN de 30 semanas que pesa 1450 g. ¿Cómo se clasifica?',
 ['Muy prematuro, muy bajo peso, adecuado para la edad','Prematuro extremo con peso extremadamente bajo','Muy prematuro y pequeño para la edad gestacional','Prematuro tardío con bajo peso'],
 'A las 30 semanas un peso cercano a 1.4–1.5 kg está alrededor del percentil 50; es de muy bajo peso pero adecuado para su edad gestacional.')
q(4,T1,'Prematuro nacido a las 25+3 semanas el 1 de marzo. ¿Cuál es su edad posmenstrual el 10 de junio (101 días después)?',
 ['39 semanas 6 días','39 semanas exactas','40 semanas 2 días','38 semanas 4 días'],
 '101 días = 14 semanas y 3 días; 25+3 + 14+3 = 39+6 semanas de edad posmenstrual.','ENGLE04')
b('El mismo niño (nacido a las 25+3 semanas) cumple 12 meses de edad cronológica. ¿Cuál es su edad corregida aproximada?',
 ['8.5 meses','12 meses','11 meses','6 meses'],
 'Le faltaron 14+4 semanas (≈3.4 meses) para el término: 12 − 3.4 ≈ 8.5 meses de edad corregida.')

x(1,T1,'¿Qué peso al nacer define el bajo peso?',
 ['Menos de 2500 g','Menos de 3000 g','Menos de 2000 g','Menos de 1500 g'],
 'El bajo peso al nacer (<2500 g) puede deberse a prematurez, a restricción del crecimiento o a ambas.','ENGLE04')
x(1,T1,'¿Qué es la edad cronológica?',
 ['El tiempo transcurrido desde el nacimiento','La edad gestacional más la edad posnatal','El tiempo desde la fecha probable de parto','La edad estimada por ultrasonido'],
 'La edad cronológica (posnatal) se cuenta desde el nacimiento; la corregida descuenta las semanas que faltaron para el término.','ENGLE04')
x(1,T1,'A nivel mundial, ¿qué lugar ocupan las complicaciones de la prematurez entre las causas de muerte en menores de 5 años?',
 ['La principal causa','La décima causa','No figuran entre las causas','Una causa solo en países de altos ingresos'],
 'Las complicaciones de la prematurez son la principal causa de muerte en menores de 5 años; muchas son prevenibles con cuidados esenciales.','OMS22')
x(2,T1,'¿Cómo se define la edad gestacional?',
 ['Tiempo entre el primer día de la última menstruación y el nacimiento','Tiempo transcurrido desde la concepción hasta el nacimiento','Edad estimada con base en el peso del recién nacido','Semanas contadas desde la primera consulta prenatal'],
 'Se expresa en semanas y días completos; la estimación más exacta combina la fecha de última menstruación con un ultrasonido temprano.','ENGLE04')
x(3,T1,'¿En qué grupo es más alta la mortalidad neonatal?',
 ['Prematuros extremos','Prematuros tardíos','Recién nacidos de término temprano','Recién nacidos de término tardío'],
 'La mortalidad aumenta conforme disminuye la edad gestacional, con el mayor riesgo por debajo de las 28 semanas.','BELL22')
x(4,T1,'Prematuro nacido a las 31+5 semanas que tiene 3 semanas y 4 días de vida. ¿Cuál es su edad posmenstrual?',
 ['35 semanas 2 días','35 semanas exactas','34 semanas 5 días','36 semanas 1 día'],
 '31+5 más 3+4 = 34+9 = 35+2 semanas.','ENGLE04')
x(4,T1,'Lactante de 6 meses cronológicos nacido a las 28 semanas, sano. ¿Cómo se grafica su crecimiento en las curvas de la OMS?',
 ['Con su edad corregida (3 meses)','Con su edad cronológica (6 meses)','Con su edad posmenstrual en semanas','No se grafica hasta los 2 años'],
 'Graficar con la edad cronológica lo haría parecer desnutrido; se usa la edad corregida durante los primeros años.','ENGLE04')
x(4,T1,'Exprematuro de 26 semanas que a los 18 meses cronológicos aún no camina solo, aunque se para con apoyo. ¿Cómo se interpreta?',
 ['Con 14.5 meses corregidos puede ser aún normal; se vigila','Es un retraso motor grave que requiere resonancia urgente','Indica parálisis cerebral con certeza','Se debe a falta de estimulación de los padres'],
 'Su edad corregida es ≈14.5 meses; la marcha independiente puede adquirirse hasta los 15–18 meses. Se valora con la edad corregida y se vigila la calidad del movimiento.','ENGLE04')

# ======================= T2 · Prevención perinatal y atención en la sala de partos =======================
q(1,T2,'¿Qué efecto tienen los esteroides prenatales en el prematuro?',
 ['Reducen SDR, hemorragia intraventricular y mortalidad','Aumentan el peso al nacer y la talla del recién nacido','Previenen por completo la retinopatía del prematuro','Evitan la ictericia neonatal y la necesidad de fototerapia'],
 'Los esteroides prenatales aceleran la maduración pulmonar y de otros órganos; reducen el síndrome de dificultad respiratoria, la hemorragia intraventricular, la enterocolitis y la muerte neonatal.','OMS22ACS')
b('¿Cuál es el esquema de betametasona prenatal?',
 ['12 mg IM, 2 dosis con 24 h de diferencia','6 mg IM cada 12 h por 4 dosis seguidas','12 mg IV en una sola dosis al ingreso','24 mg IM diarios durante 7 días'],
 'La betametasona se aplica 12 mg intramuscular en dos dosis separadas por 24 horas.')
q(1,T2,'¿Qué beneficio tiene el sulfato de magnesio materno antes de un parto muy prematuro?',
 ['Reduce la parálisis cerebral','Reduce la retinopatía grave','Previene la enterocolitis','Acelera la maduración pulmonar'],
 'Administrado ante parto inminente antes de las 32 semanas, el sulfato de magnesio reduce el riesgo de parálisis cerebral en los sobrevivientes.','DOYLE09')
b('¿En qué edad gestacional se indica el sulfato de magnesio para neuroprotección fetal?',
 ['Antes de las 32 semanas con parto inminente','Solo después de las 34 semanas de gestación','En cualquier embarazo de término con riesgo','Solo en la preeclampsia de término grave'],
 'La neuroprotección se indica ante nacimiento probable antes de las 32 semanas; en la preeclampsia se usa además para prevenir eclampsia.')
q(1,T2,'¿Qué beneficio tiene el pinzamiento diferido del cordón en el prematuro que no requiere reanimación inmediata?',
 ['Reduce la mortalidad hospitalaria y las transfusiones','Aumenta la hemorragia intraventricular grave','Aumenta la necesidad de intubación','Ninguno comprobado'],
 'Los metaanálisis muestran menor mortalidad hospitalaria y menos transfusiones con el pinzamiento diferido en prematuros.','FOGARTY18')
b('¿Por cuánto tiempo se difiere el pinzamiento en el prematuro que no requiere reanimación inmediata?',
 ['Al menos 60 segundos','Menos de 10 segundos','Exactamente 15 segundos','Hasta que se expulse la placenta'],
 'Las guías actuales recomiendan al menos 60 segundos en los prematuros que no necesitan reanimación inmediata.')
q(2,T2,'¿Cuál es el esquema de dexametasona prenatal?',
 ['6 mg IM cada 12 horas, 4 dosis','12 mg IM cada 24 horas, 2 dosis','24 mg IV en dosis única','2 mg IM diarios por 10 días'],
 'La dexametasona se aplica 6 mg IM cada 12 horas por 4 dosis; la OMS acepta dexametasona o betametasona intramuscular.','OMS22ACS')
b('¿En qué periodo se obtiene el mayor beneficio de los esteroides prenatales?',
 ['Entre 24 horas y 7 días tras la primera dosis','En la primera hora tras la dosis','Más de 4 semanas después','Solo si el parto ocurre a las 40 semanas'],
 'El beneficio máximo se observa cuando el nacimiento ocurre entre 24 horas y 7 días después de iniciar el esquema, aunque un esquema incompleto también ayuda.')
q(2,T2,'Según la OMS (2022), ¿en qué condiciones se recomiendan los esteroides prenatales?',
 ['24–34 semanas, parto en 7 días, sin infección y atención neonatal adecuada','Cualquier edad gestacional, sin importar el riesgo real de parto prematuro','Solo después de las 36 semanas, cuando la madurez pulmonar es dudosa','Solo cuando la madre tiene infección intraamniótica confirmada por cultivo'],
 'La OMS pide edad gestacional confiable, parto probable en 7 días, sin infección materna y con capacidad de atención neonatal (oxígeno, temperatura, alimentación).','OMS22ACS')
q(2,T2,'¿Por qué se prefiere el traslado in utero de un embarazo de 26 semanas a un centro con UCIN?',
 ['Se asocia con mejor supervivencia y menos morbilidad','Evita la necesidad de esteroides prenatales','Permite que el bebé nazca de término','Reduce el riesgo de retinopatía a cero'],
 'Nacer en un centro con experiencia y nivel de atención adecuado mejora los resultados en comparación con el traslado posnatal.','OMS22')
q(3,T2,'¿Qué mostró el ensayo ALPS de betametasona en riesgo de parto prematuro tardío (34–36+6 semanas)?',
 ['Menos complicaciones respiratorias, pero más hipoglucemia neonatal','Más displasia broncopulmonar y más días de ventilación mecánica','Ningún efecto respiratorio, solo menor ictericia neonatal','Más mortalidad neonatal por sepsis en el grupo tratado'],
 'En el ensayo ALPS la betametasona redujo la necesidad de apoyo respiratorio; la hipoglucemia neonatal fue más frecuente, por lo que debe vigilarse.','ALPS16')
b('¿En qué embarazadas no se estudió la betametasona del ensayo ALPS?',
 ['En las que tenían diabetes pregestacional','En las que tenían un embarazo único','En las que cursaban 35 semanas','En las que eran primigestas jóvenes'],
 'Las mujeres con diabetes pregestacional fueron excluidas; en ellas el riesgo de hipoglucemia neonatal es mayor.')
q(3,T2,'Una embarazada recibió esteroides a las 26 semanas; hoy, a las 30 semanas, tiene alto riesgo de parto en 7 días. ¿Qué puede considerarse?',
 ['Un ciclo único de rescate','Ciclos semanales hasta el parto','Nada: solo se permite un ciclo','Duplicar la dosis del primer ciclo'],
 'Un ciclo único de rescate puede considerarse antes de las 34 semanas si el primero se dio hace más de 14 días y hay riesgo de parto en 7 días.','ACOG713')
b('¿Por qué no se recomiendan los ciclos repetidos y múltiples de esteroides prenatales?',
 ['Se asocian con menor peso y perímetro cefálico al nacer','Aumentan el síndrome de dificultad respiratoria','Causan hipoglucemia materna grave','Duplican el riesgo de retinopatía'],
 'Los ciclos repetidos de rutina no mejoran los resultados globales y se asocian con menor crecimiento fetal.')
q(3,T2,'RN de 29 semanas cuya madre recibió sulfato de magnesio en dosis altas está hipotónico y con esfuerzo respiratorio débil. ¿Qué lo explica?',
 ['Hipermagnesemia transitoria por el tratamiento materno','Sepsis temprana por estreptococo del grupo B','Hemorragia intraventricular grado IV','Hipoglucemia grave al nacer'],
 'El magnesio atraviesa la placenta; en dosis altas puede causar hipotonía y depresión respiratoria transitorias que requieren apoyo y vigilancia.','DOYLE09')
q(4,T2,'Embarazo de 26 semanas con trabajo de parto pretérmino en un hospital sin UCIN. ¿Qué conjunto de medidas es el más adecuado?',
 ['Esteroides, sulfato de magnesio y traslado in utero si es seguro','Solo tocolíticos y esperar a que el embarazo llegue a 34 semanas','Cesárea inmediata en el hospital local para evitar el traslado','Esteroides solo si se calcula que el parto ocurrirá en 2 semanas'],
 'Ante parto muy prematuro se combinan esteroides prenatales, magnesio para neuroprotección y, si es seguro, el traslado a un centro con UCIN.','OMS22ACS')
b('¿De qué depende que los esteroides prenatales muy cerca del límite de viabilidad tengan sentido?',
 ['De que se planee atención neonatal activa','De que el bebé pese más de 1000 g','De que nazca por cesárea','De que no haya pinzamiento diferido'],
 'Los esteroides se acompañan de un plan de reanimación y cuidados intensivos; sin atención activa no ofrecen beneficio.')

x(1,T2,'¿Cuál es el mecanismo principal de los esteroides prenatales en el pulmón fetal?',
 ['Aceleran la producción de surfactante y la maduración','Aumentan el número de bronquios y de alveolos','Eliminan por completo el líquido pulmonar fetal','Cierran el conducto arterioso antes del parto'],
 'Los glucocorticoides inducen enzimas de síntesis de surfactante y cambios estructurales que mejoran la función pulmonar al nacer.','OMS22ACS')
x(1,T2,'¿Qué esteroides prenatales recomienda la OMS?',
 ['Dexametasona o betametasona intramuscular','Hidrocortisona oral cada 8 horas','Prednisona oral en dosis única','Metilprednisolona intravenosa diaria'],
 'Solo la dexametasona y la betametasona intramusculares tienen evidencia para la maduración fetal.','OMS22ACS')
x(1,T2,'¿Qué intervención recomienda la OMS (2022) para recién nacidos de <2000 g estables?',
 ['Método madre canguro inmediato y continuo','Incubadora sin contacto hasta los 2000 g','Baño diario para estimularlos','Ayuno hasta los 3 días'],
 'El método madre canguro iniciado al nacer reduce la mortalidad y favorece la lactancia.','OMS22')
x(2,T2,'Tras esteroides prenatales en riesgo de parto prematuro tardío, ¿qué se vigila especialmente en el RN?',
 ['La glucemia','La presión intracraneal','La función tiroidea','La agudeza visual'],
 'La hipoglucemia neonatal fue más frecuente en el ensayo ALPS; se vigila la glucosa en las primeras horas.','ALPS16')
x(3,T2,'¿Aproximadamente a cuántas madres hay que tratar con sulfato de magnesio para evitar un caso de parálisis cerebral?',
 ['Alrededor de 63','Alrededor de 5','Alrededor de 1000','Alrededor de 2'],
 'En la revisión Cochrane el número necesario a tratar fue cercano a 63 para prevenir un caso de parálisis cerebral.','DOYLE09')
x(4,T2,'Embarazada de 31 semanas que recibió esteroides a las 28; ahora presenta trabajo de parto con nacimiento probable en 48 horas. ¿Qué es lo más adecuado?',
 ['Considerar un ciclo de rescate y dar sulfato de magnesio','Ningún medicamento, porque ya recibió esteroides','Iniciar ciclos semanales de esteroides hasta el parto','Dar solo betametasona sin sulfato de magnesio'],
 'Han pasado más de 14 días del primer ciclo y está en <34 semanas: puede considerarse un rescate; a <32 semanas se agrega magnesio para neuroprotección.','ACOG713')
x(4,T2,'Embarazo gemelar de 33 semanas con trabajo de parto pretérmino. ¿Qué es lo correcto?',
 ['Esteroides prenatales; el magnesio para neuroprotección no está indicado','Magnesio para neuroprotección y omitir los esteroides prenatales','Ningún tratamiento, porque es un embarazo gemelar de 33 semanas','Esteroides en dosis doble y magnesio porque son dos fetos'],
 'A las 33 semanas los esteroides están indicados; la neuroprotección con magnesio se recomienda antes de las 32 semanas.','ACOG713')
x(4,T2,'Según la OMS (2022), ¿en qué situación no deben indicarse los esteroides prenatales?',
 ['Cuando hay evidencia de infección materna','Cuando el embarazo es de 30 semanas','Cuando se espera el parto en 5 días','Cuando la madre es primigesta'],
 'La OMS los recomienda solo sin evidencia de infección materna; otras guías individualizan la decisión en la infección intraamniótica.','OMS22ACS')
