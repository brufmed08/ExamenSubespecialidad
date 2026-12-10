# ======================= T5 · Nutrición parenteral, enteral y crecimiento =======================
q(1,T5,'¿Cuál es la leche de primera elección para alimentar al prematuro?',
 ['La leche de su propia madre','Fórmula para prematuros de rutina','Fórmula de término diluida','Leche de vaca deslactosada'],
 'La leche de la propia madre reduce enterocolitis, sepsis tardía y retinopatía, y mejora el neurodesarrollo; es la primera opción.','PARKER21')
b('Si la leche de la madre no alcanza, ¿qué se prefiere para el prematuro de muy bajo peso?',
 ['Leche humana pasteurizada de donadora','Fórmula de término sin fortificar','Agua con glucosa al 5 %','Leche de cabra entera'],
 'La AAP recomienda leche humana donada pasteurizada cuando no hay suficiente leche materna, por su menor riesgo de enterocolitis frente a la fórmula.')
q(1,T5,'¿Qué curvas de crecimiento se usan con frecuencia para el prematuro desde las 22 semanas?',
 ['Las curvas de Fenton 2013','Las curvas de la OMS para niños de 5 años','Las tablas de peso de los CDC para adultos','Las curvas de talla de los padres'],
 'Las curvas de Fenton 2013 (o las de INTERGROWTH-21st) son específicas por sexo y permiten seguir el crecimiento posnatal del prematuro.','FENTON13')
b('¿Hasta qué edad posmenstrual llegan las curvas de Fenton 2013?',
 ['Hasta las 50 semanas','Hasta las 36 semanas','Hasta los 2 años cumplidos','Hasta las 28 semanas'],
 'Abarcan de las 22 a las 50 semanas posmenstruales y se unen con los estándares de la OMS.')
q(2,T5,'Según ESPGHAN 2018, ¿cuándo y con qué aporte se inician los aminoácidos parenterales en el prematuro de muy bajo peso?',
 ['El primer día, con al menos 1.5 g/kg/día','Al tercer día, con 0.5 g/kg/día','Después de la primera semana de vida','Solo si no tolera la vía enteral a los 7 días'],
 'El aporte de aminoácidos desde el primer día con al menos 1.5 g/kg/día logra un balance nitrogenado positivo; luego se aumenta a 2.5–3.5 g/kg/día.','MIHATSCH18')
b('A partir del segundo día, ¿qué aporte de aminoácidos parenterales se recomienda al prematuro?',
 ['2.5–3.5 g/kg/día','0.5–1.0 g/kg/día','5.0–6.0 g/kg/día','1.0–1.5 g/kg/día'],
 'Desde el segundo día el aporte debe estar entre 2.5 y 3.5 g/kg/día; aportes mayores solo dentro de estudios clínicos.')
q(2,T5,'¿Qué aporte enteral de proteína recomienda ESPGHAN 2022 para el prematuro estable en crecimiento?',
 ['3.5–4.0 g/kg/día','1.5–2.0 g/kg/día','6.0–7.0 g/kg/día','2.0–2.5 g/kg/día'],
 'El aporte recomendado es de 3.5–4.0 g/kg/día; puede llegar a 4.5 g/kg/día si hay crecimiento insuficiente con aporte energético óptimo.','EMBLETON23')
b('¿Qué aporte de energía enteral recomienda ESPGHAN 2022 para el prematuro?',
 ['115–140 kcal/kg/día','60–80 kcal/kg/día','180–200 kcal/kg/día','90–100 kcal/kg/día'],
 'Se recomiendan 115–140 kcal/kg/día, con un límite superior aceptable cercano a 160 kcal/kg/día.')
q(2,T5,'¿Por qué se fortifica la leche humana en el prematuro de muy bajo peso?',
 ['Sola no cubre proteína, calcio y fósforo','Tiene demasiada proteína para su riñón','Contiene poca agua y causa deshidratación','Carece por completo de grasa y energía'],
 'A volúmenes tolerables la leche humana no aporta suficiente proteína, calcio y fósforo; el fortificador evita el crecimiento insuficiente y la enfermedad ósea.','EMBLETON23')
