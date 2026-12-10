# Reactivos de ampliación de Cardiología Neonatal: solo entran en los exámenes por nivel (bajo, medio, alto y muy alto);
# el examen mixto (formas A y B) no cambia. La primera opción es siempre la correcta (el servidor baraja).
# r: fragmento del texto de una lectura del tema (bibliografía del módulo) que respalda el reactivo.
T1 = 'Circulación fetal y transición'; T2 = 'Tamiz y abordaje de la cianosis'; T3 = 'Lesiones ductodependientes y PGE₁'
T4 = 'Cardiopatías cianógenas'; T5 = 'Obstrucción del corazón izquierdo'; T6 = 'Cortocircuitos y síndromes'
T7 = 'Conducto arterioso en el prematuro'; T8 = 'Hipertensión pulmonar persistente'; T9 = 'Arritmias y electrocardiograma'
T10 = 'Hemodinamia y miocardio'
X = []
def x(l, t, s, o, e, r=None, c=0, f=None):
    d = {'l': l, 't': t, 's': s, 'o': o, 'e': e}
    if r: d['r'] = r
    if c: d['c'] = 1
    if f: d['f'] = f
    X.append(d)

# ---------- Circulación fetal y transición ----------
x(1,T1,'¿Qué vasos fetales llevan la sangre desoxigenada de regreso a la placenta?',
 ['Las arterias umbilicales','La vena umbilical única','El conducto venoso de Arancio','La vena cava inferior fetal'],
 'Las dos arterias umbilicales nacen de las ilíacas internas y regresan la sangre a la placenta; la vena umbilical trae la sangre oxigenada.','Rudolph AM')
x(1,T1,'En el recién nacido de término sano, ¿cuándo ocurre el cierre funcional del conducto arterioso?',
 ['En las primeras 24 a 72 horas de vida','Durante el primer minuto de vida','Entre la 2.ª y la 4.ª semana de vida','Hasta los 6 meses de edad'],
 'El aumento de la PaO₂ y la caída de las prostaglandinas cierran el ductus en horas a pocos días; el cierre anatómico tarda semanas.','Park MK')
x(2,T1,'En el feto, la sangre oxigenada que llega por la vena cava inferior pasa preferentemente a la aurícula izquierda a través de:',
 ['El foramen oval','El conducto arterioso','La válvula tricúspide','El seno coronario'],
 'La válvula de Eustaquio y la crista dividens dirigen la sangre más oxigenada hacia el foramen oval, para irrigar el corazón y el cerebro.','Rudolph AM')
x(2,T1,'Según el Programa de Reanimación Neonatal, ¿qué SpO₂ preductal se espera a los 5 minutos de vida?',
 ['80 a 85 %','60 a 65 %','90 a 95 %','70 a 75 %'],
 'Los objetivos aumentan de forma progresiva: 60–65 % al minuto, 70–75 % a los 3, 80–85 % a los 5 y 85–95 % a los 10 minutos.','Weiner GM')
x(3,T1,'Recién nacido de término vigoroso, en contacto piel con piel, con SpO₂ preductal de 72 % a los 3 minutos de vida. ¿Qué procede?',
 ['Ninguna intervención: es esperable y se vigila la tendencia','Oxígeno a flujo libre al 100 % de inmediato por la cianosis','Ventilación con presión positiva por la cianosis','Intubación y aspiración de la tráquea'],
 'A los 3 minutos el objetivo es 70–75 %; la cianosis periférica en los primeros minutos es parte normal de la transición.','Weiner GM')
x(4,T1,'En modelos de corderos prematuros, iniciar la ventilación antes de pinzar el cordón evita la caída del gasto cardiaco porque:',
 ['El flujo pulmonar ya aporta la precarga del VI cuando se pierde el retorno placentario','El pinzamiento tardío aumenta la resistencia vascular sistémica y la presión','La ventilación cierra de inmediato el conducto arterioso y el foramen oval','La placenta deja de recibir sangre y el ventrículo derecho se descarga'],
 'Antes de respirar, la precarga del VI depende del retorno venoso umbilical; al ventilar, el retorno venoso pulmonar la sustituye (pinzamiento basado en la fisiología).','Hooper SB')
x(4,T1,'Feto con restricción prematura del foramen oval. ¿Qué hallazgo se espera?',
 ['Dilatación del VD con cavidades izquierdas pequeñas','Hipertrofia aislada del VI con aorta dilatada','Cierre prenatal del conducto venoso sin otros cambios','Flujo pulmonar fetal disminuido de forma aislada'],
 'Al disminuir el paso de sangre a la aurícula izquierda, el VI recibe menos precarga y puede parecer hipoplásico, mientras el VD se sobrecarga.','Rudolph AM')
x(4,T1,'Recién nacido cuya madre tomó indometacina durante el tercer trimestre presenta hipoxemia, hipertrofia del VD e insuficiencia tricuspídea. ¿Qué explica el cuadro?',
 ['Constricción prenatal del conducto arterioso con hipertensión pulmonar','Cierre prenatal del foramen oval con hipoplasia del ventrículo izquierdo','Cardiopatía cianógena con flujo pulmonar ductodependiente','Miocardiopatía hipertrófica por hiperinsulinismo fetal'],
 'Los AINE al final del embarazo pueden constreñir el ductus fetal; la sobrecarga de presión del VD produce hipertrofia e hipertensión pulmonar persistente.','Rudolph AM')

