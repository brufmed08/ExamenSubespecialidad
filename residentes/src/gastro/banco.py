# Banco de Gastroenterología Pediátrica.
import os
from _comun import nuevo_banco, partes, lab, gas, vit
A, B, X, q, b, x = nuevo_banco()

ID = 'gastro'; NOMBRE = 'Gastroenterología Pediátrica'; CORTO = 'Gastroenterología'; CAT = 'ped'
DESC = ('100 reactivos de gastroenterología, hepatología y nutrición pediátrica por examen: diarrea y deshidratación, reflujo y '
        'trastornos funcionales, alergia alimentaria, estreñimiento, enfermedad celiaca, enfermedad inflamatoria intestinal, '
        'hígado, páncreas, nutrición y urgencias gastrointestinales, en cuatro niveles de complejidad.')
ESTUDIOS = 'Interpretación de estudios (laboratorio, gasometría e imagen)'
ESTUDIOS_OBS = 'laboratorio, pruebas hepáticas, gasometrías y estudios de imagen'

BIB = {
 'NELSON24': 'Kliegman RM, St Geme JW III (eds.). Nelson Textbook of Pediatrics, 22.ª ed. Filadelfia: Elsevier; 2024.',
 'OMS05DIA': 'World Health Organization. The treatment of diarrhoea: a manual for physicians and other senior health workers, 4.ª rev. Ginebra: WHO; 2005.',
 'GUARINO14': 'Guarino A, Ashkenazi S, Gendrel D, Lo Vecchio A, Shamir R, Szajewska H. European Society for Pediatric Gastroenterology, Hepatology, and Nutrition/European Society for Pediatric Infectious Diseases evidence-based guidelines for the management of acute gastroenteritis in children in Europe: update 2014. J Pediatr Gastroenterol Nutr. 2014;59(1):132–152.',
 'ROSEN18': 'Rosen R, Vandenplas Y, Singendonk M, et al. Pediatric gastroesophageal reflux clinical practice guidelines: joint recommendations of the North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition and the European Society for Pediatric Gastroenterology, Hepatology, and Nutrition. J Pediatr Gastroenterol Nutr. 2018;66(3):516–554.',
 'BENNINGA16': 'Benninga MA, Faure C, Hyman PE, St James Roberts I, Schechter NL, Nurko S. Childhood functional gastrointestinal disorders: neonate/toddler. Gastroenterology. 2016;150(6):1443–1455.e2.',
 'HYAMS16': 'Hyams JS, Di Lorenzo C, Saps M, Shulman RJ, Staiano A, van Tilburg M. Functional disorders: children and adolescents. Gastroenterology. 2016;150(6):1456–1468.e2.',
 'VANDENPLAS24': 'Vandenplas Y, Broekaert I, Domellöf M, et al. An ESPGHAN position paper on the diagnosis, management, and prevention of cow\'s milk allergy. J Pediatr Gastroenterol Nutr. 2024;78(2):386–413.',
 'NOWAK17': 'Nowak-Węgrzyn A, Chehade M, Groetch ME, et al. International consensus guidelines for the diagnosis and management of food protein-induced enterocolitis syndrome: executive summary — Workgroup Report of the Adverse Reactions to Foods Committee, American Academy of Allergy, Asthma & Immunology. J Allergy Clin Immunol. 2017;139(4):1111–1126.e4.',
 'DELLON18': 'Dellon ES, Liacouras CA, Molina-Infante J, et al. Updated international consensus diagnostic criteria for eosinophilic esophagitis: proceedings of the AGREE conference. Gastroenterology. 2018;155(4):1022–1033.e10.',
 'TOGIAS17': 'Togias A, Cooper SF, Acebal ML, et al. Addendum guidelines for the prevention of peanut allergy in the United States: report of the National Institute of Allergy and Infectious Diseases-sponsored expert panel. J Allergy Clin Immunol. 2017;139(1):29–44.',
 'TABBERS14': 'Tabbers MM, DiLorenzo C, Berger MY, et al. Evaluation and treatment of functional constipation in infants and children: evidence-based recommendations from ESPGHAN and NASPGHAN. J Pediatr Gastroenterol Nutr. 2014;58(2):258–274.',
 'HUSBY20': 'Husby S, Koletzko S, Korponay-Szabó I, et al. European Society Paediatric Gastroenterology, Hepatology and Nutrition guidelines for diagnosing coeliac disease 2020. J Pediatr Gastroenterol Nutr. 2020;70(1):141–156.',
 'LEVINE14': 'Levine A, Koletzko S, Turner D, et al. ESPGHAN revised Porto criteria for the diagnosis of inflammatory bowel disease in children and adolescents. J Pediatr Gastroenterol Nutr. 2014;58(6):795–806.',
 'VANRHEENEN21': 'van Rheenen PF, Aloi M, Assa A, et al. The medical management of paediatric Crohn\'s disease: an ECCO-ESPGHAN guideline update. J Crohns Colitis. 2021;15(2):171–194.',
 'TURNER18': 'Turner D, Ruemmele FM, Orlanski-Meyer E, et al. Management of paediatric ulcerative colitis, part 1: ambulatory care — an evidence-based guideline from European Crohn\'s and Colitis Organization and European Society of Paediatric Gastroenterology, Hepatology and Nutrition. J Pediatr Gastroenterol Nutr. 2018;67(2):257–291.',
 'FAWAZ17': 'Fawaz R, Baumann U, Ekong U, et al. Guideline for the evaluation of cholestatic jaundice in infants: joint recommendations of the North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition and the European Society for Pediatric Gastroenterology, Hepatology, and Nutrition. J Pediatr Gastroenterol Nutr. 2017;64(1):154–168.',
 'VOS17': 'Vos MB, Abrams SH, Barlow SE, et al. NASPGHAN clinical practice guideline for the diagnosis and treatment of nonalcoholic fatty liver disease in children. J Pediatr Gastroenterol Nutr. 2017;64(2):319–334.',
 'SOCHA18': 'Socha P, Janczyk W, Dhawan A, et al. Wilson\'s disease in children: a position paper by the Hepatology Committee of the European Society for Paediatric Gastroenterology, Hepatology and Nutrition. J Pediatr Gastroenterol Nutr. 2018;66(2):334–344.',
 'HOMAN24': 'Homan M, Jones NL, Bontems P, et al. Updated joint ESPGHAN/NASPGHAN guidelines for management of Helicobacter pylori infection in children and adolescents (2023). J Pediatr Gastroenterol Nutr. 2024;79(3):758–785.',
 'CDC23VHC': 'Panagiotakopoulos L, Sandul AL, Conners EE, et al. CDC recommendations for hepatitis C testing among perinatally exposed infants and children — United States, 2023. MMWR Recomm Rep. 2023;72(4):1–19.',
 'MORINVILLE12': 'Morinville VD, Husain SZ, Bai H, et al. Definitions of pediatric pancreatitis and survey of present clinical practices. J Pediatr Gastroenterol Nutr. 2012;55(3):261–265.',
 'ABUELHAIJA18': 'Abu-El-Haija M, Kumar S, Quiros JA, et al. Management of acute pancreatitis in the pediatric population: a clinical report from the North American Society for Pediatric Gastroenterology, Hepatology and Nutrition Pancreas Committee. J Pediatr Gastroenterol Nutr. 2018;66(1):159–176.',
 'OMS13SAM': 'World Health Organization. Guideline: updates on the management of severe acute malnutrition in infants and children. Ginebra: WHO; 2013.',
 'HAMPL23': 'Hampl SE, Hassink SG, Skinner AC, et al. Clinical practice guideline for the evaluation and treatment of children and adolescents with obesity. Pediatrics. 2023;151(2):e2022060640.',
 'FEWTRELL17': 'Fewtrell M, Bronsky J, Campoy C, et al. Complementary feeding: a position paper by the European Society for Paediatric Gastroenterology, Hepatology, and Nutrition (ESPGHAN) Committee on Nutrition. J Pediatr Gastroenterol Nutr. 2017;64(1):119–132.',
 'WAGNER08': 'Wagner CL, Greer FR; Section on Breastfeeding; Committee on Nutrition. Prevention of rickets and vitamin D deficiency in infants, children, and adolescents. Pediatrics. 2008;122(5):1142–1152.',
 'BAKER10': 'Baker RD, Greer FR; Committee on Nutrition. Diagnosis and prevention of iron deficiency and iron-deficiency anemia in infants and young children (0–3 years of age). Pediatrics. 2010;126(5):1040–1050.',
 'SAMUEL02': 'Samuel M. Pediatric appendicitis score. J Pediatr Surg. 2002;37(6):877–881.',
 'MUBARAK21': 'Mubarak A, Benninga MA, Broekaert I, et al. Diagnosis, management, and prevention of button battery ingestion in childhood: a European Society for Paediatric Gastroenterology Hepatology and Nutrition position paper. J Pediatr Gastroenterol Nutr. 2021;73(1):129–136.',
 'KRAMER15': 'Kramer RE, Lerner DG, Lin T, et al. Management of ingested foreign bodies in children: a clinical report of the NASPGHAN Endoscopy Committee. J Pediatr Gastroenterol Nutr. 2015;60(4):562–574.',
}

