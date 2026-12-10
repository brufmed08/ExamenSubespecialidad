# ======================= T9 · Endocrinología =======================
q(1,T9,'Escolar de 8 años con talla en el percentil 3, velocidad de crecimiento normal y edad ósea igual a la cronológica; ambos padres son de talla baja. ¿Qué tiene?',
 ['Talla baja familiar','Deficiencia de hormona de crecimiento','Hipotiroidismo adquirido','Síndrome de Turner'],
 'En la talla baja familiar el crecimiento sigue un canal bajo acorde con la talla blanco familiar, con edad ósea normal.','NELSON24')
b('Niño con talla baja, velocidad de crecimiento normal, edad ósea retrasada y padre con pubertad tardía. ¿Qué tiene?',
 ['Retraso constitucional del crecimiento y la pubertad','Talla baja familiar con edad ósea normal','Deficiencia aislada de hormona de crecimiento','Displasia esquelética de tipo acondroplasia'],
 'La edad ósea retrasada permite un crecimiento más prolongado; la talla final suele ser normal.')
q(2,T9,'Adolescente de 12 años con poliuria, polidipsia, pérdida de peso, vómito y respiración de Kussmaul. ¿Qué medida inicial es correcta?',
 ['Salina 0.9% de 10 a 20 mL/kg en 20 a 30 minutos','Insulina rápida IV en bolo antes de los líquidos','Bicarbonato de sodio IV para corregir el pH','Solución glucosada al 5% a requerimientos basales'],
 'Se expande el volumen primero; la insulina en infusión (0.05–0.1 U/kg/h) se inicia al menos una hora después de comenzar los líquidos.','GLASER22',
 f=lab('Laboratorio',{'Glucosa':'480 mg/dL','pH venoso':'7.12','HCO₃⁻':'8 mEq/L','β-hidroxibutirato':'5.2 mmol/L','Potasio':'4.8 mEq/L'}))
b('Durante el tratamiento de una cetoacidosis, el niño presenta cefalea, bradicardia, hipertensión y deterioro neurológico. ¿Qué procede?',
 ['Manitol o salina hipertónica por edema cerebral','Bolo de insulina para bajar la glucosa más rápido','Bicarbonato IV por empeoramiento de la acidosis','Aumentar los líquidos IV al doble del ritmo'],
 'El edema cerebral es la principal causa de muerte en la cetoacidosis; se trata de inmediato, sin esperar la imagen.')
q(2,T9,'Recién nacido de 9 días con TSH elevada en el tamiz neonatal, confirmada con TSH sérica alta y T4 libre baja. ¿Qué procede?',
 ['Iniciar levotiroxina 10–15 µg/kg/día de inmediato','Repetir el perfil tiroideo en 3 meses sin tratar','Iniciar levotiroxina solo si aparecen síntomas','Gammagrafía tiroidea antes de cualquier tratamiento'],
 'El tratamiento iniciado en las primeras 2 semanas de vida protege el neurodesarrollo; los estudios de imagen no deben retrasarlo.','ROSE23')
b('¿Cuál es la causa más frecuente de hipotiroidismo congénito?',
 ['Disgenesia tiroidea (ectopia, agenesia o hipoplasia)','Tiroiditis autoinmune transmitida por la madre','Deficiencia de yodo en la dieta materna','Hipotiroidismo central por lesión hipofisaria'],
 'La disgenesia explica la mayoría de los casos; la dishormonogénesis es la siguiente causa.')
q(3,T9,'Niña de 6 años con desarrollo mamario, vello púbico, aceleración del crecimiento y edad ósea de 9 años; la LH estimulada está en rango puberal. ¿Qué diagnóstico y qué estudio siguen?',
 ['Pubertad precoz central; resonancia de hipotálamo e hipófisis','Telarquia prematura aislada; solo vigilancia clínica','Hiperplasia suprarrenal no clásica; ultrasonido renal','Hipotiroidismo primario; gammagrafía tiroidea'],
 'La pubertad precoz central se trata con análogos de GnRH; en niñas suele ser idiopática, pero se descarta una lesión del SNC.','NELSON24')
