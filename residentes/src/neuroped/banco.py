# Banco de Neurología Pediátrica.
import os
from _comun import nuevo_banco, partes, lab, gas, vit
A, B, X, q, b, x = nuevo_banco()

ID = 'neuroped'; NOMBRE = 'Neurología Pediátrica'; CORTO = 'Neurología'; CAT = 'ped'
DESC = ('100 reactivos de neurología pediátrica por examen: crisis febriles, estado epiléptico, epilepsias y síndromes epilépticos, '
        'cefalea, infecciones e inflamación del SNC, enfermedades neuromusculares, hipertensión intracraneal y tumores, trastornos '
        'del movimiento, enfermedad cerebrovascular y traumatismo craneal, y eventos paroxísticos no epilépticos, en cuatro niveles.')
ESTUDIOS = 'Interpretación de estudios (LCR, laboratorio y neuroimagen)'
ESTUDIOS_OBS = 'líquido cefalorraquídeo, laboratorio, EEG y neuroimagen'

BIB = {
 'NELSON24': 'Kliegman RM, St Geme JW III (eds.). Nelson Textbook of Pediatrics, 22.ª ed. Filadelfia: Elsevier; 2024.',
 'AAP11CF': 'Subcommittee on Febrile Seizures; American Academy of Pediatrics. Neurodiagnostic evaluation of the child with a simple febrile seizure. Pediatrics. 2011;127(2):389–394.',
 'AAP08CF': 'Steering Committee on Quality Improvement and Management, Subcommittee on Febrile Seizures; American Academy of Pediatrics. Febrile seizures: clinical practice guideline for the long-term management of the child with simple febrile seizures. Pediatrics. 2008;121(6):1281–1286.',
 'GLAUSER16': 'Glauser T, Shinnar S, Gloss D, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults: report of the Guideline Committee of the American Epilepsy Society. Epilepsy Curr. 2016;16(1):48–61.',
 'KAPUR19': 'Kapur J, Elm J, Chamberlain JM, et al. Randomized trial of three anticonvulsant medications for status epilepticus. N Engl J Med. 2019;381(22):2103–2113.',
 'FISHER14': 'Fisher RS, Acevedo C, Arzimanoglou A, et al. ILAE official report: a practical clinical definition of epilepsy. Epilepsia. 2014;55(4):475–482.',
 'FISHER17': 'Fisher RS, Cross JH, French JA, et al. Operational classification of seizure types by the International League Against Epilepsy: position paper of the ILAE Commission for Classification and Terminology. Epilepsia. 2017;58(4):522–530.',
 'SCHEFFER17': 'Scheffer IE, Berkovic S, Capovilla G, et al. ILAE classification of the epilepsies: position paper of the ILAE Commission for Classification and Terminology. Epilepsia. 2017;58(4):512–521.',
 'ZUBERI22': 'Zuberi SM, Wirrell E, Yozawitz E, et al. ILAE classification and definition of epilepsy syndromes with onset in neonates and infants: position statement by the ILAE Task Force on Nosology and Definitions. Epilepsia. 2022;63(6):1349–1397.',
 'GLAUSER10': 'Glauser TA, Cnaan A, Shinnar S, et al. Ethosuximide, valproic acid, and lamotrigine in childhood absence epilepsy. N Engl J Med. 2010;362(9):790–799.',
 'ICHD3': 'Headache Classification Committee of the International Headache Society (IHS). The International Classification of Headache Disorders, 3.ª ed. Cephalalgia. 2018;38(1):1–211.',
 'OSKOUI19': 'Oskoui M, Pringsheim T, Holler-Managan Y, et al. Practice guideline update summary: acute treatment of migraine in children and adolescents. Neurology. 2019;93(11):487–499.',
 'POWERS17': 'Powers SW, Coffey CS, Chamberlin LA, et al. Trial of amitriptyline, topiramate, and placebo for pediatric migraine. N Engl J Med. 2017;376(2):115–124.',
 'TUNKEL04': 'Tunkel AR, Hartman BJ, Kaplan SL, et al. Practice guidelines for the management of bacterial meningitis. Clin Infect Dis. 2004;39(9):1267–1284.',
 'TUNKEL08': 'Tunkel AR, Glaser CA, Bloch KC, et al. The management of encephalitis: clinical practice guidelines by the Infectious Diseases Society of America. Clin Infect Dis. 2008;47(3):303–327.',
 'GRAUS16': 'Graus F, Titulaer MJ, Balu R, et al. A clinical approach to diagnosis of autoimmune encephalitis. Lancet Neurol. 2016;15(4):391–404.',
 'LEONHARD19': 'Leonhard SE, Mandarakas MR, Gondim FAA, et al. Diagnosis and management of Guillain–Barré syndrome in ten steps. Nat Rev Neurol. 2019;15(11):671–683.',
 'BIRNKRANT18': 'Birnkrant DJ, Bushby K, Bann CM, et al. Diagnosis and management of Duchenne muscular dystrophy, part 1: diagnosis, and neuromuscular, rehabilitation, endocrine, and gastrointestinal and nutritional management. Lancet Neurol. 2018;17(3):251–267.',
 'KUPPERMANN09': 'Kuppermann N, Holmes JF, Dayan PS, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma: a prospective cohort study. Lancet. 2009;374(9696):1160–1170.',
 'PATRICIOS23': 'Patricios JS, Schneider KJ, Dvorak J, et al. Consensus statement on concussion in sport: the 6th International Conference on Concussion in Sport — Amsterdam, October 2022. Br J Sports Med. 2023;57(11):695–711.',
 'FERRIERO19': 'Ferriero DM, Fullerton HJ, Bernard TJ, et al. Management of stroke in neonates and children: a scientific statement from the American Heart Association/American Stroke Association. Stroke. 2019;50(3):e51–e96.',
 'DSM5TR': 'American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders, 5.ª ed., texto revisado (DSM-5-TR). Washington (DC): APA; 2022.',
 'PRINGSHEIM19': 'Pringsheim T, Okun MS, Müller-Vahl K, et al. Practice guideline recommendations summary: treatment of tics in people with Tourette syndrome and chronic tic disorders. Neurology. 2019;92(19):896–906.',
 'DEBAUN20': 'DeBaun MR, Jordan LC, King AA, et al. American Society of Hematology 2020 guidelines for sickle cell disease: prevention, diagnosis, and treatment of cerebrovascular disease in children and adults. Blood Adv. 2020;4(8):1554–1588.',
 'KOCHANEK19': 'Kochanek PM, Tasker RC, Carney N, et al. Guidelines for the management of pediatric severe traumatic brain injury, third edition: update of the Brain Trauma Foundation guidelines, executive summary. Pediatr Crit Care Med. 2019;20(3):280–289.',
 'CHRISTIAN15': 'Christian CW; Committee on Child Abuse and Neglect. The evaluation of suspected child physical abuse. Pediatrics. 2015;135(5):e1337–e1354.',
 'MARCUS12': 'Marcus CL, Brooks LJ, Draper KA, et al. Diagnosis and management of childhood obstructive sleep apnea syndrome. Pediatrics. 2012;130(3):576–584.',
}

