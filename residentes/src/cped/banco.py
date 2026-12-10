# Simulacro del examen de Consejo de Certificación en Pediatría (16 áreas).
import os
from _comun import nuevo_banco, partes, lab, gas, vit
A, B, X, q, b, x = nuevo_banco()

ID = 'cped'; NOMBRE = 'Simulacro de Consejo: Pediatría'; CORTO = 'Simulacro Pediatría'; CAT = 'consejo'
SIMULACRO = True
DESC = ('Simulacro de 100 reactivos con casos clínicos de las 16 áreas que evalúa el examen de certificación en Pediatría: '
        'neonatología, urgencias y terapia intensiva, gastroenterología y nutrición, hematología y oncología, infectología y vacunación, '
        'cardiología y neumología, cirugía, alergia y dermatología, endocrinología, nefrología y urología, genética, ortopedia, neurología, '
        'inmunología y reumatología, oftalmología y otorrinolaringología. La distribución por áreas es orientativa (el Consejo no publica '
        'ponderaciones) y la mezcla de complejidad es la de un examen real.')
ESTUDIOS = 'Interpretación de estudios (laboratorio, gasometría, LCR e imagen)'
ESTUDIOS_OBS = 'laboratorio, gasometrías, líquido cefalorraquídeo e imagen'