b('¿Qué edad define la pubertad precoz en las niñas?',
 ['Caracteres sexuales antes de los 8 años','Menarca antes de los 12 años de edad','Telarquia antes de los 10 años de edad','Vello púbico antes de los 11 años de edad'],
 'En los varones se define por el inicio antes de los 9 años.')
q(3,T9,'Adolescente de 14 años con obesidad, acantosis nigricans, glucosa en ayuno de 140 mg/dL y HbA1c de 7.2%, sin cetosis. ¿Qué tratamiento inicial se indica?',
 ['Metformina y cambios intensivos en el estilo de vida','Insulina basal-bolo como único tratamiento','Solo dieta y ejercicio con revisión en un año','Sulfonilureas como primera elección'],
 'Si la HbA1c es menor de 8.5% y no hay cetosis, se inicia metformina; con cetosis o HbA1c mayor se agrega insulina.','NELSON24')
b('¿Qué valor de hemoglobina glucosilada es diagnóstico de diabetes?',
 ['6.5% o más','5.7% o más','5.0% o más','8.5% o más'],
 'Los valores entre 5.7 y 6.4% indican prediabetes.')
q(4,T9,'Escolar con hiperplasia suprarrenal congénita en tratamiento que presenta gastroenteritis con vómito, letargia, hipotensión y glucosa de 50 mg/dL. ¿Qué se administra de inmediato?',
 ['Hidrocortisona IV con salina y glucosa','Fludrocortisona oral como único tratamiento','Dexametasona oral en dosis habitual','Solo soluciones con glucosa sin esteroide'],
 'La crisis suprarrenal requiere hidrocortisona parenteral (50–100 mg/m²), expansión con salina y corrección de la hipoglucemia.','SPEISER18')
b('¿Qué se indica a un niño con insuficiencia suprarrenal durante una enfermedad febril leve?',
 ['Duplicar o triplicar la dosis de hidrocortisona','Suspender la hidrocortisona hasta que ceda la fiebre','Mantener la misma dosis sin cambios','Agregar fludrocortisona en dosis doble'],
 'Las dosis de estrés por vía oral evitan la crisis; si no tolera la vía oral, se aplica hidrocortisona intramuscular.')

# ======================= T10 · Nefrología y urología =======================
q(1,T10,'Lactante de 9 meses con fiebre de 39.5 °C de 2 días sin foco aparente. ¿Cómo se obtiene la muestra de orina para confirmar una infección urinaria?',
 ['Por sondeo vesical o punción suprapúbica','Con bolsa colectora adherida al periné','Del pañal después de una micción','Por chorro medio sin aseo previo'],
 'La orina de bolsa solo sirve para descartar si el examen es normal; el urocultivo debe obtenerse por sondeo o punción.','ROBERTS11')
b('¿Qué cuenta de colonias define infección urinaria en orina obtenida por sondeo en un lactante febril?',
 ['50,000 UFC/mL o más de un solo uropatógeno','1,000 UFC/mL de cualquier bacteria aislada','10,000 UFC/mL de flora mixta','100 UFC/mL de un solo uropatógeno'],
 'El diagnóstico requiere además piuria o bacteriuria en el examen de orina.')
q(2,T10,'Preescolar de 3 años con edema palpebral matutino que progresa a edema generalizado; proteinuria de 4+, albúmina de 1.8 g/dL, colesterol alto, sin hematuria ni hipertensión. ¿Qué tratamiento inicial se indica?',
 ['Prednisona 60 mg/m²/día (2 mg/kg/día)','Ciclofosfamida oral desde el inicio','Biopsia renal antes de cualquier tratamiento','Furosemida sola como tratamiento definitivo'],
 'La mayoría de los niños con síndrome nefrótico idiopático responde a esteroides en 4 semanas; la biopsia se reserva para casos atípicos o resistentes.','TRAUTMANN23')
