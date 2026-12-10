# Banco de Neurodesarrollo.
import os
from _comun import nuevo_banco, partes, lab, gas, vit
A, B, X, q, b, x = nuevo_banco()

ID = 'neurodes'; NOMBRE = 'Neurodesarrollo'; CORTO = 'Neurodesarrollo'; CAT = 'ped'
DESC = ('100 reactivos de neurodesarrollo por examen: bases y factores de riesgo, vigilancia y tamizaje (incluida la prueba EDI), '
        'hitos motores, de lenguaje y sociales, exploración neurológica del lactante, parálisis cerebral, trastorno del espectro autista, '
        'TDAH, discapacidad intelectual e intervención temprana, en cuatro niveles de complejidad.')
ESTUDIOS = 'Interpretación de estudios y escalas (tamizaje, laboratorio y genética)'
ESTUDIOS_OBS = 'escalas de tamizaje, laboratorio y estudios genéticos'

BIB = {
 'NELSON24': 'Kliegman RM, St Geme JW III (eds.). Nelson Textbook of Pediatrics, 22.ª ed. Filadelfia: Elsevier; 2024.',
 'LIPKIN20': 'Lipkin PH, Macias MM; Council on Children with Disabilities, Section on Developmental and Behavioral Pediatrics. Promoting optimal development: identifying infants and young children with developmental disorders through developmental surveillance and screening. Pediatrics. 2020;145(1):e20193449.',
 'ZUBLER22': 'Zubler JM, Wiggins LD, Macias MM, et al. Evidence-informed milestones for developmental surveillance tools. Pediatrics. 2022;149(3):e2021052138.',
 'RIZZOLI14': 'Rizzoli-Córdoba A, Ortega-Ríosvelasco F, Villasís-Keever MÁ, et al. Confiabilidad de la detección de problemas de desarrollo mediante el semáforo de la prueba de Evaluación del Desarrollo Infantil: ¿es diferente un resultado amarillo de uno rojo? Bol Med Hosp Infant Mex. 2014;71(5):277–285.',
 'OMS18NC': 'World Health Organization, UNICEF, World Bank Group. Nurturing care for early childhood development: a framework for helping children survive and thrive to transform health and human potential. Ginebra: WHO; 2018.',
 'EARLS19': 'Earls MF, Yogman MW, Mattson G, Rafferty J; Committee on Psychosocial Aspects of Child and Family Health. Incorporating recognition and management of perinatal depression into pediatric practice. Pediatrics. 2019;143(1):e20183259.',
 'AAP16MEDIA': 'Council on Communications and Media. Media and young minds. Pediatrics. 2016;138(5):e20162591.',
 'HIGH14': 'High PC, Klass P; Council on Early Childhood. Literacy promotion: an essential component of primary care pediatric practice. Pediatrics. 2014;134(2):404–409.',
 'JCIH19': 'Joint Committee on Infant Hearing. Year 2019 position statement: principles and guidelines for early hearing detection and intervention programs. J Early Hear Detect Interv. 2019;4(2):1–44.',
 'EINSPIELER05': 'Einspieler C, Prechtl HFR. Prechtl\'s assessment of general movements: a diagnostic tool for the functional assessment of the young nervous system. Ment Retard Dev Disabil Res Rev. 2005;11(1):61–67.',
 'ROMEO16': 'Romeo DM, Ricci D, Brogna C, Mercuri E. Use of the Hammersmith Infant Neurological Examination in infants with cerebral palsy: a critical review of the literature. Dev Med Child Neurol. 2016;58(3):240–245.',
 'NOVAK17': 'Novak I, Morgan C, Adde L, et al. Early, accurate diagnosis and early intervention in cerebral palsy: advances in diagnosis and treatment. JAMA Pediatr. 2017;171(9):897–907.',
 'NOVAK20': 'Novak I, Morgan C, Fahey M, et al. State of the evidence traffic lights 2019: systematic review of interventions for preventing and treating children with cerebral palsy. Curr Neurol Neurosci Rep. 2020;20(2):3.',
 'ROSENBAUM07': 'Rosenbaum P, Paneth N, Leviton A, et al. A report: the definition and classification of cerebral palsy April 2006. Dev Med Child Neurol Suppl. 2007;109:8–14.',
 'PALISANO97': 'Palisano R, Rosenbaum P, Walter S, Russell D, Wood E, Galuppi B. Development and reliability of a system to classify gross motor function in children with cerebral palsy. Dev Med Child Neurol. 1997;39(4):214–223.',
 'HYMAN20': 'Hyman SL, Levy SE, Myers SM; Council on Children with Disabilities, Section on Developmental and Behavioral Pediatrics. Identification, evaluation, and management of children with autism spectrum disorder. Pediatrics. 2020;145(1):e20193447.',
 'ROBINS14': 'Robins DL, Casagrande K, Barton M, Chen CMA, Dumont-Mathieu T, Fein D. Validation of the Modified Checklist for Autism in Toddlers, Revised with Follow-up (M-CHAT-R/F). Pediatrics. 2014;133(1):37–45.',
 'DSM5TR': 'American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders, 5.ª ed., texto revisado (DSM-5-TR). Washington (DC): APA; 2022.',
 'WOLRAICH19': 'Wolraich ML, Hagan JF Jr, Allan C, et al.; Subcommittee on Children and Adolescents With Attention-Deficit/Hyperactive Disorder. Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. Pediatrics. 2019;144(4):e20192528.',
 'MOESCHLER14': 'Moeschler JB, Shevell M; Committee on Genetics. Comprehensive evaluation of the child with intellectual disability or global developmental delays. Pediatrics. 2014;134(3):e903–e918.',
 'MANICKAM21': 'Manickam K, McClain MR, Demmer LA, et al. Exome and genome sequencing for pediatric patients with congenital anomalies or intellectual disability: an evidence-based clinical guideline of the American College of Medical Genetics and Genomics (ACMG). Genet Med. 2021;23(11):2029–2037.',
 'NORITZ13': 'Noritz GH, Murphy NA; Neuromotor Screening Expert Panel. Motor delays: early identification and evaluation. Pediatrics. 2013;131(6):e2016–e2027.',
 'ROSENFELD16': 'Rosenfeld RM, Shin JJ, Schwartz SR, et al. Clinical practice guideline: otitis media with effusion (update). Otolaryngol Head Neck Surg. 2016;154(1 Suppl):S1–S41.',
 'BAKER10': 'Baker RD, Greer FR; Committee on Nutrition. Diagnosis and prevention of iron deficiency and iron-deficiency anemia in infants and young children (0–3 years of age). Pediatrics. 2010;126(5):1040–1050.',
}

