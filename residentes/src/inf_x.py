# Reactivos de ampliación de Infectología Neonatal: solo entran en los exámenes por nivel (bajo, medio, alto y muy alto);
# el examen mixto (formas A y B) no cambia. La primera opción es siempre la correcta (el servidor baraja).
# r: fragmento del texto de una lectura del módulo que respalda el reactivo.
I1 = 'Definiciones y epidemiología'; I2 = 'Sepsis temprana: riesgo y prevención'; I3 = 'Microbiología'
I4 = 'Diagnóstico de laboratorio'; I5 = 'Tratamiento antimicrobiano'; I6 = 'Sepsis tardía e infecciones asociadas a la atención'
I7 = 'Fisiopatología del choque séptico'; I8 = 'Reconocimiento y monitorización hemodinámica'
I9 = 'Reanimación: líquidos y vasoactivos'; I10 = 'Choque refractario y terapias adyuvantes'
X = []
def x(l, t, s, o, e, r=None, c=0, f=None):
    d = {'l': l, 't': t, 's': s, 'o': o, 'e': e}
    if r: d['r'] = r
    if c: d['c'] = 1
    if f: d['f'] = f
    X.append(d)

# ---------- Definiciones y epidemiología ----------
x(1,I1,'¿Cuál es la vía de adquisición predominante de la sepsis neonatal temprana?',
 ['Vertical: transmisión materna antes o durante el parto','Horizontal: por las manos del personal de salud','Por catéteres centrales colocados en la UCIN','Por la alimentación con fórmula contaminada'],
 'La colonización y la infección ascendente desde el tracto genital materno explican la mayoría de los casos de inicio temprano.','Shane AL')
x(1,I1,'¿Qué grupo de recién nacidos tiene la mayor mortalidad por sepsis temprana?',
 ['Los prematuros de muy bajo peso al nacer','Los recién nacidos de término sanos','Los prematuros tardíos de 35 a 36 semanas','Los recién nacidos postérmino con meconio'],
 'La mortalidad aumenta a menor edad gestacional; en los prematuros de muy bajo peso es varias veces mayor que en los de término.','Stoll BJ')
x(2,I1,'En la sepsis temprana del recién nacido de término, ¿cuál es la manifestación inicial más frecuente?',
 ['Dificultad respiratoria','Convulsiones focales','Ictericia aislada temprana','Exantema petequial difuso'],
 'La dificultad respiratoria es el signo más común; también son frecuentes la inestabilidad térmica, la letargia y la mala perfusión.','Shane AL')
x(2,I1,'¿Por qué los prematuros tienen mayor susceptibilidad a las infecciones que los recién nacidos de término?',
 ['Reciben menos IgG materna y sus barreras son inmaduras','Producen más anticuerpos IgM que los de término','Tienen más neutrófilos de reserva en la médula','Su piel es más gruesa y menos permeable'],
 'El paso transplacentario de IgG ocurre sobre todo en el tercer trimestre; además la piel, las mucosas y la función de los neutrófilos son inmaduras.','Shane AL')
x(3,I1,'Prematuro de 26 semanas que tuvo sepsis tardía confirmada por cultivo. ¿Qué consecuencia a largo plazo se asocia con este antecedente?',
 ['Peor neurodesarrollo, además de mayor mortalidad','Mejor crecimiento por la nutrición parenteral','Menor riesgo de retinopatía del prematuro','Ningún efecto si se trató a tiempo'],
 'Las infecciones neonatales se asocian con lesión de la sustancia blanca y con mayor riesgo de parálisis cerebral y deterioro cognitivo.','Shane AL')
x(4,I1,'En muchas UCIN el uso de antibióticos supera ampliamente la incidencia de sepsis comprobada por cultivo. ¿Qué implica?',
 ['Hay margen para reducir su uso sin afectar la seguridad','Indica que la sepsis comprobada está subdiagnosticada siempre','Demuestra que los cultivos no sirven en neonatos','Justifica cursos de 7 días en todos los casos'],
 'La exposición innecesaria se asocia con enterocolitis, sepsis tardía y muerte en prematuros; la administración racional es una meta de calidad.','Cotten CM')
x(4,I1,'¿Cómo se compara la mortalidad de la sepsis temprana por Escherichia coli con la causada por estreptococo del grupo B?',
 ['Es mayor, sobre todo en prematuros','Es menor en todos los grupos de edad','Es idéntica en término y prematuros','Solo difiere en los recién nacidos postérmino'],
 'E. coli predomina en los prematuros, que tienen mayor mortalidad; además ha aumentado su resistencia a la ampicilina.','Stoll BJ')
x(4,I1,'En países de ingresos bajos y medianos, ¿qué agentes predominan en la sepsis neonatal?',
 ['Gramnegativos como Klebsiella, con alta resistencia','Estreptococo del grupo B sensible a penicilina','Virus herpes simple en la mayoría de los casos','Hongos del género Aspergillus'],
 'Klebsiella, E. coli y Acinetobacter multirresistentes dominan en muchos de esos entornos, lo que limita la eficacia de los esquemas habituales.','Shane AL')

