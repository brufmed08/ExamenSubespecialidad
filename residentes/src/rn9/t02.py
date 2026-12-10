# ======================= T3 · Frecuencia cardiaca, oximetría y oxígeno =======================
q(1,T3,'¿Dónde debe colocarse el sensor del oxímetro de pulso durante la reanimación?',
 ['En la mano o muñeca derecha (preductal)','En el pie izquierdo (posductal)','En el lóbulo de la oreja derecha','En cualquier extremidad disponible'],
 'La SpO₂ preductal refleja la oxigenación de la sangre que llega al cerebro y al corazón; las tablas de metas se basan en ella.','AHA25')
b('¿Qué método da la frecuencia cardiaca más rápida y precisa durante la reanimación?',
 ['El ECG de 3 derivaciones','La palpación del pulso umbilical','La auscultación de 6 segundos','La oximetría de pulso'],
 'El ECG es útil para una medición rápida y precisa; la auscultación y la oximetría son alternativas cuando no se dispone de él.')
q(1,T3,'¿Cuál es la meta de SpO₂ preductal a los 5 minutos de vida?',
 ['80–85 %','65–70 %','90–95 %','Más de 98 %'],
 'La tabla de metas: 2 min 65–70 %, 3 min 70–75 %, 4 min 75–80 %, 5 min 80–85 % y 10 min 85–95 %.','NRP9')
b('¿Cuál es la meta de SpO₂ preductal a los 10 minutos de vida?',
 ['85–95 %','70–75 %','75–80 %','100 %'],
 'A los 10 minutos la meta es 85–95 %; valores mayores con oxígeno suplementario indican que debe reducirse la FiO₂.')
q(2,T3,'En la 9.ª edición del PRN, la tabla de metas de SpO₂ comienza en:',
 ['El minuto 2, con 65–70 %','El minuto 1, con 60–65 %','El minuto 5, con 80–85 %','El minuto 3, con 70–75 %'],
 'Se eliminó la fila del primer minuto; la tabla inicia a los 2 minutos con 65–70 % y el resto de las metas no cambió.','CPS26')
b('¿Cuál es la meta de SpO₂ preductal a los 3 minutos de vida?',
 ['70–75 %','80–85 %','60–65 %','85–95 %'],
 'La saturación aumenta gradualmente durante la transición; a los 3 minutos la meta es 70–75 %.')
q(2,T3,'¿Con qué concentración de oxígeno se inicia la ventilación en un recién nacido de 35 semanas o más?',
 ['21 %','30 %','60 %','100 %'],
 'En ≥35 semanas se inicia con aire ambiente y se ajusta según las metas de SpO₂; el oxígeno al 100 % de inicio se asocia con más mortalidad.','AHA25')
b('¿Con qué concentración de oxígeno se inicia en un recién nacido de 32 a 34+6 semanas?',
 ['21–30 %','100 %','50–60 %','Solo aire, nunca más'],
 'La 9.ª edición separó este grupo: se inicia con 21–30 % y se titula según la oximetría.')
q(2,T3,'¿Con qué concentración de oxígeno se inicia la reanimación de un prematuro menor de 32 semanas según las guías 2025?',
 ['30 % o más (hasta 100 %)','21 % exactamente','Menos de 21 %','Siempre 100 % por 10 minutos'],
 'Para menores de 32 semanas las guías 2025 sugieren iniciar con 30–100 % (la 9.ª edición del PRN indica ≥30 %), titulando después según la SpO₂.','AHA25')
q(3,T3,'Al auscultar durante 6 segundos se cuentan 8 latidos. ¿Cuál es la frecuencia cardiaca estimada?',
 ['80 por minuto','48 por minuto','160 por minuto','8 por minuto'],
 'Se multiplica el número de latidos en 6 segundos por 10: 8 × 10 = 80/min.','NRP9')
b('Durante 6 segundos se cuentan 12 latidos en la base del cordón. ¿Cuál es la frecuencia estimada?',
 ['120 por minuto','72 por minuto','60 por minuto','240 por minuto'],
 'Latidos en 6 s × 10 = 120/min. La palpación del cordón puede subestimar la frecuencia; ante duda se ausculta o se usa ECG.')