T1 = 'Diarrea aguda y deshidratación'; T2 = 'Reflujo gastroesofágico y trastornos funcionales del lactante'
T3 = 'Alergia alimentaria y esofagitis eosinofílica'; T4 = 'Estreñimiento y dolor abdominal funcional'
T5 = 'Enfermedad celiaca y malabsorción'; T6 = 'Enfermedad inflamatoria intestinal y sangrado digestivo'
T7 = 'Hígado y vías biliares'; T8 = 'Estómago y páncreas'
T9 = 'Nutrición: desnutrición, obesidad y alimentación complementaria'; T10 = 'Urgencias gastrointestinales y cirugía'

TEMAS = {
 T1: {'foco': 'la valoración de la deshidratación, los planes A, B y C de la OMS, el suero oral de baja osmolaridad, el zinc y el uso racional de fármacos', 'lect': ['OMS05DIA', 'GUARINO14']},
 T2: {'foco': 'la regurgitación fisiológica, la ERGE, el cólico y la disquecia del lactante (Roma IV), y el uso adecuado de los antiácidos', 'lect': ['ROSEN18', 'BENNINGA16', 'HYAMS16']},
 T3: {'foco': 'la alergia a la proteína de la leche de vaca, el FPIES, la introducción temprana de alergenos y la esofagitis eosinofílica', 'lect': ['VANDENPLAS24', 'NOWAK17', 'TOGIAS17', 'DELLON18']},
 T4: {'foco': 'el estreñimiento funcional (criterios de Roma IV, desimpactación y mantenimiento con PEG), los signos de alarma y el dolor abdominal funcional', 'lect': ['TABBERS14', 'HYAMS16', 'BENNINGA16']},
 T5: {'foco': 'el diagnóstico de la enfermedad celiaca según ESPGHAN 2020 (anticuerpos, estrategia sin biopsia, dieta sin gluten) y otras causas de malabsorción', 'lect': ['HUSBY20', 'NELSON24']},
 T6: {'foco': 'los criterios de Porto, la calprotectina fecal, la nutrición enteral exclusiva en la enfermedad de Crohn, la colitis ulcerosa y las causas de sangrado digestivo', 'lect': ['LEVINE14', 'VANRHEENEN21', 'TURNER18', 'NELSON24']},
 T7: {'foco': 'la colestasis neonatal y la atresia de vías biliares, las hepatitis virales, la enfermedad de Wilson, la falla hepática aguda y el hígado graso', 'lect': ['FAWAZ17', 'VOS17', 'SOCHA18', 'NELSON24']},
 T8: {'foco': 'la infección por Helicobacter pylori (guía 2023), la enfermedad ácido-péptica y la pancreatitis aguda pediátrica', 'lect': ['HOMAN24', 'MORINVILLE12', 'ABUELHAIJA18']},
 T9: {'foco': 'la desnutrición aguda grave, la obesidad (guía AAP 2023), la alimentación complementaria y los suplementos de vitamina D y hierro', 'lect': ['OMS13SAM', 'HAMPL23', 'FEWTRELL17', 'WAGNER08', 'BAKER10']},
 T10: {'foco': 'la apendicitis, la invaginación, la estenosis pilórica, el vólvulo, los cuerpos extraños (pilas de botón e imanes) y la hemorragia digestiva', 'lect': ['SAMUEL02', 'MUBARAK21', 'KRAMER15', 'NELSON24']},
}

partes(os.path.dirname(os.path.abspath(__file__)), globals())