# ---------- Sepsis temprana: riesgo y prevención ----------
x(1,I2,'¿Qué antibiótico es de primera elección para la profilaxis intraparto contra el estreptococo del grupo B?',
 ['Penicilina G intravenosa','Clindamicina oral','Ceftriaxona intramuscular','Azitromicina oral'],
 'La penicilina G (o la ampicilina) administrada 4 horas o más antes del parto es la profilaxis adecuada.','ACOG Committee Opinion')
x(1,I2,'Madre colonizada por estreptococo del grupo B a la que se le hará cesárea programada, sin trabajo de parto y con membranas íntegras. ¿Requiere profilaxis contra EGB?',
 ['No, aunque esté colonizada','Sí, siempre que esté colonizada','Sí, con dosis doble de penicilina','Solo si el recién nacido es prematuro'],
 'Sin trabajo de parto ni ruptura de membranas el riesgo de transmisión es muy bajo; se da la profilaxis quirúrgica habitual.','ACOG Committee Opinion')
x(2,I2,'Embarazada colonizada por EGB con alergia a la penicilina de bajo riesgo (exantema leve, sin anafilaxia). ¿Qué antibiótico se usa?',
 ['Cefazolina intravenosa','Clindamicina sin antibiograma','Vancomicina como primera opción','Eritromicina oral'],
 'La cefazolina alcanza buenas concentraciones en el líquido amniótico y se considera profilaxis adecuada; la clindamicina y la vancomicina no.','ACOG Committee Opinion')
x(2,I2,'¿Qué práctica obstétrica aumenta el riesgo de infección intraamniótica tras la ruptura de membranas?',
 ['Tactos vaginales múltiples','Monitoreo cardiaco fetal externo','Ultrasonido obstétrico','Toma de presión arterial'],
 'Las exploraciones vaginales repetidas, la ruptura prolongada y el trabajo de parto largo favorecen la infección ascendente.','Shane AL')
x(3,I2,'Recién nacido de 33 semanas nacido por cesárea por preeclampsia grave, sin trabajo de parto, con membranas íntegras al nacer y asintomático. ¿Qué se recomienda?',
 ['Vigilancia clínica sin estudios ni antibióticos de rutina','Hemocultivo y antibióticos empíricos por 48 horas','Punción lumbar y antibióticos por 7 días','Biometría seriada y antibióticos si la PCR sube'],
 'En prematuros nacidos por indicación materna sin trabajo de parto ni ruptura de membranas, el riesgo de sepsis temprana es bajo.','≤34 6/7')
x(4,I2,'¿Qué resultado mostró el uso de la calculadora de riesgo de sepsis temprana frente al enfoque por categorías?',
 ['Menos estudios y antibióticos, sin más casos no detectados','Más antibióticos con menos casos de sepsis','Más punciones lumbares sin cambio en los desenlaces','Aumento de la mortalidad por sepsis temprana'],
 'En el estudio de Kaiser Permanente, el enfoque cuantitativo redujo la evaluación de laboratorio y el uso de antibióticos de forma segura.','Kuzniewicz MW')
x(4,I2,'Embarazada de 30 semanas con ruptura prematura de membranas, sin trabajo de parto. ¿Qué antibióticos se indican y qué efecto tienen sobre el EGB?',
 ['Ampicilina y un macrólido de latencia, que cubren EGB','Ninguno hasta que inicie el trabajo de parto','Solo clindamicina oral durante 10 días','Ceftriaxona intramuscular semanal hasta el parto'],
 'Los antibióticos de latencia prolongan el embarazo y reducen la infección; si incluyen ampicilina, cubren también el EGB.','ACOG Committee Opinion')
x(4,I2,'¿Cómo influye la profilaxis intraparto en el momento de aparición de la sepsis temprana por EGB?',
 ['No la retrasa: casi todo inicia en las primeras 24 h','La retrasa hasta después de las 72 horas de vida','Hace que la mayoría aparezca entre los días 4 y 7','Impide que aparezca antes de las 48 horas'],
 'Más del 90 % de los casos se manifiesta en las primeras 24 horas, haya recibido o no profilaxis la madre.','Puopolo KM, Lynfield R')

# ---------- Microbiología ----------
x(1,I3,'¿Qué microorganismo es el agente más frecuente de sepsis temprana en prematuros de muy bajo peso?',
 ['Escherichia coli','Streptococcus pneumoniae','Staphylococcus epidermidis','Candida albicans'],
 'En los prematuros predomina E. coli, mientras que en los de término sigue predominando el estreptococo del grupo B.','Stoll BJ')
x(1,I3,'Recién nacido de 3 días con conjuntivitis purulenta abundante y edema palpebral. ¿Qué microorganismo se sospecha primero?',
 ['Neisseria gonorrhoeae','Chlamydia trachomatis','Virus del herpes simple','Staphylococcus epidermidis'],
 'La oftalmía gonocócica aparece en los primeros 2 a 5 días y puede perforar la córnea; la clamidia suele aparecer después de la primera semana.','Red Book')
