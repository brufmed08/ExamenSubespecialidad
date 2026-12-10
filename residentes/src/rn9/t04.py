# ======================= T7 · Medicamentos y acceso vascular =======================
q(1,T7,'¿Cuándo está indicada la adrenalina en la reanimación neonatal?',
 ['FC <60 pese a ventilación eficaz y 60 s de compresiones','FC <100 pese a 30 s de ventilación con mascarilla','Apnea con FC de 80 por minuto tras estimulación','SpO₂ <60 % a los 5 minutos con oxígeno al 100 %'],
 'La adrenalina se indica si la FC sigue <60/min después de ventilación optimizada (de preferencia por tubo) y compresiones coordinadas.','AHA25')
b('¿Cuál es la vía preferida para administrar adrenalina en la reanimación neonatal?',
 ['Intravascular: vena umbilical o intraósea','Endotraqueal como primera opción siempre','Intramuscular en la cara lateral del muslo','Subcutánea en la pared del abdomen'],
 'La vía intravascular es más eficaz; la endotraqueal puede usarse mientras se obtiene el acceso.')
q(1,T7,'¿Cuál es el rango de dosis de adrenalina intravenosa en el recién nacido?',
 ['0.01–0.03 mg/kg','0.1–0.3 mg/kg','1–3 mg/kg','0.001–0.003 mg/kg'],
 'La dosis IV o IO es 0.01–0.03 mg/kg (0.1–0.3 mL/kg de la solución de 0.1 mg/mL).','AHA25')
b('¿Cuál es el rango de dosis de adrenalina por vía endotraqueal en el recién nacido?',
 ['0.05–0.1 mg/kg','0.01–0.03 mg/kg','0.5–1 mg/kg','1 mg en dosis única'],
 'Por vía endotraqueal se necesita una dosis mayor (0.5–1 mL/kg de 0.1 mg/mL) por su absorción menor e impredecible.')
q(2,T7,'RN de 3 kg que necesita adrenalina IV; se usa la solución de 0.1 mg/mL a 0.02 mg/kg. ¿Qué volumen se administra?',
 ['0.6 mL','6 mL','0.06 mL','3 mL'],
 '0.02 mg/kg × 3 kg = 0.06 mg; con 0.1 mg/mL equivale a 0.6 mL, seguidos del lavado con solución salina.','AHA25')
b('RN de 2 kg en quien se da adrenalina endotraqueal a 0.1 mg/kg con la solución de 0.1 mg/mL. ¿Qué volumen corresponde?',
 ['2 mL','0.2 mL','20 mL','0.02 mL'],
 '0.1 mg/kg × 2 kg = 0.2 mg; con 0.1 mg/mL son 2 mL por el tubo endotraqueal.')
q(2,T7,'¿Con qué volumen de solución salina se lava la vía después de la adrenalina intravenosa?',
 ['3 mL, sin importar el peso','0.1 mL por kilo de peso','10 mL por kilo de peso','No se lava para no diluir'],
 'Las guías 2025 indican un lavado de 3 mL de solución salina después de cada dosis IV para que el fármaco llegue a la circulación.','AHA25')
b('Si la FC sigue <60/min, ¿cada cuánto puede repetirse la adrenalina?',
 ['Cada 3–5 minutos, de preferencia IV','Cada 30 segundos por cualquier vía','Solo una vez en toda la reanimación','Cada 15 minutos por vía endotraqueal'],
 'Pueden darse dosis adicionales cada 3–5 minutos mientras persista la bradicardia, preferentemente por vía intravascular.')
q(2,T7,'¿Cuál es el acceso vascular recomendado de urgencia en la sala de partos?',
 ['Catéter venoso umbilical','Vena periférica del dorso de la mano','Vena yugular externa','Arteria radial'],
 'El catéter venoso umbilical es una recomendación clase 1 para el acceso de urgencia; la vía intraósea es alternativa si falla.','AHA25')
b('En la reanimación, ¿hasta dónde se introduce el catéter venoso umbilical de urgencia?',
 ['Solo hasta obtener retorno de sangre (2–4 cm)','Hasta la aurícula derecha en todos los casos','Hasta el hígado para evitar fugas del catéter','Hasta 15 cm en todo bebé de término'],
 'En la urgencia se introduce poco, hasta que fluye sangre libremente; más profundo puede alojarse en el hígado y causar daño.')