T1 = 'Crisis febriles'; T2 = 'Estado epiléptico'
T3 = 'Epilepsias y síndromes epilépticos'; T4 = 'Cefalea y migraña'
T5 = 'Infecciones e inflamación del sistema nervioso central'; T6 = 'Enfermedades neuromusculares'
T7 = 'Hipertensión intracraneal, hidrocefalia y tumores'; T8 = 'Trastornos del movimiento y ataxia'
T9 = 'Enfermedad cerebrovascular y traumatismo craneoencefálico'; T10 = 'Eventos paroxísticos no epilépticos y sueño'

TEMAS = {
 T1: {'foco': 'la definición de crisis febril simple y compleja, su evaluación (punción lumbar, EEG e imagen) y la orientación a los padres', 'lect': ['AAP11CF', 'AAP08CF', 'NELSON24']},
 T2: {'foco': 'el algoritmo por tiempos del estado epiléptico convulsivo, las benzodiacepinas y los fármacos de segunda línea (ESETT)', 'lect': ['GLAUSER16', 'KAPUR19']},
 T3: {'foco': 'la clasificación ILAE 2017, los espasmos epilépticos infantiles, la epilepsia de ausencias, la mioclónica juvenil, las epilepsias autolimitadas y el síndrome de Dravet', 'lect': ['FISHER14', 'FISHER17', 'SCHEFFER17', 'ZUBERI22', 'GLAUSER10']},
 T4: {'foco': 'los criterios de migraña en niños, los datos de alarma, el tratamiento agudo y preventivo, y la hipertensión intracraneal idiopática', 'lect': ['ICHD3', 'OSKOUI19', 'POWERS17', 'NELSON24']},
 T5: {'foco': 'la meningitis bacteriana, la encefalitis herpética y autoinmune, y la encefalomielitis aguda diseminada', 'lect': ['TUNKEL04', 'TUNKEL08', 'GRAUS16', 'NELSON24']},
 T6: {'foco': 'el síndrome de Guillain-Barré, la distrofia muscular de Duchenne, la atrofia muscular espinal, la miastenia y el botulismo', 'lect': ['LEONHARD19', 'BIRNKRANT18', 'NELSON24']},
 T7: {'foco': 'la hipertensión intracraneal, la disfunción de la derivación ventriculoperitoneal y los tumores cerebrales de la infancia', 'lect': ['NELSON24']},
 T8: {'foco': 'la ataxia aguda, la corea de Sydenham, los tics y el síndrome de Tourette, y el opsoclono-mioclono', 'lect': ['PRINGSHEIM19', 'DSM5TR', 'NELSON24']},
 T9: {'foco': 'el infarto cerebral en niños (incluida la anemia de células falciformes), la trombosis venosa cerebral, las reglas PECARN, la conmoción cerebral y el traumatismo craneal grave o por maltrato', 'lect': ['FERRIERO19', 'DEBAUN20', 'KUPPERMANN09', 'PATRICIOS23', 'KOCHANEK19', 'CHRISTIAN15']},
 T10: {'foco': 'los espasmos del sollozo, el síncope, los terrores nocturnos, el vértigo paroxístico, el mioclono benigno del sueño y la apnea obstructiva', 'lect': ['NELSON24', 'MARCUS12', 'ICHD3']},
}

partes(os.path.dirname(os.path.abspath(__file__)), globals())
