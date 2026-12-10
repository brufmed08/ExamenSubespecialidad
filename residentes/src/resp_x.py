# Reactivos de ampliación de Respiratorio Neonatal: solo entran en los exámenes por nivel (bajo, medio, alto y muy alto);
# el examen mixto (formas A y B) no cambia. La primera opción es siempre la correcta (el servidor baraja).
# r: fragmento del texto de una lectura del módulo que respalda el reactivo.
R1 = 'Desarrollo y fisiología pulmonar'; R2 = 'SDR y surfactante'; R3 = 'TTRN, SAM y neumonía'; R4 = 'Fugas aéreas'
R5 = 'Ventilación mecánica'; R6 = 'Gasometría y oxigenoterapia'; R7 = 'Apnea del prematuro'; R8 = 'Displasia broncopulmonar'
R9 = 'Malformaciones y vía aérea'; R10 = 'Reanimación y soporte no invasivo'
X = []
def x(l, t, s, o, e, r=None, c=0, f=None):
    d = {'l': l, 't': t, 's': s, 'o': o, 'e': e}
    if r: d['r'] = r
    if c: d['c'] = 1
    if f: d['f'] = f
    X.append(d)

# ---------- Desarrollo y fisiología pulmonar ----------
x(1,R1,'¿Qué fuerza tiende a colapsar los alveolos y es contrarrestada por el surfactante?',
 ['La tensión superficial de la interfase aire-líquido','La presión hidrostática de los capilares pulmonares','La presión oncótica del plasma','La resistencia de las vías aéreas'],
 'El surfactante reduce la tensión superficial, sobre todo al final de la espiración, y evita el colapso alveolar.','Goldsmith JP')
x(1,R1,'Un prematuro nace a las 25 semanas. ¿En qué etapa del desarrollo pulmonar se encuentra?',
 ['Canalicular tardía o sacular temprana','Embrionaria, con formación de yemas','Seudoglandular, sin bronquiolos respiratorios','Alveolar, con alveolos maduros'],
 'La etapa canalicular (16–26 semanas) forma los acinos y la barrera alveolocapilar; la sacular inicia hacia las 24–26 semanas.','Goldsmith JP')
x(2,R1,'Según la ley de Laplace, ¿qué ocurre en un alveolo pequeño con déficit de surfactante?',
 ['Necesita más presión para mantenerse abierto y tiende a colapsar','Necesita menos presión y se sobredistiende con facilidad','Su tensión superficial disminuye al reducirse el radio','No cambia porque la presión no depende del radio'],
 'P = 2T/r: a menor radio y mayor tensión superficial, mayor presión necesaria; el surfactante disminuye T conforme el alveolo se hace pequeño.','Goldsmith JP')
x(2,R1,'¿Qué efecto tienen los esteroides prenatales sobre el pulmón fetal?',
 ['Aceleran la maduración estructural y la síntesis de surfactante','Aumentan el número de vías aéreas de conducción','Frenan la reabsorción del líquido pulmonar al nacer','Disminuyen la vascularización pulmonar'],
 'Adelgazan el mesénquima, aumentan la síntesis de surfactante y favorecen la reabsorción del líquido pulmonar.','McGoldrick E')
x(3,R1,'¿Por qué el recién nacido se fatiga con facilidad cuando aumenta el trabajo respiratorio?',
 ['Tórax muy distensible y diafragma poco resistente a la fatiga','Pulmones con distensibilidad mayor que la del adulto','Vías aéreas de mayor calibre relativo que en el adulto','Frecuencia respiratoria basal más baja que la del adulto'],
 'La pared torácica blanda se retrae con el esfuerzo y el diafragma tiene menos fibras tipo I; por eso aparecen retracciones y agotamiento.','Goldsmith JP')
x(4,R1,'Feto con ruptura de membranas a las 18 semanas y oligohidramnios persistente. ¿Qué complicación respiratoria es la más grave al nacer?',
 ['Hipoplasia pulmonar','Taquipnea transitoria','Enfermedad de membrana hialina leve','Aspiración de meconio'],
 'Sin líquido amniótico ni movimientos respiratorios fetales en la etapa canalicular, el pulmón no se distiende y queda hipoplásico, con neumotórax e hipertensión pulmonar.','Goldsmith JP')
x(4,R1,'¿Qué efecto tiene la sobredistensión pulmonar sobre la circulación pulmonar del recién nacido?',
 ['Comprime los capilares alveolares y eleva la resistencia pulmonar','Disminuye la resistencia vascular pulmonar de forma lineal','Aumenta el retorno venoso y el gasto del VD','No modifica la resistencia vascular pulmonar'],
 'La resistencia vascular pulmonar es mínima cerca de la capacidad residual funcional; aumenta con el colapso y también con la sobredistensión.','Goldsmith JP')
x(4,R1,'¿Cómo responde a la hipoxia la ventilación del recién nacido prematuro?',
 ['Aumento breve de la ventilación seguido de depresión respiratoria','Hiperventilación sostenida mientras dura la hipoxia','Ningún cambio porque los quimiorreceptores no funcionan','Apnea inmediata sin aumento inicial de la ventilación'],
 'La respuesta bifásica a la hipoxia, propia del neonato, contribuye a la apnea del prematuro; por eso se evitan la hipoxemia y la hiperoxia.','Goldsmith JP')

