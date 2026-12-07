import json,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
D=os.path.dirname(os.path.abspath(__file__))
Q=json.load(open(os.path.join(D,'cardio_q.json'),encoding='utf-8'))
MAP={'Pulse oximetry screening':'Tamiz y abordaje de la cianosis','Left-to-right shunts':'Cortocircuitos y síndromes',
'Duct-dependent lesions':'Lesiones ductodependientes y PGE₁','Persistent pulmonary hypertension':'Hipertensión pulmonar persistente',
'Arrhythmias':'Arritmias y electrocardiograma','Postoperative arrhythmias':'Arritmias y electrocardiograma','Congenital heart block':'Arritmias y electrocardiograma',
'Cardiomyopathy':'Hemodinamia y miocardio','Metabolic cardiomyopathy':'Hemodinamia y miocardio','Single-ventricle physiology':'Obstrucción del corazón izquierdo'}
PARK='Park MK, Salamat M. Park\'s Pediatric Cardiology for Practitioners, 7.ª ed. Elsevier; 2020'
MOSS='Allen HD, et al. Moss & Adams\' Heart Disease in Infants, Children, and Adolescents, 10.ª ed. Wolters Kluwer; 2021'
TEMAS={
'Circulación fetal y transición':{'foco':'la fisiología de la circulación fetal, los cortocircuitos fetales, la transición al nacer y los objetivos de SpO₂ en la reanimación',
 'lect':['Hooper SB, Te Pas AB, Lang J, et al. Cardiovascular transition at birth: a physiological sequence. Pediatr Res. 2015;77:608–614.',
  'Rudolph AM. Congenital Diseases of the Heart: Clinical-Physiological Considerations, 3.ª ed. Wiley-Blackwell; 2009 — capítulos de circulación fetal y cambios al nacer.',
  'Weiner GM (ed.). Textbook of Neonatal Resuscitation (NRP), 8.ª ed. AAP; 2021 — fisiología de la transición y objetivos de SpO₂.']},
'Tamiz y abordaje de la cianosis':{'foco':'el algoritmo del tamiz con oximetría de pulso, la prueba de hiperoxia y el diagnóstico diferencial de la cianosis (incluida la metahemoglobinemia)',
 'lect':['Martin GR, Ewer AK, Gaviglio A, et al. Updated strategies for pulse oximetry screening for critical congenital heart disease. Pediatrics. 2020;146(1):e20191650.',
  'Kemper AR, Mahle WT, Martin GR, et al. Strategies for implementing screening for critical congenital heart disease. Pediatrics. 2011;128(5):e1259–e1267.',
  PARK+' — abordaje del recién nacido cianótico.']},
'Lesiones ductodependientes y PGE₁':{'foco':'la identificación de lesiones con flujo pulmonar o sistémico ductodependiente y el uso seguro de la PGE₁ (dosis, apnea, contraindicaciones)',
 'lect':[PARK+' — cardiopatías ductodependientes y manejo neonatal inicial.',MOSS+' — capítulo de cuidados del neonato con cardiopatía crítica.',
  'Formulario institucional / Neofax vigente: alprostadil (dosis, titulación y efectos adversos).']},
'Cardiopatías cianógenas':{'foco':'la fisiopatología, la imagen y el manejo inicial de TGA, tetralogía de Fallot, CATVP, anomalía de Ebstein, atresia tricuspídea y atresia pulmonar',
 'lect':[PARK+' — capítulo de cardiopatías congénitas cianógenas.',MOSS+' — capítulos de TGA, tetralogía de Fallot, CATVP y anomalía de Ebstein.',
  'Radiopaedia (radiopaedia.org): casos de «egg on a string», corazón en bota, «snowman» y Ebstein para práctica de imagen.']},
'Obstrucción del corazón izquierdo':{'foco':'el reconocimiento y estabilización de coartación, interrupción del arco, estenosis aórtica crítica y SVIH, incluido el balance Qp/Qs en ventrículo único',
 'lect':[PARK+' — lesiones obstructivas izquierdas.',MOSS+' — capítulos de coartación, interrupción del arco y síndrome de ventrículo izquierdo hipoplásico.',
  'Topjian AA, Raymond TT, Atkins D, et al. Part 4: Pediatric Basic and Advanced Life Support. 2020 AHA Guidelines. Circulation. 2020;142(suppl 2):S469–S523 — apartado de ventrículo único.']},
'Cortocircuitos y síndromes':{'foco':'los cortocircuitos de izquierda a derecha, su cronología clínica y las cardiopatías asociadas a síndromes genéticos y a hijo de madre diabética',
 'lect':[PARK+' — lesiones con cortocircuito de izquierda a derecha y cardiopatía en síndromes genéticos.',MOSS+' — CIV, CIA y defecto septal AV.',
  'Shah MJ, Silka MJ, Silva JNA, et al. 2021 PACES expert consensus statement on cardiovascular implantable electronic devices in pediatric patients. Heart Rhythm. 2021;18:1888–1924 — bloqueo AV congénito.']},
'Conducto arterioso en el prematuro':{'foco':'la evaluación hemodinámica del ductus en el prematuro, sus criterios ecocardiográficos, contraindicaciones farmacológicas y la evidencia actual (BeNeDuctus, Baby-OSCAR)',
 'lect':['Hamrick SEG, Sallmon H, Rose AT, et al. Patent ductus arteriosus of the preterm infant. Pediatrics. 2020;146(5):e20201209.',
  'Hundscheid T, Onland W, Kooi EMW, et al. Expectant management or early ibuprofen for patent ductus arteriosus. N Engl J Med. 2023;388:980–990.',
  'Gupta S, Subhedar NV, Bell JL, et al. Trial of selective early treatment of patent ductus arteriosus with ibuprofen. N Engl J Med. 2024;390:314–325.',
  'Kluckow M, Evans N. Low superior vena cava flow and intraventricular haemorrhage in preterm infants. Arch Dis Child Fetal Neonatal Ed. 2000;82:F188–F194.']},
'Hipertensión pulmonar persistente':{'foco':'el diagnóstico de HPPRN (oximetría pre/posductal, índice de oxigenación, eco y Doppler), el uso de iNO y el manejo según el fenotipo (disfunción del VI, HDC)',
 'lect':['Abman SH, Hansmann G, Archer SL, et al. Pediatric pulmonary hypertension: guidelines from the AHA and ATS. Circulation. 2015;132:2037–2099.',
  'Lakshminrusimha S, Keszler M. Persistent pulmonary hypertension of the newborn. NeoReviews. 2015;16(12):e680–e692.',
  'de Boode WP, Singh Y, Gupta S, et al. Recommendations for neonatologist performed echocardiography in Europe. Pediatr Res. 2016;80:465–471.']},
'Arritmias y electrocardiograma':{'foco':'la lectura del ECG neonatal y el manejo de TSV, flutter, WPW, QT largo, bloqueos AV, taquicardia ventricular y alteraciones electrolíticas',
 'lect':['Brugada J, Blom N, Sarquella-Brugada G, et al. Pharmacological and non-pharmacological therapy for arrhythmias in the pediatric population: EHRA and AEPC-Arrhythmia Working Group joint consensus statement. Europace. 2013;15:1337–1382.',
  'Shah MJ, Silka MJ, Silva JNA, et al. 2021 PACES expert consensus statement on cardiovascular implantable electronic devices in pediatric patients. Heart Rhythm. 2021;18:1888–1924.',
  'Topjian AA, Raymond TT, Atkins D, et al. Part 4: Pediatric Basic and Advanced Life Support. 2020 AHA Guidelines. Circulation. 2020;142(suppl 2):S469–S523 — taquiarritmias.',
  'LITFL (litfl.com): «Paediatric ECG stepwise approach» y biblioteca de ECG para práctica.']},
'Hemodinamia y miocardio':{'foco':'los cálculos hemodinámicos (Qp/Qs), la exploración cardiovascular, el taponamiento, las miocardiopatías (hijo de madre diabética, Pompe) y el gasto alto',
 'lect':[PARK+' — exploración cardiovascular, soplos y miocardiopatías.',
  'Kishnani PS, Steiner RD, Bali D, et al. Pompe disease diagnosis and management guideline. Genet Med. 2006;8:267–288.',
  MOSS+' — fisiología hemodinámica y miocardiopatías del recién nacido.']}}