x(2,I3,'¿Qué característica del estafilococo coagulasa negativo explica su papel en la sepsis tardía?',
 ['Forma biopelículas en catéteres y suele resistir la meticilina','Produce toxinas que causan choque fulminante','Es sensible a la ampicilina en la mayoría de los casos','Solo coloniza el tubo digestivo del prematuro'],
 'Es el agente más frecuente de la sepsis tardía asociada a catéter; suele ser menos virulento, pero causa bacteriemia persistente.','Shane AL')
x(2,I3,'¿Qué especie de Candida es frecuente en la UCIN, se asocia a las manos del personal y a los catéteres, y tiene menor sensibilidad a las equinocandinas?',
 ['Candida parapsilosis','Candida albicans','Candida krusei','Candida glabrata'],
 'C. parapsilosis forma biopelículas en catéteres y se transmite por las manos; las equinocandinas tienen concentraciones inhibitorias mayores para ella.','Pappas PG')
x(3,I3,'Recién nacido con meningitis por Citrobacter koseri. ¿Qué complicación característica se busca con neuroimagen?',
 ['Abscesos cerebrales','Hidrocefalia comunicante aislada','Hemorragia subdural','Infarto talámico bilateral'],
 'Citrobacter y Cronobacter producen con frecuencia abscesos cerebrales; se buscan con ultrasonido o resonancia.','Red Book')
x(4,I3,'Brote de meningitis por Cronobacter sakazakii en lactantes. ¿Qué fuente se investiga primero?',
 ['Fórmula infantil en polvo','Leche materna de banco pasteurizada','Agua de los incubadores','Catéteres umbilicales'],
 'La fórmula en polvo no es estéril; se recomienda prepararla con agua a 70 °C o usar fórmula líquida estéril en prematuros.','Red Book')
x(4,I3,'Recién nacido de 3 semanas con fiebre, irritabilidad y apariencia séptica, con LCR sin pleocitosis y cultivos bacterianos negativos. ¿Qué virus se sospecha?',
 ['Parechovirus humano','Virus sincitial respiratorio','Citomegalovirus congénito','Virus de la hepatitis B'],
 'El parechovirus causa sepsis viral con LCR a menudo normal y puede lesionar la sustancia blanca; se diagnostica por PCR en LCR.','Red Book')
x(4,I3,'¿Con qué se asocia la colonización por Ureaplasma en el embarazo y en el recién nacido prematuro?',
 ['Corioamnionitis, parto pretérmino y DBP','Hidropesía fetal y anemia aplásica','Ictericia colestásica y atresia biliar','Cataratas congénitas y sordera'],
 'Ureaplasma es un agente frecuente de infección intraamniótica y se ha relacionado con la inflamación pulmonar del prematuro.','Shane AL')
x(4,I3,'Brote de Pseudomonas aeruginosa en la UCIN. ¿Dónde se buscan los reservorios más probables?',
 ['Lavabos, desagües y equipos húmedos','Superficies secas de los monitores','Leche materna de cada madre','Sondas de alimentación nuevas'],
 'Pseudomonas sobrevive en ambientes húmedos; los lavabos y el equipo respiratorio contaminados, junto con las manos, son fuentes clásicas de brotes.','Shane AL')

# ---------- Diagnóstico de laboratorio ----------
x(1,I4,'¿Qué estudio es el estándar para confirmar la sepsis bacteriana neonatal?',
 ['Hemocultivo','Proteína C reactiva','Biometría hemática','Procalcitonina'],
 'Los marcadores inflamatorios ayudan, pero solo el cultivo confirma la infección y guía el tratamiento.','Shane AL')
x(1,I4,'¿Qué hallazgo de la biometría es más sugestivo de sepsis en el recién nacido?',
 ['Neutropenia (cuenta absoluta baja)','Leucocitosis moderada aislada','Linfocitosis con eosinofilia','Monocitosis leve sin otros datos'],
 'La neutropenia tiene mejor valor predictivo que la leucocitosis; aun así, la biometría por sí sola tiene baja sensibilidad.','Puopolo KM')
x(2,I4,'¿Cómo se obtiene el urocultivo en un neonato con sospecha de sepsis tardía?',
 ['Por sondeo vesical o punción suprapúbica','Con bolsa colectora adherida al periné','Del pañal tras una micción espontánea','Por chorro medio con aseo previo'],
 'La bolsa colectora tiene muchos falsos positivos; la infección urinaria es causa frecuente de sepsis tardía.','Shane AL')
x(2,I4,'Recién nacido asintomático con un hemocultivo positivo a Bacillus en una sola muestra a las 60 horas. ¿Cómo se interpreta?',
 ['Probable contaminación: repetir cultivo y valorar','Sepsis grave que requiere 14 días de antibiótico','Meningitis segura que requiere punción inmediata','Infección por anaerobios que requiere metronidazol'],
 'Los bacilos grampositivos de la piel y el crecimiento tardío en un niño sano sugieren contaminación; se decide con la evolución clínica.','Shane AL')