# ---------- SDR y surfactante ----------
x(1,R2,'¿Qué grupo de recién nacidos tiene mayor riesgo de síndrome de dificultad respiratoria por déficit de surfactante?',
 ['Los prematuros, más cuanto menor es la edad gestacional','Los recién nacidos postérmino con meconio','Los nacidos por parto vaginal a término','Los recién nacidos grandes para la edad gestacional'],
 'La incidencia es inversamente proporcional a la edad gestacional; también aumenta en hijos de madre diabética y en la cesárea sin trabajo de parto.','Sweet DG')
x(1,R2,'¿Cuál es el objetivo principal de la CPAP en el prematuro con síndrome de dificultad respiratoria?',
 ['Mantener la capacidad residual funcional y evitar el colapso alveolar','Eliminar el CO₂ mediante ventilaciones mandatorias','Administrar oxígeno al 100 % de forma segura','Sustituir la necesidad de surfactante en todos los casos'],
 'La presión positiva continua estabiliza los alveolos al final de la espiración y reduce el trabajo respiratorio.','Sweet DG')
x(2,R2,'¿Qué demostraron los ensayos de CPAP desde la sala de partos frente a la intubación profiláctica con surfactante en prematuros?',
 ['Menos muerte o displasia broncopulmonar con la CPAP','Mayor mortalidad con la CPAP temprana','Más hemorragia intraventricular con la CPAP','Ninguna diferencia en ningún desenlace'],
 'El soporte no invasivo inicial, con surfactante selectivo, reduce el desenlace combinado de muerte o DBP.','Sweet DG')
x(2,R2,'Durante la administración de surfactante, el prematuro presenta bradicardia y desaturación. ¿Qué lo explica con más frecuencia?',
 ['Obstrucción transitoria de la vía aérea por el bolo','Neumotórax a tensión inmediato en todos los casos','Reacción alérgica a las proteínas del surfactante','Hipoglucemia inducida por el medicamento'],
 'Se pausa la administración y se apoya la ventilación hasta que se distribuye el surfactante; luego la oxigenación mejora con rapidez.','Abdel-Latif ME')
x(3,R2,'Según el Consenso Europeo de SDR (2022), ¿qué esquema de surfactante se asocia con menos dosis repetidas y mejor supervivencia?',
 ['Poractant alfa a 200 mg/kg como dosis inicial','Poractant alfa a 100 mg/kg como dosis inicial','Beractant a 50 mg/kg cada 6 horas','Surfactante sintético sin proteínas'],
 'La dosis inicial de 200 mg/kg de poractant alfa se asocia con menos redosificación y mejor supervivencia que 100 mg/kg.','Sweet DG')
x(4,R2,'Además del déficit de surfactante del prematuro, ¿en qué cuadros del recién nacido de término puede ser útil el surfactante?',
 ['Aspiración de meconio, neumonía y hemorragia pulmonar','Taquipnea transitoria leve y atresia de coanas','Hernia diafragmática de rutina y quilotórax','Cardiopatías cianógenas y apnea central'],
 'En estas enfermedades el surfactante se inactiva o se consume; su uso mejora la oxigenación en casos seleccionados.',['Natarajan CK','Goldsmith JP'])
x(4,R2,'Embarazada de 29 semanas que recibió esteroides prenatales hace 16 días y ahora tiene amenaza de parto pretérmino inminente. ¿Qué se recomienda?',
 ['Un solo ciclo de rescate si el parto se espera en 7 días','Ciclos semanales repetidos hasta el nacimiento','Ningún esteroide adicional en ningún caso','Duplicar la dosis de betametasona del primer ciclo'],
 'Un ciclo de rescate es razonable si pasaron más de 1–2 semanas del primero y persiste el riesgo antes de las 34 semanas; los ciclos repetidos múltiples no se recomiendan.','Sweet DG')
x(4,R2,'En el edema o la hemorragia pulmonar, ¿por qué disminuye la eficacia del surfactante?',
 ['Las proteínas plasmáticas del alveolo inhiben su función','El surfactante se elimina por vía renal más rápido','La hipercapnia desnaturaliza los fosfolípidos','El surfactante solo actúa en alveolos sin líquido'],
 'Proteínas como el fibrinógeno y la albúmina inactivan el surfactante; por eso a veces se requieren dosis repetidas.','Goldsmith JP')

# ---------- TTRN, SAM y neumonía ----------
x(1,R3,'¿Qué tratamiento ha demostrado acortar la taquipnea transitoria del recién nacido?',
 ['Ninguno: el manejo es de soporte','Furosemida oral por 3 días','Salbutamol nebulizado de rutina','Antibióticos por 7 días'],
 'La TTRN se resuelve en 24–72 horas; se da oxígeno o CPAP según la necesidad y se vigila la alimentación.','Goldsmith JP')
x(1,R3,'¿En qué recién nacidos es más frecuente el síndrome de aspiración de meconio?',
 ['De término o postérmino, sobre todo con 41 semanas o más','Prematuros extremos de menos de 28 semanas','Prematuros tardíos nacidos por cesárea electiva','Recién nacidos de madres con diabetes gestacional'],
 'El paso de meconio aumenta con la madurez y el estrés fetal; es raro antes de las 34 semanas.','Weiner GM')
