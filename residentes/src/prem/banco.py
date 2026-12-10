# Banco del Recién Nacido Prematuro.
import os
from _comun import nuevo_banco, partes, lab, gas, vit
A, B, X, q, b, x = nuevo_banco()

ID = 'prem'; NOMBRE = 'Recién Nacido Prematuro'; CORTO = 'Prematuro'; CAT = 'neo'
DESC = ('100 reactivos sobre el recién nacido prematuro por examen: definiciones y edad corregida, prevención perinatal, '
        'estabilización y hemodinamia, problemas respiratorios, nutrición y crecimiento, lesión cerebral, enterocolitis, '
        'retinopatía, hematología y metabolismo, displasia, egreso y seguimiento, en cuatro niveles de complejidad.')
ESTUDIOS = 'Interpretación de estudios (laboratorio, gasometría y monitor)'
ESTUDIOS_OBS = 'laboratorio, gasometrías, glucemias y signos vitales'

BIB = {
 'ENGLE04': 'Engle WA; Committee on Fetus and Newborn. Age terminology during the perinatal period. Pediatrics. 2004;114(5):1362–1364.',
 'ENGLE07': 'Engle WA, Tomashek KM, Wallman C; Committee on Fetus and Newborn. "Late-preterm" infants: a population at risk. Pediatrics. 2007;120(6):1390–1401.',
 'BELL22': 'Bell EF, Hintz SR, Hansen NI, et al. Mortality, in-hospital morbidity, care practices, and 2-year outcomes for extremely preterm infants in the US, 2013–2018. JAMA. 2022;327(3):248–263.',
 'OMS22ACS': 'World Health Organization. WHO recommendations on antenatal corticosteroids for improving preterm birth outcomes. Ginebra: WHO; 2022.',
 'ACOG713': 'American College of Obstetricians and Gynecologists. Committee Opinion No. 713: Antenatal corticosteroid therapy for fetal maturation. Obstet Gynecol. 2017;130(2):e102–e109.',
 'ALPS16': 'Gyamfi-Bannerman C, Thom EA, Blackwell SC, et al. Antenatal betamethasone for women at risk for late preterm delivery. N Engl J Med. 2016;374(14):1311–1320.',
 'DOYLE09': 'Doyle LW, Crowther CA, Middleton P, Marret S, Rouse D. Magnesium sulphate for women at risk of preterm birth for neuroprotection of the fetus. Cochrane Database Syst Rev. 2009;(1):CD004661.',
 'OMS22': 'World Health Organization. WHO recommendations for care of the preterm or low-birth-weight infant. Ginebra: WHO; 2022.',
 'FOGARTY18': 'Fogarty M, Osborn DA, Askie L, et al. Delayed vs early umbilical cord clamping for preterm infants: a systematic review and meta-analysis. Am J Obstet Gynecol. 2018;218(1):1–18.',
 'MCCALL18': 'McCall EM, Alderdice F, Halliday HL, Vohra S, Johnston L. Interventions to prevent hypothermia at birth in preterm and/or low birth weight infants. Cochrane Database Syst Rev. 2018;2(2):CD004210.',
 'HAMRICK20': 'Hamrick SEG, Sallmon H, Rose AT, et al. Patent ductus arteriosus of the preterm infant. Pediatrics. 2020;146(5):e20201209.',
 'BENEDUCTUS23': 'Hundscheid T, Onland W, Kooi EMW, et al. Expectant management or early ibuprofen for patent ductus arteriosus. N Engl J Med. 2023;388(11):980–990.',
 'SWEET23': 'Sweet DG, Carnielli VP, Greisen G, et al. European consensus guidelines on the management of respiratory distress syndrome: 2022 update. Neonatology. 2023;120(1):3–23.',
 'SCHMIDT06': 'Schmidt B, Roberts RS, Davis P, et al. Caffeine therapy for apnea of prematurity. N Engl J Med. 2006;354(20):2112–2121.',
 'SCHMIDT07': 'Schmidt B, Roberts RS, Davis P, et al. Long-term effects of caffeine therapy for apnea of prematurity. N Engl J Med. 2007;357(19):1893–1902.',
 'NEOPROM18': 'Askie LM, Darlow BA, Finer N, et al. Association between oxygen saturation targeting and death or disability in extremely preterm infants in the Neonatal Oxygenation Prospective Meta-analysis Collaboration. JAMA. 2018;319(21):2190–2201.',
 'SUPPORT10': 'SUPPORT Study Group of the Eunice Kennedy Shriver NICHD Neonatal Research Network. Early CPAP versus surfactant in extremely preterm infants. N Engl J Med. 2010;362(21):1970–1979.',
 'EMBLETON23': 'Embleton ND, Moltu SJ, Lapillonne A, et al. Enteral nutrition in preterm infants (2022): a position paper from the ESPGHAN Committee on Nutrition and invited experts. J Pediatr Gastroenterol Nutr. 2023;76(2):248–268.',
 'MIHATSCH18': 'Mihatsch WA, Braegger C, Bronsky J, et al. ESPGHAN/ESPEN/ESPR/CSPEN guidelines on pediatric parenteral nutrition. Clin Nutr. 2018;37(6 Pt B):2303–2305 (y capítulos de aminoácidos, lípidos y carbohidratos del mismo número).',
 'SIFT19': 'Dorling J, Abbott J, Berrington J, et al. Controlled trial of two incremental milk-feeding rates in preterm infants. N Engl J Med. 2019;381(15):1434–1443.',
 'FENTON13': 'Fenton TR, Kim JH. A systematic review and meta-analysis to revise the Fenton growth chart for preterm infants. BMC Pediatr. 2013;13:59.',
 'ABRAMS13': 'Abrams SA; Committee on Nutrition. Calcium and vitamin D requirements of enterally fed preterm infants. Pediatrics. 2013;131(5):e1676–e1683.',
 'PAPILE78': 'Papile LA, Burstein J, Burstein R, Koffler H. Incidence and evolution of subependymal and intraventricular hemorrhage: a study of infants with birth weights less than 1,500 gm. J Pediatr. 1978;92(4):529–534.',
 'HAND20': 'Hand IL, Shellhaas RA, Milla SS; Committee on Fetus and Newborn, Section on Neurology, Section on Radiology. Routine neuroimaging of the preterm brain. Pediatrics. 2020;146(5):e2020029082.',
 'VOLPE18': 'Volpe JJ, Inder TE, Darras BT, et al. Volpe\'s Neurology of the Newborn, 6.ª ed. Filadelfia: Elsevier; 2018.',
 'TIPP01': 'Schmidt B, Davis P, Moddemann D, et al. Long-term effects of indomethacin prophylaxis in extremely-low-birth-weight infants. N Engl J Med. 2001;344(26):1966–1972.',
 'BELL78': 'Bell MJ, Ternberg JL, Feigin RD, et al. Neonatal necrotizing enterocolitis: therapeutic decisions based upon clinical staging. Ann Surg. 1978;187(1):1–7.',
 'WALSH86': 'Walsh MC, Kliegman RM. Necrotizing enterocolitis: treatment based on staging criteria. Pediatr Clin North Am. 1986;33(1):179–201.',
 'NEU11': 'Neu J, Walker WA. Necrotizing enterocolitis. N Engl J Med. 2011;364(3):255–264.',
 'AAPPROB21': 'Poindexter B; Committee on Fetus and Newborn. Use of probiotics in preterm infants. Pediatrics. 2021;147(6):e2021051485.',
 'ESPGHANPROB20': 'van den Akker CHP, van Goudoever JB, Shamir R, et al. Probiotics and preterm infants: a position paper by the ESPGHAN Committee on Nutrition and the ESPGHAN Working Group for Probiotics and Prebiotics. J Pediatr Gastroenterol Nutr. 2020;70(5):664–680.',
 'PARKER21': 'Parker MG, Stellwagen LM, Noble L, et al. Promoting human milk and breastfeeding for the very low birth weight infant. Pediatrics. 2021;148(5):e2021054272.',
 'ICROP3': 'Chiang MF, Quinn GE, Fielder AR, et al. International Classification of Retinopathy of Prematurity, Third Edition. Ophthalmology. 2021;128(10):e51–e68.',
 'FIERSON18': 'Fierson WM; American Academy of Pediatrics Section on Ophthalmology, et al. Screening examination of premature infants for retinopathy of prematurity. Pediatrics. 2018;142(6):e20183061.',
 'ETROP03': 'Early Treatment for Retinopathy of Prematurity Cooperative Group. Revised indications for the treatment of retinopathy of prematurity: results of the early treatment for retinopathy of prematurity randomized trial. Arch Ophthalmol. 2003;121(12):1684–1694.',
 'BEATROP11': 'Mintz-Hittner HA, Kennedy KA, Chuang AZ; BEAT-ROP Cooperative Group. Efficacy of intravitreal bevacizumab for stage 3+ retinopathy of prematurity. N Engl J Med. 2011;364(7):603–615.',
 'TOP20': 'Kirpalani H, Bell EF, Hintz SR, et al. Higher or lower hemoglobin transfusion thresholds for preterm infants. N Engl J Med. 2020;383(27):2639–2651.',
 'ETTNO20': 'Franz AR, Engel C, Bassler D, et al. Effects of liberal vs restrictive transfusion thresholds on survival and neurocognitive outcomes in extremely low-birth-weight infants: the ETTNO randomized clinical trial. JAMA. 2020;324(6):560–570.',
 'PENUT20': 'Juul SE, Comstock BA, Wadhawan R, et al. A randomized trial of erythropoietin for neuroprotection in preterm infants. N Engl J Med. 2020;382(3):233–243.',
 'MAISELS12': 'Maisels MJ, Watchko JF, Bhutani VK, Stevenson DK. An approach to the management of hyperbilirubinemia in the preterm infant less than 35 weeks of gestation. J Perinatol. 2012;32(9):660–664.',
 'ADAMKIN11': 'Adamkin DH; Committee on Fetus and Newborn. Postnatal glucose homeostasis in late-preterm and term infants. Pediatrics. 2011;127(3):575–579.',
 'JENSEN19': 'Jensen EA, Dysart K, Gantz MG, et al. The diagnosis of bronchopulmonary dysplasia in very preterm infants: an evidence-based approach. Am J Respir Crit Care Med. 2019;200(6):751–759.',
 'JOBE01': 'Jobe AH, Bancalari E. Bronchopulmonary dysplasia. Am J Respir Crit Care Med. 2001;163(7):1723–1729.',
 'DART06': 'Doyle LW, Davis PG, Morley CJ, McPhee A, Carlin JB; DART Study Investigators. Low-dose dexamethasone facilitates extubation among chronically ventilator-dependent infants: a multicenter, international, randomized, controlled trial. Pediatrics. 2006;117(1):75–83.',
 'PREMILOC16': 'Baud O, Maury L, Lebail F, et al. Effect of early low-dose hydrocortisone on survival without bronchopulmonary dysplasia in extremely preterm infants (PREMILOC): a double-blind, placebo-controlled, multicentre, randomised trial. Lancet. 2016;387(10030):1827–1836.',
 'TYSON99': 'Tyson JE, Wright LL, Oh W, et al. Vitamin A supplementation for extremely-low-birth-weight infants. N Engl J Med. 1999;340(25):1962–1968.',
 'AAP08ALTA': 'Committee on Fetus and Newborn. Hospital discharge of the high-risk neonate. Pediatrics. 2008;122(5):1119–1126.',
 'REDBOOK24': 'American Academy of Pediatrics. Red Book: 2024–2027 Report of the Committee on Infectious Diseases, 33.ª ed. Itasca (IL): AAP; 2024.',
 'NIRSE23': 'Jones JM, Fleming-Dutra KE, Prill MM, et al. Use of nirsevimab for the prevention of respiratory syncytial virus disease among infants and young children: recommendations of the Advisory Committee on Immunization Practices — United States, 2023. MMWR Morb Mortal Wkly Rep. 2023;72(34):920–925.',
 'EICHENWALD16': 'Eichenwald EC; Committee on Fetus and Newborn. Apnea of prematurity. Pediatrics. 2016;137(1):e20153757.',
 'KLINGENBERG17': 'Klingenberg C, Wheeler KI, McCallion N, Morley CJ, Davis PG. Volume-targeted versus pressure-limited ventilation in neonates. Cochrane Database Syst Rev. 2017;10(10):CD003666.',
 'QUIGLEY19': 'Quigley M, Embleton ND, McGuire W. Formula versus donor breast milk for feeding preterm or low birth weight infants. Cochrane Database Syst Rev. 2019;7(7):CD002971.',
 'CPS20NEURO': 'Guillot M, Chau V, Lemyre B; Canadian Paediatric Society, Fetus and Newborn Committee. Routine imaging of the preterm neonatal brain. Paediatr Child Health. 2020;25(4):249–255.',
 'BLAKELY21': 'Blakely ML, Tyson JE, Lally KP, et al. Initial laparotomy versus peritoneal drainage in extremely low birthweight infants with surgical necrotizing enterocolitis or isolated intestinal perforation: a multicenter randomized clinical trial. Ann Surg. 2021;274(4):e370–e380.',
 'COTTEN09': 'Cotten CM, Taylor S, Stoll B, et al. Prolonged duration of initial empirical antibiotic treatment is associated with increased rates of necrotizing enterocolitis and death for extremely low birth weight infants. Pediatrics. 2009;123(1):58–66.',
 'WIDNESS08': 'Widness JA. Pathophysiology of anemia during the neonatal period, including anemia of prematurity. NeoReviews. 2008;9(11):e520–e525.',
 'PLANET19': 'Curley A, Stanworth SJ, Willoughby K, et al. Randomized trial of platelet-transfusion thresholds in neonates. N Engl J Med. 2019;380(3):242–251.',
 'ROSE23': 'Rose SR, Wassner AJ, Wintergerst KA, et al.; AAP Section on Endocrinology, Council on Genetics, Pediatric Endocrine Society, American Thyroid Association. Congenital hypothyroidism: screening and management. Pediatrics. 2023;151(1):e2022060420.',
 'AAP10DEX': 'Watterberg KL; American Academy of Pediatrics Committee on Fetus and Newborn. Policy statement: postnatal corticosteroids to prevent or treat bronchopulmonary dysplasia. Pediatrics. 2010;126(4):800–808.',
 'ABMAN15': 'Abman SH, Hansmann G, Archer SL, et al. Pediatric pulmonary hypertension: guidelines from the American Heart Association and American Thoracic Society. Circulation. 2015;132(21):2037–2099.',
 'JCIH19': 'Joint Committee on Infant Hearing. Year 2019 position statement: principles and guidelines for early hearing detection and intervention programs. J Early Hear Detect Interv. 2019;4(2):1–44.',
 'NOVAK17': 'Novak I, Morgan C, Adde L, et al. Early, accurate diagnosis and early intervention in cerebral palsy: advances in diagnosis and treatment. JAMA Pediatr. 2017;171(9):897–907.',
 'IKMC21': 'WHO Immediate KMC Study Group. Immediate "kangaroo mother care" and survival of infants with low birth weight. N Engl J Med. 2021;384(21):2028–2038.',
}