b('¿Qué lesión histológica es la más frecuente en el síndrome nefrótico idiopático infantil?',
 ['Enfermedad de cambios mínimos','Glomeruloesclerosis focal y segmentaria','Nefropatía membranosa','Glomerulonefritis membranoproliferativa'],
 'La enfermedad de cambios mínimos suele ser sensible a esteroides.','KDIGO21')
q(2,T10,'Escolar de 7 años con orina color «coca-cola», edema palpebral e hipertensión arterial, 2 semanas después de una faringoamigdalitis; el C3 está bajo. ¿Qué tiene?',
 ['Glomerulonefritis postestreptocócica','Nefropatía por IgA','Síndrome nefrótico de cambios mínimos','Síndrome urémico hemolítico'],
 'El manejo es de soporte: restricción de sodio y líquidos, diuréticos y antihipertensivos; casi todos se recuperan por completo.','NELSON24')
b('¿En cuánto tiempo suele normalizarse el C3 en la glomerulonefritis postestreptocócica?',
 ['En 6 a 8 semanas','En 24 a 48 horas','En 6 a 12 meses','Nunca se normaliza'],
 'Un C3 bajo que persiste más de 8 semanas obliga a pensar en otra glomerulonefritis, como la membranoproliferativa.')
q(3,T10,'Preescolar con diarrea sanguinolenta hace una semana que ahora está pálido y oligúrico; tiene anemia con esquistocitos, plaquetas de 40,000/µL y creatinina elevada. ¿Qué tiene?',
 ['Síndrome urémico hemolítico','Púrpura trombocitopénica inmune','Coagulación intravascular diseminada','Glomerulonefritis postestreptocócica'],
 'El SUH típico sigue a la infección por E. coli productora de toxina Shiga; el manejo es de soporte y los antibióticos no se recomiendan.','NELSON24')
b('¿Qué microorganismo causa con más frecuencia el síndrome urémico hemolítico típico?',
 ['E. coli productora de toxina Shiga (O157:H7)','Salmonella typhi resistente a ampicilina','Rotavirus del grupo A en lactantes','Campylobacter jejuni de origen avícola'],
 'El SUH asociado a neumococo es menos frecuente y tiene características distintas, como la prueba de Coombs positiva.')
q(3,T10,'Adolescente de 14 años con presión arterial de 134/84 mm Hg en tres visitas distintas. ¿Cómo se clasifica?',
 ['Hipertensión estadio 1','Presión arterial normal','Presión arterial elevada','Hipertensión estadio 2'],
 'Desde los 13 años se usan cortes fijos: elevada 120–129/<80, estadio 1 de 130/80 a 139/89 y estadio 2 de 140/90 o más.','FLYNN17')
b('¿Desde qué edad se recomienda medir la presión arterial una vez al año en niños sanos?',
 ['Desde los 3 años','Desde el nacimiento','Desde los 10 años','Desde los 18 años'],
 'Antes de los 3 años se mide en cada consulta si hay factores de riesgo, como prematurez o enfermedad renal.')
q(4,T10,'Lactante de 10 meses con su segundo episodio de infección urinaria febril; el ultrasonido renal previo fue normal. ¿Qué estudio se indica?',
 ['Cistouretrografía miccional','Tomografía abdominal simple','Urografía excretora con contraste','Gammagrafía renal con DTPA'],
 'Tras una recurrencia, o si el ultrasonido es anormal, se busca reflujo vesicoureteral con cistouretrografía miccional.','ROBERTS11')