# ---------- Tamiz y abordaje de la cianosis ----------
x(1,T2,'¿Qué cardiopatías busca detectar el tamiz neonatal con oximetría de pulso?',
 ['Las críticas, que requieren intervención en el primer año','Todas las comunicaciones interventriculares pequeñas','Los soplos inocentes del recién nacido sano','Las extrasístoles auriculares aisladas y benignas'],
 'El tamiz busca cardiopatías congénitas críticas que suelen requerir cirugía o cateterismo en el primer año, antes de que se manifiesten con choque.','Martin GR')
x(1,T2,'¿Qué distingue la acrocianosis de la cianosis central en un recién nacido?',
 ['Afecta solo manos y pies, con labios y lengua rosados','Afecta la lengua y las mucosas desde el nacimiento','Se acompaña siempre de SpO₂ menor de 90 %','Empeora con el calor y mejora con el frío'],
 'La acrocianosis es frecuente y benigna en las primeras horas; la cianosis central se busca en la lengua y las mucosas.','Park MK')
x(2,T2,'Recién nacido con cianosis que mejora cuando llora y empeora al alimentarse o al estar tranquilo. ¿Qué se sospecha?',
 ['Atresia de coanas bilateral','Tetralogía de Fallot','Transposición de grandes arterias','Hipertensión pulmonar persistente'],
 'El recién nacido respira por la nariz; con atresia de coanas la vía aérea se abre al llorar con la boca. Se comprueba al no poder pasar una sonda.','Park MK')
x(2,T2,'Recién nacido con cianosis central, SpO₂ de 78 % sin mejoría con oxígeno y radiografía con flujo pulmonar disminuido. ¿Qué grupo de lesiones sugiere?',
 ['Obstrucción al flujo pulmonar, como la atresia pulmonar','Lesiones de mezcla con flujo pulmonar aumentado','Cortocircuitos de izquierda a derecha sin cianosis','Enfermedad pulmonar parenquimatosa difusa'],
 'Los campos pulmonares oligohémicos orientan a obstrucción del tracto de salida derecho (atresia o estenosis pulmonar crítica, tetralogía, atresia tricuspídea).','Park MK')
x(3,T2,'Recién nacido cianótico, con SpO₂ de 80 % que no mejora con oxígeno, taquipnea y radiografía con flujo pulmonar AUMENTADO. ¿Qué lesiones se consideran?',
 ['De mezcla: TGA, tronco arterioso o ventrículo único','Tetralogía de Fallot con estenosis pulmonar grave','Atresia pulmonar con septum interventricular íntegro','Anomalía de Ebstein grave con cortocircuito auricular'],
 'La cianosis con plétora pulmonar sugiere mezcla de ambas circulaciones con flujo pulmonar no restringido.','Park MK')
x(4,T2,'Recién nacido con metahemoglobinemia sintomática y deficiencia conocida de G6PD. ¿Por qué se evita el azul de metileno?',
 ['Necesita NADPH para actuar y puede causar hemólisis','Produce hipertensión pulmonar grave en neonatos','Está contraindicado por la inmadurez hepática','Aumenta la afinidad de la hemoglobina fetal por el O₂'],
 'Sin G6PD no se genera NADPH, el azul de metileno no se reduce a su forma activa y puede precipitar hemólisis; se usan ácido ascórbico o exanguinotransfusión.','Park MK')
x(4,T2,'En ciudades a más de 2,000 m sobre el nivel del mar, ¿qué ocurre con el tamiz de oximetría si se usan los puntos de corte habituales?',
 ['Aumentan los falsos positivos porque la SpO₂ normal es menor','Disminuye la sensibilidad para la coartación aórtica','La SpO₂ normal es mayor por la policitemia del RN','El tamiz deja de ser útil y se sustituye por la radiografía'],
 'A mayor altitud la SpO₂ de los recién nacidos sanos es menor; con los cortes estándar aumentan las referencias falsas, por lo que se han propuesto ajustes locales.','Martin GR')
x(4,T2,'Recién nacido cianótico con PaO₂ de 38 mmHg y PaCO₂ de 68 mmHg. ¿Qué orienta este patrón?',
 ['Enfermedad pulmonar o hipoventilación','Cardiopatía cianógena con pulmones sanos','Metahemoglobinemia con hemoglobina normal','Cianosis periférica por vasoconstricción'],
 'En la cardiopatía cianógena con pulmones sanos la PaCO₂ suele ser normal o baja; la hipercapnia sugiere enfermedad pulmonar o hipoventilación.','Park MK')

# ---------- Lesiones ductodependientes y PGE₁ ----------
x(1,T3,'En una cardiopatía ductodependiente, ¿qué ocurre cuando el conducto arterioso se cierra?',
 ['Descompensación brusca con hipoxemia grave o choque','Mejoría gradual porque disminuye el cortocircuito','Aparición de un soplo continuo sin síntomas','Ningún cambio si el RN está bien alimentado'],
 'El cierre ductal suele ocurrir en los primeros días o semanas: según la lesión, cae el flujo pulmonar (hipoxemia) o el sistémico (choque).','Park MK')
x(1,T3,'¿Qué permite planear el nacimiento de un recién nacido con una lesión ductodependiente en un centro con cardiología pediátrica?',
 ['El diagnóstico prenatal por ecocardiografía fetal','El tamiz con oximetría a las 24 horas','La radiografía de tórax al nacer','El electrocardiograma del cordón umbilical'],
 'El diagnóstico fetal permite iniciar PGE₁ al nacer y evitar el colapso por el cierre del ductus.','Allen HD')