b('Prematuro de 1100 g con leche materna sin fortificar a 160 mL/kg/día. ¿Qué problema es esperable?',
 ['Crecimiento insuficiente y osteopenia','Hipernatremia por exceso de sodio','Obesidad por exceso de energía','Hipercalcemia por exceso de calcio'],
 'Sin fortificación la leche no cubre las necesidades de proteína y minerales del prematuro de muy bajo peso.')
q(3,T5,'¿Qué mostró el ensayo SIFT al comparar avances de alimentación enteral de 30 frente a 18 mL/kg/día?',
 ['Sin diferencias en supervivencia sin discapacidad','Más enterocolitis con el avance de 30 mL/kg/día','Menos sepsis tardía con el avance de 18 mL/kg/día','Más mortalidad con el avance de 30 mL/kg/día'],
 'Avanzar a 30 mL/kg/día no cambió la supervivencia sin discapacidad a los 24 meses ni aumentó la enterocolitis o la sepsis tardía.','SIFT19')
b('En el ensayo SIFT, el avance más rápido de la alimentación enteral:',
 ['No aumentó la enterocolitis','Duplicó la enterocolitis','Aumentó la mortalidad','Retrasó el alta un mes'],
 'La incidencia de enterocolitis y de sepsis tardía fue similar con ambos ritmos de avance.')
q(3,T5,'¿Qué emulsión lipídica recomienda ESPGHAN 2018 como primera elección en la nutrición parenteral del prematuro?',
 ['Una emulsión compuesta, con o sin aceite de pescado','Una emulsión de aceite de soya pura','Una emulsión de triglicéridos de cadena media sola','Ninguna: los lípidos se evitan el primer mes'],
 'Las emulsiones de soya pura dan una nutrición menos balanceada; las compuestas (con o sin aceite de pescado) son la primera opción.','MIHATSCH18')
b('¿Cuál es el aporte máximo de lípidos parenterales en el prematuro?',
 ['4 g/kg/día','8 g/kg/día','1 g/kg/día','12 g/kg/día'],
 'El aporte de lípidos parenterales no debe superar 4 g/kg/día; pueden iniciarse desde el primer día.')
q(3,T5,'Un prematuro recibe dextrosa al 10 % a 100 mL/kg/día. ¿Cuál es su carga de glucosa aproximada?',
 ['7 mg/kg/min','10 mg/kg/min','4 mg/kg/min','14 mg/kg/min'],
 'Carga (mg/kg/min) = concentración (%) × mL/kg/día ÷ 144 → 10 × 100 ÷ 144 ≈ 6.9 mg/kg/min.','MIHATSCH18')
b('Un prematuro recibe dextrosa al 12.5 % a 80 mL/kg/día. ¿Cuál es su carga de glucosa aproximada?',
 ['7 mg/kg/min','12 mg/kg/min','4 mg/kg/min','9 mg/kg/min'],
 'Carga = 12.5 × 80 ÷ 144 ≈ 6.9 mg/kg/min.')
q(4,T5,'Prematuro de 26 semanas con aminoácidos parenterales de 3.5 g/kg/día desde el día 1 y poco fósforo. El día 4 tiene fósforo de 2.0 mg/dL, calcio de 11.8 mg/dL y potasio de 3.0 mEq/L. ¿Qué lo explica?',
 ['Un cuadro similar al de realimentación por anabolismo sin fósforo suficiente','Hiperparatiroidismo primario neonatal por mutación del receptor de calcio','Insuficiencia renal aguda por nefrotoxicidad de los aminoácidos','Intoxicación por vitamina D por exceso del multivitamínico'],
 'El anabolismo inducido por aportes proteicos altos consume fósforo y potasio; el calcio no se deposita en el hueso y sube. Se previene aportando fósforo y potasio desde el inicio.','MIHATSCH18',f=lab('Bioquímica · día 4',{'Fósforo':'2.0 mg/dL','Calcio total':'11.8 mg/dL','Potasio':'3.0 mEq/L','Sodio':'137 mEq/L','Glucosa':'118 mg/dL'}))
b('¿Cómo se previene la hipofosfatemia del prematuro que recibe aminoácidos parenterales altos desde el primer día?',
 ['Aportando fósforo y potasio desde el inicio de la NP','Retrasando los aminoácidos hasta la segunda semana','Suspendiendo el calcio durante el primer mes','Dando bicarbonato de sodio en cada infusión'],
 'El aporte temprano de fósforo (y potasio) acompaña al anabolismo y evita la hipofosfatemia, la hipopotasemia y la hipercalcemia.')