q(3,T7,'¿Cuándo está indicado un expansor de volumen durante la reanimación?',
 ['Pérdida sanguínea conocida o sospechada sin respuesta','En toda reanimación que requiere compresiones','Cuando la glucemia es menor de 40 mg/dL','En la apnea primaria sin bradicardia'],
 'Se indica cuando hay sospecha o evidencia de pérdida sanguínea (palidez, pulsos débiles, mala perfusión) y la FC no responde a la reanimación.','AHA25')
b('¿Cuál es la dosis de expansor de volumen en la reanimación neonatal?',
 ['10 mL/kg en 5–10 minutos','50 mL/kg en 1 minuto','1 mL/kg en 1 hora','30 mL/kg en bolo rápido'],
 'Se administra solución salina 0.9 % o sangre O negativo a 10 mL/kg en 5–10 minutos; puede repetirse según la respuesta.')
q(3,T7,'¿Qué se recomienda si no hay respuesta a una dosis de adrenalina endotraqueal?',
 ['Dar adrenalina IV en cuanto haya acceso','Repetir dosis endotraqueal cada minuto','Esperar 10 minutos para la segunda dosis','Duplicar la dosis endotraqueal'],
 'La absorción endotraqueal es poco fiable; si no hay respuesta, la dosis IV se da en cuanto se obtiene el acceso.','AHA25')
b('¿Por qué el carro de reanimación neonatal debe tener solo adrenalina de 0.1 mg/mL?',
 ['Para evitar sobredosis de 10 veces','Porque es más barata que la de 1 mg/mL','Porque la de 1 mg/mL no existe','Para que dure más tiempo almacenada'],
 'Contar con una sola concentración elimina el error de usar la presentación concentrada.')
q(3,T7,'RN deprimido de madre que recibió opioides; tiene FC de 120/min con ventilación eficaz. ¿Qué recomienda el PRN sobre la naloxona?',
 ['No usarla en la reanimación inicial: la prioridad es ventilar','Administrarla de inmediato por vía endotraqueal a 0.1 mg/kg','Darla por vía IM antes de iniciar cualquier ventilación','Usarla siempre que la madre recibió opioides en el parto'],
 'La ventilación eficaz corrige la depresión respiratoria; la naloxona no forma parte de la reanimación inicial y puede precipitar abstinencia en hijos de madres usuarias.','NRP9')
b('¿Qué recomienda el PRN sobre el bicarbonato de sodio en la sala de partos?',
 ['No usarlo de rutina en la reanimación','Darlo en todo paro de más de 5 minutos','Mezclarlo con la adrenalina IV','Usarlo antes de las compresiones'],
 'No hay evidencia de beneficio y puede causar daño (hiperosmolaridad, hipercapnia); la acidosis se corrige restableciendo la ventilación y la perfusión.')
q(4,T7,'RN de término tras desprendimiento placentario, pálido, con pulsos débiles; la FC sigue en 40/min pese a ventilación por tubo, compresiones y dos dosis de adrenalina IV. ¿Qué sigue?',
 ['Expansor de volumen 10 mL/kg (salina o sangre O negativo)','Tercera dosis de adrenalina por vía endotraqueal','Bicarbonato de sodio a 2 mEq/kg en bolo','Suspender la reanimación de inmediato'],
 'La historia y la palidez sugieren hipovolemia aguda; el expansor de volumen está indicado cuando no hay respuesta a la adrenalina.','AHA25')
b('Pese a adrenalina y volumen, la FC sigue <60/min. ¿Qué debe revisarse antes de concluir que la reanimación fracasó?',
 ['Ventilación, tubo, compresiones y posible neumotórax','Solo la glucemia capilar y el calcio del momento','Solo la temperatura rectal y la del ambiente','El Apgar de los 5 minutos y el de los 10 minutos'],
 'Se verifica que la ventilación mueva el tórax, la posición del tubo, la calidad de las compresiones, la concentración de oxígeno y causas como neumotórax o hipovolemia.')
q(4,T7,'A 2.5 kg newborn needs intravenous epinephrine; only the 0.1 mg/mL solution is available. What volume range corresponds to the recommended dose?',
 ['0.25–0.75 mL','2.5–7.5 mL','0.025–0.075 mL','1.25–2.5 mL'],
 'IV dose 0.01–0.03 mg/kg × 2.5 kg = 0.025–0.075 mg, which is 0.25–0.75 mL of the 0.1 mg/mL solution, followed by a 3 mL saline flush.','AHA25',en=1,tt='Medications and vascular access')