T1 = 'Bases del neurodesarrollo y factores de riesgo'; T2 = 'Vigilancia y tamizaje del desarrollo'
T3 = 'Hitos motores gruesos y finos'; T4 = 'Lenguaje, audición y comunicación social'
T5 = 'Exploración neurológica del lactante'; T6 = 'Parálisis cerebral: detección e intervención'
T7 = 'Trastorno del espectro autista'; T8 = 'TDAH y trastornos del aprendizaje'
T9 = 'Retraso global del desarrollo y discapacidad intelectual'; T10 = 'Intervención temprana y seguimiento del niño de alto riesgo'

TEMAS = {
 T1: {'foco': 'la neuroplasticidad y los periodos sensibles, el cuidado cariñoso y sensible, y los factores de riesgo biológicos y ambientales', 'lect': ['OMS18NC', 'EARLS19', 'NELSON24']},
 T2: {'foco': 'la vigilancia del desarrollo en cada consulta, el tamizaje estandarizado a los 9, 18 y 30 meses y la prueba EDI', 'lect': ['LIPKIN20', 'ZUBLER22', 'RIZZOLI14']},
 T3: {'foco': 'los hitos motores gruesos y finos esperados por edad (percentil 75 de los CDC/AAP 2022) y las señales de alarma motoras', 'lect': ['ZUBLER22', 'NORITZ13', 'NELSON24']},
 T4: {'foco': 'el desarrollo del lenguaje y de la comunicación social, la evaluación auditiva y las señales de alarma del lenguaje', 'lect': ['ZUBLER22', 'JCIH19', 'HIGH14', 'AAP16MEDIA']},
 T5: {'foco': 'los reflejos primitivos y las reacciones posturales, el tono, la evaluación de movimientos generales y el HINE', 'lect': ['NELSON24', 'EINSPIELER05', 'ROMEO16']},
 T6: {'foco': 'la definición, los tipos y la clasificación funcional (GMFCS) de la parálisis cerebral, su detección antes de los 5 meses y las intervenciones con evidencia', 'lect': ['ROSENBAUM07', 'NOVAK17', 'PALISANO97', 'NOVAK20']},
 T7: {'foco': 'los criterios del DSM-5-TR, el tamizaje con M-CHAT-R/F, la evaluación etiológica y la intervención temprana en el autismo', 'lect': ['HYMAN20', 'ROBINS14', 'DSM5TR']},
 T8: {'foco': 'el diagnóstico y el tratamiento del TDAH según la edad, las comorbilidades y los trastornos específicos del aprendizaje', 'lect': ['WOLRAICH19', 'DSM5TR']},
 T9: {'foco': 'las definiciones de retraso global y de discapacidad intelectual, su evaluación etiológica (microarreglo, X frágil, exoma) y los síndromes frecuentes', 'lect': ['MOESCHLER14', 'MANICKAM21', 'DSM5TR']},
 T10: {'foco': 'los programas de intervención temprana, el seguimiento del egresado de la UCIN, las pruebas diagnósticas del desarrollo y la orientación a la familia', 'lect': ['NOVAK17', 'LIPKIN20', 'OMS18NC', 'AAP16MEDIA']},
}

partes(os.path.dirname(os.path.abspath(__file__)), globals())