x(2,T3,'Recién nacido con atresia pulmonar en infusión de PGE₁ que presenta apneas. ¿Qué se hace?',
 ['Apoyo ventilatorio y continuar la PGE₁','Suspender la PGE₁ de inmediato','Administrar naloxona en bolo','Cambiar la PGE₁ por indometacina'],
 'El flujo pulmonar depende del ductus; ante la apnea se da soporte respiratorio (incluida la intubación) y se ajusta la dosis a la mínima eficaz.','Park MK')
x(2,T3,'¿Qué opciones dan flujo pulmonar estable en una lesión con flujo pulmonar ductodependiente cuando ya no se quiere depender de la PGE₁?',
 ['Fístula sistémico-pulmonar o stent en el conducto arterioso','Bandaje de la arteria pulmonar en el periodo neonatal','Septostomía auricular con balón de Rashkind','Cierre quirúrgico del conducto arterioso'],
 'La fístula de Blalock-Taussig modificada o un stent ductal sustituyen la infusión de PGE₁ hasta la reparación definitiva.','Allen HD')
x(3,T3,'Recién nacido con atresia pulmonar en PGE₁: SpO₂ de 98 % al aire, presión diastólica de 22 mmHg, acidosis láctica y oliguria. ¿Qué ocurre?',
 ['Hiperflujo pulmonar por un ductus amplio con robo sistémico','Cierre del conducto arterioso con hipoxemia grave','Sepsis con choque caliente por la PGE₁','Insuficiencia renal aguda por la prostaglandina'],
 'Una saturación muy alta en una lesión de mezcla indica Qp/Qs elevado: se reduce la dosis de PGE₁ y se evita el oxígeno suplementario.','Park MK')
x(4,T3,'Lactante que ha recibido PGE₁ por varias semanas mientras espera cirugía. ¿Qué efectos adversos se asocian a la infusión prolongada?',
 ['Hiperostosis cortical y obstrucción gástrica por hiperplasia antral','Nefrocalcinosis bilateral e hipercalcemia grave persistente','Cierre prematuro de las fontanelas y craneosinostosis','Miocardiopatía dilatada y bloqueo AV completo'],
 'La periostitis de huesos largos y la hiperplasia de la mucosa antral son efectos conocidos de la PGE₁ a largo plazo.','Allen HD')
x(4,T3,'Recién nacido con interrupción del arco aórtico tipo B en PGE₁. ¿Qué estudio se indica además del manejo cardiológico?',
 ['Búsqueda de microdeleción 22q11.2 y calcio sérico','Cariotipo para descartar trisomía 18 únicamente','Tamiz para enfermedad de Pompe','Gasometría de cordón y lactato'],
 'La interrupción tipo B se asocia con frecuencia a la deleción 22q11.2 (hipocalcemia, linfopenia T, necesidad de sangre irradiada).','Allen HD')
x(4,T3,'Lactante de 3 semanas con coartación crítica que llega en choque con el conducto arterioso ya cerrado. ¿Qué se espera de la PGE₁?',
 ['Menor probabilidad de respuesta; puede requerir cirugía urgente','Reapertura constante del ductus a cualquier edad posnatal','Mejoría solo si se combina con indometacina','Ningún efecto: está contraindicada después de los 7 días'],
 'La sensibilidad del tejido ductal a la PGE₁ disminuye con la edad; aun así se intenta mientras se prepara la reparación urgente.','Park MK')
x(4,T3,'Recién nacido asintomático con sospecha prenatal de coartación, buena función ventricular y conducto arterioso abierto. ¿Qué conducta es razonable?',
 ['Vigilancia y ecocardiogramas seriados mientras cierra el ductus','Cirugía electiva de coartación en las primeras 24 horas','Alta a las 24 horas con revisión en 6 meses','Cateterismo diagnóstico inmediato en todos los casos'],
 'Muchos casos sospechados no tienen coartación significativa; se vigila con ecocardiografía durante el cierre ductal y se inicia PGE₁ si aparece obstrucción.','Allen HD')

# ---------- Cardiopatías cianógenas ----------
x(1,T4,'¿Qué cardiopatía se asocia con la imagen radiográfica de «huevo sobre un cordel»?',
 ['Transposición de grandes arterias','Tetralogía de Fallot clásica','Anomalía de Ebstein grave','Coartación de aorta crítica'],
 'El pedículo vascular estrecho, por la relación anteroposterior de los grandes vasos y el timo pequeño, da la silueta ovoide.','Park MK')
x(1,T4,'¿Qué cardiopatía produce la silueta en «muñeco de nieve» en la radiografía del lactante?',
 ['Conexión anómala total de venas pulmonares supracardiaca','Transposición de grandes arterias con septum íntegro','Tetralogía de Fallot con atresia pulmonar','Atresia tricuspídea con estenosis pulmonar'],
 'La vena vertical, la vena innominada y la cava superior dilatadas forman la parte superior del «muñeco»; es más evidente después del periodo neonatal.','Park MK')
x(2,T4,'¿Qué cardiopatía consiste en un solo vaso que sale del corazón y da origen a la aorta, las arterias pulmonares y las coronarias?',
 ['Tronco arterioso común','Transposición de grandes arterias','Doble salida del ventrículo derecho','Ventana aortopulmonar'],
 'Se acompaña de CIV y de hiperflujo pulmonar con cianosis leve; se asocia con frecuencia a la deleción 22q11.2.','Park MK')
