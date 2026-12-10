# Simulacro del examen de Consejo de Certificación en Pediatría, Sección Neonatología.
import os
from _comun import nuevo_banco, partes, lab, gas, vit
A, B, X, q, b, x = nuevo_banco()

ID = 'cneo'; NOMBRE = 'Simulacro de Consejo: Neonatología'; CORTO = 'Simulacro Neonatología'; CAT = 'consejo'
SIMULACRO = True
DESC = ('Simulacro de 100 reactivos con casos clínicos de las principales áreas del examen de certificación en Neonatología: '
        'atención inmediata y reanimación, respiratorio, cardiología, infecciones, neurología, gastroenterología y cirugía, '
        'hematología e ictericia, metabolismo y genética, nefrología, prematurez, seguimiento y ética. La distribución por áreas '
        'es orientativa (el Consejo no publica ponderaciones) y la mezcla de complejidad es la de un examen real.')
ESTUDIOS = 'Interpretación de estudios (laboratorio, gasometría e imagen)'
ESTUDIOS_OBS = 'laboratorio, gasometrías, oximetría y monitor'

BIB = {
 'CLOHERTY22': 'Eichenwald EC, Hansen AR, Martin CR, Stark AR (eds.). Cloherty and Stark\'s Manual of Neonatal Care, 9.ª ed. Filadelfia: Wolters Kluwer; 2022.',
 'NELSON24': 'Kliegman RM, St Geme JW III (eds.). Nelson Textbook of Pediatrics, 22.ª ed. Filadelfia: Elsevier; 2024.',
 'NRP9': 'Weiner GM (ed.); Lee HC, Cooper CM (eds. asociados). Textbook of Neonatal Resuscitation, 9.ª ed. Itasca (IL): American Academy of Pediatrics y American Heart Association; 2025.',
 'AHA25': 'American Heart Association, American Academy of Pediatrics. Part 5: Neonatal Resuscitation: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S385–S423. doi:10.1161/CIR.0000000000001367.',
 'KATHERIA19': 'Katheria A, Reister F, Essers J, et al. Association of umbilical cord milking vs delayed umbilical cord clamping with death or severe intraventricular hemorrhage among preterm infants. JAMA. 2019;322(19):1877–1886.',
 'AAP03VITK': 'American Academy of Pediatrics Committee on Fetus and Newborn. Controversies concerning vitamin K and the newborn. Pediatrics. 2003;112(1):191–192.',
 'CUMMINGS15': 'Cummings J; Committee on Fetus and Newborn. Antenatal counseling regarding resuscitation and intensive care before 25 weeks of gestation. Pediatrics. 2015;136(3):588–595.',
 'HERMANSEN15': 'Hermansen CL, Mahajan A. Newborn respiratory distress. Am Fam Physician. 2015;92(11):994–1002.',
 'ELSHAHED14': 'El Shahed AI, Dargaville PA, Ohlsson A, Soll R. Surfactant for meconium aspiration syndrome in term and late preterm infants. Cochrane Database Syst Rev. 2014;(12):CD002054.',
 'BARRINGTON17': 'Barrington KJ, Finer N, Pennaforte T, Altit G. Nitric oxide for respiratory failure in infants born at or near term. Cochrane Database Syst Rev. 2017;1(1):CD000399.',
 'ABMAN15': 'Abman SH, Hansmann G, Archer SL, et al. Pediatric pulmonary hypertension: guidelines from the American Heart Association and American Thoracic Society. Circulation. 2015;132(21):2037–2099.',
 'SNOEK16': 'Snoek KG, Reiss IKM, Greenough A, et al. Standardized postnatal management of infants with congenital diaphragmatic hernia in Europe: the CDH EURO Consortium Consensus — 2015 update. Neonatology. 2016;110(1):66–74.',
 'MARTIN20': 'Martin GR, Ewer AK, Gaviglio A, et al. Updated strategies for pulse oximetry screening for critical congenital heart disease. Pediatrics. 2020;146(1):e20191650.',
 'PARK21': 'Park MK, Salamat M. Park\'s Pediatric Cardiology for Practitioners, 7.ª ed. Filadelfia: Elsevier; 2021.',
 'PUOPOLO18': 'Puopolo KM, Benitz WE, Zaoutis TE; Committee on Fetus and Newborn, Committee on Infectious Diseases. Management of neonates born at ≥35 0/7 weeks\' gestation with suspected or proven early-onset bacterial sepsis. Pediatrics. 2018;142(6):e20182894.',
 'PUOPOLO19': 'Puopolo KM, Lynfield R, Cummings JJ; Committee on Fetus and Newborn, Committee on Infectious Diseases. Management of infants at risk for group B streptococcal disease. Pediatrics. 2019;144(2):e20191881.',
 'REDBOOK24': 'American Academy of Pediatrics. Red Book: 2024–2027 Report of the Committee on Infectious Diseases, 33.ª ed. Itasca (IL): AAP; 2024.',
 'CDC21STI': 'Workowski KA, Bachmann LH, Chan PA, et al. Sexually transmitted infections treatment guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1–187.',
 'RAWLINSON17': 'Rawlinson WD, Boppana SB, Fowler KB, et al. Congenital cytomegalovirus infection in pregnancy and the neonate: consensus recommendations for prevention, diagnosis, and therapy. Lancet Infect Dis. 2017;17(6):e177–e188.',
 'KIMBERLIN15': 'Kimberlin DW, Jester PM, Sánchez PJ, et al. Valganciclovir for symptomatic congenital cytomegalovirus disease. N Engl J Med. 2015;372(10):933–943.',
 'KIMBERLIN11': 'Kimberlin DW, Whitley RJ, Wan W, et al. Oral acyclovir suppression and neurodevelopment after neonatal herpes. N Engl J Med. 2011;365(14):1284–1292.',
 'PAPILE14': 'Committee on Fetus and Newborn; Papile LA, Baley JE, Benitz W, et al. Hypothermia and neonatal encephalopathy. Pediatrics. 2014;133(6):1146–1150.',
 'SARNAT76': 'Sarnat HB, Sarnat MS. Neonatal encephalopathy following fetal distress: a clinical and electroencephalographic study. Arch Neurol. 1976;33(10):696–705.',
 'JACOBS13': 'Jacobs SE, Berg M, Hunt R, Tarnow-Mordi WO, Inder TE, Davis PG. Cooling for newborns with hypoxic ischaemic encephalopathy. Cochrane Database Syst Rev. 2013;(1):CD003311.',
 'HELIX21': 'Thayyil S, Pant S, Montaldo P, et al. Hypothermia for moderate or severe neonatal encephalopathy in low-income and middle-income countries (HELIX): a randomised controlled trial in India, Sri Lanka, and Bangladesh. Lancet Glob Health. 2021;9(9):e1273–e1285.',
 'ILAE21': 'Pressler RM, Cilio MR, Mizrahi EM, et al. The ILAE classification of seizures and the epilepsies: modification for seizures in the neonate. Position paper by the ILAE Task Force on Neonatal Seizures. Epilepsia. 2021;62(3):615–628.',
 'ILAE23': 'Pressler RM, Abend NS, Auvin S, et al. Treatment of seizures in the neonate: guidelines and consensus-based recommendations — special report from the ILAE Task Force on Neonatal Seizures. Epilepsia. 2023;64(10):2550–2570.',
 'SPITZ07': 'Spitz L. Oesophageal atresia. Orphanet J Rare Dis. 2007;2:24.',
 'CHRISTISON11': 'Christison-Lagay ER, Kelleher CM, Langer JC. Neonatal abdominal wall defects. Semin Fetal Neonatal Med. 2011;16(3):164–172.',
 'WALSH86': 'Walsh MC, Kliegman RM. Necrotizing enterocolitis: treatment based on staging criteria. Pediatr Clin North Am. 1986;33(1):179–201.',
 'KEMPER22': 'Kemper AR, Newman TB, Slaughter JL, et al. Clinical practice guideline revision: management of hyperbilirubinemia in the newborn infant 35 or more weeks of gestation. Pediatrics. 2022;150(3):e2022058859.',
 'OZEK10': 'Özek E, Soll R, Schimmel MS. Partial exchange transfusion to prevent neurodevelopmental disability in infants with polycythemia. Cochrane Database Syst Rev. 2010;(1):CD005089.',
 'ADAMKIN11': 'Adamkin DH; Committee on Fetus and Newborn. Postnatal glucose homeostasis in late-preterm and term infants. Pediatrics. 2011;127(3):575–579.',
 'ROSE23': 'Rose SR, Wassner AJ, Wintergerst KA, et al.; AAP Section on Endocrinology, Council on Genetics, Pediatric Endocrine Society, American Thyroid Association. Congenital hypothyroidism: screening and management. Pediatrics. 2023;151(1):e2022060420.',
 'SPEISER18': 'Speiser PW, Arlt W, Auchus RJ, et al. Congenital adrenal hyperplasia due to steroid 21-hydroxylase deficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2018;103(11):4043–4088.',
 'HABERLE19': 'Häberle J, Burlina A, Chakrapani A, et al. Suggested guidelines for the diagnosis and management of urea cycle disorders: first revision. J Inherit Metab Dis. 2019;42(6):1192–1230.',
 'BULL22': 'Bull MJ, Trotter T, Santoro SL, Christensen C, Grout RW; Council on Genetics. Health supervision for children and adolescents with Down syndrome. Pediatrics. 2022;149(5):e2022057010.',
 'NOM007': 'Secretaría de Salud. Norma Oficial Mexicana NOM-007-SSA2-2016, Para la atención de la mujer durante el embarazo, parto y puerperio, y de la persona recién nacida. Diario Oficial de la Federación, 7 de abril de 2016.',
 'NOM034': 'Secretaría de Salud. Norma Oficial Mexicana NOM-034-SSA2-2013, Para la prevención y control de los defectos al nacimiento. Diario Oficial de la Federación, 24 de junio de 2014.',
 'NGUYEN14': 'Nguyen HT, Benson CB, Bromley B, et al. Multidisciplinary consensus on the classification of prenatal and postnatal urinary tract dilation (UTD classification system). J Pediatr Urol. 2014;10(6):982–998.',
 'JETTON12': 'Jetton JG, Askenazi DJ. Update on acute kidney injury in the neonate. Curr Opin Pediatr. 2012;24(2):191–196.',
 'ENGLE07': 'Engle WA, Tomashek KM, Wallman C; Committee on Fetus and Newborn. "Late-preterm" infants: a population at risk. Pediatrics. 2007;120(6):1390–1401.',
 'JCIH19': 'Joint Committee on Infant Hearing. Year 2019 position statement: principles and guidelines for early hearing detection and intervention programs. J Early Hear Detect Interv. 2019;4(2):1–44.',
 'AAP08RED': 'American Academy of Pediatrics, Section on Ophthalmology, et al. Red reflex examination in neonates, infants, and children. Pediatrics. 2008;122(6):1401–1404.',
 'YOUNG23': 'Young LW, Ounpraseuth ST, Merhar SL, et al. Eat, Sleep, Console approach or usual care for neonatal opioid withdrawal. N Engl J Med. 2023;388(25):2326–2337.',
 'OGRADY11': "O'Grady NP, Alexander M, Burns LA, et al. Guidelines for the prevention of intravascular catheter-related infections. Clin Infect Dis. 2011;52(9):e162–e193.",
}

