# Banco de Infectología Neonatal: sepsis, choque séptico y manejo hemodinámico.
# q() agrega un reactivo de la forma A; b() agrega su «hermano» de la forma B (mismo tema y nivel), que lo sustituye en el 2.º intento.
# La primera opción es siempre la correcta (el servidor baraja por intento).
T1='Definiciones y epidemiología';T2='Sepsis temprana: riesgo y prevención';T3='Microbiología'
T4='Diagnóstico de laboratorio';T5='Tratamiento antimicrobiano';T6='Sepsis tardía e infecciones asociadas a la atención'
T7='Fisiopatología del choque séptico';T8='Reconocimiento y monitorización hemodinámica'
T9='Reanimación: líquidos y vasoactivos';T10='Choque refractario y terapias adyuvantes'
A=[];B=[]
def q(l,t,s,o,e,c=0,f=None,en=0,tt=None):
    d={'l':l,'t':t,'s':s,'o':o,'e':e}
    if c:d['c']=1
    if f:d['f']=f
    if en:d['en']=1;d['tt']=tt
    A.append(d)
def b(s,o,e,c=0,f=None):
    d={'par':len(A),'s':s,'o':o,'e':e}
    if c:d['c']=1
    if f:d['f']=f
    B.append(d)
def lab(h,v):return {'k':'lab','h':h,'v':v}
def vit(v):return {'k':'vit','v':v}

# ======================= T1 · Definiciones y epidemiología =======================
q(1,T1,'Según la convención más utilizada, la sepsis neonatal de inicio TEMPRANO es la que se manifiesta:',
 ['En las primeras 72 h de vida','Después de los 7 días de vida','Solo en las primeras 6 h','Entre los 7 y los 28 días'],
 'La sepsis temprana (≤72 h; para estreptococo del grupo B suele usarse <7 días) refleja transmisión vertical. La tardía (>72 h) se asocia a adquisición horizontal y a cuidados hospitalarios.')
b('La sepsis neonatal de inicio TARDÍO se adquiere con mayor frecuencia por:',
 ['Transmisión horizontal: ambiente hospitalario, manos del personal y dispositivos invasivos','Transmisión transplacentaria exclusiva','Ascenso desde el tracto genital materno durante el trabajo de parto','Aspiración de líquido amniótico infectado'],
 'La sepsis tardía se relaciona con catéteres centrales, ventilación, nutrición parenteral y estancia prolongada; la temprana, con la colonización y la infección intraamniótica materna.')
q(1,T1,'¿En qué grupo de recién nacidos es más alta la incidencia de sepsis temprana con hemocultivo positivo?',
 ['Prematuros de muy bajo peso al nacer','RN de término por cesárea electiva','RN postérmino sanos','RN de término con lactancia exclusiva'],
 'La incidencia es de ≈0.5–1 por 1000 nacidos vivos en RN de término y aumenta más de 10 veces en los de muy bajo peso, en quienes la mortalidad también es mucho mayor.')
b('¿Cuál de los siguientes es el principal factor del RN asociado a mayor riesgo de sepsis?',
 ['La prematurez, por inmadurez inmunológica y menor paso transplacentario de IgG','El sexo femenino','El nacimiento por cesárea electiva','La lactancia materna exclusiva'],
 'La IgG materna cruza la placenta sobre todo en el tercer trimestre; el prematuro además tiene piel inmadura y requiere más procedimientos invasivos.')
q(1,T1,'Se define choque séptico neonatal, en términos clínicos, como:',
 ['Sepsis con disfunción cardiovascular (hipotensión o hipoperfusión) que requiere volumen y/o fármacos vasoactivos','Cualquier fiebre con hemocultivo positivo','Taquicardia aislada de 170 lpm','Leucocitosis mayor de 30 000/mm³'],
 'No hay una definición neonatal de consenso universal; en la práctica se reconoce por hipoperfusión (llenado capilar prolongado, lactato alto, oliguria) o hipotensión que exige soporte hemodinámico.')
q(2,T1,'El puntaje nSOFA (neonatal SOFA) para prematuros con sospecha de sepsis tardía evalúa:',
 ['Disfunción respiratoria, cardiovascular y hematológica (plaquetas)','Temperatura, frecuencia cardiaca y leucocitos','Apgar, peso y edad gestacional','Bilirrubina, creatinina y escala de Glasgow'],
 'El nSOFA suma puntos por soporte respiratorio y relación SpO₂/FiO₂, uso de vasoactivos o esteroides, y cifra de plaquetas; puntuaciones altas se asocian a mayor mortalidad.')
b('¿Para qué fue diseñado el puntaje nSOFA en la UCIN?',
 ['Para estimar el riesgo de mortalidad por disfunción orgánica en prematuros con sospecha de sepsis tardía','Para decidir el inicio de antibióticos en la sala de partos','Para calcular el riesgo de sepsis temprana a partir de datos maternos','Para diagnosticar meningitis sin punción lumbar'],
 'Es una herramienta de disfunción orgánica (respiratoria, cardiovascular y plaquetas), no de diagnóstico de infección; el riesgo de sepsis temprana se estima con otros instrumentos.')
q(3,T1,'Un RN de 4 días tiene hemocultivo positivo a estreptococo del grupo B. Según la clasificación por edad de presentación del EGB, ¿cómo se clasifica?',
 ['Enfermedad temprana por EGB (0–6 días)','Enfermedad tardía por EGB (7–89 días)','Enfermedad de inicio muy tardío','No puede clasificarse sin punción lumbar'],
 'Para EGB se usa la clasificación temprana (0–6 días) y tardía (7–89 días); la profilaxis intraparto reduce solo la enfermedad temprana.',c=1)
b('Lactante de 5 semanas con meningitis por estreptococo del grupo B. Su madre recibió profilaxis intraparto adecuada. ¿Cómo se interpreta?',
 ['Enfermedad tardía por EGB, que la profilaxis intraparto no previene','Falla de la profilaxis que obliga a investigar alergia materna','Enfermedad temprana por EGB','Contaminación del cultivo'],
 'La enfermedad tardía (7–89 días) puede adquirirse de la madre o de la comunidad después del parto; su incidencia no disminuyó con la profilaxis intraparto y la meningitis es frecuente.',c=1)
q(3,T1,'¿Qué distingue a la sepsis neonatal del concepto de «sepsis» pediátrica basado en criterios de SIRS?',
 ['En el neonato los signos son inespecíficos y los criterios de SIRS no discriminan bien; se privilegian disfunción orgánica, riesgo y cultivos','En el neonato la fiebre está presente en más del 90 % de los casos','Los criterios de SIRS neonatales son idénticos a los del adulto','En el neonato la sepsis solo se diagnostica con leucocitosis'],
 'El RN puede presentarse con hipotermia, apnea, intolerancia alimentaria o letargia; la taquicardia y la leucocitosis tienen bajo valor predictivo. Por eso los consensos recientes se centran en disfunción orgánica.')
b('¿Cuál de las siguientes manifestaciones puede ser la ÚNICA señal inicial de sepsis en un prematuro?',
 ['Aumento de apneas y bradicardias','Fiebre mayor de 39 °C en todos los casos','Exantema petequial generalizado siempre presente','Rigidez de nuca'],
 'Los signos de sepsis neonatal son sutiles: apneas, inestabilidad térmica, intolerancia alimentaria, hiperglucemia, letargia o mala perfusión. La fiebre alta y la rigidez de nuca son poco frecuentes.')
q(4,T1,'¿Por qué el hemocultivo positivo como estándar de oro subestima la carga real de sepsis neonatal?',
 ['Los volúmenes de muestra pequeños, la bacteriemia de baja densidad y los antibióticos intraparto reducen la sensibilidad','Porque los hemocultivos tienen especificidad muy baja','Porque las bacterias neonatales no crecen en medios estándar','Porque el hemocultivo solo detecta hongos'],
 'Con 0.5 mL la sensibilidad disminuye notablemente ante bacteriemias de baja densidad; los antibióticos maternos esterilizan cultivos. Aun así, la «sepsis con cultivo negativo» tratada prolongadamente es un problema de uso excesivo de antibióticos.')
b('La llamada «sepsis con cultivo negativo» tratada por 7 días o más en RN asintomáticos se asocia con:',
 ['Más enterocolitis necrosante, sepsis tardía, candidiasis invasiva y mortalidad en prematuros','Menor riesgo de displasia broncopulmonar','Mejor neurodesarrollo','Ningún efecto adverso conocido'],
 'Los cursos prolongados de antibióticos empíricos alteran el microbioma y se asocian a desenlaces adversos; por eso se recomienda suspender a las 36–48 h si los cultivos son negativos y el RN está bien.')

# ======================= T2 · Sepsis temprana: riesgo y prevención =======================
q(1,T2,'La profilaxis antibiótica intraparto contra el estreptococo del grupo B se considera ADECUADA cuando:',
 ['Se administra penicilina, ampicilina o cefazolina al menos 4 h antes del nacimiento','Se administra cualquier antibiótico 1 h antes del nacimiento','Se administra clindamicina 2 h antes','Se administra vancomicina oral durante el embarazo'],
 'Solo la penicilina G, la ampicilina o la cefazolina IV ≥4 h antes del parto se consideran adecuadas para el RN. Clindamicina y vancomicina no se consideran adecuadas para fines de evaluación neonatal.')
b('Madre colonizada por EGB que recibió clindamicina IV 6 h antes del parto por alergia a penicilina. Para la evaluación del RN, esta profilaxis se considera:',
 ['Inadecuada','Adecuada, por haberse dado más de 4 h antes','Adecuada solo si el RN es prematuro','Equivalente a dos dosis de penicilina'],
 'Para el algoritmo neonatal solo cuentan penicilina, ampicilina o cefazolina ≥4 h. En alergia de bajo riesgo de anafilaxia se prefiere cefazolina.')
q(1,T2,'¿Cuándo se recomienda realizar el cultivo vaginal-rectal de tamizaje para EGB en la embarazada (ACOG, 2020)?',
 ['Entre las 36 0/7 y 37 6/7 semanas de gestación','En la primera consulta prenatal','A las 28 semanas','Solo si hay fiebre intraparto'],
 'El tamizaje universal a las 36–37 semanas predice mejor la colonización al momento del parto, que puede ocurrir hasta 5 semanas después.')
b('¿En cuál de las siguientes situaciones está indicada la profilaxis intraparto para EGB sin importar el resultado del tamizaje?',
 ['Antecedente de un hijo previo con enfermedad invasiva por EGB','Cesárea programada sin trabajo de parto ni ruptura de membranas','Embarazo de término con cultivo negativo a las 36 semanas','Madre con lactancia previa exitosa'],
 'También está indicada con bacteriuria por EGB en el embarazo actual. En la cesárea sin trabajo de parto ni ruptura de membranas no se requiere aunque la madre esté colonizada.')
q(2,T2,'¿Cuál de los siguientes es un factor de riesgo materno de sepsis temprana?',
 ['Ruptura de membranas de 18 h o más','Diabetes gestacional controlada con dieta','Cesárea electiva sin trabajo de parto','Hipotiroidismo materno tratado'],
 'Los principales factores son colonización por EGB sin profilaxis adecuada, infección intraamniótica, fiebre materna, ruptura de membranas ≥18 h y prematurez.')
q(2,T2,'¿Qué datos maternos emplea la calculadora de riesgo de sepsis temprana (Kaiser) para estimar el riesgo previo al examen del RN?',
 ['Edad gestacional, temperatura máxima intraparto, horas de ruptura de membranas, estado de EGB y tipo y momento de los antibióticos intraparto','Edad materna, paridad y tipo de parto','Peso materno, glucemia y presión arterial','Grupo sanguíneo y anticuerpos irregulares'],
 'La calculadora combina el riesgo previo (incidencia local y datos maternos) con la clasificación clínica del RN; se validó en RN de ≥34–35 semanas.')