q(3,T3,'¿Por qué se prefiere el ECG a la oximetría para la frecuencia cardiaca cuando se ventila?',
 ['El oxímetro tarda y falla con mala perfusión','El oxímetro sobrestima siempre la frecuencia','El ECG mide la saturación con más exactitud','El oxímetro solo funciona en prematuros'],
 'El oxímetro puede tardar en dar lectura y subestimar la frecuencia con baja perfusión; el ECG da una lectura inmediata y confiable.','AHA25')
b('Durante las compresiones torácicas, ¿cómo debe vigilarse la frecuencia cardiaca según las guías 2025?',
 ['Con ECG','Con auscultación intermitente','Solo con oximetría','Palpando el pulso femoral'],
 'El uso del ECG durante las compresiones es una recomendación clase 1: permite verificar la frecuencia sin interrupciones prolongadas.')
q(3,T3,'RN de 39 semanas ventilado de forma eficaz con aire; a los 4 minutos la SpO₂ preductal es 62 % y la FC 130/min. ¿Qué se hace?',
 ['Aumentar la FiO₂ de forma gradual hacia la meta','Mantener 21 % porque la FC es normal','Subir de inmediato a 100 % por 10 minutos','Iniciar compresiones torácicas'],
 'La meta a los 4 minutos es 75–80 %; con ventilación eficaz se incrementa el oxígeno de forma gradual hasta alcanzar la meta.','NRP9')
b('Prematuro a los 6 minutos con SpO₂ de 97 % recibiendo oxígeno al 60 %. ¿Qué es lo correcto?',
 ['Disminuir la FiO₂ para evitar hiperoxia','Mantener el 60 % hasta los 10 minutos','Aumentar al 100 % por seguridad','Suspender la oximetría'],
 'Una SpO₂ por encima de la meta con oxígeno suplementario indica hiperoxia; el oxígeno se reduce gradualmente.')
q(4,T3,'Durante la reanimación el ECG muestra 90 complejos/min, pero no se ausculta frecuencia, no hay pulso y el oxímetro no detecta señal. ¿Qué indica y qué se hace?',
 ['Actividad eléctrica sin pulso: continuar compresiones','Taquicardia normal: suspender la reanimación','Falla del ECG: retirar los electrodos','Buen gasto cardiaco: iniciar destete del oxígeno'],
 'El ECG puede registrar actividad eléctrica sin gasto cardiaco efectivo; si no hay latido audible ni perfusión, la reanimación debe continuar.','NRP9')
b('Tras compresiones y adrenalina, la FC sube a 130/min y la SpO₂ a 99 % con oxígeno al 100 %. ¿Qué se hace con el oxígeno?',
 ['Reducirlo guiándose por la oximetría','Mantener 100 % por una hora','Retirarlo por completo de inmediato','Aumentar la presión de ventilación'],
 'El oxígeno al 100 % puede ser razonable durante las compresiones, pero al recuperar la frecuencia se titula según la SpO₂ para evitar hiperoxia.')
q(4,T3,'A 27-week infant on CPAP with 30 % oxygen has a preductal SpO₂ of 72 % at 3 minutes and a heart rate of 150/min. What is the best action?',
 ['Continue: saturation is within the 3-minute target','Increase oxygen to 100 % immediately to be safe','Start positive pressure ventilation with a mask','Intubate and give surfactant in the delivery room'],
 'The target at 3 minutes is 70–75 %; with an adequate heart rate no change is needed, and oxygen is titrated as the target rises.','NRP9',en=1,tt='Heart rate, oximetry and oxygen')
b('A 26-week infant has an SpO₂ of 92 % at 5 minutes while receiving 60 % oxygen. What should be done?',
 ['Wean the oxygen toward the 80–85 % target','Keep 60 % oxygen until 10 minutes of life','Increase oxygen to 100 % to protect the brain','Remove the pulse oximeter and use skin color'],
 'At 5 minutes the target is 80–85 %; preterm infants are especially vulnerable to hyperoxia, so oxygen is weaned gradually.')