q(4,T5,'Prematuro de 6 semanas con nutrición parenteral prolongada por intolerancia enteral; bilirrubina directa de 3.5 mg/dL y GGT elevada. ¿Qué es lo más adecuado?',
 ['Avanzar la vía enteral y cambiar a lípidos con aceite de pescado','Suspender por completo la vía enteral y aumentar lípidos de soya','Iniciar fototerapia intensiva por la bilirrubina elevada','Aumentar la glucosa a 16 mg/kg/min para evitar el catabolismo'],
 'La colestasis asociada a la NP mejora al avanzar la alimentación enteral y al reducir los lípidos de soya; las emulsiones con aceite de pescado pueden ayudar.','MIHATSCH18',f=lab('Pruebas de función hepática',{'Bilirrubina total':'5.1 mg/dL','Bilirrubina directa':'3.5 mg/dL','GGT':'310 U/L','ALT':'64 U/L'}))
b('¿Qué factor favorece la colestasis asociada a la nutrición parenteral en el prematuro?',
 ['Ayuno enteral prolongado','Alimentación trófica temprana','Leche materna fortificada','Uso de emulsiones compuestas'],
 'La falta de estímulo enteral, la prematurez, la sepsis y los lípidos de soya favorecen la colestasis.')

x(1,T5,'¿Qué beneficio tiene la alimentación enteral mínima (trófica) temprana?',
 ['Favorece la maduración intestinal y la tolerancia','Aumenta la enterocolitis en las primeras semanas','Sustituye por completo a la nutrición parenteral','Evita la necesidad de fortificar la leche'],
 'Los volúmenes pequeños de leche estimulan la motilidad y las hormonas intestinales sin aumentar la enterocolitis.','EMBLETON23')
x(1,T5,'¿Qué suplemento mineral se inicia entre las 2 y 6 semanas en el prematuro alimentado con leche humana?',
 ['Hierro, 2–3 mg/kg/día','Zinc, 20 mg/kg/día','Magnesio, 50 mg/kg/día','Yodo, 10 mg/kg/día'],
 'El hierro enteral (2–3 mg/kg/día) previene la anemia ferropénica; se ajusta según transfusiones y ferritina.','EMBLETON23')
x(2,T5,'¿Qué aporte de líquidos enterales recomienda ESPGHAN 2022 en el prematuro estable?',
 ['150–180 mL/kg/día','80–100 mL/kg/día','220–250 mL/kg/día','100–120 mL/kg/día'],
 'Con 150–180 mL/kg/día de leche fortificada se cubren las necesidades de nutrientes de la mayoría de los prematuros estables.','EMBLETON23')
x(3,T5,'En comparación con la leche humana donada, ¿qué se asocia con la fórmula en el prematuro?',
 ['Más enterocolitis, aunque crece más rápido','Menos enterocolitis y crecimiento más lento','Menos sepsis y menos enterocolitis','Ninguna diferencia en la enterocolitis'],
 'La fórmula produce mayor ganancia de peso a corto plazo, pero casi duplica el riesgo de enterocolitis frente a la leche donada.','QUIGLEY19')
x(4,T5,'Prematuro de 1.2 kg que recibe dextrosa al 12.5 % a 120 mL/kg/día. ¿Cuál es su carga de glucosa?',
 ['10.4 mg/kg/min','6.2 mg/kg/min','15.0 mg/kg/min','8.3 mg/kg/min'],
 'Carga = 12.5 × 120 ÷ 144 ≈ 10.4 mg/kg/min; el máximo recomendado es de 12 mg/kg/min.','MIHATSCH18')
x(4,T5,'Prematuro de 1500 g que cayó del percentil 50 a menos del 3 (Fenton) pese a 160 mL/kg/día de leche con fortificador estándar. ¿Qué es lo adecuado?',
 ['Individualizar la fortificación para aumentar la proteína','Suspender el fortificador por posible intolerancia','Reducir el volumen a 120 mL/kg/día','Cambiar a fórmula de término sin fortificar'],
 'Ante crecimiento insuficiente se ajusta la fortificación (proteína hasta 4.5 g/kg/día), guiada por el crecimiento y la urea.','EMBLETON23')