x(2,T4,'Recién nacido con transposición de grandes arterias y CIV grande. ¿Cómo suele presentarse?',
 ['Cianosis leve e insuficiencia cardiaca en semanas','Cianosis profunda en las primeras horas de vida','Choque al cerrarse el conducto arterioso','Sin síntomas hasta la edad preescolar'],
 'La CIV permite buena mezcla, por lo que la cianosis es leve; al caer la resistencia pulmonar aparece la insuficiencia cardiaca.','Park MK')
x(3,T4,'Lactante con tetralogía de Fallot, SpO₂ de 96 %, soplo sistólico intenso y datos de hiperflujo pulmonar. ¿Qué explica su saturación?',
 ['Estenosis pulmonar leve con cortocircuito de izquierda a derecha','Cierre espontáneo de la comunicación interventricular','Atresia pulmonar con colaterales aortopulmonares','Hipertensión pulmonar con resistencia suprasistémica'],
 'En la «tetralogía rosada» la obstrucción del tracto de salida es leve y el cortocircuito por la CIV es predominantemente de izquierda a derecha.','Park MK')
x(4,T4,'En la transposición de grandes arterias con septum íntegro, ¿por qué el switch arterial se realiza en las primeras 2 a 3 semanas?',
 ['Para que el VI no pierda la capacidad de sostener la presión sistémica','Porque las coronarias se ocluyen de forma espontánea después','Porque el foramen oval se cierra siempre al mes de vida','Para evitar la calcificación del conducto arterioso'],
 'Al caer la resistencia pulmonar, el VI (subpulmonar) se «desacondiciona»; si se retrasa la cirugía, puede requerir preparación con bandaje pulmonar.','Allen HD')
x(4,T4,'¿Por qué la conexión anómala total de venas pulmonares infradiafragmática casi siempre es obstructiva?',
 ['Drena al sistema porta por el conducto venoso, que se cierra','El retorno venoso pulmonar se dirige a la aurícula izquierda','La vena vertical asciende sin compresión hacia la innominada','El foramen oval es siempre amplio y no restrictivo'],
 'El trayecto largo y el drenaje a través del hígado y del conducto venoso, que se cierra tras el nacimiento, causan obstrucción grave con edema pulmonar.','Allen HD')
x(4,T4,'Recién nacido con doble salida del ventrículo derecho y CIV subpulmonar (Taussig-Bing). ¿A qué cardiopatía se parece su fisiología?',
 ['Transposición de grandes arterias con CIV','Tetralogía de Fallot con estenosis pulmonar','Comunicación interventricular aislada','Atresia tricuspídea con grandes vasos normales'],
 'La sangre del VI pasa preferentemente a la arteria pulmonar y la del VD a la aorta: cianosis con hiperflujo pulmonar, como en la TGA con CIV.','Allen HD')
x(4,T4,'Neonato con transposición de grandes arterias que, horas después del switch arterial, presenta arritmias ventriculares y cambios del ST. ¿Qué se sospecha?',
 ['Isquemia por problema en la reimplantación de las coronarias','Hipocalcemia por deleción 22q11.2 no diagnosticada','Taponamiento por derrame pericárdico tardío','Bloqueo AV completo por lesión del nodo'],
 'La transferencia de las coronarias es el punto crítico del switch; la isquemia temprana obliga a evaluar su flujo de inmediato.','Allen HD')

# ---------- Obstrucción del corazón izquierdo ----------
x(1,T5,'¿Cuándo suele descompensarse el recién nacido con coartación aórtica crítica?',
 ['Al cerrarse el conducto arterioso, en la 1.ª o 2.ª semana','En la sala de partos, al primer minuto de vida','En la edad escolar, con hipertensión arterial','Durante la vida fetal, con hidropesía'],
 'Mientras el ductus está abierto perfunde la aorta descendente; al cerrarse aparecen choque, acidosis y pulsos femorales ausentes.','Park MK')
x(1,T5,'¿Qué define al síndrome de ventrículo izquierdo hipoplásico?',
 ['VI pequeño con estenosis o atresia mitral y aórtica','VI dilatado con insuficiencia mitral grave','VD pequeño con atresia tricuspídea','Aorta dilatada con válvula bicúspide aislada'],
 'El corazón izquierdo no sostiene la circulación sistémica, que depende del VD a través del conducto arterioso.','Park MK')
x(2,T5,'¿Cuál es la primera etapa de la paliación quirúrgica del síndrome de ventrículo izquierdo hipoplásico?',
 ['Procedimiento de Norwood (o abordaje híbrido)','Derivación cavopulmonar bidireccional de Glenn','Operación de Fontan con fenestración','Switch arterial de Jatene con Lecompte'],
 'La etapa I reconstruye la aorta con el tronco pulmonar y da una fuente controlada de flujo pulmonar; después siguen Glenn y Fontan.','Allen HD')
x(2,T5,'¿Qué hallazgo de la ecocardiografía fetal hace sospechar coartación aórtica?',
 ['Desproporción ventricular con VD mayor que el VI','Derrame pericárdico aislado sin otros datos','Arritmia fetal con frecuencia de 200 lpm','Foramen oval amplio con flujo de derecha a izquierda'],
 'La desproporción ventricular y el istmo aórtico hipoplásico sugieren coartación, aunque hay falsos positivos.','Allen HD')