x(2,R3,'Recién nacido de término con taquipnea desde el nacimiento. ¿Qué dato orienta a neumonía más que a taquipnea transitoria?',
 ['Factores de riesgo de sepsis y empeoramiento clínico','Nacimiento por cesárea electiva sin trabajo de parto','Mejoría progresiva en las primeras 24 horas','Líquido en las cisuras en la radiografía'],
 'La TTRN mejora con las horas; el deterioro, la inestabilidad o los factores de riesgo de sepsis obligan a cultivos y antibióticos.','Puopolo KM')
x(2,R3,'¿Qué complicación vascular pulmonar acompaña con frecuencia al síndrome de aspiración de meconio grave?',
 ['Hipertensión pulmonar persistente','Embolia pulmonar por trombos','Malformación arteriovenosa pulmonar','Estenosis de las venas pulmonares'],
 'La hipoxia, la acidosis y la inflamación mantienen elevada la resistencia pulmonar, con cortocircuitos de derecha a izquierda.','Goldsmith JP')
x(3,R3,'Recién nacido de 37 semanas con dificultad respiratoria inicial que mejora; hemocultivo negativo a las 36 horas y buen estado. ¿Qué se hace con los antibióticos empíricos?',
 ['Suspenderlos a las 36–48 horas','Completar 7 días por seguridad','Completar 10 días por la dificultad respiratoria','Cambiarlos a vía oral por 5 días'],
 'Si el cultivo es negativo y el niño está bien, los antibióticos se suspenden; los cursos prolongados sin indicación aumentan el riesgo de complicaciones.','Puopolo KM')
x(4,R3,'Recién nacido de 37 semanas por cesárea electiva con taquipnea transitoria que, en CPAP con FiO₂ creciente, desarrolla hipoxemia desproporcionada y diferencia pre y posductal. ¿Qué ocurre?',
 ['Hipertensión pulmonar secundaria (TTRN «maligna»)','Evolución habitual de la taquipnea transitoria','Hipoglucemia por ayuno prolongado','Reacción adversa a la CPAP nasal'],
 'Una minoría de las TTRN se complica con hipertensión pulmonar, sobre todo en cesáreas electivas antes de las 39 semanas; puede requerir intubación e iNO.','Goldsmith JP')
x(4,R3,'¿Qué recomiendan las revisiones sobre antibióticos de rutina en el síndrome de aspiración de meconio sin otros factores de riesgo?',
 ['No hay beneficio demostrado; se individualiza','Deben darse siempre por 10 días','Deben darse por 7 días si el meconio es espeso','Se indican solo si se usó surfactante'],
 'El meconio no es infeccioso por sí mismo; el metaanálisis no mostró beneficio de los antibióticos sistemáticos.','Natarajan CK')
x(4,R3,'Prematuro de 34 semanas con dificultad respiratoria y radiografía de patrón reticulogranular difuso. ¿Por qué se toman cultivos y se inician antibióticos?',
 ['La neumonía por estreptococo B puede ser idéntica al SDR','El patrón reticulogranular solo se ve en infecciones','El surfactante está contraindicado sin antibióticos','La radiografía descarta el déficit de surfactante'],
 'La radiografía no distingue la neumonía congénita del déficit de surfactante; se valora el riesgo infeccioso y se suspenden los antibióticos si los cultivos son negativos.','Puopolo KM')
x(4,R3,'¿Cómo es el pronóstico del síndrome de aspiración de meconio que requiere ECMO, comparado con otras causas respiratorias neonatales?',
 ['Tiene de las supervivencias más altas, superior al 90 %','Tiene la mortalidad más alta de todas las indicaciones','Es similar al de la hernia diafragmática congénita','Nunca se considera indicación de ECMO'],
 'En los registros de ECMO neonatal respiratoria, la aspiración de meconio tiene una supervivencia muy alta, mayor que la de la hernia diafragmática.','Goldsmith JP')

# ---------- Fugas aéreas ----------
x(1,R4,'Recién nacido en ventilación con neumotórax a tensión. ¿Dónde se hace la punción descompresiva inmediata?',
 ['2.º espacio en la línea medioclavicular o 4.º en la axilar anterior','5.º espacio intercostal en la línea paraesternal izquierda','Región subxifoidea hacia el hombro izquierdo','7.º espacio intercostal en la línea axilar posterior'],
 'Se punciona por arriba del borde superior de la costilla con un catéter conectado a una llave de tres vías; después se coloca sonda pleural.','Weiner GM')
x(1,R4,'¿Qué factor se asocia más con las fugas aéreas en el prematuro?',
 ['Ventilación con presión positiva con volúmenes excesivos','Alimentación enteral temprana con leche materna','Uso de cafeína para la apnea del prematuro','Pinzamiento tardío del cordón umbilical'],
 'El volutrauma y la distribución desigual de la ventilación en pulmones poco distensibles favorecen la ruptura alveolar.','Goldsmith JP')
x(2,R4,'Recién nacido de término con neumomediastino aislado, respiración tranquila y saturación normal. ¿Qué procede?',
 ['Observación: suele resolverse sin drenaje','Colocar sonda pleural bilateral','Punción del mediastino con aguja','Intubación y ventilación de alta frecuencia'],
 'El neumomediastino rara vez compromete la hemodinamia; se vigila por si progresa a neumotórax.','Goldsmith JP')
