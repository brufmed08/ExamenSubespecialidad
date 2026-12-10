# Banco de Reanimación Neonatal (Programa de Reanimación Neonatal, 9.ª edición; guías AHA/AAP 2025).
import os
from _comun import nuevo_banco, partes, lab, gas, vit
A, B, X, q, b, x = nuevo_banco()

ID = 'rn9'; NOMBRE = 'Reanimación Neonatal (9.ª edición)'; CORTO = 'RN 9.ª'; CAT = 'neo'
DESC = ('100 reactivos de reanimación neonatal por examen, actualizados al Programa de Reanimación Neonatal 9.ª edición y a las guías AHA/AAP 2025: '
        'preparación, manejo del cordón, pasos iniciales, oxígeno, ventilación, pasos correctivos y vía aérea, compresiones, '
        'medicamentos, prematuro, situaciones especiales, posreanimación y ética, en cuatro niveles de complejidad.')
ESTUDIOS = 'Interpretación de estudios (monitor, oximetría y gasometría)'
ESTUDIOS_OBS = 'monitor, oximetría, gasometrías y signos vitales'

BIB = {
 'NRP9': 'Weiner GM (ed.); Lee HC, Cooper CM (eds. asociados). Textbook of Neonatal Resuscitation, 9.ª ed. Itasca (IL): American Academy of Pediatrics y American Heart Association; 2025.',
 'AHA25': 'American Heart Association, American Academy of Pediatrics. Part 5: Neonatal Resuscitation: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S385–S423. doi:10.1161/CIR.0000000000001367.',
 'ILCOR25': 'Liley HG, et al.; Neonatal Life Support Task Force. Neonatal Life Support: 2025 International Liaison Committee on Resuscitation Consensus on Science With Treatment Recommendations. Pediatrics. 2025. doi:10.1542/peds.2025-074766.',
 'CPS26': 'Canadian Paediatric Society. NRP 9th Edition – Canadian practice changes (comparativo 8.ª y 9.ª ediciones). Ottawa: CPS; 2026.',
 'AZIZ20': 'Aziz K, Lee HC, Escobedo MB, et al. Part 5: Neonatal Resuscitation: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16 Suppl 2):S524–S550.',
 'DAWSON10': 'Dawson JA, Kamlin COF, Vento M, et al. Defining the reference range for oxygen saturation for infants after birth. Pediatrics. 2010;125(6):e1340–e1347.',
 'KATHERIA19': 'Katheria A, Reister F, Essers J, et al. Association of umbilical cord milking vs delayed umbilical cord clamping with death or severe intraventricular hemorrhage among preterm infants. JAMA. 2019;322(19):1877–1886.',
 'ISAYAMA20': 'Isayama T, Mildenhall L, Schmölzer GM, et al. The route, dose, and interval of epinephrine for neonatal resuscitation: a systematic review. Pediatrics. 2020;146(4):e20200586.',
 'QURESHI18': 'Qureshi MJ, Kumar M. Laryngeal mask airway versus bag-mask ventilation or endotracheal intubation for neonatal resuscitation. Cochrane Database Syst Rev. 2018;3(3):CD003314.',
 'SAIL19': 'Kirpalani H, Ratcliffe SJ, Keszler M, et al. Effect of sustained inflations vs intermittent positive pressure ventilation on bronchopulmonary dysplasia or death among extremely preterm infants: the SAIL randomized clinical trial. JAMA. 2019;321(12):1165–1175.',
 'SUPPORT10': 'SUPPORT Study Group of the Eunice Kennedy Shriver NICHD Neonatal Research Network. Early CPAP versus surfactant in extremely preterm infants. N Engl J Med. 2010;362(21):1970–1979.',
 'MCCALL18': 'McCall EM, Alderdice F, Halliday HL, Vohra S, Johnston L. Interventions to prevent hypothermia at birth in preterm and/or low birth weight infants. Cochrane Database Syst Rev. 2018;2(2):CD004210.',
 'OEI17': 'Oei JL, Saugstad OD, Lui K, et al. Targeted oxygen in the resuscitation of preterm infants and their developmental outcomes. Pediatrics. 2017;139(1):e20161452.',
 'KUMAR19': 'Kumar A, Kumar P, Basu S. Endotracheal suctioning for prevention of meconium aspiration syndrome: a randomized controlled trial. Eur J Pediatr. 2019;178(12):1825–1832.',
 'VAIN04': 'Vain NE, Szyld EG, Prudent LM, Wiswell TE, Aguilar AM, Vivas NI. Oropharyngeal and nasopharyngeal suctioning of meconium-stained neonates before delivery of their shoulders: multicentre, randomised controlled trial. Lancet. 2004;364(9434):597–602.',
 'PAPILE14': 'Committee on Fetus and Newborn; Papile LA, Baley JE, Benitz W, et al. Hypothermia and neonatal encephalopathy. Pediatrics. 2014;133(6):1146–1150.',
 'JACOBS13': 'Jacobs SE, Berg M, Hunt R, Tarnow-Mordi WO, Inder TE, Davis PG. Cooling for newborns with hypoxic ischaemic encephalopathy. Cochrane Database Syst Rev. 2013;(1):CD003311.',
 'CUMMINGS15': 'Cummings J; Committee on Fetus and Newborn. Antenatal counseling regarding resuscitation and intensive care before 25 weeks of gestation. Pediatrics. 2015;136(3):588–595.',
 'ACOG17': 'American College of Obstetricians and Gynecologists; Society for Maternal-Fetal Medicine. Obstetric Care Consensus No. 6: Periviable birth. Obstet Gynecol. 2017;130(4):e187–e199.',
 'FOGARTY18': 'Fogarty M, Osborn DA, Askie L, et al. Delayed vs early umbilical cord clamping for preterm infants: a systematic review and meta-analysis. Am J Obstet Gynecol. 2018;218(1):1–18.',
 'SHANKARAN05': 'Shankaran S, Laptook AR, Ehrenkranz RA, et al. Whole-body hypothermia for neonates with hypoxic-ischemic encephalopathy. N Engl J Med. 2005;353(15):1574–1584.',
}