x(1,T3,'¿Qué frecuencia cardiaca es esperable en un recién nacido sano al nacer?',
 ['Más de 100 por minuto','Menos de 60 por minuto','Entre 60 y 80 por minuto','Más de 250 por minuto'],
 'La frecuencia normal del recién nacido es de 110–160/min; menos de 100 indica necesidad de ventilación.','NRP9')
x(1,T3,'¿Por qué se usan las cifras de SpO₂ preductales y no las posductales?',
 ['Reflejan la sangre que irriga cerebro y corazón','Son siempre más bajas y más seguras','Son más fáciles de medir en el pie','Porque el conducto arterioso ya está cerrado'],
 'La mano derecha recibe sangre antes del conducto arterioso, que puede tener cortocircuito de derecha a izquierda en la transición.','NRP9')
x(1,T3,'¿Cuánto puede tardar el oxímetro en dar una lectura confiable al colocarlo?',
 ['1–2 minutos','Menos de 1 segundo','10 minutos','30 minutos'],
 'Colocar primero el sensor en el bebé y después conectarlo al cable acelera la lectura; aun así puede tardar 1–2 minutos.','NRP9')
x(2,T3,'¿Es confiable el color de la piel para valorar la oxigenación al nacer?',
 ['No: se debe medir la SpO₂ con oximetría','Sí: la cianosis central es exacta','Sí: si el bebé está rosado la SpO₂ es >95 %','Solo en los prematuros'],
 'La percepción del color es imprecisa; la oximetría guía el uso de oxígeno.','NRP9')
x(3,T3,'¿Qué se ha observado en recién nacidos de término reanimados con oxígeno al 100 % comparados con aire ambiente?',
 ['Mayor mortalidad','Menor mortalidad','Menos días de hospitalización','Menos encefalopatía'],
 'Los metaanálisis mostraron más mortalidad con 100 %; por eso en ≥35 semanas se inicia con 21 %.','AZIZ20')
x(4,T3,'¿Por qué se sugiere iniciar con al menos 30 % de oxígeno en menores de 32 semanas?',
 ['Hubo señales de daño con 21 % en los más inmaduros','El 21 % causa hiperoxia grave en el prematuro','Así se previene la hipotermia en la sala de partos','El oxímetro no funciona bien cuando se usa aire'],
 'En análisis de ensayos como TORPIDO, iniciar con 21 % en los más inmaduros se asoció con más mortalidad y dificultad para alcanzar las metas; las guías sugieren 30–100 % y titular.','OEI17')
x(4,T3,'RN de 2 horas con dificultad respiratoria: SpO₂ en mano derecha 95 % y en pie 80 %. ¿Qué sugiere la diferencia?',
 ['Cortocircuito ductal de derecha a izquierda por hipertensión pulmonar','Error de colocación de los sensores en ambos sitios de medición','Hallazgo normal de la transición circulatoria a las 2 horas','Coartación aórtica con cortocircuito de izquierda a derecha'],
 'Una SpO₂ posductal menor que la preductal indica cortocircuito de derecha a izquierda por el conducto arterioso, típico de la hipertensión pulmonar persistente.','NRP9')
x(4,T3,'RN de término con ventilación eficaz (tórax se mueve, FC 140) pero SpO₂ de 50 % a los 5 minutos con oxígeno al 100 %. ¿Qué se debe sospechar y hacer?',
 ['Cardiopatía cianógena o hipertensión pulmonar; estudiar y valorar PGE₁','Falla de ventilación pese a la FC normal; iniciar compresiones','Hipotermia grave; aumentar la temperatura de la cuna radiante','Hipoglucemia por la reanimación; administrar glucosa IV'],
 'La hipoxemia refractaria con ventilación eficaz sugiere cardiopatía cianógena o hipertensión pulmonar: SpO₂ pre y posductal, radiografía, ecocardiograma y prostaglandina si se sospecha lesión ductodependiente.','NRP9')