x(2,R4,'Prematuro en decúbito supino con sospecha de neumotórax. ¿Qué signo radiográfico lo sugiere aunque no se vea la línea pleural?',
 ['Hiperlucidez del hemitórax con borde cardiaco muy nítido','Opacidad homogénea de todo el hemitórax','Broncograma aéreo en ambos lóbulos inferiores','Elevación del hemidiafragma del mismo lado'],
 'En supino el aire se acumula en la parte anterior y medial; un surco costofrénico profundo o un borde mediastínico nítido sugieren neumotórax.','Goldsmith JP')
x(3,R4,'Recién nacido ventilado con neumomediastino y neumotórax que ahora tiene neumoperitoneo, sin distensión ni datos de abdomen agudo. ¿Qué explica el hallazgo más probable?',
 ['Paso de aire del mediastino al retroperitoneo y peritoneo','Perforación gástrica por la sonda orogástrica colocada','Enterocolitis necrosante con perforación intestinal','Rotura vesical por cateterismo urinario repetido'],
 'El aire puede disecar hacia el abdomen; si hay datos clínicos de perforación intestinal se requiere evaluación quirúrgica.','Goldsmith JP')
x(4,R4,'¿Qué estrategia ventilatoria ha demostrado reducir el neumotórax en prematuros ventilados?',
 ['Ventilación con objetivo de volumen','Ventilación limitada por presión','Hiperventilación con PaCO₂ baja','Tiempos inspiratorios largos'],
 'La ventilación con objetivo de volumen reduce el neumotórax, la hipocapnia y el desenlace combinado de muerte o DBP.','Klingenberg C')
x(4,R4,'Prematuro con enfisema intersticial unilateral grave. ¿Qué medida postural puede ayudar?',
 ['Decúbito lateral sobre el lado afectado','Decúbito lateral sobre el lado sano','Posición prona con cabeza elevada','Trendelenburg para mejorar el retorno'],
 'Al dejar el pulmón afectado en declive se reduce su ventilación y se favorece la reabsorción del aire intersticial.','Goldsmith JP')
x(4,R4,'Prematuro con sonda pleural y burbujeo continuo por varios días pese a presiones bajas. ¿Qué se sospecha y cómo se maneja?',
 ['Fístula broncopleural: mínimas presiones y VAFO','Sonda mal conectada: retirarla de inmediato','Neumotórax contralateral: colocar otra sonda','Quilotórax: dieta con triglicéridos de cadena media'],
 'La fuga persistente indica comunicación entre la vía aérea y la pleura; se busca reducir el flujo por la fístula y a veces se requiere cirugía.','Goldsmith JP')
x(4,R4,'Prematuro ventilado con enfisema intersticial que presenta colapso cardiovascular súbito; en la radiografía hay aire dentro de los vasos y el corazón. ¿Qué ocurrió?',
 ['Embolia gaseosa sistémica','Neumopericardio a tensión','Neumotórax bilateral simple','Neumoperitoneo masivo'],
 'Es una complicación rara y casi siempre mortal del barotrauma; el aire puede verse en las cavidades cardiacas y los grandes vasos.','Goldsmith JP')

# ---------- Ventilación mecánica ----------
x(1,R5,'¿Para qué sirve la PEEP en la ventilación del recién nacido?',
 ['Mantiene el volumen pulmonar al final de la espiración','Aumenta la frecuencia respiratoria programada','Disminuye la concentración de oxígeno entregada','Elimina la necesidad de sincronizar el ventilador'],
 'La PEEP evita el colapso alveolar al final de la espiración y mejora la oxigenación; una PEEP excesiva puede reducir el gasto cardiaco.','Goldsmith JP')
x(1,R5,'¿Qué complicación de la vía aérea se asocia con la intubación prolongada en el recién nacido?',
 ['Estenosis subglótica','Atresia de coanas','Laringomalacia','Parálisis facial'],
 'La presión del tubo sobre la mucosa del cricoides puede producir edema, granulomas y estenosis.','Goldsmith JP')
x(2,R5,'Además de la exploración, ¿qué confirma la posición correcta del tubo endotraqueal en el recién nacido?',
 ['Radiografía de tórax con la punta entre T1 y T2','Gasometría arterial a los 10 minutos de intubar','Ecocardiograma con la punta visible','Oximetría preductal mayor de 95 %'],
 'La punta debe quedar en la tráquea media, por arriba de la carina; el CO₂ exhalado confirma que está en la vía aérea.','Goldsmith JP')
x(2,R5,'¿Qué ventaja tiene la ventilación sincronizada frente a la ventilación intermitente no sincronizada?',
 ['Menos asincronía y volúmenes corrientes más estables','Mayor presión media sin cambiar la FiO₂','Mayor riesgo de neumotórax, pero mejor CO₂','Permite usar siempre tiempos inspiratorios largos'],
 'Al coincidir con el esfuerzo del niño, mejora el intercambio gaseoso y disminuye la necesidad de sedación.','Goldsmith JP')
x(3,R5,'Prematuro en asistida/controlada con frecuencia total de 90 por minuto, sin esfuerzo respiratorio visible y fuga del 50 % alrededor del tubo. ¿Qué ocurre?',
 ['Autociclado del ventilador por la fuga','Taquipnea por acidosis metabólica grave','Esfuerzo respiratorio vigoroso por dolor','Falla del sensor de presión del circuito'],
 'Las fugas grandes generan disparos falsos; se ajusta la sensibilidad o la compensación de fuga, o se cambia el tubo.','Goldsmith JP')
