# Banco de Lactancia Materna (residentes de Pediatría y Neonatología).
import os
from _comun import nuevo_banco, partes, lab, gas, vit
A, B, X, q, b, x = nuevo_banco()

ID = 'lact'; NOMBRE = 'Lactancia Materna'; CORTO = 'Lactancia'; CAT = 'neo'
DESC = ('100 reactivos de lactancia materna por examen: fisiología y composición de la leche, prácticas hospitalarias, técnica, '
        'valoración del recién nacido amamantado, problemas de la mama, baja producción, medicamentos y contraindicaciones, '
        'prematuro y UCIN, extracción, almacenamiento y marco normativo, en cuatro niveles de complejidad.')
ESTUDIOS = 'Interpretación de estudios (laboratorio y somatometría)'
ESTUDIOS_OBS = 'laboratorio, glucemias, bilirrubinas y somatometría'

BIB = {
 'AAP22': 'Meek JY, Noble L; Section on Breastfeeding. Policy statement: Breastfeeding and the use of human milk. Pediatrics. 2022;150(1):e2022057988.',
 'OMS18': 'World Health Organization, UNICEF. Protecting, promoting and supporting breastfeeding in facilities providing maternity and newborn services: the revised Baby-friendly Hospital Initiative. Implementation guidance. Ginebra: WHO; 2018.',
 'OMS17': 'World Health Organization. Guideline: protecting, promoting and supporting breastfeeding in facilities providing maternity and newborn services. Ginebra: WHO; 2017.',
 'CODIGO': 'Organización Mundial de la Salud. Código Internacional de Comercialización de Sucedáneos de la Leche Materna. Ginebra: OMS; 1981, y resoluciones posteriores de la Asamblea Mundial de la Salud.',
 'VICTORA': 'Victora CG, Bahl R, Barros AJD, et al. Breastfeeding in the 21st century: epidemiology, mechanisms, and lifelong effect. Lancet. 2016;387(10017):475–490.',
 'LAWRENCE': 'Lawrence RA, Lawrence RM. Breastfeeding: A Guide for the Medical Profession, 9.ª ed. Filadelfia: Elsevier; 2022.',
 'BALLARD': 'Ballard O, Morrow AL. Human milk composition: nutrients and bioactive factors. Pediatr Clin North Am. 2013;60(1):49–74.',
 'BODE': 'Bode L. Human milk oligosaccharides: every baby needs a sugar mama. Glycobiology. 2012;22(9):1147–1162.',
 'ABM36': 'Mitchell KB, Johnson HM, Rodríguez JM, et al. Academy of Breastfeeding Medicine Clinical Protocol #36: The mastitis spectrum, revised 2022. Breastfeed Med. 2022;17(5):360–376.',
 'ABM8': 'Eglash A, Simon L; Academy of Breastfeeding Medicine. ABM Clinical Protocol #8: Human milk storage information for home use for full-term infants, revised 2017. Breastfeed Med. 2017;12(7):390–395.',
 'ABM1': 'Wight NE; Academy of Breastfeeding Medicine. ABM Clinical Protocol #1: Guidelines for glucose monitoring and treatment of hypoglycemia in term and late preterm neonates, revised 2021. Breastfeed Med. 2021;16(5):353–365.',
 'ABM3': 'Kellams A, Harrel C, Omage S, Gregory C, Rosen-Carole C; Academy of Breastfeeding Medicine. ABM Clinical Protocol #3: Supplementary feedings in the healthy term breastfed neonate, revised 2017. Breastfeed Med. 2017;12(4):188–198.',
 'ABM22': 'Flaherman VJ, Maisels MJ; Academy of Breastfeeding Medicine. ABM Clinical Protocol #22: Guidelines for management of jaundice in the breastfeeding infant 35 weeks or more of gestation, revised 2017. Breastfeed Med. 2017;12(5):250–257.',
 'ABM9': 'Brodribb W; Academy of Breastfeeding Medicine. ABM Clinical Protocol #9: Use of galactogogues in initiating or augmenting maternal milk production, second revision 2018. Breastfeed Med. 2018;13(5):307–314.',
 'FLAHERMAN': 'Flaherman VJ, Schaefer EW, Kuzniewicz MW, Li SX, Walsh EM, Paul IM. Early weight loss nomograms for exclusively breastfed newborns. Pediatrics. 2015;135(1):e16–e23.',
 'KEMPER22': 'Kemper AR, Newman TB, Slaughter JL, et al. Clinical practice guideline revision: management of hyperbilirubinemia in the newborn infant 35 or more weeks of gestation. Pediatrics. 2022;150(3):e2022058859.',
 'HARRIS13': 'Harris DL, Weston PJ, Signal M, Chase JG, Harding JE. Dextrose gel for neonatal hypoglycaemia (the Sugar Babies Study): a randomised, double-blind, placebo-controlled trial. Lancet. 2013;382(9910):2077–2083.',
 'PARKER21': 'Parker MG, Stellwagen LM, Noble L, et al. Promoting human milk and breastfeeding for the very low birth weight infant. Pediatrics. 2021;148(5):e2021054272.',
 'DONOR17': 'Committee on Nutrition, Section on Breastfeeding, Committee on Fetus and Newborn. Donor human milk for the high-risk infant: preparation, safety, and usage options in the United States. Pediatrics. 2017;139(1):e20163440.',
 'EMBLETON23': 'Embleton ND, Moltu SJ, Lapillonne A, et al. Enteral nutrition in preterm infants (2022): a position paper from the ESPGHAN Committee on Nutrition and invited experts. J Pediatr Gastroenterol Nutr. 2023;76(2):248–268.',
 'OMS22': 'World Health Organization. WHO recommendations for care of the preterm or low-birth-weight infant. Ginebra: WHO; 2022.',
 'SACHS13': 'Sachs HC; Committee on Drugs. The transfer of drugs and therapeutics into human breast milk: an update on selected topics. Pediatrics. 2013;132(3):e796–e809.',
 'LACTMED': 'Drugs and Lactation Database (LactMed). Bethesda (MD): National Institute of Child Health and Human Development; 2006– (base de datos en línea, actualización continua).',
 'FDA17': 'U.S. Food and Drug Administration. Drug Safety Communication: FDA restricts use of prescription codeine pain and cough medicines and tramadol pain medicines in children; recommends against use in breastfeeding women. 20 de abril de 2017.',
 'CDC': 'Centers for Disease Control and Prevention. Breastfeeding: contraindications to breastfeeding; vaccinations, medications and special circumstances; proper storage and preparation of breast milk (sitio web oficial, consulta 2025).',
 'ABUOGI24': 'Abuogi L, Noble L, Smith C; Committee on Pediatric and Adolescent HIV; Section on Breastfeeding. Infant feeding for persons living with and at risk for HIV in the United States: clinical report. Pediatrics. 2024;153(6):e2024066843.',
 'OMSVIH16': 'World Health Organization, UNICEF. Guideline: updates on HIV and infant feeding. Ginebra: WHO; 2016.',
 'MESSNER20': 'Messner AH, Walsh J, Rosenfeld RM, et al. Clinical consensus statement: ankyloglossia in children. Otolaryngol Head Neck Surg. 2020;162(5):597–611.',
 'WAGNER08': 'Wagner CL, Greer FR; Section on Breastfeeding, Committee on Nutrition. Prevention of rickets and vitamin D deficiency in infants, children, and adolescents. Pediatrics. 2008;122(5):1142–1152.',
 'BAKER10': 'Baker RD, Greer FR; Committee on Nutrition. Diagnosis and prevention of iron deficiency and iron-deficiency anemia in infants and young children (0–3 years of age). Pediatrics. 2010;126(5):1040–1050.',
 'OMS23CF': 'World Health Organization. WHO guideline for complementary feeding of infants and young children 6–23 months of age. Ginebra: WHO; 2023.',
 'COLLAB02': 'Collaborative Group on Hormonal Factors in Breast Cancer. Breast cancer and breastfeeding: collaborative reanalysis of individual data from 47 epidemiological studies in 30 countries. Lancet. 2002;360(9328):187–195.',
 'WHOGROWTH': 'WHO Multicentre Growth Reference Study Group. WHO Child Growth Standards based on length/height, weight and age. Acta Paediatr Suppl. 2006;450:76–85.',
 'LAM15': 'Van der Wijden C, Manion C. Lactational amenorrhoea method for family planning. Cochrane Database Syst Rev. 2015;(10):CD001329.',
 'NOM007': 'Secretaría de Salud. Norma Oficial Mexicana NOM-007-SSA2-2016, Para la atención de la mujer durante el embarazo, parto y puerperio, y de la persona recién nacida. Diario Oficial de la Federación, 7 de abril de 2016.',
 'LFT': 'Ley Federal del Trabajo (México), artículo 170: derechos de las madres trabajadoras (descanso por maternidad y reposos para la lactancia). Texto vigente.',
 'VANDENPLAS24': 'Vandenplas Y, Broekaert I, Domellöf M, et al. An ESPGHAN position paper on the diagnosis, management, and prevention of cow\'s milk allergy. J Pediatr Gastroenterol Nutr. 2024;78(2):386–413.',
 'FELDMAN16': 'Feldman-Winter L, Goldsmith JP; Committee on Fetus and Newborn; Task Force on Sudden Infant Death Syndrome. Safe sleep and skin-to-skin care in the neonatal period for healthy term newborns. Pediatrics. 2016;138(3):e20161889.',
 'MOON22': 'Moon RY, Carlin RF, Hand I; Task Force on Sudden Infant Death Syndrome; Committee on Fetus and Newborn. Sleep-related infant deaths: updated 2022 recommendations for reducing infant deaths in the sleep environment. Pediatrics. 2022;150(1):e2022057990.',
}