x(4,T5,'Prematuro de 4 semanas con sodio de 127 mEq/L, buen estado y aporte habitual de leche fortificada. ¿Qué explica la hiponatremia?',
 ['Pérdidas renales de sodio por inmadurez tubular','Exceso de sodio en el fortificador de leche','Secreción inapropiada por hemorragia cerebral','Insuficiencia suprarrenal congénita clásica'],
 'La hiponatremia tardía del prematuro se debe a pérdidas renales y a necesidades altas por el crecimiento; se suplementa sodio (3–5 mmol/kg/día o más).','EMBLETON23',f=lab('Electrolitos séricos',{'Sodio':'127 mEq/L','Potasio':'5.0 mEq/L','Cloro':'95 mEq/L','Sodio urinario':'45 mEq/L'}))

# ======================= T6 · Hemorragia intraventricular y lesión cerebral =======================
q(1,T6,'¿Dónde se origina la hemorragia intraventricular del prematuro?',
 ['En la matriz germinal subependimaria','En el plexo coroideo del cuarto ventrículo','En la corteza del lóbulo occipital','En el espacio subdural de la convexidad'],
 'La matriz germinal, muy vascularizada y frágil, involuciona hacia las 32–34 semanas; por eso la hemorragia es típica del prematuro.','VOLPE18')
b('¿Por qué la matriz germinal del prematuro sangra con facilidad?',
 ['Capilares frágiles y flujo cerebral pasivo a la presión','Exceso de plaquetas y fibrinógeno en la sangre','Presión intracraneal muy baja de forma constante','Ausencia total de vasos sanguíneos en la zona'],
 'Los capilares inmaduros y la autorregulación deficiente hacen que los cambios de presión arterial se transmitan al lecho capilar.')
q(1,T6,'¿Cuándo ocurre la mayoría de las hemorragias intraventriculares del prematuro?',
 ['En los primeros 3 días de vida','Entre la segunda y la cuarta semana','Después de las 36 semanas posmenstruales','Durante el primer mes en casa'],
 'Cerca de 90 % ocurre en las primeras 72 horas; la progresión, si ocurre, suele darse en los días siguientes.','HAND20')
b('¿Qué estudio se usa para el tamizaje de la hemorragia intraventricular en el prematuro?',
 ['Ultrasonido transfontanelar','Tomografía simple de cráneo','Electroencefalograma convencional','Radiografía lateral de cráneo'],
 'El ultrasonido en la cuna es accesible, no usa radiación y detecta bien la hemorragia y la dilatación ventricular.')
q(2,T6,'En la clasificación de Papile, ¿qué grado corresponde a una hemorragia intraventricular con dilatación ventricular?',
 ['Grado III','Grado I','Grado II','Grado IV'],
 'I: matriz germinal; II: intraventricular sin dilatación; III: intraventricular con dilatación; IV: lesión del parénquima.','PAPILE78')
b('En la clasificación de Papile, ¿qué describe el grado I?',
 ['Hemorragia limitada a la matriz germinal','Sangre en el ventrículo con dilatación','Lesión hemorrágica del parénquima','Hemorragia en la fosa posterior'],
 'El grado I es la hemorragia subependimaria de la matriz germinal, sin sangre o con muy poca en el ventrículo.')
q(2,T6,'Además de su efecto pulmonar, ¿qué beneficio neurológico tienen los esteroides prenatales?',
 ['Menor hemorragia intraventricular','Menor riesgo de retinopatía grave','Menor hipoacusia neurosensorial','Menor riesgo de crisis febriles'],
 'Los esteroides prenatales reducen la mortalidad, el SDR y la hemorragia intraventricular del prematuro.','OMS22ACS')
b('¿Qué intervención prenatal reduce la hemorragia intraventricular del prematuro?',
 ['Esteroides prenatales','Progesterona tras la ruptura','Antibióticos de amplio espectro','Tocolisis prolongada por semanas'],
 'La betametasona o dexametasona prenatal disminuye la hemorragia intraventricular, además del SDR y la mortalidad.')
q(2,T6,'¿Qué secuela motora se asocia típicamente con la leucomalacia periventricular quística?',
 ['Diplejía espástica','Hemiplejía flácida','Ataxia cerebelosa','Corea congénita'],
 'Las fibras corticoespinales de las piernas pasan cerca de los ventrículos; su lesión produce diplejía espástica.','VOLPE18')