b('¿En qué población está validada la calculadora de riesgo de sepsis temprana de Kaiser Permanente?',
 ['RN de 34 semanas o más','Prematuros menores de 30 semanas','Lactantes de 1 a 3 meses','Únicamente RN de madres sin EGB'],
 'No debe aplicarse a prematuros <34 semanas, en quienes la AAP propone un abordaje basado en las circunstancias del nacimiento pretérmino.')
q(2,T2,'Según la AAP (2018), en el RN de ≥35 semanas, ¿cuáles son los tres enfoques aceptados para evaluar el riesgo de sepsis temprana?',
 ['Categorización por factores de riesgo, evaluación multivariada (calculadora) y observación clínica seriada','Hemocultivo universal, PCR seriada y punción lumbar','Antibióticos a todo RN con madre colonizada','Biometría a las 6 h, 12 h y 24 h a todos los RN'],
 'Cada centro elige el enfoque; los tres buscan identificar al RN infectado reduciendo la exposición innecesaria a antibióticos.')
b('En la estrategia de «observación clínica seriada» para RN de ≥35 semanas con factores de riesgo, ¿qué es indispensable?',
 ['Exploraciones estandarizadas y frecuentes por personal capacitado, con un plan claro de escalamiento','Biometría hemática cada 6 h','Antibióticos profilácticos por 48 h','Separar al RN de la madre en la UCIN'],
 'La vigilancia estructurada en las primeras 24–48 h permite detectar signos tempranos; requiere recursos y protocolos definidos.')
q(3,T2,'La infección intraamniótica («triple I») se sospecha clínicamente cuando hay fiebre materna intraparto ≥39 °C, o ≥38 °C persistente, acompañada de:',
 ['Leucocitosis materna, secreción cervical purulenta o taquicardia fetal (>160 lpm)','Hipertensión arterial materna','Glucosuria materna','Polihidramnios'],
 'La fiebre materna aislada no equivale a infección intraamniótica; el diagnóstico confirmado requiere estudio del líquido amniótico o la placenta.')
b('RN de 39 semanas, asintomático a las 2 h de vida. Su madre tuvo fiebre de 38.2 °C aislada que no se repitió, sin otros datos. ¿Cuál es el abordaje más adecuado?',
 ['Estimar el riesgo (p. ej., con la calculadora) y vigilar clínicamente; no iniciar antibióticos de forma automática','Hemocultivo, punción lumbar y antibióticos de 10 días','Antibióticos sin cultivos por 48 h','Exsanguinotransfusión'],
 'Una fiebre materna aislada y transitoria no cumple criterios de triple I; la estimación de riesgo individual evita tratar innecesariamente a RN sanos.',c=1)
q(3,T2,'RN de 37 semanas, 3 h de vida, asintomático. Madre con EGB positivo que recibió ampicilina 2 h antes del parto; ruptura de membranas de 10 h, sin fiebre. ¿Conducta?',
 ['Vigilancia clínica intrahospitalaria al menos 36–48 h; sin estudios ni antibióticos de rutina','Hemocultivo y antibióticos empíricos','Alta a las 12 h','Punción lumbar inmediata'],
 'La profilaxis inadecuada (<4 h) sin otros factores en un RN de buen aspecto requiere observación; si aparece algún signo se evalúa y trata.',c=1)
q(4,T2,'RN de 33 semanas, nacido por trabajo de parto pretérmino espontáneo con ruptura de membranas de 30 h y madre febril. ¿Recomendación de la AAP (2019) para prematuros ≤34 6/7 semanas?',
 ['Hemocultivo e inicio de ampicilina y gentamicina (considerar punción lumbar)','Solo observación clínica','Usar la calculadora de Kaiser y decidir','Iniciar vancomicina y meropenem'],
 'El parto pretérmino espontáneo con ruptura prolongada e infección intraamniótica sospechada es de alto riesgo; se cultivan y se inician antibióticos empíricos de primera línea.',c=1)
b('Prematuro de 32 semanas con trabajo de parto pretérmino espontáneo, sin ruptura prolongada, madre afebril y sin datos de infección intraamniótica. ¿Abordaje recomendado?',
 ['Individualizar: el riesgo es intermedio; puede observarse o, si hay datos clínicos, cultivar e iniciar antibióticos','Antibióticos de amplio espectro por 14 días','Punción lumbar universal','Considerarlo de riesgo nulo sin vigilancia'],
 'El trabajo de parto pretérmino espontáneo puede deberse a infección intraamniótica oculta; sin otros factores, la decisión se individualiza según el estado del RN.',c=1)
q(4,T2,'¿Cuál de las siguientes estrategias NO ha mostrado reducir la sepsis temprana por EGB?',
 ['Lavado vaginal con clorhexidina durante el trabajo de parto','Profilaxis intraparto con penicilina','Tamizaje universal a las 36–37 semanas','Profilaxis en madres con bacteriuria por EGB'],
 'La clorhexidina vaginal no redujo la sepsis neonatal en ensayos controlados. Las vacunas maternas contra EGB están en desarrollo.')
b('Respecto a la sepsis temprana por EGB tras la implementación del tamizaje universal y la profilaxis intraparto, es correcto que:',
 ['Su incidencia disminuyó más de 80 %, pero la enfermedad tardía no cambió','Desapareció la sepsis temprana por EGB','Aumentó la sepsis tardía por EGB al doble','Aumentó la sepsis temprana por Listeria de forma notable'],
 'La profilaxis evita la transmisión vertical durante el parto; los casos tardíos no se previenen. Persisten casos tempranos por falsos negativos del tamizaje o profilaxis omitida.')
q(2,T2,'RN de término con madre con infección intraamniótica que ahora tiene buen aspecto. Si se usa el enfoque por categorías de riesgo, ¿qué corresponde?',
 ['Hemocultivo e inicio de antibióticos empíricos','Solo observación por 12 h','Alta temprana con cita en 48 h','Biometría hemática a las 24 h sin cultivo'],
 'En el enfoque categórico, la infección intraamniótica materna indica cultivo y antibióticos; con la calculadora o la observación seriada muchos de estos RN pueden evitar el tratamiento.',c=1)
b('RN de término, buen aspecto, madre con infección intraamniótica. Con la calculadora de Kaiser el riesgo estimado es 0.6/1000 después de la exploración. ¿Recomendación de la calculadora?',
 ['Vigilancia clínica de rutina sin cultivos ni antibióticos','Hemocultivo y antibióticos empíricos','Hemocultivo sin antibióticos y signos vitales cada 4 h','Punción lumbar inmediata'],
 'Con riesgo <1/1000 y RN de buen aspecto la calculadora recomienda cuidados de rutina; con 1–3/1000, cultivo y vigilancia; ≥3/1000, antibióticos empíricos.',c=1)

# ======================= T3 · Microbiología =======================
q(1,T3,'El agente más frecuente de sepsis temprana en RN de término en la mayoría de los países con tamizaje es:',
 ['Estreptococo del grupo B (Streptococcus agalactiae)','Staphylococcus epidermidis','Pseudomonas aeruginosa','Candida albicans'],
 'Pese a la profilaxis, el EGB sigue siendo el principal agente en RN de término; E. coli predomina en prematuros de muy bajo peso.')
b('¿Cuál es el agente más frecuente de sepsis TARDÍA en prematuros de muy bajo peso?',
 ['Estafilococos coagulasa negativos','Estreptococo del grupo B','Listeria monocytogenes','Haemophilus influenzae'],
 'Los estafilococos coagulasa negativos se asocian a catéteres centrales; aunque su mortalidad es menor, aumentan la estancia y la morbilidad neurológica.')
q(1,T3,'Listeria monocytogenes presenta resistencia intrínseca a:',
 ['Cefalosporinas','Ampicilina','Gentamicina combinada con ampicilina','Penicilina a dosis altas'],
 'Por eso la ampicilina forma parte del esquema empírico neonatal; una cefalosporina sola no cubre Listeria ni enterococo.')
q(2,T3,'RN prematuro con sepsis temprana, líquido amniótico teñido de color café, exantema granulomatoso y hepatoesplenomegalia. ¿Agente más probable?',
 ['Listeria monocytogenes','Estreptococo del grupo B','Staphylococcus aureus','Klebsiella pneumoniae'],
 'La granulomatosis infantiséptica con microabscesos y el meconio en prematuros sugieren Listeria. En el Gram se ven bacilos grampositivos que pueden confundirse con difteroides.',c=1)
b('En un RN con sepsis, el Gram del hemocultivo muestra bacilos grampositivos cortos. La madre tuvo un cuadro febril «gripal» una semana antes del parto. ¿Qué antibiótico NO debe faltar?',
 ['Ampicilina','Cefotaxima sola','Vancomicina sola','Metronidazol'],
 'Los bacilos grampositivos en un neonato séptico deben tratarse como Listeria hasta demostrar lo contrario; la ampicilina (con gentamicina para sinergia) es el tratamiento de elección.',c=1)
q(2,T3,'¿Cuál de los siguientes agentes produce con mayor frecuencia sepsis tardía con alta mortalidad y obliga a retirar el catéter central?',
 ['Staphylococcus aureus','Estafilococo coagulasa negativo con un hemocultivo aislado','Corynebacterium en un solo cultivo','Micrococcus'],
 'En bacteriemias por S. aureus, gramnegativos o Candida se recomienda retirar el catéter central; con estafilococos coagulasa negativos puede intentarse conservarlo si hay respuesta rápida.')
b('En un prematuro con catéter central, ¿cuál de los siguientes aislamientos en hemocultivo obliga a retirar el catéter?',
 ['Candida spp.','Estafilococo coagulasa negativo con respuesta clínica rápida','Un solo cultivo con Bacillus spp. considerado contaminante','Micrococcus en un frasco aislado'],
 'La candidemia con catéter retenido se asocia a fungemia persistente, mayor mortalidad y peor neurodesarrollo.')
q(2,T3,'Las enterobacterias productoras de betalactamasas de espectro extendido (BLEE) son resistentes a:',
 ['Cefalosporinas de tercera generación como la cefotaxima','Carbapenémicos como el meropenem','Colistina','Amikacina en todos los casos'],
 'En brotes por BLEE (Klebsiella, E. coli) el tratamiento de elección es un carbapenémico; los aminoglucósidos pueden conservar actividad según el antibiograma.')
b('¿Qué práctica en la UCIN favorece la aparición de enterobacterias BLEE?',
 ['El uso empírico amplio de cefalosporinas de tercera generación','El lavado de manos con alcohol gel','La alimentación con leche humana','El contacto piel con piel'],
 'El uso rutinario de cefalosporinas de tercera generación selecciona BLEE y Candida; por eso la ampicilina con gentamicina sigue siendo el esquema empírico de primera línea.')
q(3,T3,'RN de 10 días con fiebre, convulsiones y vesículas en la piel cabelluda. ¿Agente que debe tratarse de inmediato?',
 ['Virus del herpes simple','Estreptococo del grupo B exclusivamente','Citomegalovirus','Rubéola'],
 'El herpes neonatal se manifiesta entre los días 5 y 21; las vesículas pueden faltar en la enfermedad diseminada o del SNC. Se inicia aciclovir sin esperar resultados.',c=1)
b('RN de 9 días con cuadro séptico, transaminasas de 1200 UI/L, coagulopatía y cultivos bacterianos negativos, sin lesiones cutáneas. ¿Qué diagnóstico debe considerarse y tratarse empíricamente?',
 ['Herpes simple diseminado; iniciar aciclovir IV','Ictericia por leche materna','Hepatitis B aguda','Atresia de vías biliares'],
 'La hepatitis con coagulopatía en un neonato séptico sugiere herpes diseminado; más de un tercio de los casos no tiene vesículas. Se envían PCR de sangre, LCR y superficies.',c=1)