x(3,T5,'Tras la etapa de Norwood, ¿qué opciones se usan como fuente de flujo pulmonar?',
 ['Fístula de Blalock-Taussig modificada o conducto VD–AP (Sano)','Ligadura del conducto arterioso y septostomía','Derivación de Glenn bidireccional desde la primera semana','Bandaje de ambas arterias pulmonares de forma definitiva'],
 'El flujo pulmonar se controla con una fístula sistémico-pulmonar o con un conducto del VD a las arterias pulmonares.','Allen HD')
x(4,T5,'Lactante con anillo supramitral, válvula mitral en paracaídas, estenosis subaórtica y coartación. ¿Qué tiene?',
 ['Complejo de Shone','Síndrome de Williams','Síndrome de Noonan','Complejo de Eisenmenger'],
 'Es la asociación de lesiones obstructivas izquierdas en serie; el pronóstico depende sobre todo de la válvula mitral.','Allen HD')
x(4,T5,'En el abordaje híbrido del síndrome de ventrículo izquierdo hipoplásico, ¿qué se realiza?',
 ['Bandaje de ambas arterias pulmonares y stent en el ductus','Reconstrucción del arco aórtico con circulación extracorpórea','Cierre del conducto arterioso y fístula de Blalock-Taussig','Trasplante cardiaco en la primera semana de vida'],
 'Evita la circulación extracorpórea neonatal: el stent mantiene el flujo sistémico y los bandajes limitan el pulmonar; la reconstrucción se difiere.','Allen HD')
x(4,T5,'Recién nacido con coartación crítica y conducto arterioso amplio. ¿Por qué la presión arterial puede no mostrar diferencia entre brazo y pierna?',
 ['El ductus perfunde la aorta descendente e iguala las presiones','La coartación se localiza siempre antes de la subclavia derecha','La resistencia vascular sistémica es baja al nacer','El VI hipertrofiado compensa la obstrucción'],
 'Con el ductus abierto la aorta descendente recibe flujo del VD; el gradiente aparece al cerrarse, por eso su ausencia no excluye la lesión.','Park MK')
x(4,T5,'Recién nacido con estenosis aórtica crítica tratado con valvuloplastia con balón. ¿Cuál es la complicación más frecuente del procedimiento?',
 ['Insuficiencia aórtica','Bloqueo AV completo','Estenosis mitral','Coartación aórtica'],
 'La dilatación puede desgarrar las valvas; la insuficiencia aórtica es la complicación más común y puede progresar con el tiempo.','Allen HD')

# ---------- Cortocircuitos y síndromes ----------
x(1,T6,'¿Qué cardiopatía es característica del síndrome de Williams?',
 ['Estenosis aórtica supravalvular','Canal auriculoventricular completo','Coartación con válvula bicúspide','Estenosis valvular pulmonar displásica'],
 'Se debe a la deleción 7q11.23, que incluye el gen de la elastina; puede acompañarse de estenosis de ramas pulmonares e hipercalcemia.','Park MK')
x(1,T6,'¿Qué cardiopatías se asocian con la rubéola congénita?',
 ['Conducto arterioso y estenosis de ramas pulmonares','Tetralogía de Fallot y atresia pulmonar','Coartación y estenosis aórtica valvular','Anomalía de Ebstein y atresia tricuspídea'],
 'La tríada clásica incluye cataratas, sordera y cardiopatía (sobre todo PCA y estenosis periférica de ramas pulmonares).','Park MK')
x(2,T6,'Recién nacido con comunicación interauricular y ausencia de los pulgares. ¿Qué síndrome se sospecha?',
 ['Síndrome de Holt-Oram','Síndrome de Noonan','Síndrome de Williams','Síndrome de Alagille'],
 'El síndrome mano-corazón (TBX5) asocia defectos septales y anomalías del miembro superior.','Park MK')
x(2,T6,'¿Qué cardiopatía se asocia clásicamente con la exposición fetal a litio?',
 ['Anomalía de Ebstein','Tetralogía de Fallot','Coartación de aorta','Comunicación interauricular'],
 'El riesgo absoluto es bajo, pero se recomienda ecocardiografía fetal en embarazadas que toman litio.','Park MK')
x(3,T6,'Recién nacido con comunicación interauricular grande. ¿Por qué rara vez da síntomas en el periodo neonatal?',
 ['Depende de la distensibilidad del VD, baja al nacer','La presión de la aurícula izquierda es menor que la derecha','El foramen oval se cierra y reduce el defecto','La resistencia pulmonar baja impide el cortocircuito'],
 'El flujo por la CIA depende de la distensibilidad relativa de los ventrículos; aumenta conforme el VD se vuelve más distensible en los meses siguientes.','Park MK')
x(4,T6,'Lactante con síndrome de Down y canal auriculoventricular completo. ¿Por qué se repara en los primeros 6 meses?',
 ['Para evitar la enfermedad vascular pulmonar obstructiva','Porque el defecto se cierra solo si se espera más','Para prevenir la endocarditis antes de la vacunación','Porque la válvula mitral se vuelve estenótica al año'],
 'El hiperflujo y la presión pulmonar elevadas, más acentuados en el síndrome de Down, llevan pronto a cambios vasculares irreversibles.','Allen HD')