# ======================= T4 · Ventilación: indicaciones, presiones y dispositivos =======================
q(1,T4,'¿Cuándo está indicada la ventilación asistida en el recién nacido?',
 ['Apnea, jadeo o FC <100 pese a pasos iniciales','Cianosis periférica con FC de 140 por minuto','Llanto débil con buena respiración espontánea','Líquido meconial en un bebé vigoroso'],
 'La ventilación es la intervención más importante; se inicia ante apnea, respiración jadeante o FC menor de 100 pese a los pasos iniciales.','AHA25')
b('¿Dentro de qué tiempo debe iniciarse la ventilación en el bebé apneico?',
 ['En los primeros 60 segundos','A los 5 minutos','A los 10 minutos','Después del Apgar de 5 minutos'],
 'Iniciar la ventilación dentro del primer minuto reduce el riesgo de muerte o morbilidad; cada demora empeora el pronóstico.')
q(1,T4,'¿Qué frecuencia de ventilación recomienda la 9.ª edición del PRN?',
 ['30–60 por minuto','10–20 por minuto','80–100 por minuto','120 por minuto'],
 'La 9.ª edición amplió el rango de 40–60 a 30–60 ventilaciones por minuto.','CPS26')
b('Según las guías 2025, ¿qué tiempo inspiratorio es razonable en la ventilación inicial?',
 ['0.5–1 segundo','Más de 5 segundos','0.1 segundos','3 segundos'],
 'Un tiempo de inflación de 0.5–1 s es razonable; las insuflaciones sostenidas de más de 5 s no se recomiendan en los muy prematuros.')
q(2,T4,'¿Cuál es el indicador más importante de que la ventilación es eficaz?',
 ['El aumento de la frecuencia cardiaca','El cambio de color de la piel','El llanto inmediato','La SpO₂ de 100 % al minuto'],
 'El aumento de la FC es el mejor indicador; si no sube, se valora el movimiento del tórax y se hacen pasos correctivos.','AHA25')
b('La FC no aumenta tras iniciar la ventilación. ¿Qué se evalúa a continuación?',
 ['Si el tórax se mueve con cada ventilación','La glucemia capilar en ese momento','El Apgar del primer minuto de vida','La temperatura rectal del bebé'],
 'Si el tórax no se mueve la ventilación no es eficaz: se aplican los pasos correctivos hasta lograr movimiento torácico.')
q(2,T4,'Según la 9.ª edición del PRN, ¿con qué presión inspiratoria se inicia la ventilación en un RN de 32 semanas o más?',
 ['25 cm H₂O','15 cm H₂O','40 cm H₂O','50 cm H₂O'],
 'La 9.ª edición aumentó la presión inicial a 25 cm H₂O en ≥32 semanas (20 cm H₂O en menores de 32); las guías 2025 consideran razonable 20–30 cm H₂O.','CPS26')
b('¿Qué PEEP inicial recomienda el PRN cuando el dispositivo la permite?',
 ['5 cm H₂O','0 cm H₂O','12 cm H₂O','20 cm H₂O'],
 'La PEEP de 5 cm H₂O ayuda a establecer y mantener la capacidad residual funcional.')
q(2,T4,'¿Qué dispositivo de ventilación es preferible, sobre todo en prematuros, según las guías 2025?',
 ['Reanimador con pieza en T','Bolsa autoinflable sin válvula','Bolsa de anestesia sin manómetro','Ventilación boca a boca'],
 'La pieza en T da presiones inspiratorias y PEEP constantes; puede ser benéfica frente a la bolsa autoinflable, especialmente en prematuros.','AHA25')
b('¿Qué requiere una bolsa inflada por flujo para funcionar?',
 ['Fuente de gas y buen sellado de la mascarilla','Nada, porque se infla sola con el aire','Una batería eléctrica cargada','Un reservorio de oxígeno en todo momento'],
 'La bolsa inflada por flujo solo se llena con gas comprimido y con la mascarilla sellada; permite PEEP y oxígeno a flujo libre.')