q(3,T3,'En la época de enterovirus (verano-otoño), un RN de 2 semanas con fiebre, exantema, miocarditis y hepatitis con cultivos bacterianos negativos probablemente tiene:',
 ['Infección por enterovirus (o parechovirus)','Sepsis por EGB oculta','Toxoplasmosis congénita','Sífilis congénita temprana'],
 'Los enterovirus y parechovirus causan cuadros sépticos con miocarditis, hepatitis y meningoencefalitis; la PCR en sangre y LCR confirma y evita antibióticos prolongados.',c=1)
q(3,T3,'En prematuros de <1000 g, ¿qué factor favorece más la candidiasis invasiva?',
 ['Uso de cefalosporinas de tercera generación y catéter central prolongado','Lactancia materna exclusiva','Alimentación enteral temprana','Contacto piel con piel'],
 'Otros factores: antagonistas H₂/inhibidores de bomba, esteroides posnatales, nutrición parenteral, intubación y cirugía abdominal.')
b('Prematuro de 760 g, día 18, con catéter central y cefalosporina de tercera generación. Presenta hiperglucemia, trombocitopenia de 35 000/mm³ e inestabilidad. ¿Qué infección debe cubrirse empíricamente además de bacterias?',
 ['Candidiasis invasiva','Toxoplasmosis','Rubéola','Sífilis'],
 'La trombocitopenia y la hiperglucemia en un prematuro extremo con factores de riesgo orientan a candidemia; se toman cultivos y se inicia antifúngico.',c=1)
q(4,T3,'Prematuro con sepsis tardía por Klebsiella pneumoniae productora de carbapenemasa (KPC). ¿Cuál es la mejor opción según el antibiograma habitual?',
 ['Ceftazidima-avibactam (con o sin un aminoglucósido activo)','Meropenem en monoterapia','Ampicilina','Cefotaxima'],
 'Las KPC hidrolizan carbapenémicos; ceftazidima-avibactam conserva actividad contra KPC (no contra metalobetalactamasas). La colistina es alternativa con más toxicidad.')

# ======================= T4 · Diagnóstico de laboratorio =======================
q(1,T4,'¿Cuál es el volumen mínimo de sangre recomendado para un hemocultivo neonatal?',
 ['1 mL','0.1 mL','0.3 mL','5 mL obligatoriamente'],
 'Con ≥1 mL la sensibilidad es alta incluso con bacteriemias de baja densidad; volúmenes de 0.5 mL pierden casos.')
b('¿Cuál es la principal causa de hemocultivos falsamente negativos en el neonato?',
 ['Volumen de sangre insuficiente','Uso de botellas pediátricas','Toma de la muestra por vena periférica','Procesamiento en sistema automatizado'],
 'Inocular al menos 1 mL mejora la sensibilidad; los antibióticos intraparto también reducen la positividad.')
q(1,T4,'La proteína C reactiva en la sepsis neonatal:',
 ['Se eleva tarde (6–12 h) y su utilidad principal es la normalidad seriada para suspender antibióticos','Es el mejor marcador para iniciar antibióticos al nacer','Tiene valor predictivo positivo mayor de 95 %','Nunca se eleva por causas no infecciosas'],
 'La PCR aumenta también por asfixia, ruptura prolongada de membranas, SAM o cirugía. Dos valores normales separados 24 h tienen alto valor predictivo negativo.')
b('¿Qué marcador aumenta de forma FISIOLÓGICA en las primeras 24–48 h de vida, lo que limita su interpretación en la sepsis temprana?',
 ['Procalcitonina','Hemoglobina','Glucosa','Sodio'],
 'La procalcitonina tiene un pico fisiológico posnatal; deben usarse valores de referencia por hora de vida. Es más útil en sepsis tardía.')
q(2,T4,'El índice de neutrófilos inmaduros/totales (I/T) sugestivo de infección es:',
 ['≥0.2','≥0.02','≥0.8','≤0.1'],
 'El I/T tiene buen valor predictivo negativo pero bajo positivo; puede elevarse por estrés perinatal. La neutropenia es más específica que la leucocitosis.')
q(2,T4,'Observe la biometría hemática de un RN de 34 semanas con 18 h de vida, letárgico y con mala perfusión. ¿Interpretación?',
 ['Neutropenia con desviación a la izquierda (I/T elevado) y trombocitopenia: muy sugestivas de sepsis','Biometría normal para la edad','Leucemia congénita','Anemia por pérdida aguda como único problema'],
 'Neutrófilos totales bajos, bandas altas e I/T de 0.44 indican consumo y liberación de formas inmaduras; la trombocitopenia apoya el diagnóstico.',c=1,
 f=lab('Biometría hemática',{'Leucocitos':'3 400 /mm³','Neutrófilos totales':'900 /mm³','Bandas + metamielocitos':'400 /mm³','Índice I/T':'0.44','Hemoglobina':'15.8 g/dL','Plaquetas':'86 000 /mm³'}))
b('Observe la biometría de un prematuro de 29 semanas a las 4 h de vida, hijo de madre con preeclampsia grave, con buena perfusión y sin otros factores de riesgo. ¿Interpretación?',
 ['Neutropenia probablemente por preeclampsia materna, con I/T normal; vigilar y repetir','Sepsis confirmada: iniciar meropenem','Leucemia congénita','Biometría que obliga a punción lumbar inmediata'],
 'La preeclampsia suprime la producción medular de neutrófilos en las primeras 72 h. Con I/T normal y sin factores infecciosos, el patrón no indica sepsis por sí solo.',c=1,
 f=lab('Biometría hemática',{'Leucocitos':'4 100 /mm³','Neutrófilos totales':'1 000 /mm³','Bandas + metamielocitos':'40 /mm³','Índice I/T':'0.04','Hemoglobina':'17.5 g/dL','Plaquetas':'110 000 /mm³'}))
q(2,T4,'¿En qué RN con sospecha de sepsis temprana está indicada la punción lumbar?',
 ['Con hemocultivo positivo, signos neurológicos o alta sospecha clínica de sepsis','En todo RN con madre colonizada por EGB','En todo RN asintomático con ruptura de 18 h','Nunca en las primeras 72 h'],
 'Hasta un tercio de las meningitis neonatales tienen hemocultivo negativo; si el RN está inestable, la punción se difiere y se dan dosis meníngeas.')
b('RN séptico inestable (requiere adrenalina y ventilación) en quien no es seguro realizar punción lumbar. ¿Conducta?',
 ['Iniciar antibióticos a dosis para meningitis y diferir la punción hasta que esté estable','Retrasar los antibióticos hasta hacer la punción','Dar antibióticos a dosis bajas hasta contar con el LCR','No hacer nunca la punción'],
 'Los antibióticos no deben retrasarse. El LCR obtenido después puede conservar la pleocitosis y permitir detectar el agente por PCR.',c=1)
q(3,T4,'Observe el estudio citoquímico del LCR de un RN de 10 días con fiebre e irritabilidad. ¿Diagnóstico y conducta?',
 ['Meningitis bacteriana probable por EGB: ampicilina a dosis meníngeas más gentamicina o cefotaxima, por al menos 14 días','LCR normal para la edad','Meningitis viral: suspender antibióticos','Hemorragia intraventricular sin infección'],
 'Pleocitosis con predominio de PMN, hipoglucorraquia e hiperproteinorraquia indican meningitis bacteriana; los cocos grampositivos en cadenas sugieren EGB.',c=1,
 f=lab('Líquido cefalorraquídeo',{'Aspecto':'Turbio','Leucocitos':'1 250 /mm³ (PMN 88 %)','Glucosa LCR / sérica':'14 / 82 mg/dL','Proteínas':'290 mg/dL','Eritrocitos':'40 /mm³','Tinción de Gram':'Cocos grampositivos en cadenas'}))
b('Observe el LCR de un RN de 6 días con sepsis. ¿Diagnóstico más probable y esquema empírico?',
 ['Meningitis por gramnegativo: cefalosporina de 3.ª/4.ª generación (cefotaxima o cefepima) con ampicilina hasta tener la identificación','LCR normal para la edad','Meningitis por EGB: ampicilina sola por 7 días','Meningitis tuberculosa'],
 'Bacilos gramnegativos en el LCR obligan a una cefalosporina con buena penetración (cefotaxima, o cefepima/ceftazidima si no hay cefotaxima). La duración es de al menos 21 días.',c=1,
 f=lab('Líquido cefalorraquídeo',{'Aspecto':'Turbio','Leucocitos':'2 100 /mm³ (PMN 90 %)','Glucosa LCR / sérica':'10 / 76 mg/dL','Proteínas':'410 mg/dL','Eritrocitos':'25 /mm³','Tinción de Gram':'Bacilos gramnegativos'}))
q(3,T4,'RN de término asintomático en antibióticos empíricos por factores de riesgo. Hemocultivo sin crecimiento a las 36 h y PCR de 0.4 y 0.6 mg/dL a las 12 y 36 h. ¿Conducta?',
 ['Suspender los antibióticos','Completar 7 días por «sepsis con cultivo negativo»','Agregar vancomicina','Realizar punción lumbar antes de suspender'],
 'Con hemocultivo negativo a 36–48 h y RN clínicamente bien, la recomendación es suspender. La mayoría de los hemocultivos positivos crecen en menos de 36 h.',c=1)
b('¿Cuánto tiempo suele requerir un hemocultivo neonatal verdaderamente positivo para crecer en sistemas automatizados?',
 ['La gran mayoría crece en menos de 36 h','Al menos 5 días','Al menos 72 h en todos los casos','Más de 7 días'],
 'Más del 90 % de los patógenos se detectan antes de 36 h; por eso se justifica la suspensión a las 36–48 h si el RN está bien.')
q(3,T4,'En la sepsis tardía del prematuro con catéter central, la toma correcta de cultivos incluye:',
 ['Hemocultivo periférico y del catéter, y valorar urocultivo por sondeo o punción y punción lumbar','Solo hemocultivo por el catéter','Urocultivo por bolsa colectora','Cultivo de la punta del catéter sin hemocultivo'],
 'En la sepsis tardía las infecciones urinarias y la meningitis son más frecuentes que en la temprana; la bolsa colectora no es válida para urocultivo.')
b('¿Por qué el urocultivo NO forma parte de la evaluación de la sepsis TEMPRANA (primeras 72 h)?',
 ['La infección urinaria es rara en las primeras 72 h y el rendimiento es muy bajo','Porque la orina del RN es estéril aun con infección','Porque la punción suprapúbica está contraindicada','Porque el urocultivo tarda 2 semanas'],
 'La bacteriuria en la sepsis temprana suele reflejar siembra hematógena; en la tardía la pielonefritis es una causa relevante.')
q(4,T4,'Un RN con meningitis por gramnegativos ya tratado presenta fiebre persistente, aumento del perímetro cefálico y convulsiones focales. ¿Qué estudio solicita y qué busca?',
 ['Imagen cerebral (ecografía, TC o RM) para buscar absceso, ventriculitis o hidrocefalia','Electrocardiograma para QT largo','Biometría para descartar anemia','Radiografía de cráneo para fracturas'],
 'Citrobacter koseri y Cronobacter se asocian a abscesos cerebrales. En la meningitis por gramnegativos se recomienda neuroimagen y repetir LCR a las 24–48 h para documentar esterilización.',c=1)