b('Lactante con primer episodio de infección urinaria febril y ultrasonido renal normal. ¿Se indica cistouretrografía de rutina?',
 ['No; se reserva para recurrencia o ultrasonido anormal','Sí; siempre tras el primer episodio','Sí; si el urocultivo fue positivo a E. coli','No; nunca está indicada en lactantes'],
 'La AAP no recomienda la cistouretrografía de rutina tras la primera infección urinaria febril con ultrasonido normal.')

# ======================= T11 · Genética =======================
q(1,T11,'Recién nacido con síndrome de Down, sin soplo y en buen estado. ¿Qué estudio se indica a todos al diagnóstico?',
 ['Ecocardiograma','Electroencefalograma','Resonancia de cráneo','Densitometría ósea'],
 'Cerca de la mitad tiene cardiopatía congénita (sobre todo canal auriculoventricular), que puede no dar soplo al inicio.','BULL22')
b('¿Qué mecanismo cromosómico causa con más frecuencia el síndrome de Down?',
 ['Trisomía 21 libre por no disyunción','Translocación robertsoniana 14;21','Mosaicismo de trisomía 21','Microdeleción del cromosoma 21'],
 'La no disyunción meiótica, casi siempre materna, explica la mayoría; en las translocaciones se estudia a los padres.')
q(2,T11,'Niña de 12 años con talla baja, cuello alado, tórax ancho con pezones separados y sin desarrollo puberal. ¿Qué estudio confirma el diagnóstico?',
 ['Cariotipo en sangre periférica','Perfil tiroideo completo','Edad ósea y curva de crecimiento','Ultrasonido renal'],
 'El síndrome de Turner (45,X o mosaicos) se confirma con cariotipo; se trata con hormona de crecimiento y reemplazo estrogénico.','GRAVHOLT24')
b('¿Qué cardiopatías se asocian con el síndrome de Turner?',
 ['Válvula aórtica bicúspide y coartación de aorta','Tetralogía de Fallot y atresia pulmonar','Canal auriculoventricular completo','Transposición de grandes arterias'],
 'Se vigila además la dilatación de la aorta, con riesgo de disección en la edad adulta.')
q(3,T11,'Escolar varón con discapacidad intelectual, rasgos autistas, cara alargada, orejas grandes y macroorquidia. ¿Qué estudio se solicita?',
 ['Análisis de repeticiones CGG del gen FMR1','Cariotipo convencional de alta resolución','Microarreglo cromosómico como único estudio','Hibridación in situ para 22q11.2'],
 'El síndrome de X frágil es la causa hereditaria más frecuente de discapacidad intelectual; el microarreglo no detecta la expansión.','NELSON24')
b('¿Qué tipo de mutación causa el síndrome de X frágil?',
 ['Expansión de más de 200 repeticiones CGG en FMR1','Deleción del brazo corto del cromosoma 5','Trisomía del cromosoma X en varones','Mutación puntual en el gen del colágeno'],
 'Las premutaciones (55–200 repeticiones) pueden expandirse al transmitirse por la madre.')
q(4,T11,'Recién nacido con tronco arterioso, paladar hendido, crisis por hipocalcemia y linfopenia. ¿Qué diagnóstico se sospecha?',
 ['Síndrome de deleción 22q11.2','Síndrome de Williams-Beuren','Síndrome de Noonan neonatal','Síndrome de Marfan neonatal'],
 'La deleción 22q11.2 asocia cardiopatía conotruncal, hipoparatiroidismo e hipoplasia tímica con inmunodeficiencia de células T.','NELSON24')
b('¿Qué alteración metabólica es frecuente en el síndrome de deleción 22q11.2?',
 ['Hipocalcemia por hipoparatiroidismo','Hipoglucemia por hiperinsulinismo','Hiperkalemia por hipoaldosteronismo','Hipercalcemia idiopática infantil'],
 'La hipocalcemia puede aparecer en el periodo neonatal o en situaciones de estrés; la hipercalcemia es propia del síndrome de Williams.')