x(3,I4,'Prematuro de 3 semanas con sospecha de sepsis tardía. ¿Qué estudios integran la evaluación completa?',
 ['Hemocultivo, urocultivo por sondeo y punción lumbar','Solo hemocultivo periférico y biometría','Hemocultivo y PCR seriada sin otros estudios','Radiografía de tórax y procalcitonina sérica'],
 'Después de las 72 horas la infección urinaria y la meningitis son frecuentes; si hay catéter central, también se cultiva de él.','Shane AL')
x(4,I4,'¿Qué mostró el ensayo NeoPInS sobre la procalcitonina en la sospecha de sepsis temprana?',
 ['Acortó los antibióticos con seguridad','La procalcitonina sustituye al hemocultivo','Aumentaron las reinfecciones al suspender antes','No hubo diferencia en la duración del tratamiento'],
 'Las decisiones guiadas por procalcitonina redujeron la duración de los antibióticos sin aumentar las reinfecciones ni la mortalidad.','Stocker M')
x(4,I4,'¿Qué cinética tiene la interleucina 6 en la sepsis neonatal?',
 ['Se eleva muy pronto y desciende en menos de 24 horas','Se eleva tarde, a las 48 horas, y persiste semanas','Aumenta de forma fisiológica durante el primer mes','No cambia en las infecciones bacterianas'],
 'Es un marcador temprano y sensible al inicio, pero su vida media corta limita su utilidad si se mide tarde.','Shane AL')
x(4,I4,'Recién nacido con sepsis clínica y hemocultivo negativo. ¿Por qué se recomienda la punción lumbar si está estable?',
 ['Muchas meningitis tienen hemocultivo negativo','El LCR siempre es anormal en la sepsis temprana','La punción lumbar sustituye al hemocultivo','Para descartar hemorragia intraventricular'],
 'Una proporción importante de las meningitis neonatales confirmadas tiene hemocultivo negativo; el fármaco y la duración cambian si hay meningitis.','Puopolo KM')
x(4,I4,'Prematuro con sepsis tardía y trombocitopenia progresiva. ¿Qué agentes sugiere este hallazgo?',
 ['Gramnegativos u hongos','Estafilococo coagulasa negativo','Estreptococo del grupo B tardío','Enterococo sensible'],
 'La trombocitopenia es más frecuente y profunda en las sepsis por gramnegativos y por Candida que en las causadas por grampositivos.','Shane AL')

# ---------- Tratamiento antimicrobiano ----------
x(1,I5,'¿Por qué se combina ampicilina con un aminoglucósido en el tratamiento empírico de la sepsis temprana?',
 ['Cubre EGB, Listeria y la mayoría de E. coli, con sinergia','Es el único esquema que penetra al sistema nervioso','Evita por completo la resistencia bacteriana','Cubre Candida y virus herpes simple'],
 'La ampicilina cubre grampositivos y Listeria; el aminoglucósido agrega cobertura contra gramnegativos y sinergia frente a EGB y Listeria.','Red Book')
x(1,I5,'Recién nacido con oftalmía neonatal gonocócica. ¿Qué tratamiento se indica?',
 ['Una dosis de ceftriaxona (o cefotaxima)','Eritromicina tópica por 14 días seguidos','Gentamicina tópica por 7 días','Azitromicina oral por 3 días'],
 'Se da una dosis parenteral de cefalosporina de tercera generación; la cefotaxima se prefiere si hay hiperbilirrubinemia o se usa calcio IV.','Red Book')
x(2,I5,'¿Por qué el intervalo de dosis de gentamicina es más largo en los prematuros durante sus primeros días?',
 ['Su depuración renal es menor','Su volumen de distribución es menor','Tienen más unión a proteínas','Metabolizan el fármaco en el hígado'],
 'La filtración glomerular inmadura prolonga la vida media; el intervalo se ajusta por edad gestacional y posnatal y se vigilan niveles.','Red Book')
x(2,I5,'¿Cuánto dura el tratamiento de una meningitis por estreptococo del grupo B no complicada?',
 ['14 días','7 días','21 días','5 días'],
 'La bacteriemia sin foco se trata 10 días y la meningitis no complicada 14; las complicaciones o la ventriculitis requieren más tiempo.','Red Book')
x(3,I5,'Recién nacido con bacteriemia por Escherichia coli sensible a ampicilina, sin meningitis. ¿Qué tratamiento dirigido es adecuado?',
 ['Ampicilina sola, por lo general 10 días','Meropenem durante 14 días completos','Vancomicina con gentamicina por 10 días','Ceftriaxona con calcio intravenoso'],
 'Una vez conocida la sensibilidad se estrecha el espectro; las cefalosporinas se reservan para la meningitis o la resistencia.','Red Book')
x(4,I5,'Recién nacido con sífilis congénita probada (exploración anormal y VDRL cuatro veces mayor que el materno). ¿Qué tratamiento se indica?',
 ['Penicilina G cristalina IV por 10 días','Penicilina benzatínica en dosis única','Ceftriaxona IM por 3 días','Azitromicina oral por 5 días'],
 'La penicilina G acuosa por 10 días es el tratamiento de la enfermedad probable o comprobada; se estudian además el LCR, los huesos y el ojo.','Red Book')