b('En la meningitis neonatal por gramnegativos, ¿por qué se recomienda repetir la punción lumbar a las 24–48 h de tratamiento?',
 ['Para documentar la esterilización del LCR; un cultivo persistentemente positivo cambia el pronóstico y el manejo','Para medir niveles de gentamicina','Para descartar hemorragia por la primera punción','No se recomienda repetirla'],
 'La persistencia de cultivo positivo sugiere foco parameníngeo, resistencia o dosis insuficiente; la duración del tratamiento se cuenta a partir del primer cultivo negativo.')
q(4,T4,'Interpretación de un LCR traumático en un RN: 12 000 eritrocitos/mm³ y 60 leucocitos/mm³, con biometría de 5 000 000 eritrocitos y 10 000 leucocitos. ¿Qué es correcto?',
 ['Los leucocitos esperados por contaminación son ≈24/mm³, por lo que persiste pleocitosis; los ajustes son poco fiables y debe tratarse como posible meningitis','La pleocitosis se explica por completo por la sangre','Un LCR traumático descarta meningitis','Debe repetirse la punción en 2 semanas antes de tratar'],
 'Esperado = eritrocitos LCR × (leucocitos/eritrocitos en sangre) = 12 000 × 10 000/5 000 000 = 24. Las fórmulas de corrección pierden casos; el cultivo y la PCR son decisivos.',c=1)
b('¿Cuál es el rango aproximado de leucocitos en LCR considerado normal en un RN de término en la primera semana de vida?',
 ['Hasta ≈20 células/mm³','Siempre 0 células/mm³','Hasta 200 células/mm³','Hasta 1000 células/mm³'],
 'Los neonatos tienen celularidad y proteínas mayores que los lactantes; las proteínas pueden ser normales hasta ≈100–150 mg/dL (más en prematuros).')

# ======================= T5 · Tratamiento antimicrobiano =======================
q(1,T5,'Esquema empírico de primera línea para la sepsis temprana:',
 ['Ampicilina más gentamicina','Vancomicina más meropenem','Ceftriaxona sola','Clindamicina más metronidazol'],
 'Cubre EGB, Listeria, enterococo y la mayoría de E. coli; se ajusta según cultivos y se suspende si son negativos a las 36–48 h.')
b('Esquema empírico más utilizado para sepsis tardía en la UCIN cuando no hay brote por multirresistentes:',
 ['Vancomicina (u oxacilina) más un aminoglucósido, ajustado a la epidemiología local','Ampicilina sola','Ceftriaxona sola','Fluconazol solo'],
 'El esquema cubre estafilococos y gramnegativos; la vancomicina se suspende si los cultivos no muestran estafilococo resistente a meticilina.')
q(1,T5,'¿Por qué se evita la ceftriaxona en el recién nacido?',
 ['Desplaza la bilirrubina de la albúmina y precipita con calcio intravenoso','Porque no penetra al sistema nervioso central','Porque produce ototoxicidad grave','Porque no cubre gramnegativos'],
 'En neonatos con hiperbilirrubinemia o que reciben calcio IV se usa cefotaxima o, si no está disponible, cefepima o ceftazidima.')
b('¿Qué toxicidad de los aminoglucósidos obliga a vigilar niveles séricos en tratamientos de más de 48 h?',
 ['Nefrotoxicidad y ototoxicidad','Síndrome del hombre rojo','Hepatitis fulminante','Prolongación del QT'],
 'Los niveles valle altos se asocian a nefrotoxicidad; la ototoxicidad puede ser irreversible y se potencia con diuréticos de asa.')
q(2,T5,'Dosis de gentamicina en un RN de término de 3 días de vida:',
 ['4–5 mg/kg cada 24 h','7.5 mg/kg cada 8 h','1 mg/kg cada 6 h','15 mg/kg cada 12 h'],
 'En el neonato se usan dosis altas con intervalos prolongados (24–48 h según edad gestacional y posnatal) por su mayor volumen de distribución y menor depuración renal.')
q(2,T5,'Duración recomendada del tratamiento de una bacteriemia por EGB sin foco meníngeo:',
 ['10 días','3 días','21 días','6 semanas'],
 'La meningitis por EGB se trata al menos 14 días; la osteomielitis o la ventriculitis requieren más tiempo.')
b('Duración mínima habitual del tratamiento de la meningitis neonatal por bacilos gramnegativos:',
 ['21 días (o 14 días a partir del primer cultivo de LCR negativo, lo que sea mayor)','7 días','10 días','3 días'],
 'Las meningitis por gramnegativos tienen mayor riesgo de complicaciones; por ello se tratan más tiempo y con neuroimagen de control.')
q(2,T5,'¿En qué plazo se recomienda administrar antibióticos a un RN con choque séptico?',
 ['Dentro de la primera hora del reconocimiento, idealmente tras tomar cultivos sin retrasar el tratamiento','En las primeras 6 h','Después de tener el resultado de la PCR','Al recibir el Gram del hemocultivo'],
 'Cada hora de retraso en antibióticos en el choque séptico se asocia a mayor mortalidad; si la toma de cultivos se complica, no debe demorar la primera dosis.')
b('RN con sospecha de sepsis en quien la canalización periférica falla repetidamente. ¿Cuál es la mejor opción para administrar la primera dosis de antibióticos sin demora?',
 ['Colocar un catéter venoso umbilical o un acceso intraóseo','Esperar a que llegue el equipo de catéter central percutáneo','Administrar los antibióticos por vía oral','Esperar al resultado del hemocultivo'],
 'En el neonato el catéter venoso umbilical es un acceso rápido; el intraóseo es alternativa en emergencias. La primera dosis no debe retrasarse.',c=1)
q(3,T5,'RN de 8 días con meningitis por EGB. Dosis de ampicilina recomendada (AAP):',
 ['300 mg/kg/día divididos cada 6 h','50 mg/kg/día cada 24 h','100 mg/kg/día cada 12 h','25 mg/kg dosis única'],
 'Para meningitis por EGB la AAP recomienda 300 mg/kg/día (cada 8 h en ≤7 días de vida y cada 6 h después), en combinación inicial con gentamicina.',c=1)
b('En la meningitis por EGB, la penicilina G cristalina a dosis meníngeas en un RN de más de 7 días es:',
 ['450–500 mil UI/kg/día divididas cada 4–6 h','50 mil UI/kg dosis única','25 mil UI/kg/día cada 24 h','1 millón de UI/kg cada 12 h'],
 'La penicilina G es alternativa a la ampicilina para EGB confirmado; la gentamicina puede suspenderse una vez documentada la mejoría y la esterilización del LCR.',c=1)
q(3,T5,'Ante un brote por Klebsiella BLEE en la UCIN, ¿cuál es el tratamiento de elección para la sepsis tardía por este agente?',
 ['Meropenem','Cefotaxima','Ampicilina','Cefazolina'],
 'Los carbapenémicos son estables frente a BLEE. El control del brote incluye aislamiento de contacto, higiene de manos y restricción de cefalosporinas.')
b('Prematuro con meningitis por Enterobacter cloacae. ¿Por qué se evita la cefotaxima como monoterapia aunque el antibiograma inicial sea sensible?',
 ['Enterobacter tiene AmpC inducible y puede desarrollar resistencia durante el tratamiento; se prefiere cefepima o meropenem','Porque la cefotaxima no penetra al LCR','Porque Enterobacter es siempre BLEE','Porque es un grampositivo'],
 'Enterobacter, Citrobacter freundii y Serratia pueden desreprimir AmpC durante el tratamiento con cefalosporinas de tercera generación.',c=1)
q(3,T5,'Dosis y duración de aciclovir en herpes neonatal diseminado o del sistema nervioso central:',
 ['60 mg/kg/día IV divididos cada 8 h por 21 días','10 mg/kg/día por 5 días','20 mg/kg dosis única','60 mg/kg/día por 3 días'],
 'La enfermedad limitada a piel, ojo y boca se trata 14 días. En SNC se repite la PCR de LCR al final; si es positiva se prolonga. Después se da supresión oral por 6 meses.')
q(4,T5,'Prematuro de 26 semanas con candidemia. Además del antifúngico y el retiro del catéter central, ¿qué evaluación está indicada?',
 ['Punción lumbar, examen oftalmológico, ecografía renal y ecocardiograma','Solo control de hemocultivo al final','Tomografía de tórax','Biopsia hepática'],
 'La candidiasis neonatal disemina con frecuencia al SNC, ojo, riñón y endocardio; el tratamiento dura 14 días después del primer hemocultivo negativo y la resolución de signos.')
b('Tratamiento antifúngico de primera línea para candidemia en un prematuro sin exposición previa a fluconazol:',
 ['Anfotericina B desoxicolato 1 mg/kg/día o fluconazol (carga 25 mg/kg y luego 12 mg/kg/día)','Nistatina oral sola','Caspofungina como primera opción por su penetración al SNC','Fluconazol 3 mg/kg dos veces por semana'],
 'La anfotericina desoxicolato es bien tolerada en neonatos y penetra al LCR y al riñón; las equinocandinas tienen poca penetración al SNC y la orina.')
q(4,T5,'¿Qué fundamento tiene la vigilancia de la concentración valle de vancomicina (o del AUC) en el neonato?',
 ['Lograr exposición eficaz contra S. aureus y limitar la nefrotoxicidad, dada la gran variabilidad farmacocinética','Evitar la ototoxicidad irreversible, que es el principal efecto adverso','Asegurar la penetración al tubo digestivo','Prevenir el síndrome de Stevens-Johnson'],
 'La depuración depende de la edad posmenstrual y la creatinina; las guías actuales favorecen dosificar por AUC/CMI (≈400) en infecciones graves.')

# ======================= T6 · Sepsis tardía e infecciones asociadas a la atención =======================
q(1,T6,'La medida más eficaz para prevenir infecciones asociadas a la atención en la UCIN es:',
 ['La higiene de manos en los cinco momentos','El uso rutinario de antibióticos profilácticos','El baño diario con jabón antiséptico en todos los RN','Cambiar los catéteres centrales cada 72 h'],
 'La higiene de manos con alcohol gel o agua y jabón es la intervención más costo-efectiva; los paquetes de medidas (bundles) para catéteres complementan.')
q(1,T6,'¿Qué intervención nutricional se asocia con menor sepsis tardía y enterocolitis en prematuros?',
 ['Alimentación con leche humana (materna o donada)','Fórmula de prematuro exclusiva desde el día 1','Ayuno prolongado de 10 días','Nutrición parenteral sin vía enteral durante semanas'],
 'La leche humana aporta IgA, lactoferrina, oligosacáridos y células; el avance enteral oportuno reduce la duración de los catéteres centrales.')
b('¿Por qué la alimentación enteral oportuna reduce la sepsis tardía?',
 ['Acorta la duración de la nutrición parenteral y del catéter central y favorece un microbioma más protector','Porque la leche contiene antibióticos','Porque aumenta la hemoglobina','Porque disminuye la frecuencia cardiaca'],
 'Cada día de catéter central y nutrición parenteral incrementa el riesgo de bacteriemia; la leche humana además modula la microbiota intestinal.')
q(2,T6,'¿En qué prematuros se recomienda la profilaxis con fluconazol?',
 ['En los de <1000 g en unidades con incidencia moderada o alta de candidiasis invasiva','En todos los RN de término con antibióticos','En todos los prematuros de 34 semanas','En RN con candidiasis oral leve'],
 'El fluconazol 3–6 mg/kg dos veces por semana durante 4–6 semanas reduce la candidiasis invasiva en prematuros extremos en unidades con incidencia alta.')
q(2,T6,'Prematuro de 25 días con catéter central, bacteriemia por estafilococo coagulasa negativo en dos hemocultivos y buena respuesta clínica a vancomicina en 48 h. ¿Conducta respecto al catéter?',
 ['Puede intentarse conservarlo si el hemocultivo de control es negativo y el RN mejora','Retirarlo de inmediato en todos los casos','Cambiarlo sobre guía metálica','Sellarlo con heparina sin antibióticos'],
 'Con estafilococos coagulasa negativos la conservación del catéter es aceptable si hay mejoría rápida; la bacteriemia persistente (>48–72 h) obliga a retirarlo.',c=1)