T1 = 'Anticipación, preparación y trabajo en equipo'; T2 = 'Manejo del cordón y pasos iniciales'
T3 = 'Frecuencia cardiaca, oximetría y oxígeno'; T4 = 'Ventilación: indicaciones, presiones y dispositivos'
T5 = 'Pasos correctivos y vía aérea alternativa'; T6 = 'Compresiones torácicas'
T7 = 'Medicamentos y acceso vascular'; T8 = 'Reanimación del prematuro'
T9 = 'Situaciones especiales'; T10 = 'Posreanimación, ética y fin de la vida'

TEMAS = {
 T1: {'foco': 'la evaluación del riesgo antes del nacimiento, la reunión previa del equipo, la verificación del equipo y la comunicación de circuito cerrado', 'lect': ['NRP9', 'AHA25']},
 T2: {'foco': 'el plan de manejo del cordón (pinzamiento diferido ≥60 s, ordeñamiento según edad gestacional) y los pasos iniciales sin aspiración de rutina', 'lect': ['NRP9', 'AHA25', 'KATHERIA19', 'FOGARTY18']},
 T3: {'foco': 'la valoración de la frecuencia cardiaca (ECG, auscultación, oximetría), la tabla de SpO₂ preductal desde los 2 minutos y el oxígeno inicial por edad gestacional', 'lect': ['NRP9', 'AHA25', 'DAWSON10', 'OEI17']},
 T4: {'foco': 'las indicaciones de la ventilación, la frecuencia de 30–60 por minuto, las presiones iniciales, la PEEP y los dispositivos (pieza en T, bolsa autoinflable)', 'lect': ['NRP9', 'AHA25', 'CPS26']},
 T5: {'foco': 'los pasos correctivos (MR SOPA), la mascarilla laríngea como interfaz, la intubación con videolaringoscopio, el tamaño y la profundidad del tubo y su confirmación', 'lect': ['NRP9', 'AHA25', 'QURESHI18', 'CPS26']},
 T6: {'foco': 'las indicaciones, la técnica de dos pulgares, la relación 3:1, el oxígeno al 100 % y la vigilancia con ECG durante las compresiones', 'lect': ['NRP9', 'AHA25']},
 T7: {'foco': 'la adrenalina (vía, dosis, concentración y lavado), el catéter venoso umbilical, la vía intraósea y los expansores de volumen', 'lect': ['NRP9', 'AHA25', 'ISAYAMA20']},
 T8: {'foco': 'la prevención de la hipotermia, el CPAP, la ventilación cuidadosa sin insuflación sostenida y el oxígeno inicial en el prematuro', 'lect': ['NRP9', 'AHA25', 'MCCALL18', 'SAIL19', 'SUPPORT10']},
 T9: {'foco': 'el líquido meconial, el neumotórax, la hernia diafragmática, la obstrucción de la vía aérea, las cardiopatías congénitas y la reanimación en la UCIN', 'lect': ['NRP9', 'AHA25', 'KUMAR19', 'VAIN04']},
 T10: {'foco': 'la estabilización posreanimación (glucosa, temperatura, hipotermia terapéutica), la redirección de cuidados y la consejería en la periviabilidad', 'lect': ['NRP9', 'PAPILE14', 'SHANKARAN05', 'CUMMINGS15', 'ACOG17']},
}

partes(os.path.dirname(os.path.abspath(__file__)), globals())