x(4,T6,'Recién nacido con colestasis, soplo sistólico que se irradia a la espalda y las axilas, y vértebras en mariposa. ¿Qué diagnóstico se sospecha?',
 ['Síndrome de Alagille','Síndrome de Williams','Rubéola congénita','Síndrome de Noonan'],
 'La estenosis periférica de las ramas pulmonares es la cardiopatía más frecuente en el síndrome de Alagille (JAG1/NOTCH2).','Park MK')
x(4,T6,'Recién nacido con coloboma, atresia de coanas, cardiopatía conotruncal, retraso del crecimiento y genitales hipoplásicos. ¿Qué gen se estudia?',
 ['CHD7','TBX5','JAG1','PTPN11'],
 'La asociación CHARGE se debe en la mayoría de los casos a variantes de CHD7; requiere evaluación cardiológica, auditiva y endocrinológica.','Allen HD')
x(4,T6,'Recién nacido con heterotaxia, isomerismo derecho y cardiopatía compleja. ¿Qué riesgo adicional obliga a una medida preventiva?',
 ['Asplenia con riesgo de sepsis: profilaxis con penicilina','Hipocalcemia grave por aplasia de paratiroides','Hipotiroidismo congénito por disgenesia tiroidea','Hipoglucemia persistente por hiperinsulinismo'],
 'El isomerismo derecho suele cursar con asplenia; se da profilaxis antibiótica y vacunación contra bacterias encapsuladas.','Allen HD')

# ---------- Conducto arterioso en el prematuro ----------
x(1,T7,'¿Qué estudio confirma un conducto arterioso permeable en el prematuro?',
 ['Ecocardiograma','Radiografía de tórax','Electrocardiograma','Gasometría arterial'],
 'La exploración orienta, pero solo la ecocardiografía confirma el ductus y su repercusión hemodinámica.','Hamrick SEG')
x(1,T7,'¿Qué complicación pulmonar aguda se asocia con un conducto arterioso amplio en el prematuro extremo?',
 ['Hemorragia pulmonar','Neumotórax a tensión','Quilotórax congénito','Atelectasia lobar'],
 'El hiperflujo pulmonar por un ductus amplio favorece el edema y la hemorragia pulmonar, sobre todo tras el surfactante.','Hamrick SEG')
x(2,T7,'Prematuro extremo que recibe hidrocortisona. ¿Qué complicación aumenta si además recibe indometacina?',
 ['Perforación intestinal espontánea','Hipertensión arterial grave','Hiperglucemia sin otros efectos','Insuficiencia suprarrenal'],
 'La combinación de indometacina y esteroides se asocia con perforación intestinal aislada en prematuros extremos.','Hamrick SEG')
x(2,T7,'¿Qué ventaja tiene el paracetamol frente al ibuprofeno para el cierre farmacológico del ductus?',
 ['Eficacia similar con menos efectos renales','Mayor eficacia en el prematuro de 23 semanas','Ausencia total de efectos hepáticos','Cierre definitivo con una sola dosis'],
 'En los estudios el paracetamol tiene eficacia comparable al ibuprofeno con menos oliguria y trombocitopenia; su seguridad a largo plazo sigue en estudio.','Hamrick SEG')
x(3,T7,'Prematuro de 27 semanas con ductus significativo, sin cierre tras dos ciclos de ibuprofeno y dependiente del ventilador. ¿Qué opción es razonable?',
 ['Valorar paracetamol o cierre por cateterismo','Tercer ciclo de ibuprofeno a doble dosis','Restringir líquidos a 60 mL/kg/día','Iniciar indometacina con hidrocortisona'],
 'Si el ductus persiste con repercusión clínica, se valoran el paracetamol o el cierre percutáneo, que ya es factible en prematuros pequeños.','Hamrick SEG')
x(4,T7,'¿Qué demostró el estudio TIPP sobre la indometacina profiláctica en recién nacidos de extremadamente bajo peso?',
 ['Menos ductus y HIV grave, sin más supervivencia sin secuelas','Mayor supervivencia sin discapacidad a los 18 meses','Menor displasia broncopulmonar y menos enterocolitis','Aumento de la hemorragia intraventricular grave'],
 'La profilaxis redujo el ductus y la hemorragia intraventricular grave, pero no cambió el desenlace combinado de muerte o discapacidad.','Schmidt B, Davis P')
x(4,T7,'Prematuro con ductus amplio y presión diastólica baja. ¿Qué hallazgo Doppler explica el riesgo de hipoperfusión intestinal?',
 ['Flujo diastólico retrógrado en la aorta descendente','Flujo continuo de derecha a izquierda por el ductus','Velocidad sistólica alta en la arteria pulmonar','Flujo anterógrado normal en la arteria mesentérica'],
 'El «robo» diastólico hacia la circulación pulmonar disminuye la perfusión mesentérica, renal y cerebral.','Hamrick SEG')
x(4,T7,'Prematuro al que se le ligó el conducto arterioso presenta estridor y dificultad para alimentarse. ¿Qué complicación se sospecha?',
 ['Parálisis de la cuerda vocal izquierda','Quilotórax por lesión del conducto torácico','Neumotórax izquierdo tardío','Recanalización del conducto arterioso'],
 'El nervio laríngeo recurrente izquierdo rodea el ductus y puede lesionarse en la ligadura; se confirma con laringoscopia.','Hamrick SEG')