x(4,I5,'Recién nacido con meningitis por Listeria monocytogenes. ¿Qué esquema se usa?',
 ['Ampicilina con gentamicina','Cefotaxima en dosis altas','Vancomicina en monoterapia','Meropenem en monoterapia'],
 'Las cefalosporinas no son activas contra Listeria; la gentamicina agrega sinergia y se usa al menos en la fase inicial.','Red Book')
x(4,I5,'Recién nacido que terminó aciclovir IV por enfermedad herpética del SNC. ¿Qué se indica después?',
 ['Aciclovir oral supresor por 6 meses','Ninguna medicación adicional','Valaciclovir por 1 semana','Inmunoglobulina IV mensual'],
 'La supresión oral por 6 meses mejoró el neurodesarrollo y redujo las recurrencias cutáneas; se vigila la neutropenia.','Kimberlin DW')
x(4,I5,'¿Cuándo se agrega vancomicina al esquema empírico de la sepsis tardía?',
 ['Ante riesgo de SARM o infección grave de catéter','En todos los prematuros desde el primer día','Solo cuando el hemocultivo reporta gramnegativos','Nunca, porque es nefrotóxica'],
 'Usar vancomicina empírica de rutina favorece la resistencia; se reserva para situaciones de riesgo y se suspende si los cultivos no la justifican.','Red Book')

# ---------- Sepsis tardía e infecciones asociadas a la atención ----------
x(1,I6,'¿Qué medidas forman el paquete de inserción de un catéter venoso central?',
 ['Higiene de manos, barreras estériles máximas y antisepsia','Antibiótico profiláctico y cambio semanal del catéter','Uso de guantes limpios y antisepsia con alcohol','Colocación en la habitación sin preparar la piel'],
 'Los paquetes de inserción y de mantenimiento, junto con la revisión diaria de la necesidad del catéter, reducen las bacteriemias.','Shane AL')
x(1,I6,'¿Qué práctica reduce las infecciones del torrente sanguíneo asociadas a catéter en la UCIN?',
 ['Retirar el catéter central en cuanto deja de ser necesario','Cambiar el catéter de forma rutinaria cada 7 días','Dar antibiótico profiláctico mientras exista','Mantenerlo hasta el alta por si se necesita'],
 'Cada día de catéter aumenta el riesgo de infección; avanzar la alimentación enteral permite retirarlo antes.','Shane AL')
x(2,I6,'¿Qué precaución requiere la clorhexidina para la antisepsia cutánea en prematuros extremos?',
 ['Riesgo de quemaduras químicas en la piel inmadura','Produce hipoglucemia por absorción sistémica','Causa hipotiroidismo transitorio grave','Está contraindicada en todos los neonatos'],
 'En menores de 28 semanas y en la primera semana de vida se usa con cuidado, retirando el exceso; el yodo se evita por el riesgo tiroideo.','Shane AL')
x(2,I6,'Hay dos casos de virus sincitial respiratorio en la UCIN. ¿Qué medida de control se aplica?',
 ['Cohortes y precauciones de contacto y gotas','Antibióticos profilácticos a todos los neonatos','Cierre definitivo de la unidad por un mes','Suspender la lactancia materna en la unidad'],
 'Los brotes virales se controlan con higiene de manos, cohortes, precauciones de contacto y gotas, y restricción de visitas con síntomas.','Shane AL')
x(3,I6,'Recién nacido de 6 días con eritema periumbilical que se extiende más de 1 cm, secreción fétida y fiebre. ¿Qué procede?',
 ['Antibióticos IV contra estafilococo y gramnegativos','Alcohol en el muñón y vigilancia en su casa','Antibiótico tópico en el muñón únicamente','Retirar el resto del cordón y dar el alta'],
 'La onfalitis con celulitis puede progresar a fascitis necrosante; requiere hospitalización y antibióticos parenterales.','Red Book')
x(4,I6,'¿Qué mostró el ensayo de profilaxis con fluconazol en prematuros de menos de 750 g (Benjamin 2014)?',
 ['Menos candidiasis invasiva, sin cambio en muerte o candidiasis','Aumento de la resistencia a fluconazol en todos los casos','Menor mortalidad global a los 18 meses','Más enterocolitis necrosante en el grupo tratado'],
 'La profilaxis redujo la candidiasis invasiva, pero no el desenlace combinado de muerte o candidiasis; su uso depende de la incidencia local.','Benjamin DK')
x(4,I6,'¿Qué riesgo se considera al usar probióticos en prematuros?',
 ['Bacteriemia por la cepa administrada','Aumento comprobado de la enterocolitis necrosante','Resistencia a la vancomicina en todos los casos','Hipoglucemia por fermentación intestinal'],
 'Pueden reducir la enterocolitis en algunos estudios, pero hay casos de sepsis por la cepa administrada y variabilidad entre productos.','Poindexter B')
x(4,I6,'¿Qué dificultad existe para diagnosticar la neumonía asociada al ventilador en el neonato?',
 ['No hay definición neonatal validada y la imagen es inespecífica','El cultivo traqueal es siempre estéril en los ventilados','La radiografía es diagnóstica en todos los casos','La procalcitonina la confirma con certeza'],
 'La colonización del tubo es casi universal; el diagnóstico combina cambios clínicos, radiográficos y de la secreción, con riesgo de sobretratamiento.','Shane AL')