b('For the same 2.5 kg newborn, what volume of 0.1 mg/mL epinephrine corresponds to the endotracheal dose range?',
 ['1.25–2.5 mL','0.25–0.75 mL','12.5–25 mL','0.125–0.25 mL'],
 'ET dose 0.05–0.1 mg/kg × 2.5 kg = 0.125–0.25 mg, or 1.25–2.5 mL of 0.1 mg/mL.')

x(1,T7,'¿Cómo actúa la adrenalina en la reanimación neonatal?',
 ['Vasoconstricción que eleva la perfusión coronaria','Broncodilatación que mejora la ventilación','Sedación que reduce el consumo de oxígeno','Diuresis que corrige la hipervolemia'],
 'Su efecto alfa-adrenérgico aumenta la presión diastólica aórtica y la perfusión coronaria; además estimula la frecuencia y la contractilidad.','ISAYAMA20')
x(1,T7,'La adrenalina «1:10 000» equivale a:',
 ['0.1 mg/mL','1 mg/mL','0.01 mg/mL','10 mg/mL'],
 '1 g en 10 000 mL = 0.1 mg/mL; es la presentación diluida que se usa en el recién nacido.','NRP9')
x(1,T7,'¿Qué cristaloide se usa como expansor de volumen en la sala de partos?',
 ['Solución salina 0.9 %','Solución glucosada al 10 %','Albúmina al 25 %','Solución Hartmann con glucosa'],
 'La solución salina isotónica es el cristaloide recomendado; la sangre O negativo se reserva para anemia grave.','NRP9')
x(2,T7,'Si se requiere acceso intraóseo en el recién nacido, ¿dónde se coloca?',
 ['Cara anteromedial de la tibia proximal','Cuerpo del esternón en la línea media','Cresta iliaca anterosuperior','Metáfisis distal del radio'],
 'La tibia proximal anteromedial, por debajo de la meseta tibial, es el sitio habitual; se usa si el catéter umbilical no es posible.','AHA25')
x(3,T7,'Tras una reanimación prolongada con adrenalina, ¿qué valor debe medirse pronto?',
 ['Glucemia','Calcio iónico como único estudio','Bilirrubina total','TSH'],
 'El estrés y las catecolaminas alteran la glucosa; la hipoglucemia empeora el daño neurológico y debe detectarse y tratarse.','NRP9')
x(4,T7,'RN de 3.2 kg con sospecha de hemorragia fetal aguda que no responde a la adrenalina. ¿Qué volumen de expansor se administra y en cuánto tiempo?',
 ['32 mL en 5–10 minutos','320 mL en 10 minutos','3.2 mL en 1 hora','96 mL en bolo rápido'],
 '10 mL/kg × 3.2 kg = 32 mL en 5–10 minutos; se repite según la respuesta.','NRP9')
x(4,T7,'Se dio adrenalina endotraqueal; un minuto después el catéter umbilical está listo y la FC sigue en 40/min. ¿Qué es lo adecuado?',
 ['Dar la dosis IV en ese momento','Esperar 5 minutos para la siguiente dosis','Repetir la dosis endotraqueal','Dar solo volumen sin adrenalina'],
 'Si no hay respuesta adecuada a la dosis endotraqueal, la adrenalina IV se administra en cuanto hay acceso, sin esperar el intervalo habitual.','AHA25')
x(4,T7,'RN con anemia grave por transfusión fetomaterna masiva y choque al nacer. ¿Qué expansor es el más adecuado?',
 ['Sangre O negativo de urgencia','Solución glucosada al 10 %','Albúmina al 5 % sin sangre','Plasma fresco congelado'],
 'Con pérdida sanguínea grave conocida se prefiere sangre O negativo de urgencia a 10 mL/kg; los cristaloides no restauran el transporte de oxígeno.','NRP9')