b('Prematuro con bacteriemia por estafilococo coagulasa negativo y hemocultivos persistentemente positivos después de 4 días de vancomicina con niveles adecuados. ¿Conducta?',
 ['Retirar el catéter central y buscar trombos infectados o endocarditis','Agregar gentamicina y mantener el catéter','Cambiar a ampicilina','Suspender los antibióticos'],
 'La bacteriemia persistente sugiere biopelícula en el catéter, trombo infectado o endocarditis; se retira el catéter y se realiza ecocardiograma.',c=1)
q(3,T6,'¿Qué mostró el ensayo ELFIN sobre la lactoferrina bovina enteral en prematuros?',
 ['No redujo la sepsis tardía','Redujo la sepsis tardía a la mitad','Aumentó la enterocolitis necrosante','Redujo la mortalidad de forma significativa'],
 'Aunque estudios pequeños sugerían beneficio, el ensayo ELFIN (más de 2 000 prematuros) no mostró efecto en la sepsis tardía ni en otros desenlaces.')
b('Respecto al uso de antagonistas H₂ e inhibidores de bomba de protones en prematuros, es correcto que:',
 ['Se asocian a mayor riesgo de sepsis tardía, candidiasis y enterocolitis necrosante','Reducen la sepsis tardía','No tienen efectos adversos','Son el tratamiento de elección de las apneas'],
 'La acidez gástrica es una barrera contra la colonización; su supresión altera la microbiota. Su uso rutinario no se recomienda.')
q(3,T6,'Brote de Serratia marcescens en la UCIN. ¿Cuál es la medida de control prioritaria además del tratamiento de los casos?',
 ['Cohortes y precauciones de contacto, reforzar la higiene de manos y buscar el reservorio ambiental','Antibióticos profilácticos a todos los RN de la unidad','Cerrar la unidad sin investigación','Cambiar el esquema empírico a ceftriaxona'],
 'Los brotes por gramnegativos se asocian a fuentes comunes (jabones, soluciones, equipos); la vigilancia de colonización y el cohorteo cortan la transmisión.')
q(3,T6,'Prematuro de 4 semanas con bacteriemia por S. aureus resistente a meticilina, sin catéter. A pesar de vancomicina presenta fiebre persistente y aumento de volumen del muslo con dolor a la movilización. ¿Diagnóstico a investigar?',
 ['Osteomielitis con artritis séptica de cadera','Hematoma por vacuna','Celulitis superficial sin importancia','Fractura obstétrica'],
 'En el neonato la osteomielitis afecta con frecuencia la articulación vecina; la ecografía y la RM orientan y puede requerirse drenaje quirúrgico urgente.',c=1)
b('Prematuro con bacteriemia persistente por S. aureus a pesar de tratamiento adecuado y retiro del catéter. ¿Qué estudio es prioritario?',
 ['Ecocardiograma para buscar endocarditis o trombo infectado','Electroencefalograma','Ultrasonido de cadera solamente','Radiografía de abdomen'],
 'La bacteriemia persistente por S. aureus sugiere un foco endovascular (endocarditis, trombo séptico) u osteoarticular; también se valoran focos profundos.',c=1)
q(4,T6,'¿Cuál de las siguientes afirmaciones sobre la descolonización de S. aureus en la UCIN es correcta?',
 ['La mupirocina nasal en portadores puede reducir infecciones por S. aureus en ciertos contextos, con riesgo de resistencia','Está indicada en todos los RN como medida universal','Elimina por completo la colonización de forma permanente','Sustituye a la higiene de manos'],
 'La descolonización se usa de forma dirigida (portadores, brotes); la recolonización es frecuente y el uso masivo favorece resistencia.')
b('¿Qué estrategia de uso racional de antimicrobianos tiene mejor impacto en la UCIN?',
 ['Revisar los antibióticos a las 36–48 h y suspenderlos si los cultivos son negativos y el RN está bien','Iniciar meropenem en toda sospecha de sepsis tardía','Mantener vancomicina 10 días aunque los cultivos sean negativos','Usar antifúngicos en todo RN con antibióticos'],
 'Los programas de optimización de antimicrobianos reducen uso innecesario, resistencia y desenlaces adversos sin aumentar la mortalidad.')

# ======================= T7 · Fisiopatología del choque séptico =======================
q(1,T7,'El patrón hemodinámico más frecuente del choque séptico en el recién nacido de término es:',
 ['Choque «frío»: gasto cardiaco bajo con resistencia vascular sistémica alta','Choque «caliente»: gasto alto con resistencia baja en todos los casos','Choque cardiogénico por arritmia','Choque obstructivo por neumotórax'],
 'En el neonato predominan la disfunción miocárdica y la vasoconstricción; el choque caliente con vasodilatación ocurre con más frecuencia en la sepsis tardía por gramnegativos.')
b('¿Por qué el recién nacido tiene una reserva limitada para aumentar el gasto cardiaco ante la sepsis?',
 ['Su miocardio inmaduro tiene menos elementos contráctiles y opera cerca del límite de la curva de Frank-Starling, por lo que depende de la frecuencia cardiaca','Porque tiene una frecuencia cardiaca baja en reposo','Porque su volumen sanguíneo es mayor que el del adulto','Porque su resistencia vascular sistémica es nula'],
 'El miocardio neonatal tolera mal el aumento de poscarga y responde poco al volumen; depende de la frecuencia y del calcio extracelular para su contractilidad.')
q(1,T7,'¿Por qué el neonato con sepsis tiene riesgo de hipertensión pulmonar persistente?',
 ['La acidosis, la hipoxemia y los mediadores inflamatorios elevan la resistencia vascular pulmonar','Porque la sepsis cierra el foramen oval','Porque la sepsis disminuye la presión pulmonar','Porque los antibióticos producen vasoconstricción pulmonar'],
 'La resistencia vascular pulmonar del RN es lábil; en la sepsis puede volver a niveles fetales, con cortocircuito D→I y falla del VD.')
b('En un RN séptico con hipertensión pulmonar, el aumento de la poscarga del VD puede producir:',
 ['Dilatación y falla del VD con desplazamiento del septum que compromete el llenado del VI','Hipertrofia aguda del VI','Aumento del gasto sistémico','Cierre del conducto arterioso con mejoría'],
 'La interdependencia ventricular hace que la falla del VD reduzca también el gasto del VI; el manejo busca bajar la resistencia pulmonar y sostener la presión sistémica.')
q(2,T7,'¿Por qué la hipocalcemia ionizada empeora el choque en el neonato?',
 ['Porque la contractilidad del miocardio neonatal depende del calcio extracelular','Porque el calcio produce vasodilatación','Porque aumenta la poscarga del VD','Porque disminuye la frecuencia cardiaca de forma fisiológica'],
 'El retículo sarcoplásmico del neonato es inmaduro; la hipocalcemia ionizada reduce la contractilidad y el tono vascular. Se corrige en el choque.')
q(2,T7,'¿Qué mecanismo explica el choque «caliente» (vasodilatado) en algunos neonatos con sepsis por gramnegativos?',
 ['Liberación de endotoxina y citocinas con producción excesiva de óxido nítrico y vasodilatación','Disminución de la frecuencia cardiaca','Aumento de catecolaminas endógenas','Hipovolemia aislada por diarrea'],
 'La vasoplejía reduce la presión diastólica; requiere vasopresores que restablezcan el tono (noradrenalina, vasopresina) además del volumen.')
b('Prematuro séptico con presión diastólica muy baja (18 mmHg), extremidades calientes, pulsos saltones y llenado capilar rápido. ¿Qué patrón sugiere?',
 ['Choque vasodilatado («caliente») con resistencia sistémica baja','Choque cardiogénico por taponamiento','Hipovolemia pura','Estado hemodinámico normal'],
 'La presión diastólica baja refleja tono vascular disminuido (o robo ductal). Debe considerarse un vasopresor más que un inotrópico.',c=1)
q(2,T7,'¿Qué es la insuficiencia suprarrenal relativa en el neonato con choque?',
 ['Producción de cortisol insuficiente para la gravedad del estrés, que contribuye a hipotensión resistente a catecolaminas','Ausencia congénita de glándulas suprarrenales','Exceso de cortisol por estrés','Hiperplasia suprarrenal siempre presente'],
 'La inmadurez del eje y la regulación a la baja de receptores adrenérgicos explican la buena respuesta a hidrocortisona en algunos neonatos con choque refractario.')
q(3,T7,'En el choque séptico, ¿por qué la disminución del flujo esplácnico es especialmente perjudicial en el prematuro?',
 ['Favorece la isquemia intestinal y la translocación bacteriana, con riesgo de enterocolitis','Mejora la tolerancia enteral','Aumenta el flujo cerebral de manera protectora','Reduce el riesgo de hemorragia intraventricular'],
 'La redistribución del flujo prioriza cerebro y corazón; el intestino del prematuro es vulnerable a la hipoperfusión.')
b('¿Qué relación existe entre la inestabilidad hemodinámica de la sepsis y la hemorragia intraventricular en el prematuro?',
 ['La autorregulación cerebral está limitada y las fluctuaciones de presión y flujo dañan la matriz germinal','No hay relación','La hipotensión protege de la hemorragia','Solo la hipertensión causa hemorragia'],
 'La circulación cerebral del prematuro es presión-pasiva; los cambios bruscos (bolos rápidos, hipercapnia, hipotensión y reperfusión) aumentan el riesgo.')
q(4,T7,'En el choque séptico neonatal con disfunción del VI y resistencia vascular sistémica alta, ¿qué efecto tiene un vasopresor alfa puro a dosis altas?',
 ['Aumenta la poscarga y puede disminuir aún más el gasto del VI','Mejora siempre el gasto cardiaco','Reduce la resistencia pulmonar de forma selectiva','No modifica la poscarga'],
 'En el choque frío con disfunción miocárdica se prioriza la inotropía (p. ej., adrenalina a dosis bajas, dobutamina) y, con presión adecuada, un inodilatador.')
b('¿Por qué la vasopresina puede ser útil en el choque séptico con hipertensión pulmonar?',
 ['Produce vasoconstricción sistémica mediada por receptores V1 con efecto vasodilatador pulmonar mediado por óxido nítrico','Porque es un inotrópico puro','Porque reduce la presión arterial sistémica','Porque cierra el conducto arterioso'],
 'Aumenta la presión sistémica sin elevar la pulmonar y puede mejorar el cociente presión pulmonar/sistémica; vigilar hiponatremia y trombocitopenia.')
q(4,T7,'¿Qué fenómeno explica la menor respuesta a catecolaminas exógenas en el choque séptico prolongado?',
 ['Regulación a la baja y desensibilización de receptores adrenérgicos, con insuficiencia suprarrenal relativa','Aumento de la sensibilidad de los receptores β','Exceso de calcio intracelular','Aumento de la densidad de receptores α'],
 'Los corticoides aumentan la expresión de receptores adrenérgicos y la síntesis de catecolaminas; por eso la hidrocortisona puede restaurar la respuesta.')

# ======================= T8 · Reconocimiento y monitorización hemodinámica =======================
q(1,T8,'¿Cuál es el valor de llenado capilar que sugiere hipoperfusión en el recién nacido?',
 ['Mayor de 3 segundos','Mayor de 1 segundo','Menor de 2 segundos','Exactamente 2 segundos'],
 'Debe medirse en el tórax o la frente, con luz y temperatura adecuadas; su interpretación mejora integrándolo con lactato, diuresis y frecuencia cardiaca.')