x(4,I6,'Lactante de 5 semanas, nacido de madre con profilaxis adecuada, con un segundo episodio de bacteriemia por EGB. ¿Qué fuente se considera?',
 ['Leche materna con EGB o colonización persistente','Profilaxis intraparto insuficiente en el embarazo','Contaminación del hemocultivo por la piel','Transmisión por vía transplacentaria tardía'],
 'La enfermedad recurrente por EGB ocurre en una minoría; puede relacionarse con colonización mucosa persistente o con leche materna con EGB.','Puopolo KM, Lynfield R')

# ---------- Fisiopatología del choque séptico ----------
x(1,I7,'¿Qué componente de las bacterias gramnegativas desencadena la respuesta inflamatoria sistémica?',
 ['El lipopolisacárido (endotoxina)','El peptidoglucano de la cápsula','El ácido teicoico de la pared','La toxina del síndrome de choque'],
 'El lipopolisacárido activa receptores tipo Toll y la liberación de citocinas que causan vasodilatación, fuga capilar y disfunción miocárdica.','Wynn JL, Wong HR')
x(1,I7,'¿Por qué aparece acidosis láctica en el choque séptico?',
 ['Metabolismo anaerobio por aporte insuficiente de oxígeno','Pérdida renal de bicarbonato por los diuréticos de asa','Hiperventilación compensadora excesiva','Exceso de cloro en las soluciones'],
 'La hipoperfusión obliga a la glucólisis anaerobia; también contribuyen la disfunción mitocondrial y la estimulación adrenérgica.','Wynn JL, Wong HR')
x(2,I7,'¿Qué mecanismo produce la coagulación intravascular diseminada en la sepsis?',
 ['Activación del factor tisular y consumo de plaquetas','Déficit aislado de vitamina K por los antibióticos','Hiperesplenismo por la hepatomegalia','Exceso de anticoagulantes naturales'],
 'La inflamación activa la coagulación y suprime la fibrinólisis; aparecen trombosis microvascular, sangrado y disfunción orgánica.','Wynn JL, Wong HR')
x(2,I7,'¿Qué papel tiene la sobreproducción de óxido nítrico en el choque séptico vasodilatado?',
 ['Vasodilatación sistémica resistente a vasopresores','Vasoconstricción periférica intensa y sostenida','Aumento de la contractilidad del miocardio','Reducción de la permeabilidad capilar'],
 'La sintasa inducible del óxido nítrico genera vasodilatación sostenida; contribuye a la hipotensión con presión diastólica baja.','Wynn JL, Wong HR')
x(3,I7,'¿Por qué la intubación y la ventilación con presión positiva pueden empeorar la hemodinamia del neonato séptico hipovolémico?',
 ['La presión intratorácica reduce el retorno venoso','Aumentan el consumo de oxígeno del miocardio','Producen vasodilatación pulmonar excesiva','Elevan la presión arterial sistémica'],
 'Los sedantes y la presión positiva disminuyen la precarga; se preparan volumen y vasoactivos antes de intubar.','Davis AL')
x(4,I7,'¿Qué mecanismos explican la disfunción miocárdica de la sepsis?',
 ['Citocinas, óxido nítrico y manejo anormal del calcio','Obstrucción coronaria por trombos grandes','Hipertrofia ventricular aguda por sobrecarga','Lesión valvular directa por las bacterias'],
 'La depresión miocárdica séptica es funcional y suele ser reversible; el miocardio neonatal, que depende del calcio extracelular, es más vulnerable.','Wynn JL, Wong HR')
x(4,I7,'¿Cómo puede la sepsis dañar el cerebro del prematuro aun sin hipotensión?',
 ['La inflamación sistémica lesiona a los preoligodendrocitos','Solo lo daña si hay meningitis confirmada','Por hiperglucemia, que siempre acompaña a la sepsis','Por la hipotermia inducida durante la infección'],
 'Las citocinas y la activación de la microglía dañan la sustancia blanca; por eso la sepsis se asocia con peor neurodesarrollo.','Wynn JL, Wong HR')
x(4,I7,'Neonato séptico en el que la presión arterial ya se normalizó, pero persisten el lactato alto y el llenado capilar lento. ¿Qué explica la discrepancia?',
 ['Mala microcirculación pese a una presión normal','Error de medición de la presión arterial invasiva','Recuperación completa del choque','Hipoglucemia sin relación con la perfusión'],
 'La perfusión tisular puede seguir comprometida aunque la presión sea normal; se continúa la reanimación guiada por la perfusión y el lactato.','Giesinger RE')

# ---------- Reconocimiento y monitorización hemodinámica ----------
x(1,I8,'¿Qué diuresis se considera adecuada en el neonato que se reanima por choque?',
 ['Más de 1 mL/kg/h','Menos de 0.2 mL/kg/h','Exactamente 5 mL/kg/h','No se valora la diuresis'],
 'La diuresis es un marcador útil de la perfusión renal y de la respuesta a la reanimación, aunque cambia con la edad gestacional.','Davis AL')