x(4,R5,'¿Qué caracteriza a la ventilación asistida ajustada neuralmente (NAVA)?',
 ['Usa la señal eléctrica del diafragma para dar la asistencia','Entrega un volumen fijo sin importar el esfuerzo','Oscila a frecuencias de 10 a 15 Hz sin sincronizar','Mide el CO₂ exhalado para ajustar la frecuencia'],
 'Un catéter esofágico detecta la actividad diafragmática; la asistencia es proporcional al esfuerzo y tolera fugas.','Goldsmith JP')
x(4,R5,'Prematuro de 600 g en ventilación con objetivo de volumen que mantiene PaCO₂ alta con 4 mL/kg. ¿Qué explica que necesite un volumen algo mayor?',
 ['El espacio muerto instrumental pesa más en los más pequeños','Su distensibilidad pulmonar es mayor que la del término','La producción de CO₂ es menor que en el adulto','El sensor de flujo sobrestima el volumen en ellos'],
 'En los recién nacidos más pequeños el espacio muerto del sensor y del tubo representa una fracción mayor del volumen corriente; pueden requerir 5–6 mL/kg.','Klingenberg C')
x(4,R5,'Lactante con DBP y constante de tiempo larga, ventilado con Ti de 0.4 s; al subir la frecuencia a 80 por minuto aumenta la PaCO₂. ¿Qué ocurrió?',
 ['Atrapamiento aéreo por tiempo espiratorio insuficiente','Hiperventilación con alcalosis respiratoria grave','Disminución de la producción de CO₂','Mejoría de la distensibilidad pulmonar'],
 'Con un ciclo de 0.75 s solo quedan 0.35 s para espirar; si la constante de tiempo es larga, el pulmón no se vacía y el CO₂ sube.','Goldsmith JP')
x(4,R5,'En la DBP grave establecida que requiere ventilación, ¿qué estrategia se recomienda?',
 ['Volúmenes mayores, frecuencias bajas y tiempos inspiratorios largos','Volúmenes de 3 mL/kg con frecuencias de 70 por minuto','Ventilación de alta frecuencia como modo único','Tiempos inspiratorios muy cortos para evitar el atrapamiento'],
 'La enfermedad es heterogénea, con constantes de tiempo largas; se usan volúmenes de 8–10 mL/kg, frecuencias bajas y Ti largos.','Goldsmith JP')

# ---------- Gasometría y oxigenoterapia ----------
x(1,R6,'¿Cuál es el rango normal del pH arterial en el recién nacido?',
 ['7.35 a 7.45','7.10 a 7.20','7.50 a 7.60','6.90 a 7.00'],
 'Valores menores indican acidemia y mayores alcalemia; se interpretan junto con la PaCO₂ y el bicarbonato.','Goldsmith JP')
x(1,R6,'¿Qué alteración ácido-base produce la hipoventilación?',
 ['Acidosis respiratoria','Alcalosis respiratoria','Alcalosis metabólica','Acidosis metabólica'],
 'La hipoventilación eleva la PaCO₂ y baja el pH; los riñones compensan después reteniendo bicarbonato.','Goldsmith JP')
x(2,R6,'¿Por qué la oximetría de pulso no sirve para detectar hiperoxia?',
 ['Con SpO₂ cercana a 100 % la PaO₂ puede ser muy alta','La oximetría solo mide la hemoglobina fetal','La SpO₂ se altera con la frecuencia cardiaca','La oximetría mide la PaCO₂ y no la PaO₂'],
 'En la parte plana de la curva de disociación, grandes cambios de PaO₂ apenas modifican la saturación; por eso se evita la SpO₂ de 100 %.','Goldsmith JP')
x(2,R6,'Una muestra de gasometría arterial tiene burbujas de aire. ¿Qué error se produce?',
 ['PaO₂ falsamente cercana a 150 y PaCO₂ falsamente baja','PaO₂ falsamente baja y PaCO₂ falsamente alta','pH falsamente ácido con bicarbonato alto','Ningún error si se procesa en 1 hora'],
 'El aire ambiente equilibra los gases de la muestra; la heparina en exceso también diluye la muestra y baja la PaCO₂.','Goldsmith JP')
x(3,R6,'Prematuro de 26 semanas, día 10, con acidosis metabólica hiperclorémica y brecha aniónica normal, sin datos de sepsis ni hipoperfusión. ¿Qué la explica?',
 ['Pérdida renal de bicarbonato por inmadurez tubular','Acidosis láctica por hipoperfusión tisular oculta','Cetoacidosis por ayuno prolongado','Intoxicación por ácido acetilsalicílico'],
 'El túbulo inmaduro reabsorbe poco bicarbonato; el exceso de cloro en las soluciones también contribuye (se puede usar acetato).','Goldsmith JP')
x(4,R6,'Recién nacido con presión media de la vía aérea de 12 cmH₂O, FiO₂ de 0.6 y SpO₂ de 90 %. ¿Cuál es su índice de saturación de oxígeno (OSI)?',
 ['8','0.8','80','18'],
 'OSI = presión media × FiO₂ × 100 / SpO₂ = 12 × 0.6 × 100 / 90 = 8; es una alternativa no invasiva al índice de oxigenación.','Goldsmith JP')