b('¿Qué es la leucomalacia periventricular?',
 ['Necrosis de la sustancia blanca junto a los ventrículos','Hemorragia en la matriz germinal subependimaria','Dilatación de los ventrículos por exceso de líquido','Calcificación de los ganglios basales'],
 'Es una lesión isquémica e inflamatoria de la sustancia blanca periventricular, que puede formar quistes.')
q(3,T6,'¿Cuándo suelen aparecer los quistes de la leucomalacia periventricular en el ultrasonido?',
 ['De 2 a 6 semanas después de la lesión','En las primeras 6 horas de vida','Exactamente al día 3 de vida','Solo después de los 6 meses'],
 'La LPV quística aparece semanas después del insulto isquémico, infeccioso o inflamatorio; por eso se repite el ultrasonido a las 4–6 semanas.','CPS20NEURO')
b('¿Por qué se repite el ultrasonido transfontanelar a las 4–6 semanas en el prematuro?',
 ['Para detectar lesión quística de la sustancia blanca','Para medir la presión intracraneal del bebé','Para buscar fracturas del cráneo por el parto','Para descartar una hemorragia subdural aguda'],
 'La hemorragia se detecta en la primera semana; la LPV quística aparece varias semanas después.')
q(3,T6,'¿Cuál es el mecanismo del infarto hemorrágico periventricular (antes grado IV)?',
 ['Infarto venoso por obstrucción de las venas medulares','Extensión directa de la sangre desde el ventrículo','Embolia arterial desde el conducto arterioso','Necrosis por hiperglucemia sostenida'],
 'La hemorragia de la matriz germinal comprime las venas medulares y produce un infarto venoso del parénquima, casi siempre unilateral.','VOLPE18')
b('¿Qué secuela es típica del infarto hemorrágico periventricular unilateral?',
 ['Hemiparesia espástica contralateral','Diplejía espástica simétrica','Ceguera cortical bilateral','Hipoacusia neurosensorial aislada'],
 'La lesión unilateral del parénquima periventricular afecta la vía motora y produce hemiparesia del lado opuesto.')
q(3,T6,'¿Qué mostró el ensayo TIPP de indometacina profiláctica en prematuros extremos?',
 ['Menos HIV grave, sin mejorar la supervivencia sin discapacidad','Menos HIV grave y mejor neurodesarrollo a los 18 meses','Más HIV grave y más mortalidad en la primera semana','Ningún efecto en la HIV ni en el conducto arterioso'],
 'La indometacina profiláctica redujo la HIV grave y el conducto sintomático, pero no mejoró la supervivencia sin alteraciones del neurodesarrollo.','TIPP01')
b('En el ensayo TIPP, ¿qué ocurrió con la supervivencia sin alteración neurosensorial a los 18 meses?',
 ['No mejoró con la indometacina','Mejoró en forma importante','Empeoró con la indometacina','No se evaluó en el estudio'],
 'Pese a reducir la HIV grave, la indometacina no cambió la supervivencia sin alteración neurosensorial.')
q(4,T6,'Prematuro de 25 semanas, día 2, ventilado: caída súbita del hematocrito de 45 a 30 %, fontanela abombada, hipotensión, acidosis metabólica y convulsiones. ¿Qué diagnóstico es el más probable?',
 ['Hemorragia intraventricular grave de presentación catastrófica','Enterocolitis necrosante con perforación intestinal libre','Sepsis temprana por estreptococo del grupo B','Hipoglucemia grave con crisis convulsivas aisladas'],
 'La presentación catastrófica combina deterioro súbito, caída del hematocrito, fontanela tensa, hipotensión, acidosis y crisis; se confirma con ultrasonido.','VOLPE18')
b('Prematuro de 24 semanas, día 1, con neumotórax reciente; de pronto presenta bradicardia, hipotensión, caída del hematocrito y fontanela tensa. ¿Qué se sospecha?',
 ['Hemorragia intraventricular grave','Recurrencia aislada del neumotórax','Cardiopatía congénita ductodependiente','Hipocalcemia neonatal temprana'],
 'El neumotórax y las fluctuaciones de presión favorecen la hemorragia; la caída del hematocrito con fontanela tensa la sugiere.')