q(3,T4,'¿Qué características debe tener la mascarilla facial adecuada?',
 ['Cubre mentón, boca y nariz sin tocar los ojos','Cubre solo la boca para no tapar la nariz','Cubre toda la cara incluidos los ojos','Cubre nariz y ojos sin cubrir el mentón'],
 'Una mascarilla del tamaño correcto sella sobre mentón, boca y nariz; si cubre los ojos es muy grande y puede lesionarlos.','NRP9')
b('¿Cuál es la técnica básica para sellar la mascarilla con una mano?',
 ['Pulgar e índice en «C» y los demás dedos en la mandíbula','Presionar con fuerza la mascarilla contra la cara','Sostenerla solo de la conexión','Sujetarla del cuello del bebé'],
 'Se sella el borde con pulgar e índice mientras los otros dedos elevan la mandíbula hacia la mascarilla, sin presionar los tejidos blandos del cuello.')
q(3,T4,'Según la 9.ª edición, ¿cuándo se evalúa la FC después de iniciar la ventilación?',
 ['A los 15–30 segundos','A los 2 segundos','A los 3 minutos','Solo al minuto 5'],
 'La 9.ª edición amplió el intervalo a 15–30 segundos para permitir establecer una inflación eficaz antes de decidir pasos correctivos.','CPS26')
b('Tras 30 segundos de ventilación que mueve el tórax, la FC es de 80/min y aumenta. ¿Qué se hace?',
 ['Continuar la ventilación eficaz','Iniciar compresiones torácicas','Suspender la ventilación','Administrar adrenalina'],
 'Con FC ≥60 y en ascenso la ventilación eficaz es la prioridad; las compresiones se indican solo si la FC es <60 tras 30 s de ventilación eficaz.')
q(3,T4,'¿Por qué deben evitarse las presiones inspiratorias excesivas?',
 ['Causan volúmenes altos, neumotórax y daño pulmonar','Disminuyen la temperatura corporal del bebé','Producen hipoglucemia por mayor consumo','Aumentan el sangrado del muñón umbilical'],
 'Las guías 2025 consideran dañinas las presiones excesivas por el riesgo de volutrauma; se usa la menor presión que mueve el tórax y sube la FC.','AHA25')
b('Tras varios minutos de ventilación con mascarilla el abdomen está distendido. ¿Qué se hace?',
 ['Colocar una sonda orogástrica para descomprimir','Aumentar la presión para vencer la distensión','Suspender la ventilación','Comprimir el abdomen con la mano'],
 'El aire en el estómago eleva el diafragma y dificulta la ventilación; una sonda orogástrica lo descomprime.')
q(4,T4,'RN de 39 semanas apneico; se inicia ventilación con mascarilla. A los 30 segundos la FC es 50/min y el tórax no se mueve. ¿Qué se hace?',
 ['Pasos correctivos hasta lograr movimiento torácico','Iniciar compresiones torácicas de inmediato','Dar adrenalina por vía endotraqueal ya','Continuar igual durante otros 2 minutos'],
 'Sin movimiento torácico la ventilación no es eficaz: se corrige (mascarilla, posición, aspiración, boca abierta, presión, vía aérea alternativa) antes de pensar en compresiones.','NRP9')
b('Mismo RN: tras pasos correctivos, 30 segundos de ventilación que mueve el tórax y FC de 50/min. ¿Qué sigue?',
 ['Vía aérea alternativa y compresiones con O₂ al 100 %','Seguir solo con ventilación por mascarilla','Adrenalina antes de las compresiones','Suspender la reanimación'],
 'Si la FC sigue <60 tras 30 s de ventilación eficaz se asegura la vía aérea (preferentemente intubación) y se inician compresiones coordinadas con oxígeno al 100 %.')
q(4,T4,'A term newborn receives effective mask ventilation; at 90 seconds the heart rate is 110/min and rising, but there is no spontaneous breathing. What is next?',
 ['Continue ventilation until breathing is effective','Stop ventilation because the heart rate is normal','Start chest compressions','Give epinephrine through the umbilical vein'],
 'Ventilation continues until the heart rate is consistently above 100/min and the infant breathes effectively; then it is weaned.','NRP9',en=1,tt='Ventilation')