T1 = 'Fisiología de la lactancia'; T2 = 'Composición de la leche humana'
T3 = 'Inicio de la lactancia y prácticas hospitalarias'; T4 = 'Técnica: postura, agarre y transferencia de leche'
T5 = 'Valoración del recién nacido amamantado'; T6 = 'Problemas de la mama y del pezón'
T7 = 'Baja producción, suplementación y galactagogos'; T8 = 'Medicamentos, enfermedades maternas y contraindicaciones'
T9 = 'Prematuro y UCIN: leche propia, donada y fortificación'; T10 = 'Extracción, almacenamiento, trabajo y marco normativo'

TEMAS = {
 T1: {'foco': 'la lactogénesis, el control hormonal (prolactina y oxitocina) y autocrino de la producción y las causas de retraso en la activación secretora', 'lect': ['LAWRENCE', 'AAP22', 'ABM9']},
 T2: {'foco': 'la composición del calostro y de la leche madura, sus factores bioactivos (IgA secretora, lactoferrina, oligosacáridos) y los suplementos que requiere el lactante amamantado', 'lect': ['BALLARD', 'BODE', 'WAGNER08', 'BAKER10']},
 T3: {'foco': 'los Diez Pasos de la IHAN (revisión 2018), el contacto piel con piel, el inicio en la primera hora y el alojamiento conjunto', 'lect': ['OMS18', 'OMS17', 'NOM007']},
 T4: {'foco': 'los signos de buena postura y buen agarre, la transferencia eficaz de leche y la alimentación a demanda', 'lect': ['LAWRENCE', 'OMS18', 'AAP22']},
 T5: {'foco': 'la valoración del peso, la diuresis y las evacuaciones, la ictericia y la hipoglucemia en el recién nacido amamantado y las indicaciones de suplementación', 'lect': ['FLAHERMAN', 'ABM3', 'KEMPER22', 'ABM22', 'ABM1']},
 T6: {'foco': 'el dolor y las grietas del pezón, la ingurgitación, el espectro de la mastitis (ABM 2022), el absceso y el vasoespasmo', 'lect': ['ABM36', 'LAWRENCE', 'MESSNER20']},
 T7: {'foco': 'el diagnóstico de la baja producción verdadera, la suplementación médicamente indicada y la evidencia sobre galactagogos', 'lect': ['ABM9', 'ABM3', 'LAWRENCE']},
 T8: {'foco': 'la compatibilidad de fármacos con la lactancia, las contraindicaciones verdaderas y las situaciones maternas que no la contraindican', 'lect': ['SACHS13', 'LACTMED', 'CDC', 'ABUOGI24', 'FDA17']},
 T9: {'foco': 'la leche de la propia madre y la donada en el prematuro, la extracción temprana, la fortificación y el método madre canguro', 'lect': ['PARKER21', 'DONOR17', 'EMBLETON23', 'OMS22']},
 T10: {'foco': 'la extracción y conservación de la leche, la lactancia y el trabajo, el Código de Comercialización y la alimentación complementaria', 'lect': ['ABM8', 'CDC', 'CODIGO', 'LFT', 'OMS23CF']},
}

partes(os.path.dirname(os.path.abspath(__file__)), globals())