x(4,R6,'¿Qué limita la medición transcutánea de oxígeno en un recién nacido con choque?',
 ['Subestima la PaO₂ por el bajo flujo sanguíneo cutáneo','Sobrestima la PaO₂ en todos los recién nacidos','Solo funciona con hemoglobina adulta','Mide únicamente el oxígeno venoso central'],
 'La TcPO₂ depende de la perfusión de la piel; con hipoperfusión o vasoconstricción los valores son falsamente bajos.','Goldsmith JP')
x(4,R6,'¿Para qué sirve una gasometría venosa en el recién nacido?',
 ['Para pH y CO₂, no para valorar la oxigenación','Para estimar con exactitud la PaO₂ arterial','Para medir la saturación preductal','Para calcular el índice de oxigenación'],
 'La PvCO₂ suele ser unos milímetros mayor que la arterial; la PvO₂ no refleja la oxigenación arterial.','Goldsmith JP')
x(4,R6,'Recién nacido en hipotermia terapéutica con PaCO₂ de 38 mmHg en una gasometría procesada a 37 °C. ¿Qué implica?',
 ['La PaCO₂ real a 33.5 °C es menor: vigilar la hipocapnia','La PaCO₂ real es mayor y hay hipercapnia oculta','La temperatura no modifica los gases sanguíneos','Hay que aumentar la ventilación para bajar la PaCO₂'],
 'Al enfriar la sangre disminuye la presión parcial de CO₂; la hipocapnia reduce el flujo cerebral y se asocia con peor pronóstico.','Goldsmith JP')

# ---------- Apnea del prematuro ----------
x(1,R7,'¿En qué recién nacidos es más frecuente la apnea del prematuro?',
 ['En los de menor edad gestacional','En los de término con peso alto','En los prematuros tardíos sanos','En los hijos de madre con diabetes'],
 'Casi todos los nacidos antes de las 28 semanas la presentan; su frecuencia disminuye al aumentar la edad gestacional.','Eichenwald EC')
x(1,R7,'Prematuro de 32 semanas, sin apneas previas, que a los 15 días presenta apneas frecuentes. ¿Qué causa secundaria debe descartarse primero?',
 ['Sepsis','Reflujo gastroesofágico','Hipotiroidismo','Exceso de cafeína'],
 'La apnea nueva o que empeora obliga a buscar infección, además de anemia, hipoglucemia, alteraciones electrolíticas y hemorragia intracraneal.','Eichenwald EC')
x(2,R7,'Prematuro con apneas de reciente inicio. ¿Qué estudios iniciales se solicitan?',
 ['Biometría, hemocultivo, glucosa y electrolitos','Electroencefalograma y resonancia magnética','pH-metría esofágica de 24 horas','Polisomnografía antes de cualquier estudio'],
 'Se descartan infección, anemia y trastornos metabólicos antes de atribuir los eventos a la inmadurez.','Eichenwald EC')
x(2,R7,'¿Por qué se prefiere la cafeína a la teofilina en la apnea del prematuro?',
 ['Mayor margen terapéutico y una dosis al día','Mayor potencia broncodilatadora','Menor costo y uso intravenoso exclusivo','No atraviesa la barrera hematoencefálica'],
 'La cafeína tiene vida media larga, menos toxicidad y no requiere niveles séricos de rutina.','Schmidt B, Roberts RS')
x(3,R7,'Tras suspender la cafeína en un prematuro estable, ¿cuánto tiempo sin eventos suele observarse antes del alta?',
 ['De 5 a 7 días','De 12 a 24 horas','Un mes completo','No se requiere observación'],
 'El efecto de la cafeína persiste días por su vida media larga; se acostumbra observar de 5 a 7 días sin eventos significativos.','Eichenwald EC')
x(4,R7,'¿Qué se sabe del uso de dosis altas de cafeína en prematuros?',
 ['Menos fracaso de extubación, con seguridad incierta','Son siempre más seguras que las dosis habituales','Eliminan por completo la necesidad de CPAP','Están indicadas en todos los menores de 28 semanas'],
 'Algunos ensayos muestran menos fracaso de extubación, pero preocupan los efectos neurológicos y cardiacos en los más inmaduros; no se usan de rutina.','Eichenwald EC')
x(4,R7,'¿Qué relación tienen el reflujo gastroesofágico y la apnea del prematuro?',
 ['No hay relación causal demostrada ni beneficio de antiácidos','El reflujo causa la mayoría de las apneas del prematuro','Los procinéticos son el tratamiento de primera línea','La funduplicatura elimina la apnea en la mayoría'],
 'Los estudios con registro simultáneo no muestran relación temporal consistente; los antiácidos aumentan el riesgo de infecciones y enterocolitis.','Eichenwald EC')
x(4,R7,'¿Qué efecto transitorio sobre el crecimiento se observó con la cafeína en el ensayo CAP?',
 ['Menor ganancia de peso en las primeras semanas','Mayor perímetro cefálico al alta','Talla final menor a los 5 años','Aumento de peso por retención de líquidos'],
 'La cafeína redujo de forma transitoria la ganancia ponderal, sin efectos negativos a largo plazo; además disminuyó la DBP.','Schmidt B, Roberts RS')

# ---------- Displasia broncopulmonar ----------
x(1,R8,'¿Qué medida desde la sala de partos reduce el riesgo de displasia broncopulmonar?',
 ['Evitar la intubación con CPAP temprana','Oxígeno al 100 % durante la reanimación','Intubación profiláctica de todos los prematuros','Restricción de líquidos a 40 mL/kg/día'],
 'El soporte no invasivo temprano y el surfactante selectivo disminuyen la muerte o la DBP.','Sweet DG')