q(4,T6,'Los padres de un prematuro de 25 semanas preguntan si la eritropoyetina en dosis altas protegerá su cerebro. Según el ensayo PENUT, ¿qué se les responde?',
 ['No redujo la muerte ni la discapacidad grave a los 2 años','Redujo a la mitad la parálisis cerebral a los 2 años','Redujo la mortalidad, pero aumentó la retinopatía','Solo funciona si se inicia después del primer mes'],
 'En prematuros de 24 a 27 semanas, la eritropoyetina en dosis altas no disminuyó la muerte ni el trastorno grave del neurodesarrollo a los 2 años.','PENUT20')
b('¿Qué resultado tuvo la eritropoyetina en dosis altas para neuroprotección en el ensayo PENUT?',
 ['No mejoró el desenlace neurológico','Redujo la parálisis cerebral','Evitó la hemorragia intraventricular','Mejoró el cociente intelectual'],
 'El desenlace combinado de muerte o alteración grave del neurodesarrollo fue similar con eritropoyetina y con placebo.')

x(1,T6,'¿Cuál es la ventana acústica habitual para el ultrasonido cerebral del recién nacido?',
 ['La fontanela anterior','La órbita ocular','El hueso parietal','El conducto auditivo'],
 'Se hacen cortes coronales y sagitales por la fontanela anterior; la mastoides permite ver mejor la fosa posterior.','HAND20')
x(1,T6,'¿Cómo se presenta clínicamente la mayoría de las hemorragias intraventriculares del prematuro?',
 ['Sin síntomas; se detectan por tamizaje','Siempre con convulsiones generalizadas','Con fiebre alta persistente','Con vómito en proyectil desde el inicio'],
 'Muchas hemorragias son silenciosas o tienen signos sutiles; por eso se hace tamizaje con ultrasonido.','VOLPE18')
x(2,T6,'¿Cuándo suele aparecer la dilatación ventricular poshemorrágica?',
 ['De 7 a 14 días después de la hemorragia','En las primeras 2 horas de la hemorragia','Hasta los 6 meses de edad corregida','Nunca después de una hemorragia grave'],
 'La dilatación ventricular poshemorrágica, casi siempre tras una hemorragia grave, se detecta en las 1–2 semanas siguientes; requiere vigilancia seriada.','CPS20NEURO')
x(3,T6,'¿Se recomienda la resonancia magnética de rutina a la edad de término en todos los prematuros?',
 ['No; se reserva para casos seleccionados','Sí, en todos antes del egreso','Sí, cada mes hasta el término','No; está contraindicada en todos'],
 'La resonancia es más sensible para la lesión difusa de la sustancia blanca, pero se usa de forma selectiva según los hallazgos y el riesgo.','CPS20NEURO')
x(4,T6,'Prematuro de 27 semanas con hemorragia grado III; a las 3 semanas el perímetro cefálico crece 2 cm por semana, la fontanela está tensa y los ventrículos aumentan. ¿Qué conducta es la adecuada?',
 ['Valoración neuroquirúrgica para drenaje temporal del LCR','Observación sin estudios hasta las 40 semanas','Acetazolamida y furosemida como único tratamiento','Punciones lumbares diarias de forma indefinida'],
 'La dilatación progresiva se trata con drenaje temporal (reservorio o derivación ventrículo-subgaleal) y, si persiste, derivación ventriculoperitoneal; los diuréticos no se recomiendan.','VOLPE18')
x(4,T6,'¿Cuál es hoy la forma más frecuente de lesión de la sustancia blanca en el prematuro?',
 ['Lesión difusa no quística, mejor vista por resonancia','Leucomalacia quística extensa visible en cualquier ultrasonido','Infarto arterial de la arteria cerebral media','Hemorragia subdural de la convexidad'],
 'La lesión difusa de la sustancia blanca predomina sobre la LPV quística; el ultrasonido la subestima y la resonancia la detecta mejor.','VOLPE18')
x(4,T6,'¿Qué vista del ultrasonido mejora la detección de la hemorragia cerebelosa del prematuro?',
 ['La vista por la fontanela mastoidea','La vista coronal anterior aislada','La vista por la fontanela anterior sagital','La vista transorbitaria lateral'],
 'La hemorragia cerebelosa pasa inadvertida con frecuencia por la fontanela anterior; la vista mastoidea la detecta mejor. Se asocia con alteraciones motoras, cognitivas y conductuales.','CPS20NEURO')