b('When can assisted ventilation be discontinued in a newborn?',
 ['When HR stays >100/min with sustained breathing','As soon as the heart rate reaches 60/min','After exactly 2 minutes of ventilation in all cases','When the 1-minute Apgar score is 5 or more'],
 'Ventilation is gradually reduced when the heart rate is consistently above 100/min and spontaneous breathing is sustained; CPAP or oxygen may follow if needed.')

x(1,T4,'¿Cómo se elige la mascarilla para ventilar a un recién nacido?',
 ['Por tamaño anatómico adecuado al bebé','Siempre la más grande disponible','Siempre la de adulto pequeño','Por el color de la mascarilla'],
 'Una mascarilla del tamaño correcto sella bien; se tienen tamaños para término y prematuros.','NRP9')
x(1,T4,'¿Qué término usa la 9.ª edición en lugar de «ventilación con presión positiva»?',
 ['Ventilación','Insuflación sostenida','Respiración asistida manual','Reanimación pulmonar'],
 'La 9.ª edición y las guías 2025 cambiaron la terminología a «ventilación».','AHA25')
x(1,T4,'¿Qué flujo de gas suele usarse en un reanimador con pieza en T?',
 ['Alrededor de 10 L/min','Alrededor de 1 L/min','Alrededor de 50 L/min','No requiere flujo'],
 'La pieza en T requiere un flujo de gas (generalmente 5–15 L/min, típicamente 10) para generar la presión fijada.','NRP9')
x(2,T4,'¿Qué necesita una bolsa autoinflable para dar oxígeno a concentración alta?',
 ['Un reservorio de oxígeno','Un flujo mayor de 50 L/min','Una válvula de liberación cerrada','Nada adicional'],
 'Sin reservorio la bolsa mezcla aire ambiente y la concentración de oxígeno es menor de la deseada.','NRP9')
x(3,T4,'Según las guías 2025, ¿qué tan bien establecida está la utilidad del CPAP en la sala de partos para RN de término y prematuros tardíos?',
 ['Poco establecida','Es obligatoria en todos ellos','Es dañina en todos','Es superior a la ventilación en apnea'],
 'El CPAP tiene beneficio demostrado en prematuros con respiración espontánea; en ≥34 semanas su utilidad no está bien establecida.','AHA25')
x(4,T4,'Durante la ventilación con mascarilla la FC sube a 120/min, pero el tórax apenas se mueve y hay fuga alrededor de la mascarilla. ¿Qué conviene hacer?',
 ['Reaplicar la mascarilla y considerar técnica con dos manos','Aumentar la presión inspiratoria a 60 cm H₂O','Iniciar compresiones torácicas coordinadas','Suspender la ventilación porque la FC ya es normal'],
 'La fuga es causa frecuente de ventilación ineficaz; recolocar la mascarilla o sellar con dos manos mientras otra persona ventila mejora el sellado.','NRP9')
x(4,T4,'Prematuro de 28 semanas ventilado con 25 cm H₂O; el tórax se mueve ampliamente y la FC subió a 150/min. ¿Qué ajuste es el adecuado?',
 ['Reducir la presión a la menor que mantenga el efecto','Aumentar la presión a 35 cm H₂O para reclutar','Retirar la PEEP para disminuir el volumen','Cambiar a insuflaciones sostenidas de 15 segundos'],
 'Un movimiento torácico excesivo indica volúmenes altos; se reduce la presión al mínimo eficaz para limitar el daño pulmonar.','AHA25')
x(4,T4,'RN de término con FC de 70/min tras 30 segundos de ventilación que mueve el tórax. ¿Cuál es el siguiente paso?',
 ['Seguir ventilando y considerar vía aérea alternativa','Iniciar compresiones torácicas de inmediato','Dar adrenalina intravenosa por catéter umbilical','Suspender la ventilación y estimular al bebé'],
 'Con FC entre 60 y 99 se continúa la ventilación eficaz; si no mejora, se optimiza con pasos correctivos o vía aérea alternativa. Las compresiones son para FC <60.','NRP9')