items=[]
for i,q in enumerate(Q):
    g=MAP.get(q['t'],q['t']); assert g in TEMAS,g
    it={'n':i+1,'l':q['l'],'t':g,'tt':q['t'],'s':q['s'],'o':q['o'],'e':q['e']}
    for k in ('c','en','f'):
        if k in q: it[k]=q[k]
    items.append(it)
CARDIO={'id':'cardio','nombre':'Cardiología Neonatal','corto':'Cardio','descripcion':'100 reactivos de cardiología neonatal por examen: preguntas directas y casos clínicos con ECG, radiografía, ecocardiografía y Doppler, en cuatro niveles de complejidad.','minimo':60,'diasReintento':14,
 'estudios':'Interpretación de estudios (ECG, Rx, eco, Doppler)','estudiosObs':'ECG, radiografía, ecocardiograma y Doppler','items':items,
 'temas':{k:{'foco':v['foco'],'lecturas':v['lect']} for k,v in TEMAS.items()}}
exec(open(os.path.join(D,'resp_items.py'),encoding='utf-8').read(),RS:={})
from resp_temas import TEMAS_RESP
ritems=[]
for i,x in enumerate(RS['Q']):
    it={'n':i+1,'l':x['l'],'t':x['t'],'tt':x.get('tt',x['t']),'s':x['s'],'o':x['o'],'e':x['e']}
    for k in ('c','en','f'):
        if k in x: it[k]=x[k]
    assert x['t'] in TEMAS_RESP, x['t']
    ritems.append(it)