x(1,R8,'¿Qué inmunoprofilaxis contra el virus sincitial respiratorio se recomienda a lactantes con DBP durante la temporada?',
 ['Anticuerpo monoclonal (nirsevimab o palivizumab)','Vacuna triple viral desde el nacimiento','Aciclovir oral durante el invierno','Antibiótico profiláctico mensual'],
 'Los lactantes con DBP tienen mayor riesgo de hospitalización por VSR; el anticuerpo monoclonal reduce las formas graves.','Red Book')
x(2,R8,'Lactante con DBP que recibe furosemida por semanas. ¿Qué efectos adversos se vigilan?',
 ['Hipokalemia, nefrocalcinosis y ototoxicidad','Hipercalemia y acidosis metabólica','Hipoglucemia y bradicardia sinusal','Trombocitosis y retención de líquidos'],
 'La furosemida crónica produce alcalosis hipoclorémica, hipokalemia, calciuria con nefrocalcinosis y riesgo auditivo.','Goldsmith JP')
x(2,R8,'¿Qué efecto adverso limita el uso de la dexametasona posnatal temprana (primera semana) en dosis altas?',
 ['Más parálisis cerebral y alteraciones del neurodesarrollo','Mayor riesgo de displasia broncopulmonar grave','Hipotensión arterial resistente a vasopresores','Retinopatía del prematuro grave y temprana'],
 'Los esquemas tempranos y prolongados se asociaron con parálisis cerebral; hoy se prefieren dosis bajas y cortas en pacientes seleccionados.','Doyle LW, Davis PG')
x(3,R8,'Lactante de 4 meses con DBP grave que presenta desaturaciones durante el llanto y la alimentación. ¿Qué complicaciones se buscan?',
 ['Hipertensión pulmonar y traqueobroncomalacia','Asma alérgica y reflujo gastroesofágico','Cardiopatía congénita no diagnosticada aislada','Anemia ferropénica e hipotiroidismo'],
 'En la DBP grave los eventos de cianosis pueden deberse a hipertensión pulmonar o a colapso dinámico de la vía aérea; se estudian con eco y broncoscopia.','Abman SH')
x(4,R8,'¿Qué mostró la vitamina A intramuscular en recién nacidos de extremadamente bajo peso?',
 ['Una reducción modesta de muerte o DBP','Eliminación de la retinopatía del prematuro','Aumento de la hemorragia intraventricular','Ningún efecto y mayor mortalidad'],
 'En el ensayo de Tyson (1999) la vitamina A tres veces por semana redujo ligeramente la DBP; su uso está limitado por las inyecciones y la disponibilidad.','Tyson JE')
x(4,R8,'¿De qué depende que el beneficio de los esteroides posnatales supere su riesgo neurológico?',
 ['Del riesgo de DBP del paciente: conviene cuando es alto','De la edad materna y la vía de nacimiento','Del peso al nacer, solo si es mayor de 1500 g','Del tipo de surfactante recibido al nacer'],
 'El análisis de Doyle mostró que cuando el riesgo de DBP es alto los esteroides reducen la muerte o la parálisis cerebral, y cuando es bajo la aumentan.','Doyle LW, Halliday')
x(4,R8,'Lactante con DBP e hipertensión pulmonar. ¿Qué meta de SpO₂ se recomienda?',
 ['Entre 92 y 95 %','Entre 85 y 88 %','Entre 80 y 85 %','Siempre 100 %'],
 'La hipoxemia, incluso intermitente, empeora la hipertensión pulmonar; también se evita la hiperoxia.','Abman SH')
x(4,R8,'Lactante con DBP grave que sigue dependiendo del ventilador a las 44–50 semanas posmenstruales. ¿Qué medida se considera?',
 ['Traqueostomía para ventilación crónica y rehabilitación','Extubación forzada a cánula nasal de alto flujo','Esteroides en dosis altas por 6 semanas','Restricción hídrica estricta a 80 mL/kg/día'],
 'La traqueostomía facilita la ventilación prolongada, la movilidad, la alimentación y el neurodesarrollo; el momento se individualiza.','Goldsmith JP')

# ---------- Malformaciones y vía aérea ----------
x(1,R9,'¿Qué hallazgo prenatal acompaña con frecuencia a la atresia esofágica?',
 ['Polihidramnios con estómago pequeño o no visible','Oligohidramnios con estómago muy dilatado','Cordón umbilical con una sola arteria siempre','Restricción del crecimiento con riñones grandes'],
 'El feto no puede deglutir el líquido amniótico; tras el nacimiento hay salivación excesiva y la sonda no pasa al estómago.','Spitz L')
x(2,R9,'Lactante con laringomalacia. ¿Cuándo empeora típicamente el estridor?',
 ['Al llorar, al alimentarse y en decúbito supino','Solo al dormir tranquilo en decúbito prono','Solo durante la espiración cuando hay fiebre','Siempre al despertar por la mañana temprano'],
 'El colapso de las estructuras supraglóticas en la inspiración aumenta con el esfuerzo; suele mejorar entre los 12 y los 18 meses.','Cloherty and Stark')