q(1,T8,'¿Qué valor de lactato sérico se asocia con hipoperfusión tisular en el neonato?',
 ['Mayor de 2–4 mmol/L, con mayor gravedad a mayor valor y si no desciende','Mayor de 0.5 mmol/L','Menor de 1 mmol/L','El lactato no tiene utilidad en el neonato'],
 'El lactato persistente o en aumento indica reanimación insuficiente; su descenso es un objetivo de la reanimación junto con la perfusión clínica.')
b('El aclaramiento de lactato durante la reanimación del choque séptico indica:',
 ['Mejoría de la perfusión tisular y mejor pronóstico','Empeoramiento de la función hepática','Sobrecarga de líquidos','Necesidad de suspender los antibióticos'],
 'Un descenso de lactato en las primeras horas se asocia a menor mortalidad. La adrenalina puede elevarlo por efecto β₂ sin hipoperfusión.')
q(2,T8,'Observe los signos vitales de un RN de 38 semanas con 3 días de vida, letárgico. ¿Interpretación?',
 ['Choque séptico con hipotensión e hipoperfusión: iniciar reanimación y antibióticos de inmediato','Signos vitales normales para la edad','Hipertensión pulmonar sin choque','Deshidratación leve sin repercusión'],
 'Taquicardia, hipotensión para la edad, llenado capilar de 5 s, lactato alto y oliguria indican choque. Se actúa en minutos: acceso, volumen, antibióticos, glucosa y calcio.',c=1,
 f=vit({'FC':'198 lpm','PA (PAM)':'42/22 (29) mmHg','SpO₂':'92 %','Temperatura':'38.4 °C','Llenado capilar':'5 s','Lactato':'6.8 mmol/L','Diuresis':'0.4 mL/kg/h'}))
b('Observe los signos vitales de un RN de 40 semanas con 5 días de vida, hipoactivo y con piel marmórea. ¿Interpretación?',
 ['Choque compensado: presión normal con hipoperfusión; iniciar reanimación sin esperar hipotensión','Estado normal porque la presión arterial es normal','Fiebre sin repercusión hemodinámica','Hipotermia ambiental aislada'],
 'La hipotensión es un signo tardío en el neonato; la taquicardia, el llenado capilar prolongado, el lactato alto y la oliguria identifican el choque compensado.',c=1,
 f=vit({'FC':'192 lpm','PA (PAM)':'70/44 (52) mmHg','SpO₂':'95 %','Temperatura':'35.9 °C','Llenado capilar':'4.5 s','Lactato':'4.6 mmol/L','Diuresis':'0.6 mL/kg/h'}))
q(2,T8,'¿Por qué la presión arterial normal NO descarta choque en el recién nacido?',
 ['Porque la vasoconstricción compensadora mantiene la presión pese a gasto cardiaco bajo; la hipotensión es tardía','Porque los monitores neonatales son imprecisos siempre','Porque el neonato nunca presenta hipotensión','Porque la presión arterial no se relaciona con el flujo'],
 'Presión = gasto × resistencia: con resistencia alta, la presión puede ser normal con flujo sistémico bajo; por eso se evalúan marcadores de perfusión y flujo.')
b('En el prematuro en las primeras 24 h, el flujo de la vena cava superior (VCS) es útil porque:',
 ['Estima el flujo sanguíneo sistémico (y cerebral) sin la interferencia de los cortocircuitos ductal y auricular','Mide directamente la presión arterial','Estima la presión pulmonar','Sustituye al hemocultivo'],
 'Un flujo de VCS <40–45 mL/kg/min en prematuros extremos se asocia a hemorragia intraventricular y peor neurodesarrollo, aun con presión arterial normal.')
q(2,T8,'¿Qué ventaja ofrece el ecocardiograma funcional realizado por el neonatólogo en el choque séptico?',
 ['Identifica el fenotipo hemodinámico (disfunción miocárdica, vasoplejía, hipovolemia, hipertensión pulmonar, ductus) para elegir el tratamiento','Diagnostica el agente infeccioso','Sustituye la toma de cultivos','Permite suspender el monitoreo de la presión'],
 'La elección entre volumen, inotrópico, vasopresor o vasodilatador pulmonar depende de la fisiología subyacente, que varía entre pacientes.')
b('Observe los hallazgos del ecocardiograma funcional en un RN séptico con presión arterial baja. ¿Qué tratamiento es el más adecuado?',
 ['Inotrópico (p. ej., adrenalina a dosis bajas o dobutamina), con cautela en el volumen','Vasopresor alfa puro a dosis altas','Bolos repetidos de 20 mL/kg hasta 80 mL/kg','Vasodilatador sistémico'],
 'Fracción de eyección baja y gasto del VI bajo con buena precarga indican disfunción miocárdica; el soporte inotrópico es prioritario.',c=1,
 f=lab('Ecocardiograma funcional',{'Fracción de eyección del VI':'32 %','Gasto del VI':'110 mL/kg/min','Flujo de VCS':'38 mL/kg/min','Vena cava inferior':'Distendida, poco colapsable','Ductus / foramen oval':'Cerrado / I→D pequeño','Presión pulmonar estimada':'Normal'}))
q(3,T8,'Valores normales aproximados del gasto del ventrículo izquierdo en el recién nacido de término:',
 ['150–300 mL/kg/min','20–40 mL/kg/min','500–800 mL/kg/min','1000 mL/kg/min'],
 'El gasto del VI sobreestima el flujo sistémico si hay cortocircuito ductal I→D; en ese caso el gasto del VD o el flujo de VCS reflejan mejor la perfusión sistémica.')
b('En presencia de un conducto arterioso con cortocircuito I→D amplio, ¿por qué el gasto del VI sobreestima el flujo sistémico?',
 ['Porque parte del volumen expulsado por el VI regresa a los pulmones a través del ductus','Porque el VI se contrae menos','Porque el VD recibe el cortocircuito','Porque la frecuencia cardiaca disminuye'],
 'El gasto del VI incluye el flujo que se desvía al circuito pulmonar; el gasto del VD refleja mejor el retorno sistémico si el foramen oval es pequeño.')
q(3,T8,'Observe la gasometría de un RN con choque séptico. ¿Interpretación?',
 ['Acidosis metabólica con hiperlactatemia y compensación respiratoria insuficiente','Alcalosis respiratoria aguda','Acidosis respiratoria crónica compensada','Gasometría normal'],
 'pH bajo, bicarbonato y exceso de base muy bajos con lactato elevado indican hipoperfusión. Una PaCO₂ normal no compensa el grado de acidosis. El tratamiento es restablecer la perfusión, no el bicarbonato de rutina.',c=1,
 f={'k':'gas','v':{'pH':'7.08','PaCO₂':'41 mmHg','PaO₂':'68 mmHg','HCO₃⁻':'12 mEq/L','EB':'−17','Lactato':'9.2 mmol/L'}})
b('RN con choque séptico y la gasometría que se muestra tras una hora de reanimación. ¿Qué indica?',
 ['Mejoría de la perfusión: descenso del lactato y del déficit de base','Empeoramiento por sobrecarga de volumen','Acidosis respiratoria que requiere intubar','Alcalosis metabólica grave'],
 'El aclaramiento de lactato y la corrección del exceso de base son objetivos de la reanimación junto con llenado capilar, diuresis y estado neurológico.',c=1,
 f={'k':'gas','v':{'pH':'7.29','PaCO₂':'38 mmHg','PaO₂':'74 mmHg','HCO₃⁻':'18 mEq/L','EB':'−7','Lactato':'3.1 mmol/L'}})
q(3,T8,'¿Qué refleja la espectroscopia cercana al infrarrojo (NIRS) cerebral en el neonato en choque?',
 ['La saturación regional de oxígeno tisular, que disminuye cuando el aporte es insuficiente para la demanda','La presión intracraneal','La concentración de lactato cerebral','El gasto cardiaco exacto'],
 'Una saturación regional baja con extracción fraccional alta sugiere hipoperfusión; complementa la evaluación clínica y ecocardiográfica.')
q(3,T8,'Prematuro de 26 semanas, 8 h de vida, PAM 24 mmHg, llenado capilar de 2 s, diuresis de 1.5 mL/kg/h, lactato 1.2 mmol/L y ecocardiograma con buen gasto. ¿Conducta?',
 ['Vigilancia sin tratamiento: hipotensión «permisiva» con perfusión adecuada','Bolo de 20 mL/kg de inmediato','Iniciar adrenalina','Iniciar hidrocortisona'],
 'Tratar cifras de presión aisladas en prematuros sin datos de hipoperfusión no mejora desenlaces y puede aumentar la exposición a fármacos y volumen.',c=1)
b('Prematuro de 25 semanas, 6 h de vida, PAM 26 mmHg con lactato de 5.2 mmol/L, oliguria y flujo de VCS de 30 mL/kg/min. ¿Conducta?',
 ['Tratar la hipoperfusión: soporte inotrópico guiado por ecocardiograma y volumen solo si hay hipovolemia','Observar porque la PAM es igual a la edad gestacional','Iniciar furosemida','Iniciar indometacina'],
 'Con evidencia de flujo sistémico bajo e hipoperfusión, la intervención está justificada aunque la presión parezca aceptable.',c=1)
q(4,T8,'¿Qué limitación tiene la presión arterial invasiva por catéter arterial umbilical respecto a la evaluación de la perfusión?',
 ['Mide la presión, pero no el flujo; puede ser normal con gasto cardiaco bajo y resistencia alta','Siempre sobreestima la presión en 30 mmHg','No permite medir la presión media','Es menos exacta que la oscilometría en todos los casos'],
 'La presión invasiva es más exacta que la oscilometría en el prematuro hipotenso, pero el flujo sistémico se evalúa con ecocardiograma o marcadores indirectos.')
b('En un prematuro con hipotensión, ¿por qué la medición oscilométrica de la presión puede ser engañosa?',
 ['Tiende a sobreestimar la presión media en hipotensión y depende del tamaño del brazalete','Siempre subestima la presión','Mide el flujo y no la presión','No es útil en ningún neonato'],
 'Con presiones bajas la oscilometría pierde exactitud; un manguito de ancho ≈40–50 % de la circunferencia del brazo es necesario.')
q(4,T8,'RN con choque séptico, ventilado, con variación respiratoria de la presión de pulso. ¿Qué tan útil es este signo para predecir respuesta al volumen en el neonato?',
 ['Tiene validación limitada en el neonato por volúmenes corrientes pequeños y frecuencias altas','Es un predictor perfecto en todos los neonatos','Solo es útil en ventilación de alta frecuencia','Indica siempre sobrecarga de volumen'],
 'Los índices dinámicos se validaron en adultos con volúmenes corrientes mayores; en el neonato se prefieren la evaluación clínica, la ecocardiografía y la respuesta a un bolo pequeño.')

# ======================= T9 · Reanimación: líquidos y vasoactivos =======================
q(1,T9,'Volumen habitual de un bolo de cristaloide en la reanimación del choque séptico neonatal:',
 ['10 mL/kg, reevaluando después de cada bolo','50 mL/kg en 5 minutos','1 mL/kg','100 mL/kg en una hora sin reevaluar'],
 'En el neonato se usan bolos de 10 mL/kg en 10–30 minutos con reevaluación (perfusión, hepatomegalia, estertores, ecocardiograma). En prematuros se administran con mayor cautela.')
b('¿Qué tipo de líquido se prefiere para los bolos de reanimación en el choque séptico?',
 ['Cristaloide isotónico (solución salina 0.9 % o balanceada)','Albúmina al 25 % como primera opción','Solución glucosada al 10 %','Almidones (hidroxietilalmidón)'],
 'Los almidones aumentan la lesión renal y la mortalidad; la albúmina no ofrece ventaja como primera línea. Los cristaloides balanceados pueden reducir la acidosis hiperclorémica.')