# ======================= T8 · Reanimación del prematuro =======================
q(1,T8,'¿Qué medida previene la hipotermia en un prematuro menor de 32 semanas al nacer?',
 ['Bolsa de polietileno sin secar el cuerpo, gorro y cuna radiante','Secado vigoroso con toallas y baño inmediato con agua tibia','Envolverlo en toallas húmedas tibias hasta llegar a la UCIN','Mantenerlo descubierto bajo la cuna para vigilar su color'],
 'La envoltura de plástico, el gorro, la cuna radiante, el colchón térmico y la sala a 23–25 °C reducen la hipotermia al ingreso.','MCCALL18')
b('¿Qué rango de temperatura se busca al ingreso del prematuro a la UCIN?',
 ['36.5–37.5 °C','35.0–36.0 °C','37.5–38.5 °C','34.5–35.5 °C'],
 'La hipotermia al ingreso se asocia con mayor mortalidad y morbilidad; también debe evitarse la hipertermia.')
q(1,T8,'Prematuro de 29 semanas que respira espontáneamente con dificultad respiratoria. ¿Qué recomiendan las guías 2025?',
 ['CPAP en lugar de intubación','Intubación inmediata en todos','Oxígeno a flujo libre al 100 %','Ventilación con mascarilla rutinaria'],
 'En prematuros con respiración espontánea que necesitan apoyo, el CPAP es razonable en lugar de la intubación (recomendación 2a, nivel A).','AHA25')
b('¿Qué presión de CPAP se usa habitualmente al iniciar en la sala de partos?',
 ['5–6 cm H₂O','15–20 cm H₂O','1–2 cm H₂O','30 cm H₂O'],
 'Un CPAP de 5–6 cm H₂O ayuda a mantener abiertos los alveolos con déficit de surfactante; se ajusta según la respuesta.')
q(2,T8,'Según la 9.ª edición, ¿con qué presión inspiratoria se inicia la ventilación en un prematuro menor de 32 semanas?',
 ['20 cm H₂O','40 cm H₂O','30 cm H₂O','10 cm H₂O'],
 'La presión inicial se separó por edad gestacional: 20 cm H₂O en menores de 32 semanas y 25 en mayores; se ajusta según la respuesta.','CPS26')
b('¿Qué recomiendan las guías 2025 sobre las insuflaciones sostenidas (>5 s) en menores de 28 semanas?',
 ['No deben hacerse: son potencialmente dañinas','Son la técnica de elección','Deben hacerse 3 veces antes de ventilar','Solo si la FC es mayor de 100'],
 'El ensayo SAIL se detuvo por mayor mortalidad temprana con insuflaciones sostenidas en menores de 27 semanas; se consideran dañinas.')
q(2,T8,'¿Por qué el prematuro es especialmente vulnerable a la hiperoxia?',
 ['Defensas antioxidantes inmaduras: riesgo de retinopatía y displasia','El oxígeno le produce hipotermia por la evaporación de la piel','Su hemoglobina fetal no puede liberar oxígeno a los tejidos','El oxígeno aumenta la bilirrubina y empeora la ictericia'],
 'El estrés oxidativo se relaciona con retinopatía del prematuro, displasia broncopulmonar y daño cerebral; por eso se titula el oxígeno con oximetría.','OEI17')
b('¿Qué medidas reducen el riesgo de hemorragia intraventricular durante la reanimación del prematuro?',
 ['Evitar bolos rápidos, Trendelenburg y presiones excesivas','Bolos rápidos de solución salina de rutina','Colocarlo con la cabeza más baja que el cuerpo','Ventilar con presiones altas para estabilizarlo'],
 'La matriz germinal es frágil; los cambios bruscos de flujo y presión venosa favorecen la hemorragia.')
q(2,T8,'Prematuro de 26 semanas intubado en la sala de partos por insuficiencia respiratoria. ¿Qué conducta es la adecuada?',
 ['Surfactante temprano y ventilación cuidadosa','Extubar de inmediato a oxígeno libre','Hiperventilar con presiones altas','Esperar a la radiografía de 24 horas'],
 'En el prematuro que requiere intubación por dificultad respiratoria se administra surfactante temprano y se ventila con la menor presión eficaz.','SUPPORT10')
q(3,T8,'¿Cómo se coloca la bolsa de polietileno en un prematuro de 27 semanas?',
 ['De inmediato, sin secar el cuerpo, y se seca solo la cabeza','Después de secarlo por completo y retirar la vérnix','Al ingresar a la UCIN, una vez que se estabilizó','Cubriendo también la cara para evitar la evaporación'],
 'La bolsa se coloca al nacer sin secar el cuerpo (el agua dentro disminuye la evaporación); la cabeza se seca y se cubre con gorro.','MCCALL18')