T1 = 'Definiciones, epidemiología y edad corregida'; T2 = 'Prevención perinatal y atención en la sala de partos'
T3 = 'Estabilización, termorregulación y hemodinamia'; T4 = 'Respiratorio: SDR, surfactante, oxígeno y apnea'
T5 = 'Nutrición parenteral, enteral y crecimiento'; T6 = 'Hemorragia intraventricular y lesión cerebral'
T7 = 'Enterocolitis necrosante y perforación intestinal'; T8 = 'Retinopatía del prematuro'
T9 = 'Hematología, metabolismo y hueso'; T10 = 'Displasia broncopulmonar, egreso, inmunizaciones y seguimiento'

TEMAS = {
 T1: {'foco': 'las categorías de prematurez y de peso al nacer, la edad gestacional, posmenstrual y corregida, y los desenlaces actuales del prematuro extremo', 'lect': ['ENGLE04', 'ENGLE07', 'BELL22']},
 T2: {'foco': 'los esteroides prenatales, el sulfato de magnesio para neuroprotección, el traslado in utero y el pinzamiento diferido del cordón', 'lect': ['OMS22ACS', 'ACOG713', 'ALPS16', 'DOYLE09', 'FOGARTY18']},
 T3: {'foco': 'la prevención de la hipotermia, el método madre canguro, la hipotensión y el manejo actual del conducto arterioso', 'lect': ['MCCALL18', 'OMS22', 'HAMRICK20', 'BENEDUCTUS23']},
 T4: {'foco': 'el síndrome de dificultad respiratoria, el CPAP, el surfactante (incluida la técnica LISA), las metas de saturación y la cafeína', 'lect': ['SWEET23', 'SUPPORT10', 'SCHMIDT06', 'SCHMIDT07', 'NEOPROM18']},
 T5: {'foco': 'la nutrición parenteral temprana, el avance de la alimentación enteral, la fortificación y la vigilancia del crecimiento', 'lect': ['MIHATSCH18', 'EMBLETON23', 'SIFT19', 'FENTON13', 'PARKER21']},
 T6: {'foco': 'la clasificación de la hemorragia intraventricular, su prevención, el tamizaje con ultrasonido y la leucomalacia periventricular', 'lect': ['PAPILE78', 'HAND20', 'CPS20NEURO', 'VOLPE18', 'TIPP01']},
 T7: {'foco': 'los factores de riesgo, la clasificación de Bell modificada, el tratamiento y la prevención de la enterocolitis, y la perforación intestinal espontánea', 'lect': ['NEU11', 'WALSH86', 'BELL78', 'AAPPROB21', 'ESPGHANPROB20']},
 T8: {'foco': 'la clasificación ICROP3, los criterios de tamizaje, el tratamiento de la ROP tipo 1 y el papel del oxígeno', 'lect': ['ICROP3', 'FIERSON18', 'ETROP03', 'BEATROP11', 'NEOPROM18']},
 T9: {'foco': 'la anemia y los umbrales de transfusión de eritrocitos y plaquetas, la glucemia, la ictericia del prematuro, la función tiroidea y la enfermedad metabólica ósea', 'lect': ['TOP20', 'ETTNO20', 'PLANET19', 'MAISELS12', 'ABRAMS13', 'ADAMKIN11', 'ROSE23']},
 T10: {'foco': 'la definición y prevención de la displasia broncopulmonar, los criterios de egreso, las inmunizaciones del prematuro, el tamizaje auditivo y la detección temprana de la parálisis cerebral', 'lect': ['JENSEN19', 'JOBE01', 'PREMILOC16', 'AAP08ALTA', 'REDBOOK24', 'NIRSE23', 'JCIH19', 'NOVAK17']},
}

partes(os.path.dirname(os.path.abspath(__file__)), globals())