q(1,T9,'¿Qué signo obliga a SUSPENDER los bolos de volumen durante la reanimación del neonato séptico?',
 ['Aparición de hepatomegalia o estertores (signos de sobrecarga)','Mejoría del llenado capilar','Aumento de la diuresis','Descenso del lactato'],
 'La sobrecarga de volumen empeora la función pulmonar y se asocia a mayor mortalidad; si persiste la hipoperfusión se inician vasoactivos.')
b('¿Qué se define como choque refractario a líquidos en el neonato?',
 ['Hipoperfusión persistente pese a 40–60 mL/kg de volumen (o antes si aparece sobrecarga)','Choque que responde al primer bolo','Hipotensión que se corrige con 10 mL/kg','Taquicardia aislada sin hipoperfusión'],
 'En ese punto se requieren fármacos vasoactivos; en prematuros y en disfunción miocárdica el umbral de volumen es menor.')
q(1,T9,'¿Qué corrección metabólica es prioritaria desde el inicio de la reanimación del neonato séptico?',
 ['Glucosa (evitar hipoglucemia) y calcio ionizado','Potasio a dosis altas','Bicarbonato rutinario','Albúmina'],
 'La hipoglucemia y la hipocalcemia deprimen la función miocárdica; el bicarbonato no mejora la hemodinamia y puede aumentar la producción de CO₂.')
q(2,T9,'Según las guías pediátricas de la Campaña Sobreviviendo a la Sepsis (2020), ¿qué vasoactivos se prefieren como primera línea en niños con choque séptico?',
 ['Adrenalina o noradrenalina, más que dopamina','Dopamina como único fármaco','Milrinona sola','Fenilefrina'],
 'La recomendación aplica a niños desde las 37 semanas; en prematuros la evidencia es escasa y la elección se individualiza según el fenotipo hemodinámico.')
b('En el choque séptico neonatal frío con hipotensión y disfunción miocárdica refractario a volumen, ¿qué fármaco es una opción de primera línea?',
 ['Adrenalina en infusión a 0.05–0.3 mcg/kg/min','Milrinona sin vasopresor','Nitroprusiato','Fenilefrina'],
 'La adrenalina a dosis bajas tiene efecto inotrópico (β₁) y vasopresor moderado; puede elevar la glucosa y el lactato.')
q(2,T9,'¿Cuál es el efecto adverso metabólico característico de la adrenalina en el neonato?',
 ['Hiperglucemia y aumento del lactato (efecto β₂)','Hipoglucemia grave','Hiponatremia','Hipercalcemia'],
 'El lactato elevado por adrenalina no necesariamente indica hipoperfusión; se interpreta junto con otros marcadores.')
b('¿Qué efecto adverso de la dopamina en el neonato debe tenerse en cuenta?',
 ['Supresión de la secreción de prolactina y de TSH, además de taquicardia y aumento de la resistencia pulmonar','Hipotiroidismo permanente','Bradicardia grave','Hipoglucemia por hiperinsulinismo'],
 'La dopamina puede elevar la resistencia pulmonar y empeorar el cortocircuito D→I en la hipertensión pulmonar; su efecto depende de la liberación de noradrenalina endógena.')
q(2,T9,'¿Qué ventaja tiene la noradrenalina en el neonato con choque séptico e hipertensión pulmonar?',
 ['Aumenta la presión sistémica más que la pulmonar y mejora el cociente presión pulmonar/sistémica','Reduce la presión sistémica','Es un inotrópico puro sin efecto vasopresor','Cierra el conducto arterioso'],
 'En el neonato la noradrenalina puede provocar vasodilatación pulmonar mediada por receptores α₂ y NO, además de elevar la resistencia sistémica.')
b('RN con choque séptico vasodilatado (presión diastólica baja, extremidades calientes) e hipotensión pese a 40 mL/kg de cristaloide. ¿Vasoactivo más adecuado?',
 ['Noradrenalina','Milrinona','Dobutamina sola','Nitroglicerina'],
 'En el choque caliente se requiere restablecer el tono vascular; los inodilatadores empeorarían la hipotensión.',c=1)
q(3,T9,'¿Qué fenotipo de choque es el más apropiado para la dobutamina?',
 ['Disfunción miocárdica con flujo sistémico bajo y presión arterial aceptable','Choque vasodilatado con hipotensión grave','Hipovolemia aguda','Taponamiento cardiaco'],
 'La dobutamina mejora la contractilidad (β₁) con leve vasodilatación (β₂); en prematuros aumenta el flujo de VCS más que la dopamina, que eleva más la presión.')
b('En prematuros con flujo sistémico bajo en las primeras horas de vida, ¿qué efecto relativo tiene la dobutamina frente a la dopamina?',
 ['La dobutamina aumenta más el flujo de la VCS; la dopamina eleva más la presión arterial','Ambas tienen efectos idénticos','La dopamina aumenta más el flujo de la VCS','La dobutamina reduce el gasto cardiaco'],
 'Los estudios de Osborn y Evans mostraron este efecto diferencial; ninguno de los dos fármacos ha demostrado mejorar desenlaces a largo plazo.')
q(3,T9,'RN de término con choque séptico que recibió 30 mL/kg de cristaloide y ahora tiene hepatomegalia nueva, llenado capilar de 4 s y PAM de 34 mmHg. ¿Siguiente paso?',
 ['Iniciar un vasoactivo (p. ej., adrenalina) por vía periférica o umbilical sin esperar más volumen','Administrar otro bolo de 20 mL/kg','Iniciar furosemida a dosis altas','Esperar al catéter central para iniciar cualquier fármaco'],
 'La hepatomegalia indica que no hay reserva para más volumen. Los vasoactivos diluidos pueden iniciarse por vía periférica o intraósea mientras se coloca un acceso central.',c=1)
b('RN de término con choque séptico refractario a líquidos sin acceso venoso central. ¿Es aceptable iniciar adrenalina por vía periférica?',
 ['Sí, en concentración diluida y con vigilancia estrecha del sitio, mientras se obtiene un acceso central','No; debe esperarse siempre el catéter central','Solo por vía intramuscular','Solo si el RN pesa más de 4 kg'],
 'Retrasar el soporte vasoactivo aumenta la mortalidad; la extravasación se vigila y puede tratarse con fentolamina.',c=1)
q(3,T9,'RN de término con choque séptico e hipertensión pulmonar (SpO₂ preductal 94 %, posductal 80 %, PAM 35 mmHg). ¿Combinación de tratamiento más adecuada?',
 ['Sostener la presión sistémica (noradrenalina o vasopresina), optimizar la ventilación y añadir óxido nítrico inhalado','Milrinona en bolo con nitroprusiato','Bolos de volumen hasta 100 mL/kg','Hiperventilar hasta PaCO₂ de 20 mmHg'],
 'Elevar la presión sistémica reduce el cortocircuito D→I; el iNO reduce selectivamente la resistencia pulmonar. Los vasodilatadores sistémicos empeoran la hipotensión.',c=1)
b('RN con choque séptico, hipertensión pulmonar y disfunción del VD con presión sistémica ya normalizada con noradrenalina. ¿Qué agregar para mejorar la función del VD?',
 ['Milrinona con vigilancia de la presión, junto al óxido nítrico inhalado','Fenilefrina a dosis altas','Bolo de 40 mL/kg','Suspender la noradrenalina'],
 'Una vez asegurada la presión sistémica, el inodilatador mejora la función ventricular y reduce la poscarga del VD.',c=1)
q(4,T9,'Un RN séptico en adrenalina 0.2 mcg/kg/min mejora la presión, pero el lactato sube de 3 a 6 mmol/L con glucosa de 260 mg/dL y llenado capilar de 2 s. ¿Interpretación?',
 ['Probable hiperlactatemia por efecto β₂ de la adrenalina, no necesariamente hipoperfusión','Choque refractario que exige aumentar la adrenalina','Sobrecarga de volumen','Insuficiencia hepática fulminante'],
 'La adrenalina estimula la glucólisis aerobia; si los demás marcadores de perfusión mejoran, el lactato aislado no obliga a escalar el tratamiento.',c=1)
b('RN séptico con adrenalina en quien aparece hiperglucemia de 300 mg/dL. ¿Conducta más adecuada?',
 ['Reducir el aporte de glucosa (sin bajar a <4 mg/kg/min) y valorar insulina si persiste','Suspender la adrenalina de inmediato sin sustituto','Administrar bicarbonato','Iniciar furosemida'],
 'La hiperglucemia por catecolaminas y estrés se asocia a peores desenlaces; la insulina se usa con precaución por riesgo de hipoglucemia.',c=1)

# ======================= T10 · Choque refractario y terapias adyuvantes =======================
q(1,T10,'¿Qué fármaco se recomienda en el neonato con choque séptico resistente a catecolaminas y sospecha de insuficiencia suprarrenal?',
 ['Hidrocortisona','Dexametasona a dosis altas','Fludrocortisona sola','Prednisona oral'],
 'La hidrocortisona tiene efecto glucocorticoide y mineralocorticoide; se toma cortisol basal antes de la primera dosis si es posible.')
b('Dosis habitual de hidrocortisona en el choque neonatal resistente a catecolaminas:',
 ['≈1 mg/kg cada 6–8 h (o 20–50 mg/m²/día)','10 mg/kg cada 4 h','0.01 mg/kg diario','100 mg/kg dosis única'],
 'Suele haber respuesta de la presión en 2–6 h; se vigilan glucosa y sodio y se reduce al estabilizarse.')
q(1,T10,'¿Qué terapia de soporte se considera en el neonato con choque séptico refractario a todo el tratamiento médico?',
 ['Oxigenación por membrana extracorpórea (ECMO)','Exsanguinotransfusión rutinaria','Plasmaféresis diaria','Hipotermia profunda a 30 °C'],
 'La supervivencia de los neonatos con sepsis tratados con ECMO ronda 70–75 % según registros; requiere ≥34 semanas y ≥2 kg en la mayoría de los centros.')
b('¿Cuál es una contraindicación relativa habitual para ECMO en el neonato?',
 ['Edad gestacional menor de 34 semanas o peso menor de 2 kg','Edad mayor de 7 días','Sepsis por gramnegativos','Hipertensión pulmonar'],
 'El riesgo de hemorragia intracraneal con anticoagulación es alto en prematuros y el calibre de las cánulas limita su uso en RN pequeños.')
q(2,T10,'¿Qué mostró el ensayo INIS sobre la inmunoglobulina IV en neonatos con sospecha o confirmación de sepsis?',
 ['No redujo la muerte ni la discapacidad mayor','Redujo la mortalidad a la mitad','Aumentó la enterocolitis','Solo fue útil en sepsis por EGB'],
 'Con más de 3 000 neonatos, INIS no mostró beneficio; la IGIV no se recomienda como tratamiento adyuvante de la sepsis neonatal.')
b('¿Qué mostraron los ensayos con factores estimulantes de colonias (GM-CSF, G-CSF) en la sepsis neonatal?',
 ['No redujeron la mortalidad ni la sepsis','Eliminaron la sepsis tardía','Aumentaron la supervivencia en todos los grupos','Solo fueron útiles en RN de término'],
 'El ensayo PROGRAMS con GM-CSF profiláctico no mostró beneficio; pueden considerarse solo en neutropenias congénitas específicas.')
q(2,T10,'Umbral de plaquetas para transfusión profiláctica en prematuros sin sangrado activo según el ensayo PlaNeT-2:',
 ['25 000/mm³ (mejor que 50 000/mm³)','100 000/mm³','150 000/mm³','5 000/mm³ en todos los casos'],
 'El umbral alto se asoció a más muerte o sangrado mayor; las transfusiones liberales no son inocuas.')