BIB = {
 'NELSON24': 'Kliegman RM, St Geme JW III (eds.). Nelson Textbook of Pediatrics, 22.ª ed. Filadelfia: Elsevier; 2024.',
 'CLOHERTY22': 'Eichenwald EC, Hansen AR, Martin CR, Stark AR (eds.). Cloherty and Stark\'s Manual of Neonatal Care, 9.ª ed. Filadelfia: Wolters Kluwer; 2022.',
 'KEMPER22': 'Kemper AR, Newman TB, Slaughter JL, et al. Clinical practice guideline revision: management of hyperbilirubinemia in the newborn infant 35 or more weeks of gestation. Pediatrics. 2022;150(3):e2022058859.',
 'PUOPOLO18': 'Puopolo KM, Benitz WE, Zaoutis TE; Committee on Fetus and Newborn, Committee on Infectious Diseases. Management of neonates born at ≥35 0/7 weeks\' gestation with suspected or proven early-onset bacterial sepsis. Pediatrics. 2018;142(6):e20182894.',
 'MARTIN20': 'Martin GR, Ewer AK, Gaviglio A, et al. Updated strategies for pulse oximetry screening for critical congenital heart disease. Pediatrics. 2020;146(1):e20191650.',
 'PAPILE14': 'Committee on Fetus and Newborn; Papile LA, Baley JE, Benitz W, et al. Hypothermia and neonatal encephalopathy. Pediatrics. 2014;133(6):1146–1150.',
 'AAP03VITK': 'American Academy of Pediatrics Committee on Fetus and Newborn. Controversies concerning vitamin K and the newborn. Pediatrics. 2003;112(1):191–192.',
 'SPEISER18': 'Speiser PW, Arlt W, Auchus RJ, et al. Congenital adrenal hyperplasia due to steroid 21-hydroxylase deficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2018;103(11):4043–4088.',
 'ROSE23': 'Rose SR, Wassner AJ, Wintergerst KA, et al.; AAP Section on Endocrinology, Council on Genetics, Pediatric Endocrine Society, American Thyroid Association. Congenital hypothyroidism: screening and management. Pediatrics. 2023;151(1):e2022060420.',
 'PARK21': 'Park MK, Salamat M. Park\'s Pediatric Cardiology for Practitioners, 7.ª ed. Filadelfia: Elsevier; 2021.',
 'GUARINO14': 'Guarino A, Ashkenazi S, Gendrel D, Lo Vecchio A, Shamir R, Szajewska H. European Society for Pediatric Gastroenterology, Hepatology, and Nutrition/European Society for Pediatric Infectious Diseases evidence-based guidelines for the management of acute gastroenteritis in children in Europe: update 2014. J Pediatr Gastroenterol Nutr. 2014;59(1):132–152.',
 'BAKER10': 'Baker RD, Greer FR; Committee on Nutrition. Diagnosis and prevention of iron deficiency and iron-deficiency anemia in infants and young children (0–3 years of age). Pediatrics. 2010;126(5):1040–1050.',
 'HUSBY20': 'Husby S, Koletzko S, Korponay-Szabó I, et al. European Society Paediatric Gastroenterology, Hepatology and Nutrition guidelines for diagnosing coeliac disease 2020. J Pediatr Gastroenterol Nutr. 2020;70(1):141–156.',
 'TABBERS14': 'Tabbers MM, DiLorenzo C, Berger MY, et al. Evaluation and treatment of functional constipation in infants and children: evidence-based recommendations from ESPGHAN and NASPGHAN. J Pediatr Gastroenterol Nutr. 2014;58(2):258–274.',
 'OMS13SAM': 'World Health Organization. Guideline: updates on the management of severe acute malnutrition in infants and children. Ginebra: WHO; 2013.',
 'ROSEN18': 'Rosen R, Vandenplas Y, Singendonk M, et al. Pediatric gastroesophageal reflux clinical practice guidelines: joint recommendations of the North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition and the European Society for Pediatric Gastroenterology, Hepatology, and Nutrition. J Pediatr Gastroenterol Nutr. 2018;66(3):516–554.',
 'VOS17': 'Vos MB, Abrams SH, Barlow SE, et al. NASPGHAN clinical practice guideline for the diagnosis and treatment of nonalcoholic fatty liver disease in children. J Pediatr Gastroenterol Nutr. 2017;64(2):319–334.',
 'VANDENPLAS24': 'Vandenplas Y, Broekaert I, Domellöf M, et al. An ESPGHAN position paper on the diagnosis, management, and prevention of cow\'s milk allergy. J Pediatr Gastroenterol Nutr. 2024;78(2):386–413.',
 'REDBOOK24': 'American Academy of Pediatrics. Red Book: 2024–2027 Report of the Committee on Infectious Diseases, 33.ª ed. Itasca (IL): AAP; 2024.',
 'TUNKEL04': 'Tunkel AR, Hartman BJ, Kaplan SL, et al. Practice guidelines for the management of bacterial meningitis. Clin Infect Dis. 2004;39(9):1267–1284.',
 'BULL22': 'Bull MJ, Trotter T, Santoro SL, Christensen C, Grout RW; Council on Genetics. Health supervision for children and adolescents with Down syndrome. Pediatrics. 2022;149(5):e2022057010.',
 'AAP08RED': 'American Academy of Pediatrics, Section on Ophthalmology, et al. Red reflex examination in neonates, infants, and children. Pediatrics. 2008;122(6):1401–1404.',
 'AAP11CF': 'Subcommittee on Febrile Seizures; American Academy of Pediatrics. Neurodiagnostic evaluation of the child with a simple febrile seizure. Pediatrics. 2011;127(2):389–394.',
 'GLAUSER16': 'Glauser T, Shinnar S, Gloss D, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults: report of the Guideline Committee of the American Epilepsy Society. Epilepsy Curr. 2016;16(1):48–61.',
 'LEONHARD19': 'Leonhard SE, Mandarakas MR, Gondim FAA, et al. Diagnosis and management of Guillain–Barré syndrome in ten steps. Nat Rev Neurol. 2019;15(11):671–683.',
 'OSKOUI19': 'Oskoui M, Pringsheim T, Holler-Managan Y, et al. Practice guideline update summary: acute treatment of migraine in children and adolescents. Neurology. 2019;93(11):487–499.',
 'ZUBLER22': 'Zubler JM, Wiggins LD, Macias MM, et al. Evidence-informed milestones for developmental surveillance tools. Pediatrics. 2022;149(3):e2021052138.',
 'PBLS25': 'American Heart Association, American Academy of Pediatrics. Part 6: Pediatric Basic Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S424–S447.',
 'PALS25': 'Lasa JJ, Dhillon GS, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2).',
 'WEISS20': 'Weiss SL, Peters MJ, Alhazzani W, et al. Surviving Sepsis Campaign international guidelines for the management of septic shock and sepsis-associated organ dysfunction in children. Pediatr Crit Care Med. 2020;21(2):e52–e106.',
 'SCHLAPBACH24': 'Schlapbach LJ, Watson RS, Sorce LR, et al. International consensus criteria for pediatric sepsis and septic shock. JAMA. 2024;331(8):665–674.',
 'LEHRNBECHER23': 'Lehrnbecher T, Robinson PD, Ammann RA, et al. Guideline for the management of fever and neutropenia in pediatric patients with cancer and hematopoietic cell transplantation recipients: 2023 update. J Clin Oncol. 2023;41(9):1774–1785.',
 'NEUNERT19': 'Neunert C, Terrell DR, Arnold DM, et al. American Society of Hematology 2019 guidelines for immune thrombocytopenia. Blood Adv. 2019;3(23):3829–3866.',
 'SRIVASTAVA20': 'Srivastava A, Santagostino E, Dougall A, et al. WFH guidelines for the management of hemophilia, 3rd edition. Haemophilia. 2020;26(Suppl 6):1–158.',
 'YAWN14': 'Yawn BP, Buchanan GR, Afenyi-Annan AN, et al. Management of sickle cell disease: summary of the 2014 evidence-based report by expert panel members. JAMA. 2014;312(10):1033–1048.',
 'SHULMAN12': 'Shulman ST, Bisno AL, Clegg HW, et al. Clinical practice guideline for the diagnosis and management of group A streptococcal pharyngitis: 2012 update by the Infectious Diseases Society of America. Clin Infect Dis. 2012;55(10):e86–e102.',
 'PANTELL21': 'Pantell RH, Roberts KB, Adams WG, et al. Evaluation and management of well-appearing febrile infants 8 to 60 days old. Pediatrics. 2021;148(2):e2021052228.',
 'OMS09DENGUE': 'World Health Organization; Special Programme for Research and Training in Tropical Diseases. Dengue: guidelines for diagnosis, treatment, prevention and control, nueva ed. Ginebra: WHO; 2009.',
 'WOODS21': 'Woods CR, Bradley JS, Chatterjee A, et al. Clinical practice guideline by the Pediatric Infectious Diseases Society and the Infectious Diseases Society of America: 2021 guideline on diagnosis and management of acute hematogenous osteomyelitis in pediatrics. J Pediatric Infect Dis Soc. 2021;10(8):801–844.',
 'RALSTON14': 'Ralston SL, Lieberthal AS, Meissner HC, et al. Clinical practice guideline: the diagnosis, management, and prevention of bronchiolitis. Pediatrics. 2014;134(5):e1474–e1502.',
 'GINA24': 'Global Initiative for Asthma. Global Strategy for Asthma Management and Prevention, actualización 2024. Disponible en www.ginasthma.org.',
 'BRADLEY11': 'Bradley JS, Byington CL, Shah SS, et al. The management of community-acquired pneumonia in infants and children older than 3 months of age: clinical practice guidelines by the Pediatric Infectious Diseases Society and the Infectious Diseases Society of America. Clin Infect Dis. 2011;53(7):e25–e76.',
 'MCCRINDLE17': 'McCrindle BW, Rowley AH, Newburger JW, et al. Diagnosis, treatment, and long-term management of Kawasaki disease: a scientific statement for health professionals from the American Heart Association. Circulation. 2017;135(17):e927–e999.',
 'FARRELL17': 'Farrell PM, White TB, Ren CL, et al. Diagnosis of cystic fibrosis: consensus guidelines from the Cystic Fibrosis Foundation. J Pediatr. 2017;181S:S4–S15.e1.',
 'GEWITZ15': 'Gewitz MH, Baltimore RS, Tani LY, et al. Revision of the Jones criteria for the diagnosis of acute rheumatic fever in the era of Doppler echocardiography: a scientific statement from the American Heart Association. Circulation. 2015;131(20):1806–1818.',
 'KOLON14': 'Kolon TF, Herndon CDA, Baker LA, et al. Evaluation and treatment of cryptorchidism: AUA guideline. J Urol. 2014;192(2):337–345.',
 'CARDONA20': 'Cardona V, Ansotegui IJ, Ebisawa M, et al. World Allergy Organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472.',
 'KROWCHUK19': 'Krowchuk DP, Frieden IJ, Mancini AJ, et al. Clinical practice guideline for the management of infantile hemangiomas. Pediatrics. 2019;143(1):e20183475.',
 'GLASER22': 'Glaser N, Fritsch M, Priyambada L, et al. ISPAD clinical practice consensus guidelines 2022: diabetic ketoacidosis and hyperglycemic hyperosmolar state. Pediatr Diabetes. 2022;23(7):835–856.',
 'ROBERTS11': 'Subcommittee on Urinary Tract Infection, Steering Committee on Quality Improvement and Management; Roberts KB. Urinary tract infection: clinical practice guideline for the diagnosis and management of the initial UTI in febrile infants and children 2 to 24 months. Pediatrics. 2011;128(3):595–610.',
 'KDIGO21': 'Kidney Disease: Improving Global Outcomes (KDIGO) Glomerular Diseases Work Group. KDIGO 2021 clinical practice guideline for the management of glomerular diseases. Kidney Int. 2021;100(4S):S1–S276.',
 'TRAUTMANN23': 'Trautmann A, Boyer O, Hodson E, et al. IPNA clinical practice recommendations for the diagnosis and management of children with steroid-sensitive nephrotic syndrome. Pediatr Nephrol. 2023;38(3):877–919.',
 'FLYNN17': 'Flynn JT, Kaelber DC, Baker-Smith CM, et al. Clinical practice guideline for screening and management of high blood pressure in children and adolescents. Pediatrics. 2017;140(3):e20171904.',
 'GRAVHOLT24': 'Gravholt CH, Andersen NH, Christin-Maitre S, et al. Clinical practice guidelines for the care of girls and women with Turner syndrome. Eur J Endocrinol. 2024;190(6):G53–G151.',
 'SHAW16': 'Shaw BA, Segal LS; Section on Orthopaedics. Evaluation and referral for developmental dysplasia of the hip in infants. Pediatrics. 2016;138(6):e20163107.',
 'KOCHER99': 'Kocher MS, Zurakowski D, Kasser JR. Differentiating between septic arthritis and transient synovitis of the hip in children: an evidence-based clinical prediction algorithm. J Bone Joint Surg Am. 1999;81(12):1662–1670.',
 'OZEN10': 'Ozen S, Pistorio A, Iusan SM, et al. EULAR/PRINTO/PRES criteria for Henoch-Schönlein purpura, childhood polyarteritis nodosa, childhood Wegener granulomatosis and childhood Takayasu arteritis: Ankara 2008. Part II: final classification criteria. Ann Rheum Dis. 2010;69(5):798–806.',
 'ANGELESHAN19': 'Angeles-Han ST, Ringold S, Beukelman T, et al. 2019 American College of Rheumatology/Arthritis Foundation guideline for the screening, monitoring, and treatment of juvenile idiopathic arthritis–associated uveitis. Arthritis Care Res (Hoboken). 2019;71(6):703–716.',
 'LIEBERTHAL13': 'Lieberthal AS, Carroll AE, Chonmaitree T, et al. The diagnosis and management of acute otitis media. Pediatrics. 2013;131(3):e964–e999.',
 'WALD13': 'Wald ER, Applegate KE, Bordley C, et al. Clinical practice guideline for the diagnosis and management of acute bacterial sinusitis in children aged 1 to 18 years. Pediatrics. 2013;132(1):e262–e280.',
}