x(1,I8,'¿Qué hallazgo de la piel sugiere choque en el recién nacido?',
 ['Piel marmórea con extremidades frías','Piel rosada y caliente en todo el cuerpo','Ictericia leve en la cara','Descamación de palmas y plantas'],
 'La vasoconstricción periférica produce moteado y frialdad; junto con el llenado capilar lento, alerta de hipoperfusión.','Davis AL')
x(2,I8,'¿Qué particularidad tiene la taquicardia como signo de choque en el neonato?',
 ['Es temprana pero inespecífica','Solo aparece en el choque terminal','Es siempre menor de 120 lpm','Indica hipervolemia'],
 'También aparece con fiebre, dolor, anemia o fármacos; su descenso durante la reanimación es una buena señal.','Davis AL')
x(2,I8,'¿Qué refleja la saturación venosa central de oxígeno en el choque?',
 ['El balance entre aporte y consumo de oxígeno','La saturación arterial preductal en reposo','La función sistólica del ventrículo derecho','La presión de la vena cava superior'],
 'Una saturación venosa central menor de 70 % sugiere aporte insuficiente; es una meta de la reanimación cuando hay catéter central.','Davis AL')
x(3,I8,'Neonato séptico al que se le da un bolo de 10 mL/kg: la frecuencia cardiaca baja de 190 a 160 lpm, el llenado capilar mejora a 3 s y no aparece hepatomegalia. ¿Cómo se interpreta?',
 ['Respuesta favorable; revalorar antes de otro bolo','Sobrecarga de volumen que obliga a diuréticos','Choque refractario que exige ECMO','Ningún cambio clínicamente relevante'],
 'La reanimación se guía por la respuesta clínica después de cada bolo, vigilando los signos de sobrecarga.','Weiss SL')
x(4,I8,'¿Qué sugiere un índice de perfusión bajo en el oxímetro de un recién nacido?',
 ['Hipoperfusión periférica','Hiperoxemia arterial','Anemia hemolítica','Hipertensión pulmonar'],
 'El índice de perfusión relaciona el flujo pulsátil con el no pulsátil; los valores bajos se asocian con mala perfusión y gasto bajo.','de Boode WP')
x(4,I8,'Prematuro séptico con hipotensión. ¿Qué hallazgo del ecocardiograma funcional orienta a usar un inotrópico más que un vasopresor?',
 ['Contractilidad disminuida con gasto ventricular bajo','Función normal con resistencia vascular baja','Gasto elevado con presión diastólica baja','Ductus cerrado con función normal'],
 'El eco funcional distingue la disfunción miocárdica (inotrópico) de la vasodilatación (vasopresor) y guía la elección del fármaco.','de Boode WP')
x(4,I8,'Neonato con choque séptico, presión de pulso amplia y presión diastólica muy baja. ¿Qué explica este patrón?',
 ['Vasodilatación sistémica o robo diastólico por el ductus','Disminución aislada de la contractilidad del VI','Hipovolemia pura con resistencias vasculares altas','Taponamiento cardiaco por derrame pericárdico'],
 'La diastólica baja refleja resistencia vascular baja o fuga diastólica por un ductus amplio; orienta a vasopresores y a evaluar el ductus.','Giesinger RE')
x(4,I8,'¿Qué factores pueden alterar la interpretación del llenado capilar en el neonato?',
 ['La temperatura ambiental y el sitio donde se mide','El tipo de leche que recibe el recién nacido','El sexo y el grupo sanguíneo del recién nacido','La hora del día en que se realiza la medición'],
 'El frío prolonga el llenado capilar; se mide en el esternón o la frente, con presión durante 5 segundos y en un ambiente térmico neutro.','Davis AL')

# ---------- Reanimación: líquidos y vasoactivos ----------
x(1,I9,'Neonato en choque con calcio ionizado bajo y signos de hipocalcemia. ¿Qué se administra?',
 ['Gluconato de calcio al 10 %, 1–2 mL/kg IV lento','Cloruro de potasio en bolo rápido','Bicarbonato de sodio en el mismo catéter','Sulfato de magnesio como primera opción'],
 'El miocardio neonatal depende del calcio extracelular; se infunde lento, con monitoreo cardiaco, y no se mezcla con bicarbonato.','Davis AL')
x(2,I9,'¿Qué efecto tiene la milrinona y en qué situación se usa con cautela en el choque?',
 ['Es inodilatadora; se evita con presión diastólica muy baja','Es vasoconstrictora pura; se usa en choque caliente','Es cronotrópica negativa; se usa en taquicardia','Es diurética; se usa en la sobrecarga de volumen'],
 'Mejora la contractilidad y reduce las resistencias; en el choque vasodilatado puede empeorar la hipotensión.','Davis AL')
x(2,I9,'¿Por qué no se recomienda la albúmina como líquido inicial de reanimación en el choque séptico?',
 ['No es superior a los cristaloides y es más costosa','Siempre produce sobrecarga de volumen grave','Está contraindicada en todos los neonatos','Produce hipernatremia en la mayoría de los casos'],
 'Las guías de 2020 sugieren cristaloides, de preferencia balanceados, para la reanimación inicial.','Weiss SL')