RESP={'id':'resp','nombre':'Respiratorio Neonatal','corto':'Resp','descripcion':'100 reactivos de neumología neonatal por examen: SDR y surfactante, ventilación, fugas aéreas, apnea, DBP, malformaciones y reanimación, con radiografías, ecografía pulmonar, curvas del ventilador y gasometrías, en cuatro niveles de complejidad.','minimo':60,'diasReintento':14,
 'estudios':'Interpretación de estudios (Rx, ecografía, ventilador, gasometría)','estudiosObs':'radiografía, ecografía pulmonar, curvas del ventilador, gasometrías y monitor','items':ritems,
 'temas':{k:{'foco':v['foco'],'lecturas':v['lect']} for k,v in TEMAS_RESP.items()}}
# ---------- Formas A y B ----------
# Todos los residentes presentan la misma forma en el mismo intento: A en el 1.º (y 3.º…), B en el 2.º (y 4.º…).
# La forma B sustituye 75 de los 100 reactivos de la A por reactivos hermanos (mismo tema y nivel de complejidad).
def add_forms(EXM,QB):
    items=EXM['items'];byn={q['n']:q for q in items};nxt=len(items)+1;swap={}
    for x in QB:
        p=byn[x['par']];assert x['par'] not in swap,x['par']
        it={'n':nxt,'l':p['l'],'t':p['t'],'tt':p['tt'],'s':x['s'],'o':x['o'],'e':x['e'],'par':p['n']}
        if p.get('en'):it['en']=1
        for k in ('c','f'):
            if k in x: it[k]=x[k]
        assert len(it['o'])==4 and len(set(it['o']))==4,it['s']
        items.append(it);swap[p['n']]=nxt;nxt+=1
    A=[q['n'] for q in items if 'par' not in q]
    EXM['formas']={'A':A,'B':[swap.get(n,n) for n in A]}
    comun=len(set(EXM['formas']['A'])&set(EXM['formas']['B']))
    assert comun<=len(A)*0.25,(EXM['id'],comun)
    return EXM
from cardio_b import QB as QB_CARDIO
from resp_b import QB as QB_RESP
add_forms(CARDIO,QB_CARDIO);add_forms(RESP,QB_RESP)

exec(open(os.path.join(D,'inf_items.py'),encoding='utf-8').read(),IS:={})
from inf_temas import TEMAS_INF
iitems=[]
for i,x in enumerate(IS['A']):
    it={'n':i+1,'l':x['l'],'t':x['t'],'tt':x.get('tt',x['t']),'s':x['s'],'o':x['o'],'e':x['e']}
    for k in ('c','en','f'):
        if k in x: it[k]=x[k]
    assert x['t'] in TEMAS_INF, x['t']
    iitems.append(it)
INF={'id':'inf','nombre':'Infectología Neonatal','corto':'Infecto','descripcion':'100 reactivos de sepsis neonatal, choque séptico y su manejo hemodinámico: riesgo y prevención, microbiología, diagnóstico, antimicrobianos, monitorización, líquidos y vasoactivos, con biometrías, LCR, gasometrías, monitor y ecocardiograma funcional, en cuatro niveles de complejidad.','minimo':60,'diasReintento':14,
 'estudios':'Interpretación de estudios (laboratorio, LCR, gasometría, monitor y eco funcional)','estudiosObs':'biometrías, LCR, gasometrías, monitor y ecocardiograma funcional','items':iitems,
 'temas':{k:{'foco':v['foco'],'lecturas':v['lect']} for k,v in TEMAS_INF.items()}}
add_forms(INF,IS['B'])

for E in (CARDIO,RESP,INF):
    for f in E['formas'].values():
        for q in f: assert E['items'][q-1]['n']==q
EX={'cardio':CARDIO,'resp':RESP,'inf':INF}
out=os.path.join(D,'..','bank.mjs')
open(out,'w',encoding='utf-8').write('/* Banco de exámenes para residentes de Neonatología (generado por residentes/src/genbank.py). SOLO SERVIDOR: contiene la clave (la opción correcta es siempre la primera, o[0]); el servidor baraja las opciones por intento. formas.A y formas.B: lista fija de reactivos de cada forma (igual para todos los residentes). */\nexport default '+json.dumps(EX,ensure_ascii=False,indent=0)+';\n')
print('bank OK', {k:(len(v['items']),len(v['formas']['A']),len(set(v['formas']['A'])&set(v['formas']['B']))) for k,v in EX.items()})