x(2,R9,'Recién nacido con quilotórax que se reacumula. ¿Qué cambio en la alimentación se indica?',
 ['Fórmula con triglicéridos de cadena media','Fórmula con proteína de soya','Leche materna sin cambios','Fórmula con más grasa de cadena larga'],
 'Los triglicéridos de cadena media se absorben por vía portal y no por los linfáticos; si persiste, se usan ayuno con nutrición parenteral y octreotida.','Cloherty and Stark')
x(4,R9,'¿Qué distingue al secuestro pulmonar de otras malformaciones pulmonares?',
 ['Recibe irrigación de una arteria sistémica anómala','Siempre se comunica con el árbol bronquial','Se localiza solo en el lóbulo medio derecho','Nunca produce síntomas en la vida neonatal'],
 'El tejido pulmonar no funcional se irriga desde la aorta; identificar la arteria con Doppler o angiotomografía es clave antes de la cirugía.','Cloherty and Stark')
x(4,R9,'Recién nacido con dificultad respiratoria progresiva e hiperinsuflación de un lóbulo que desplaza el mediastino. ¿Qué lóbulo se afecta con más frecuencia en el enfisema lobar congénito?',
 ['Lóbulo superior izquierdo','Lóbulo inferior derecho','Lóbulo inferior izquierdo','Lóbulo medio derecho'],
 'Le siguen el lóbulo medio y el superior derecho; la ventilación con presión positiva puede empeorar la hiperinsuflación.','Cloherty and Stark')
x(4,R9,'¿Qué mostró el ensayo TOTAL en fetos con hernia diafragmática izquierda grave?',
 ['La FETO aumentó la supervivencia, con más prematurez','La oclusión traqueal fetal no modificó la supervivencia','La cirugía fetal abierta fue superior a la oclusión','La oclusión aumentó la hipertensión pulmonar grave'],
 'En la hernia grave la oclusión traqueal fetal (FETO) aumentó la supervivencia al alta (40 % frente a 15 %), a costa de más ruptura de membranas y parto pretérmino.','Deprest JA')
x(4,R9,'Recién nacido con mielomeningocele e hidrocefalia que presenta estridor inspiratorio agudo. ¿Qué se sospecha?',
 ['Parálisis de cuerdas vocales por Chiari II','Laringomalacia de inicio tardío y benigna','Membrana laríngea congénita anterior','Estenosis subglótica adquirida por intubación'],
 'La compresión del tallo y de los nervios vagos en la malformación de Chiari II puede paralizar ambas cuerdas; requiere evaluación neuroquirúrgica urgente.','Cloherty and Stark')

# ---------- Reanimación y soporte no invasivo ----------
x(1,R10,'¿Qué temperatura axilar se busca mantener en el recién nacido durante la estabilización?',
 ['Entre 36.5 y 37.5 °C','Entre 35.0 y 36.0 °C','Entre 37.5 y 38.5 °C','Entre 34.0 y 35.0 °C'],
 'La hipotermia al ingreso se asocia con mayor mortalidad en prematuros; también se evita la hipertermia.','Weiner GM')
x(2,R10,'Prematuro de 27 semanas en la sala de partos. ¿Qué medida previene la hipotermia?',
 ['Bolsa de polietileno sin secar el cuerpo, gorro y cuna térmica','Secado vigoroso y baño inmediato con agua tibia','Envolverlo en sábanas húmedas para evitar la pérdida','Colocarlo bajo ventilador sin fuente de calor'],
 'En menores de 32 semanas se usan bolsa o envoltura de plástico, gorro, colchón térmico y una sala a 23–25 °C.','Weiner GM')
x(2,R10,'¿Qué presión inspiratoria inicial se recomienda al iniciar la ventilación con presión positiva en el recién nacido?',
 ['20 a 25 cmH₂O, con PEEP de 5','40 a 45 cmH₂O, sin PEEP','10 cmH₂O, con PEEP de 10','30 a 35 cmH₂O, con PEEP de 0'],
 'Se ajusta según el movimiento torácico y la respuesta de la frecuencia cardiaca; algunos recién nacidos de término requieren más al inicio.','Weiner GM')
x(4,R10,'¿Qué mostró la ventilación nasal con presión positiva intermitente (NIPPV) frente a la CPAP después de la extubación en prematuros?',
 ['Menor fracaso de la extubación','Mayor riesgo de neumotórax','Más enterocolitis necrosante','Ninguna diferencia en ningún desenlace'],
 'La NIPPV, sobre todo sincronizada, reduce la reintubación frente a la CPAP sola.','Lemyre B')
x(4,R10,'Recién nacido con hidropesía y derrames pleurales masivos en quien la ventilación es ineficaz pese a una intubación correcta. ¿Qué procede?',
 ['Toracocentesis (y paracentesis si hay ascitis a tensión)','Aumentar la PIP a 50 cmH₂O de forma sostenida','Administrar adrenalina por el tubo endotraqueal','Esperar la respuesta al surfactante'],
 'Los derrames y la ascitis impiden la expansión pulmonar; drenarlos en la sala de partos puede ser necesario para ventilar.','Weiner GM')
x(4,R10,'En prematuros de menos de 28 semanas, ¿qué se observó con el ordeño del cordón umbilical frente al pinzamiento tardío?',
 ['Más hemorragia intraventricular grave','Menos mortalidad y menos HIV grave','Menos necesidad de surfactante','Ninguna diferencia de seguridad'],
 'El ensayo PREMOD2 se detuvo por más hemorragia intraventricular grave con el ordeño en ese grupo; se prefiere el pinzamiento tardío.','Katheria A')