x(4,I9,'¿Qué mostró el ensayo FEAST sobre los bolos de líquido en niños africanos con infección grave?',
 ['Más mortalidad con los bolos en niños sin hipotensión','Menos mortalidad con bolos de 40 mL/kg rápidos','Ninguna diferencia en ninguno de los grupos','Beneficio exclusivo con bolos de albúmina'],
 'En entornos sin terapia intensiva los bolos aumentaron la mortalidad; por eso se individualiza el volumen y se vigilan los signos de sobrecarga.','Maitland K')
x(4,I9,'¿Cómo cambian los efectos de la adrenalina según la dosis?',
 ['Dosis bajas: efecto inotrópico β; dosis altas: vasoconstricción α','Dosis bajas: vasoconstricción; dosis altas: vasodilatación','No hay diferencia de efectos entre dosis','Dosis altas: bradicardia y vasodilatación pulmonar'],
 'Por debajo de 0.1 mcg/kg/min predomina el efecto β; al aumentar la dosis aumentan la vasoconstricción y el efecto metabólico (lactato e hiperglucemia).','Davis AL')
x(4,I9,'Prematuro de 25 semanas con presión arterial media baja en el primer día, sin datos de pérdida de volumen. ¿Por qué se evitan los bolos repetidos?',
 ['Su hipotensión rara vez es hipovolémica','Porque los cristaloides causan hipoglucemia','Porque la presión baja siempre es normal','Porque el riñón del prematuro no filtra líquidos'],
 'En el prematuro la hipotensión suele deberse a disfunción miocárdica o a vasorregulación inmadura; el exceso de volumen se asocia con más morbilidad.','Giesinger RE')
x(4,I9,'Neonato con choque vasodilatado refractario que recibe vasopresina. ¿Qué efectos adversos se vigilan?',
 ['Hiponatremia e isquemia periférica','Hiperglucemia y lactato elevado','Taquicardia y arritmias auriculares','Hipercalcemia y poliuria'],
 'La vasopresina tiene efecto antidiurético y vasoconstrictor intenso; se vigilan el sodio, la perfusión distal y la diuresis.','Davis AL')

# ---------- Choque refractario y terapias adyuvantes ----------
x(1,I10,'¿Qué define al choque resistente a catecolaminas?',
 ['Persistencia del choque pese a adrenalina o noradrenalina','Choque que responde al primer bolo de líquido','Hipotensión que se corrige con dopamina en dosis bajas','Taquicardia aislada sin hipotensión'],
 'Ante esta situación se considera la hidrocortisona, se revisa la causa y se valora el soporte extracorpóreo.','Davis AL')
x(2,I10,'¿Qué papel tiene la transfusión de granulocitos en la sepsis neonatal con neutropenia?',
 ['Evidencia insuficiente; no se recomienda de rutina','Es el tratamiento estándar en todos los casos','Disminuye la mortalidad a la mitad','Sustituye a los antibióticos'],
 'Los estudios son pequeños y no muestran un beneficio claro; además tiene riesgos y es difícil de obtener.','Shane AL')
x(2,I10,'Neonato séptico con trombocitopenia que persiste pese al tratamiento adecuado. ¿Qué se busca?',
 ['Foco no controlado (absceso, catéter, hongo) o CID','Deficiencia de vitamina B12 por la dieta materna','Púrpura trombocitopénica inmune materna','Efecto esperado de los antibióticos betalactámicos'],
 'La trombocitopenia persistente sugiere infección no resuelta, candidiasis o coagulopatía de consumo; se reevalúa el foco.','Shane AL')
x(4,I10,'¿Qué evidencia existe sobre la pentoxifilina como terapia adyuvante en la sepsis neonatal?',
 ['Baja calidad; no se recomienda de rutina','Alta calidad; es obligatoria en el choque','Demostró aumentar la mortalidad','Solo se usa en la sepsis por EGB'],
 'Algunos ensayos pequeños sugieren menor mortalidad, pero la evidencia es insuficiente para recomendarla.','Shane AL')
x(4,I10,'En el choque séptico neonatal refractario que requiere ECMO, ¿qué modalidad se prefiere y por qué?',
 ['Venoarterial, por el soporte circulatorio','Venovenosa, porque solo se necesita oxigenar','Arteriovenosa sin bomba, por ser más sencilla','Ninguna: el choque séptico contraindica la ECMO'],
 'La ECMO venoarterial sustituye la función cardiaca y pulmonar; la sepsis no es contraindicación absoluta.','Extracorporeal Life Support')
x(4,I10,'Neonato que se recupera de choque séptico con sobrecarga de líquidos mayor del 15 % e insuficiencia renal oligúrica. ¿Qué opción se considera?',
 ['Terapia de reemplazo renal (diálisis peritoneal o continua)','Más bolos de cristaloide para mejorar la diuresis','Restricción de todos los líquidos y nutrición','Albúmina al 25 % sin diuréticos'],
 'La sobrecarga de líquidos se asocia con mayor mortalidad; si no responde a diuréticos, la terapia de reemplazo renal permite retirar volumen.','Davis AL')