# ======================= T12 · Ortopedia =======================
q(1,T12,'Recién nacido con maniobra de Ortolani positiva en la cadera izquierda. ¿Qué procede?',
 ['Referir a ortopedia para tratamiento con arnés de Pavlik','Doble pañal y revisión al año de edad','Radiografía de pelvis y alta sin ningún seguimiento','Esperar a que camine para valorar la marcha'],
 'Una cadera luxable o luxada se refiere a ortopedia; el arnés de Pavlik es eficaz en los primeros meses.','SHAW16')
b('¿Qué estudio de imagen se usa para evaluar la cadera en lactantes de 6 semanas a 4 meses?',
 ['Ultrasonido de cadera','Radiografía de pelvis','Tomografía de pelvis','Gammagrafía ósea'],
 'Antes de que osifique la cabeza femoral el ultrasonido es el estudio de elección; después se usa la radiografía.')
q(2,T12,'Preescolar de 4 años con cojera de la cadera derecha de 2 días tras una infección respiratoria; está afebril, apoya con dolor leve, y la VSG y los leucocitos son normales. ¿Qué tiene?',
 ['Sinovitis transitoria de la cadera','Artritis séptica de la cadera','Enfermedad de Legg-Calvé-Perthes','Deslizamiento epifisario femoral'],
 'Es la causa más frecuente de cojera aguda en preescolares; se trata con reposo relativo y antiinflamatorios, con vigilancia.','KOCHER99')
b('¿Qué datos forman los criterios de Kocher para artritis séptica de cadera?',
 ['Fiebre, no apoyar, VSG mayor de 40 y leucocitos mayores de 12,000','Dolor nocturno, rigidez matutina y anticuerpos antinucleares','Trauma previo, equimosis y fractura en la radiografía','Edad menor de 2 años, sexo masculino y obesidad'],
 'Con 3 o 4 criterios la probabilidad de artritis séptica es alta y se hace artrocentesis urgente.')
q(3,T12,'Adolescente de 12 años con obesidad que refiere dolor de rodilla izquierda y cojera de 3 semanas; al flexionar la cadera, el muslo rota hacia afuera. ¿Qué procede?',
 ['Radiografías AP y en posición de rana de ambas caderas','Radiografía de rodilla y reposo por una semana','Resonancia de rodilla para buscar lesión meniscal','Fisioterapia y antiinflamatorios por un mes'],
 'El deslizamiento epifisario femoral puede referir el dolor a la rodilla; se suspende el apoyo y se fija in situ.','NELSON24')
b('¿Por qué un adolescente con dolor de rodilla requiere exploración de la cadera?',
 ['El dolor de la cadera puede referirse a la rodilla','La rodilla nunca duele por causas propias','La cadera siempre está afectada en la obesidad','La exploración de la rodilla es poco confiable'],
 'La inervación compartida (nervio obturador) explica el dolor referido; omitir la cadera retrasa el diagnóstico.')
q(4,T12,'Niño de 6 años con cojera intermitente y dolor leve en muslo y rodilla de varios meses; limitación de la abducción y la rotación interna de la cadera; la radiografía muestra fragmentación y aplanamiento de la cabeza femoral. ¿Qué tiene?',
 ['Enfermedad de Legg-Calvé-Perthes','Sinovitis transitoria de la cadera','Displasia del desarrollo de la cadera','Artritis idiopática juvenil'],
 'Es una necrosis avascular idiopática de la cabeza femoral; el objetivo del tratamiento es mantenerla contenida en el acetábulo.','NELSON24')
b('¿Qué factor se asocia con mejor pronóstico en la enfermedad de Legg-Calvé-Perthes?',
 ['Inicio antes de los 6 años de edad','Sexo femenino y obesidad','Afección bilateral simultánea','Necrosis de toda la cabeza femoral'],
 'Los niños pequeños tienen más tiempo de remodelación; la necrosis extensa y la edad mayor empeoran el pronóstico.')