# ---------- Hipertensión pulmonar persistente ----------
x(1,T8,'¿Qué factores empeoran la vasoconstricción pulmonar en la hipertensión pulmonar persistente del recién nacido?',
 ['Hipoxia, acidosis e hipotermia','Hiperoxia, alcalosis e hipertermia','Anemia leve y policitemia leve','Hipoglucemia aislada y fototerapia'],
 'La hipoxia alveolar y la acidosis son potentes vasoconstrictores pulmonares; se corrigen como parte del manejo inicial.','Lakshminrusimha')
x(1,T8,'¿Qué medicamento materno al final del embarazo se ha asociado con hipertensión pulmonar persistente del recién nacido?',
 ['Inhibidores selectivos de la recaptura de serotonina','Paracetamol en dosis habituales por dolor','Sulfato de magnesio para neuroprotección fetal','Insulina para el control de la diabetes gestacional'],
 'La exposición tardía a ISRS se asocia con un riesgo absoluto pequeño de HPPRN; también los AINE, por constricción ductal.','Abman SH')
x(2,T8,'¿Qué estudio confirma la hipertensión pulmonar persistente y descarta una cardiopatía estructural?',
 ['Ecocardiograma','Radiografía de tórax','Gasometría arterial','Prueba de hiperoxia'],
 'El eco muestra los cortocircuitos de derecha a izquierda por el ductus y el foramen, estima la presión pulmonar y valora la función ventricular.','Abman SH')
x(2,T8,'En la hipertensión pulmonar persistente del recién nacido, ¿qué meta de SpO₂ preductal se recomienda?',
 ['Entre 90 y 95 %','Siempre 100 %','Entre 75 y 80 %','Entre 80 y 85 %'],
 'La hiperoxia no aporta vasodilatación adicional y genera estrés oxidativo; se busca una saturación preductal en rango normal.','Lakshminrusimha')
x(3,T8,'¿Por qué se recomiendan sedación adecuada y mínima manipulación en el recién nacido con hipertensión pulmonar persistente?',
 ['El estrés libera catecolaminas y aumenta la resistencia pulmonar','La sedación produce vasodilatación pulmonar selectiva','La manipulación cierra el conducto arterioso','El llanto reduce la presión arterial pulmonar'],
 'La agitación y el dolor desencadenan crisis de hipoxemia por vasoconstricción pulmonar; se evitan la parálisis rutinaria y la hiperventilación.','Lakshminrusimha')
x(4,T8,'Recién nacido con hipertensión pulmonar persistente que no responde al óxido nítrico inhalado. ¿Qué vasodilatador pulmonar puede agregarse?',
 ['Sildenafil intravenoso','Nitroprusiato de sodio','Propranolol oral','Indometacina intravenosa'],
 'El sildenafil (inhibidor de la fosfodiesterasa 5) mejora la oxigenación en casos refractarios; se vigila la hipotensión sistémica.','Abman SH')
x(4,T8,'Recién nacido con hipertensión pulmonar, disfunción del VD y presión sistémica aceptable. ¿Qué fármaco combina efecto inotrópico y vasodilatador pulmonar?',
 ['Milrinona','Dopamina','Fenilefrina','Vasopresina'],
 'La milrinona es un inodilatador útil cuando hay disfunción ventricular; puede producir hipotensión sistémica.','Lakshminrusimha')
x(4,T8,'Recién nacido de término con hipertensión pulmonar grave refractaria a todo tratamiento, sin cardiopatía estructural, que fallece a los 20 días. ¿Qué diagnóstico se considera?',
 ['Displasia alveolocapilar con mala alineación de venas pulmonares','Hipertensión pulmonar por síndrome de aspiración de meconio','Taquipnea transitoria grave del recién nacido','Neumonía por estreptococo del grupo B'],
 'Es una malformación del desarrollo pulmonar, con frecuencia por variantes de FOXF1, y es letal; se diagnostica por biopsia o estudio genético.','Abman SH')
x(4,T8,'En la hipertensión pulmonar secundaria a síndrome de aspiración de meconio, ¿qué efecto tiene el surfactante?',
 ['Mejora la oxigenación y reduce la necesidad de ECMO','Cura la hipertensión pulmonar en todos los casos','Está contraindicado por riesgo de hemorragia','Aumenta la mortalidad por obstrucción'],
 'El meconio inactiva el surfactante; el surfactante en bolo o en lavado mejora la oxigenación y disminuye el uso de ECMO.','Lakshminrusimha')

# ---------- Arritmias y electrocardiograma ----------
x(1,T9,'¿Qué arritmia es la más frecuente y suele ser benigna en el recién nacido sano?',
 ['Extrasístoles auriculares aisladas','Taquicardia ventricular sostenida','Bloqueo AV completo','Fibrilación auricular'],
 'Las extrasístoles auriculares, incluso bloqueadas, son frecuentes y suelen desaparecer en semanas.','Park MK')
x(2,T9,'¿Qué antiarrítmico está contraindicado en lactantes con taquicardia supraventricular por riesgo de colapso cardiovascular?',
 ['Verapamilo intravenoso','Adenosina intravenosa','Propranolol oral','Amiodarona intravenosa'],
 'En lactantes el verapamilo puede causar hipotensión grave, bradicardia y asistolia; la adenosina es el fármaco de elección.','Brugada J')
x(2,T9,'Recién nacido en hipotermia terapéutica con frecuencia cardiaca de 85 lpm en ritmo sinusal y presión normal. ¿Cómo se interpreta?',
 ['Bradicardia sinusal esperable por la hipotermia','Bloqueo AV completo que requiere marcapasos','Hiperkalemia grave que requiere calcio','Signo de muerte encefálica'],
 'La hipotermia disminuye la frecuencia sinusal y prolonga el QT; si la perfusión es adecuada no requiere tratamiento.','Park MK')