T1 = 'Atención inmediata, reanimación y evaluación del recién nacido'; T2 = 'Problemas respiratorios del recién nacido'
T3 = 'Cardiología neonatal'; T4 = 'Infecciones neonatales y perinatales'
T5 = 'Neurología neonatal'; T6 = 'Gastroenterología, nutrición y cirugía neonatal'
T7 = 'Hematología e ictericia'; T8 = 'Metabolismo, endocrinología y genética'
T9 = 'Nefrología, líquidos y electrolitos'; T10 = 'Prematurez tardía, seguimiento, calidad y ética'

TEMAS = {
 T1: {'foco': 'el Apgar, la valoración de la edad gestacional, la profilaxis al nacer, el manejo del cordón y la reanimación neonatal (9.ª edición)', 'lect': ['NRP9', 'AHA25', 'AAP03VITK', 'NOM007']},
 T2: {'foco': 'la taquipnea transitoria, el síndrome de aspiración de meconio, la hipertensión pulmonar persistente, el neumotórax y la hernia diafragmática', 'lect': ['HERMANSEN15', 'ELSHAHED14', 'BARRINGTON17', 'ABMAN15', 'SNOEK16']},
 T3: {'foco': 'el tamiz de cardiopatía crítica, las cardiopatías ductodependientes, la prostaglandina E₁ y las arritmias del recién nacido', 'lect': ['MARTIN20', 'PARK21', 'CLOHERTY22']},
 T4: {'foco': 'la sepsis temprana y tardía, la profilaxis contra el estreptococo del grupo B, y las infecciones congénitas y perinatales (sífilis, CMV, herpes, toxoplasma, VIH y hepatitis B)', 'lect': ['PUOPOLO18', 'PUOPOLO19', 'REDBOOK24', 'CDC21STI', 'RAWLINSON17']},
 T5: {'foco': 'la encefalopatía hipóxico-isquémica y la hipotermia terapéutica, las crisis neonatales, el trauma obstétrico y la hipotonía', 'lect': ['PAPILE14', 'SARNAT76', 'HELIX21', 'ILAE21', 'ILAE23']},
 T6: {'foco': 'las malformaciones digestivas y de pared abdominal, la obstrucción intestinal, la colestasis neonatal y la estenosis hipertrófica del píloro', 'lect': ['SPITZ07', 'CHRISTISON11', 'NELSON24', 'CLOHERTY22']},
 T7: {'foco': 'la hiperbilirrubinemia (guía AAP 2022), la enfermedad hemolítica, la policitemia, la trombocitopenia y la enfermedad hemorrágica por deficiencia de vitamina K', 'lect': ['KEMPER22', 'OZEK10', 'AAP03VITK', 'CLOHERTY22']},
 T8: {'foco': 'el hijo de madre diabética, la hipoglucemia persistente, el tamiz neonatal, la hiperplasia suprarrenal, el hipotiroidismo congénito, los errores innatos y las cromosomopatías', 'lect': ['ADAMKIN11', 'ROSE23', 'SPEISER18', 'HABERLE19', 'BULL22', 'NOM034']},
 T9: {'foco': 'la lesión renal aguda, la dilatación de la vía urinaria, las válvulas de uretra posterior y los trastornos del sodio y del potasio', 'lect': ['NGUYEN14', 'JETTON12', 'CLOHERTY22']},
 T10: {'foco': 'el prematuro tardío, el tamizaje auditivo y visual, el síndrome de abstinencia neonatal, la prevención de infecciones asociadas a catéter y la consejería en la periviabilidad', 'lect': ['ENGLE07', 'JCIH19', 'AAP08RED', 'YOUNG23', 'OGRADY11', 'CUMMINGS15']},
}

partes(os.path.dirname(os.path.abspath(__file__)), globals())

# Los reactivos con viñeta (paciente concreto) se marcan como «Caso clínico», como en el examen del Consejo.
_CASO = ('RN ', 'Recién nacido', 'Lactante', 'Prematuro', 'Gemelos', 'Hijo ', 'Madre', 'Padres')
for _d in A + B:
    if _d['s'].startswith(_CASO): _d['c'] = 1