b('Un prematuro con bolsa de plástico, colchón exotérmico y cuna radiante llega a 38.3 °C. ¿Qué enseña este caso?',
 ['Que se debe vigilar la temperatura por riesgo de hipertermia','Que siempre se deben usar las tres medidas juntas','Que la hipertermia es inofensiva en el prematuro','Que la cuna radiante no calienta'],
 'La combinación de medidas puede causar hipertermia; se vigila la temperatura y se ajustan las fuentes de calor.')
q(3,T8,'Prematuro de 29 semanas en CPAP con FiO₂ 0.40; a los 10 minutos su SpO₂ es 88 %. ¿Qué es lo correcto?',
 ['Continuar: está dentro de la meta de 85–95 %','Aumentar la FiO₂ a 1.0 de inmediato','Intubar porque la SpO₂ es menor de 95 %','Suspender el oxígeno porque está saturado'],
 'A los 10 minutos la meta es 85–95 %; con 88 % no se requiere cambio inmediato, solo vigilancia y ajuste gradual.','NRP9')
b('Prematuro de 30 semanas en CPAP de 6 cm H₂O presenta apnea con FC de 80/min. ¿Qué se hace?',
 ['Iniciar ventilación','Subir el CPAP a 12 cm H₂O','Dar cafeína y esperar','Aumentar solo el oxígeno'],
 'La apnea con bradicardia requiere ventilación; el CPAP solo apoya la respiración espontánea.')
q(3,T8,'A 25-week infant is about to be born. Which thermal measures are recommended?',
 ['Plastic wrap without drying, hat, radiant warmer and thermal mattress','Vigorous drying with warm towels, without any plastic wrap','Immediate warm bath to stimulate breathing and remove vernix','Delaying all thermal measures until NICU admission'],
 'For infants under 32 weeks, a polyethylene wrap without drying, a hat, a radiant warmer, a thermal mattress and a warm delivery room reduce hypothermia.','MCCALL18',en=1,tt='Resuscitation of the preterm infant')
b('Why is umbilical cord milking avoided in a 25-week infant?',
 ['It increased severe intraventricular hemorrhage','It causes polycythemia in all preterm infants','It delays the Apgar score assessment','It reduces the effect of antenatal steroids'],
 'In the PREMOD2 trial, cord milking in infants of 23–27 weeks was associated with more severe intraventricular hemorrhage; it is considered harmful under 28 weeks.')
q(4,T8,'Prematuro de 24 semanas con plan de reanimación activa tras consejería. ¿Qué conjunto de medidas es el correcto?',
 ['Bolsa plástica, PIP 20, PEEP 5, O₂ ≥30 % y metas de SpO₂','Secado vigoroso, PIP 30, O₂ 100 % e insuflación sostenida','Ordeñamiento del cordón, O₂ 21 % y CPAP de 12 cm H₂O','Pinzamiento inmediato, baño tibio y ventilación a 80/min'],
 'Se previene la hipotermia, se ventila con presiones bajas y PEEP, se inicia con ≥30 % de oxígeno titulando con oximetría, y se evitan el ordeñamiento y las insuflaciones sostenidas.','AHA25')
b('¿Qué combinación de prácticas en un prematuro de 26 semanas es potencialmente dañina?',
 ['Oxígeno al 100 % sostenido, PIP de 35 e insuflación sostenida','CPAP de 6 cm H₂O con FiO₂ 0.30 titulada por oximetría','Bolsa de plástico, gorro y colchón térmico al nacer','Pieza en T con PIP de 20 y PEEP de 5 cm H₂O'],
 'La hiperoxia, las presiones altas y las insuflaciones sostenidas aumentan el daño pulmonar y la mortalidad en el prematuro extremo.')
q(4,T8,'Prematuro de 32 semanas que nace no vigoroso y apneico tras estimularlo. ¿Qué manejo del cordón puede ser razonable sin retrasar la ventilación?',
 ['Ordeñar el cordón intacto si no es posible diferirlo','Pinzamiento diferido de 3 minutos sin ventilar','Ordeñar el segmento de cordón ya cortado','Ningún manejo: el cordón no influye'],
 'Entre las 28+0 y 36+6 semanas, si el pinzamiento diferido no es factible, el ordeñamiento del cordón intacto puede ser razonable; la prioridad sigue siendo ventilar.','AHA25')