q(2,T10,'¿Cuál es la indicación correcta del plasma fresco congelado en el neonato séptico?',
 ['Coagulopatía con sangrado activo o antes de un procedimiento invasivo','Como expansor de volumen de primera línea','Para prevenir hemorragia intraventricular en todos los prematuros','Para aumentar la albúmina'],
 'El plasma no es un expansor de volumen y su uso profiláctico no mejora desenlaces; la coagulación intravascular diseminada se trata corrigiendo la causa.')
q(3,T10,'RN de término con choque séptico en adrenalina 0.3 mcg/kg/min y noradrenalina 0.3 mcg/kg/min, PAM de 30 mmHg. Ecocardiograma con buena función. ¿Siguiente medida?',
 ['Hidrocortisona y considerar vasopresina; preparar la valoración para ECMO','Bolos de 20 mL/kg hasta 120 mL/kg','Iniciar milrinona','Suspender los vasoactivos'],
 'El choque resistente a catecolaminas puede responder a hidrocortisona y vasopresina; si persiste, se considera ECMO.',c=1)
b('Neonato con choque refractario a catecolaminas en quien se inicia hidrocortisona. ¿Qué respuesta y efectos adversos deben vigilarse?',
 ['Mejoría de la presión en horas, con vigilancia de hiperglucemia, hipertensión y perforación intestinal si se combina con indometacina','Ningún efecto en la presión arterial','Hipoglucemia y bradicardia constantes','Hipotiroidismo inmediato'],
 'La combinación de hidrocortisona temprana con indometacina se ha asociado a perforación intestinal espontánea en prematuros.',c=1)
q(3,T10,'¿Qué es el «síndrome de fuga capilar» en el choque séptico y cómo se refleja?',
 ['Paso de líquido al intersticio por daño endotelial, con edema, hipoalbuminemia y necesidad de volumen pese a la sobrecarga','Hemorragia por trombocitopenia','Perforación intestinal','Fuga de aire del pulmón'],
 'La disfunción endotelial explica el edema generalizado y la hipovolemia intravascular relativa; el balance hídrico positivo excesivo empeora el pronóstico.')
b('RN que se recupera del choque séptico con balance hídrico positivo de 20 % del peso, edema generalizado y oliguria. ¿Opción terapéutica si no responde a diuréticos?',
 ['Terapia de reemplazo renal (diálisis peritoneal o hemofiltración)','Más bolos de volumen','Restringir por completo la nutrición','Transfundir plasma'],
 'La sobrecarga de líquidos >10–20 % se asocia a mayor mortalidad; la terapia de reemplazo renal permite remover volumen y dar nutrición.',c=1)
q(4,T10,'En el neonato con choque séptico y fracaso multiorgánico, ¿qué criterio pesa más para indicar ECMO venoarterial?',
 ['Choque o hipoxemia refractarios con alto riesgo de muerte pese a tratamiento máximo, en ausencia de contraindicaciones','Hemocultivo positivo a EGB','Necesidad de un solo vasoactivo','Fiebre persistente por 48 h'],
 'En la sepsis se prefiere la modalidad venoarterial por el soporte cardiovascular; la decisión se toma antes de que aparezca daño irreversible.')
b('Durante ECMO en un neonato séptico, ¿cuál es la complicación más temida?',
 ['Hemorragia intracraneal por la anticoagulación','Hipoglucemia','Hipotermia leve','Hiperbilirrubinemia'],
 'La anticoagulación sistémica, la coagulopatía de la sepsis y la trombocitopenia aumentan el riesgo; se vigila con ecografía transfontanelar.')

# ======================= Clinical cases in English =======================
q(2,T2,'A well-appearing 38-week infant was born to a GBS-positive mother who received penicillin G 6 hours before delivery. Rupture of membranes lasted 8 hours and there was no fever. What is the appropriate management?',
 ['Routine newborn care without laboratory testing or antibiotics','Blood culture and empiric antibiotics','Complete blood count at 6 and 24 hours','Lumbar puncture'],
 'Adequate intrapartum prophylaxis (penicillin, ampicillin or cefazolin ≥4 hours) with no other risk factors places the infant at very low risk.',c=1,en=1,tt='Early-onset sepsis risk')
b('A well-appearing term infant was born to a GBS-positive mother who received vancomycin 5 hours before delivery because of severe penicillin allergy. How should the prophylaxis be classified for neonatal management?',
 ['Inadequate prophylaxis; the infant requires observation for at least 36–48 hours','Adequate prophylaxis; routine care only','Equivalent to cefazolin','Indication for empiric antibiotics in all cases'],
 'Only penicillin, ampicillin or cefazolin given ≥4 hours before delivery count as adequate for neonatal risk assessment.',c=1)
q(3,T4,'A 12-day-old with fever has a lumbar puncture: CSF white cells 8/mm³, protein 70 mg/dL, glucose 48 mg/dL (serum 85 mg/dL), negative Gram stain. Enterovirus PCR is negative. Blood culture is pending. What is the interpretation?',
 ['Normal CSF parameters for age; meningitis is unlikely but cultures should be followed','Bacterial meningitis requiring 21 days of therapy','Viral encephalitis requiring acyclovir for 21 days','Traumatic tap that must be repeated immediately'],
 'Neonatal CSF normally contains more cells and protein than in older infants; culture results guide therapy duration.',c=1,en=1,tt='Laboratory diagnosis')
b('A 7-day-old with sepsis has a lumbar puncture performed 24 hours after starting antibiotics. CSF shows 420 white cells/mm³ (80 % neutrophils), protein 180 mg/dL and a negative culture. How should this be interpreted?',
 ['Probable bacterial meningitis partially treated; continue meningitic dosing and consider PCR testing','Normal CSF for age; stop antibiotics','Viral meningitis; stop antibiotics','Traumatic tap'],
 'Antibiotics sterilize CSF within hours, but pleocytosis and protein changes persist; molecular tests can still identify the pathogen.',c=1)
q(3,T5,'A 9-day-old preterm infant has Escherichia coli meningitis. The isolate is ampicillin-resistant and cefotaxime-susceptible. Cefotaxime is not available. Which regimen is appropriate?',
 ['Cefepime (or ceftazidime) at meningitic doses, adjusted to susceptibility','Ceftriaxone with intravenous calcium','Ampicillin alone','Oral amoxicillin'],
 'Cefepime and ceftazidime penetrate the CSF and are alternatives when cefotaxime is unavailable; therapy lasts at least 21 days for Gram-negative meningitis.',c=1,en=1,tt='Antimicrobial therapy')
q(4,T6,'A 24-day-old former 25-week infant with a PICC has Candida albicans in two blood cultures. Which measures are essential?',
 ['Prompt removal of the central catheter, antifungal therapy and evaluation for end-organ dissemination','Keep the catheter and give oral nystatin','Treat for 5 days with fluconazole','Repeat cultures only after 2 weeks of therapy'],
 'Delayed catheter removal is associated with persistent candidemia and higher mortality. Evaluation includes LP, eye exam, renal ultrasound and echocardiography.',c=1,en=1,tt='Invasive candidiasis')
b('A 26-week infant is treated for candidemia. Blood cultures become negative on day 3 of therapy and the infant has no end-organ involvement. What is the recommended duration of antifungal therapy?',
 ['14 days after the first negative blood culture and resolution of signs','5 days in total','Until discharge from the NICU','6 months'],
 'Uncomplicated candidemia is treated for 2 weeks after documented clearance; longer therapy is needed for meningitis, endocarditis or renal fungus balls.',c=1)
q(3,T8,'A term infant with late-onset sepsis has warm extremities, bounding pulses, capillary refill of 1 second, blood pressure 50/18 mmHg and lactate 5 mmol/L after 40 mL/kg of crystalloid. What is the hemodynamic phenotype?',
 ['Vasodilatory (warm) shock with low systemic vascular resistance','Cold shock with high systemic vascular resistance','Cardiac tamponade','Hypovolemic shock that needs more fluid'],
 'A low diastolic pressure with bounding pulses and fast capillary refill indicates vasoplegia; norepinephrine or vasopressin is appropriate.',c=1,en=1,tt='Hemodynamic assessment')
b('A term infant with sepsis has cold mottled extremities, weak pulses, capillary refill of 5 seconds and a normal blood pressure. Echocardiography shows reduced contractility. What is the hemodynamic phenotype?',
 ['Cold shock with myocardial dysfunction and high systemic vascular resistance','Warm vasodilatory shock','Normal circulation','Pure hypovolemia with normal contractility'],
 'Normal pressure does not exclude shock; with high resistance and poor contractility an inotrope (and later an inodilator) is preferred.',c=1)
q(2,T9,'A term neonate in septic shock received two 10 mL/kg boluses. Capillary refill improved from 5 to 2 seconds, heart rate fell from 200 to 160 bpm and urine output started. What is the next step?',
 ['Reassess frequently; further fluid is not needed now','Give another 40 mL/kg rapidly','Start norepinephrine immediately','Start furosemide'],
 'Fluids are titrated to perfusion endpoints; once perfusion is restored, more boluses add the risk of fluid overload without benefit.',c=1,en=1,tt='Fluid resuscitation')
b('A neonate in septic shock has received 50 mL/kg of crystalloid. The liver edge is now 4 cm below the costal margin, crackles are heard and perfusion remains poor. What is the next step?',
 ['Stop fluid boluses and start a vasoactive infusion','Give another 20 mL/kg bolus','Give albumin 25 % rapidly','Start milrinone without other support'],
 'Signs of fluid overload mean fluid-refractory shock; vasoactive support is required.',c=1)
q(4,T9,'A 3-day-old term infant with GBS sepsis is on epinephrine 0.3 mcg/kg/min and norepinephrine 0.2 mcg/kg/min. Mean arterial pressure is 32 mmHg and the infant also has PPHN with an OI of 30. What is the most appropriate next combination?',
 ['Add vasopressin and hydrocortisone, start inhaled NO and contact the ECMO team','Give 60 mL/kg of fluid','Add milrinone bolus and nitroprusside','Stop vasoactive drugs and give bicarbonate'],
 'Catecholamine-resistant shock with PPHN benefits from agents that raise systemic pressure without raising pulmonary pressure, selective pulmonary vasodilation and early ECMO consultation.',c=1,en=1,tt='Vasoactive therapy')
q(3,T10,'A septic term neonate on two catecholamines remains hypotensive. A random cortisol drawn before treatment is 2 mcg/dL. What is the best next step?',
 ['Start stress-dose hydrocortisone','Increase norepinephrine to 2 mcg/kg/min','Give intravenous immunoglobulin','Start dexamethasone 0.5 mg/kg/day for 14 days'],
 'A very low cortisol in catecholamine-resistant shock supports adrenal insufficiency; hydrocortisone often improves blood pressure within hours.',c=1,en=1,tt='Refractory shock')
q(4,T10,'A 39-week neonate with septic shock and PPHN has an oxygenation index of 42, lactate of 11 mmol/L and hypotension despite three vasoactive drugs and hydrocortisone. Head ultrasound is normal. What is the next step?',
 ['Venoarterial ECMO','Exchange transfusion','Intravenous immunoglobulin','Increase inhaled NO to 80 ppm'],
 'Refractory shock and hypoxemia are indications for ECMO in neonates of ≥34 weeks and ≥2 kg without intracranial hemorrhage.',c=1,en=1,tt='Refractory shock')
b('Which factor is most strongly associated with worse survival among neonates placed on ECMO for sepsis?',
 ['Longer duration of refractory shock and higher lactate before cannulation','Birth weight above 3 kg','Term gestation','Group B streptococcal infection'],
 'Late cannulation after prolonged hypoperfusion is associated with multiorgan failure and lower survival; early referral is key.',c=1)