x(4,T9,'Recién nacido con rabdomiomas cardiacos múltiples por esclerosis tuberosa. ¿Qué alteración del ritmo se asocia?',
 ['Preexcitación (WPW) y taquiarritmias','Bloqueo AV completo congénito aislado','Síndrome de QT largo tipo 3','Bradicardia sinusal por disfunción del nodo'],
 'Los rabdomiomas pueden actuar como vías accesorias; además suelen involucionar en los primeros años.','Allen HD')
x(4,T9,'Recién nacido febril con frecuencia cardiaca de 210 lpm. ¿Qué dato favorece taquicardia sinusal sobre supraventricular?',
 ['Variabilidad latido a latido y onda P de eje normal','Frecuencia fija, sin variación con el llanto','Inicio y terminación bruscos del episodio','Terminación del episodio con la adenosina'],
 'La taquicardia sinusal cambia con la fiebre, el llanto o la sedación y rara vez supera 220 lpm; la TSV tiene frecuencia fija e inicio súbito.','Park MK')
x(4,T9,'Recién nacido sano con un ritmo de QRS ancho a 140 lpm que alterna con ritmo sinusal de frecuencia similar, sin síntomas. ¿Qué es y qué se hace?',
 ['Ritmo idioventricular acelerado: benigno, solo vigilancia','Taquicardia ventricular: amiodarona de inmediato','Fibrilación ventricular: desfibrilación','Bloqueo de rama: marcapasos temporal'],
 'El ritmo idioventricular acelerado del neonato tiene una frecuencia cercana a la sinusal y suele resolverse solo.','Park MK')
x(4,T9,'Recién nacido de madre con anticuerpos anti-Ro, con exantema anular periorbitario y trombocitopenia, sin bloqueo AV. ¿Qué tiene?',
 ['Lupus neonatal; vigilar la conducción AV y el hígado','Sepsis tardía por estafilococo coagulasa negativo','Dermatitis seborreica del lactante','Síndrome de Kasabach-Merritt'],
 'Las manifestaciones cutáneas, hematológicas y hepáticas son transitorias; el bloqueo AV es la complicación grave y puede aparecer después.','Shah MJ')

# ---------- Hemodinamia y miocardio ----------
x(1,T10,'¿Qué signos clínicos tempranos sugieren bajo gasto cardiaco en el recién nacido?',
 ['Llenado capilar prolongado y extremidades frías','Piel caliente con pulsos saltones y amplios','Bradipnea con mucosas húmedas y rosadas','Hipertensión arterial con diuresis abundante'],
 'La presión arterial puede mantenerse al inicio; la perfusión periférica, el lactato y la diuresis alertan antes.','de Boode')
x(2,T10,'¿Qué relación describe la presión arterial media?',
 ['Gasto cardiaco por resistencia vascular sistémica','Frecuencia cardiaca por volumen sanguíneo total','Presión venosa central menos resistencia pulmonar','Hemoglobina por saturación arterial de oxígeno'],
 'Una presión normal puede coexistir con flujo sistémico bajo si la resistencia es alta; por eso se valora la perfusión y no solo la presión.','de Boode')
x(2,T10,'Recién nacido de 9 días con choque, arritmias, hepatitis y disfunción ventricular, cuya madre tuvo un cuadro febril al parto. ¿Qué etiología se sospecha?',
 ['Miocarditis por enterovirus (Coxsackie B)','Miocardiopatía por hijo de madre diabética','Fibroelastosis endocárdica primaria','Miocardiopatía por enfermedad de Pompe'],
 'Los enterovirus pueden causar miocarditis y hepatitis graves en las primeras semanas; se confirma con PCR y el manejo es de soporte.','Allen HD')
x(4,T10,'Lactante de 2 meses con llanto e irritabilidad al comer, diaforesis y cardiomegalia; el ECG muestra ondas Q profundas en DI y aVL. ¿Qué se sospecha?',
 ['Origen anómalo de la coronaria izquierda en la arteria pulmonar','Miocarditis viral aguda con derrame pericárdico grave','Miocardiopatía hipertrófica obstructiva','Comunicación interventricular grande no restrictiva'],
 'Al caer la presión pulmonar, la coronaria izquierda recibe poco flujo y produce isquemia e infarto anterolateral («angina» al comer).','Park MK')
x(4,T10,'Lactante con miocardiopatía dilatada, hipoglucemia hipocetósica y carnitina sérica muy baja. ¿Qué tratamiento puede revertir la miocardiopatía?',
 ['Suplemento de L-carnitina','Trasplante cardiaco inmediato','Esteroides en dosis altas','Inmunoglobulina intravenosa'],
 'La deficiencia primaria de carnitina (transportador OCTN2) causa una miocardiopatía que responde de forma notable a la carnitina oral.','Allen HD')
x(4,T10,'Recién nacido con choque cardiogénico por disfunción del VI. ¿Qué efecto favorable tiene la ventilación con presión positiva?',
 ['Disminuye la poscarga del VI y el trabajo respiratorio','Aumenta el retorno venoso y la precarga del VD','Eleva la resistencia vascular sistémica','Incrementa el consumo de oxígeno del miocardio'],
 'La presión intratorácica positiva reduce la presión transmural del VI y el gasto energético de respirar, aunque puede disminuir la precarga.','Allen HD')