T1 = 'Neonatología'; T2 = 'Urgencias y terapia intensiva'; T3 = 'Gastroenterología y nutrición'; T4 = 'Hematología y oncología'
T5 = 'Infectología y vacunación'; T6 = 'Cardiología y neumología'; T7 = 'Cirugía pediátrica'; T8 = 'Alergia y dermatología'
T9 = 'Endocrinología'; T10 = 'Nefrología y urología'; T11 = 'Genética'; T12 = 'Ortopedia'
T13 = 'Neurología'; T14 = 'Inmunología y reumatología'; T15 = 'Oftalmología'; T16 = 'Otorrinolaringología'

TEMAS = {
 T1: {'foco': 'la ictericia, la sepsis temprana, la dificultad respiratoria, la hipoglucemia, la encefalopatía hipóxico-isquémica, la enterocolitis, el tamiz de cardiopatías y la hiperplasia suprarrenal', 'lect': ['CLOHERTY22', 'KEMPER22', 'PUOPOLO18', 'PAPILE14', 'MARTIN20', 'SPEISER18']},
 T2: {'foco': 'la reanimación cardiopulmonar pediátrica, el choque séptico y los criterios Phoenix, las intoxicaciones, las quemaduras y las arritmias inestables', 'lect': ['PBLS25', 'PALS25', 'WEISS20', 'SCHLAPBACH24', 'NELSON24']},
 T3: {'foco': 'la deshidratación, la anemia por deficiencia de hierro, la enfermedad celiaca, el estreñimiento, la desnutrición aguda grave, el reflujo y la enfermedad hepática grasa', 'lect': ['GUARINO14', 'BAKER10', 'HUSBY20', 'TABBERS14', 'OMS13SAM', 'ROSEN18', 'VOS17']},
 T4: {'foco': 'la leucemia linfoblástica, la trombocitopenia inmune, la neutropenia febril, los tumores sólidos, la hemofilia, la anemia de células falciformes y la lisis tumoral', 'lect': ['NEUNERT19', 'LEHRNBECHER23', 'SRIVASTAVA20', 'YAWN14', 'NELSON24']},
 T5: {'foco': 'la faringitis estreptocócica, el lactante febril, la meningitis, la tos ferina, el dengue, la osteomielitis, el sarampión, la tuberculosis, las rickettsiosis y las vacunas', 'lect': ['SHULMAN12', 'PANTELL21', 'TUNKEL04', 'OMS09DENGUE', 'WOODS21', 'REDBOOK24']},
 T6: {'foco': 'la bronquiolitis, el asma, la neumonía, la fibrosis quística, los soplos, la enfermedad de Kawasaki, las cardiopatías cianógenas, la fiebre reumática y la miocarditis', 'lect': ['RALSTON14', 'GINA24', 'BRADLEY11', 'FARRELL17', 'MCCRINDLE17', 'GEWITZ15', 'PARK21']},
 T7: {'foco': 'la apendicitis, la invaginación intestinal, la estenosis del píloro, la criptorquidia y la malrotación intestinal', 'lect': ['KOLON14', 'NELSON24']},
 T8: {'foco': 'la anafilaxia, la dermatitis atópica, los hemangiomas infantiles, la alergia a la proteína de la leche de vaca y las reacciones cutáneas graves', 'lect': ['CARDONA20', 'KROWCHUK19', 'VANDENPLAS24', 'NELSON24']},
 T9: {'foco': 'la talla baja, la cetoacidosis diabética, el hipotiroidismo congénito, la pubertad precoz, la diabetes tipo 2 y la insuficiencia suprarrenal', 'lect': ['GLASER22', 'ROSE23', 'SPEISER18', 'NELSON24']},
 T10: {'foco': 'la infección urinaria febril, el síndrome nefrótico, la glomerulonefritis postestreptocócica, el síndrome urémico hemolítico, la hipertensión arterial y el reflujo vesicoureteral', 'lect': ['ROBERTS11', 'KDIGO21', 'TRAUTMANN23', 'FLYNN17', 'NELSON24']},
 T11: {'foco': 'los síndromes de Down, Turner, X frágil y deleción 22q11.2', 'lect': ['BULL22', 'GRAVHOLT24', 'NELSON24']},
 T12: {'foco': 'la displasia del desarrollo de la cadera, la cojera aguda, el deslizamiento epifisario y la enfermedad de Legg-Calvé-Perthes', 'lect': ['SHAW16', 'KOCHER99', 'NELSON24']},
 T13: {'foco': 'las crisis febriles, los hitos del desarrollo, el estado epiléptico, el síndrome de Guillain-Barré, la migraña y los espasmos infantiles', 'lect': ['AAP11CF', 'ZUBLER22', 'GLAUSER16', 'LEONHARD19', 'OSKOUI19']},
 T14: {'foco': 'la vasculitis por IgA, la artritis idiopática juvenil y las inmunodeficiencias primarias', 'lect': ['OZEN10', 'ANGELESHAN19', 'NELSON24']},
 T15: {'foco': 'la leucocoria, el estrabismo y la ambliopía, y la celulitis orbitaria', 'lect': ['AAP08RED', 'NELSON24']},
 T16: {'foco': 'la otitis media aguda, el crup y la sinusitis bacteriana aguda', 'lect': ['LIEBERTHAL13', 'WALD13', 'NELSON24']},
}

partes(os.path.dirname(os.path.abspath(__file__)), globals())

# Los reactivos con viñeta (paciente concreto) se marcan como «Caso clínico», como en el examen del Consejo.
_CASO = ('Niño', 'Niña', 'Lactante', 'Adolescente', 'Escolar', 'Preescolar', 'Recién nacido', 'Neonato')
for _d in A + B:
    if _d['s'].startswith(_CASO): _d['c'] = 1