b('Prematuro de 24 semanas que nace no vigoroso. ¿Qué manejo del cordón es el adecuado?',
 ['Pinzar sin ordeñar y reanimar de inmediato','Ordeñar el cordón intacto 4 veces','Pinzamiento diferido de 60 s sin ventilar','Ordeñar el cordón cortado antes de pinzar'],
 'En menores de 28 semanas el ordeñamiento está contraindicado; si el bebé necesita reanimación inmediata no se difiere el pinzamiento.')

x(1,T8,'¿En qué recién nacidos se usa la envoltura de polietileno al nacer?',
 ['Menores de 32 semanas','Solo en los de término','Solo en los mayores de 2500 g','En los que nacen por cesárea'],
 'Es una medida eficaz contra la hipotermia en los prematuros menores de 32 semanas.','MCCALL18')
x(1,T8,'¿Por qué el prematuro pierde calor con facilidad?',
 ['Piel delgada, poca grasa y gran superficie corporal','Porque produce demasiado calor y lo elimina','Porque su metabolismo es mayor que el del adulto','Porque no tiene glándulas sudoríparas'],
 'La relación superficie/peso alta, la piel inmadura y la escasa grasa parda favorecen la pérdida de calor.','NRP9')
x(1,T8,'¿Por qué es útil la PEEP en el prematuro?',
 ['Evita el colapso alveolar por déficit de surfactante','Aumenta la frecuencia cardiaca directamente','Previene la hipoglucemia','Disminuye la necesidad de surfactante a cero'],
 'La PEEP ayuda a establecer y mantener la capacidad residual funcional en pulmones con poco surfactante.','NRP9')
x(2,T8,'¿Qué medida adicional ayuda a mantener la temperatura del prematuro durante la ventilación?',
 ['Gases calentados y humidificados','Oxígeno seco a temperatura ambiente','Aire frío para reducir el consumo','Ventilación sin PEEP'],
 'Los gases calentados y humidificados reducen la pérdida de calor por la vía aérea.','NRP9')
x(3,T8,'¿Qué mostró el ensayo SUPPORT al comparar CPAP temprano con surfactante en prematuros de 24–27 semanas?',
 ['Resultados similares con menos intubación y esteroides en el grupo CPAP','Mayor mortalidad en el grupo de CPAP temprano sin surfactante','Más displasia broncopulmonar en el grupo de CPAP temprano','Ninguna diferencia en la necesidad de intubación entre grupos'],
 'El CPAP temprano fue una alternativa razonable a la intubación con surfactante, con menos necesidad de intubación y de esteroides posnatales.','SUPPORT10')
x(4,T8,'Prematuro de 27 semanas en CPAP de 6 cm H₂O con FiO₂ 0.30; a los 5 minutos su SpO₂ es 70 % y la FC 140/min. ¿Qué se hace?',
 ['Aumentar la FiO₂ y revisar el sellado del CPAP','Mantener sin cambios porque la FC es normal','Bajar el CPAP para reducir la presión','Iniciar compresiones torácicas'],
 'La meta a los 5 minutos es 80–85 %; se verifica la interfaz (fuga, boca abierta) y se incrementa gradualmente la FiO₂.','NRP9')
x(4,T8,'Prematuro de 26 semanas que ingresa a la UCIN con 35.2 °C. ¿Qué es lo más importante?',
 ['Es un marcador de riesgo: revisar las medidas térmicas del equipo','Es un hallazgo normal y esperado en esa edad gestacional','Solo tiene importancia si persiste más de 24 horas','Se corrige rápidamente con un baño de agua caliente'],
 'La hipotermia al ingreso se asocia con mayor mortalidad; se usa como indicador de calidad para mejorar la cadena térmica.','MCCALL18')
x(4,T8,'Prematuro de 30 semanas vigoroso tras pinzamiento diferido, con dificultad respiratoria, al que se coloca CPAP. ¿Con qué oxígeno se inicia?',
 ['30 % o más, titulando con la oximetría','21 % sin aumentarlo en ningún caso','100 % durante los primeros 10 minutos','50 % fijo sin titular hasta la UCIN'],
 'En menores de 32 semanas se inicia con ≥30 % y se ajusta según las metas de SpO₂.','AHA25')
