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
  'Kluckow M, Evans N. Low superior vena cava flow and intraventricular haemorrhage in preterm infants. Arch Dis Child Fetal Neonatal Ed. 2000;82:F188–F194.',
  'Schmidt B, Davis P, Moddemann D, et al. Long-term effects of indomethacin prophylaxis in extremely-low-birth-weight infants. N Engl J Med. 2001;344:1966–1972.']},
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

# ---------- Bibliografía completa de los módulos originales (lecturas de todos sus temas) ----------
def biblio_de(EXM):
    # Obras únicas: se quita la nota de capítulo («— …») para no repetir el mismo libro.
    vistos=[]
    for t in EXM['temas'].values():
        for l in t['lecturas']:
            b=l.split(' — ')[0].strip()
            if b not in vistos: vistos.append(b)
    return [{'k':'L%d'%(i+1),'ref':r} for i,r in enumerate(vistos)]
for E in (CARDIO,RESP,INF):
    E['cat']='neo'; E['biblio']=biblio_de(E)

# ---------- Reactivos de ampliación (X) de los módulos originales ----------
# Solo entran en los exámenes por nivel; se anexan al final para no alterar la numeración publicada ni las formas A y B.
CASO=('RN','Recién nacido','Prematuro','Lactante','Neonato','Feto','Hijo','Gemelo','Madre')
def add_x(EXM,archivo):
    f=os.path.join(D,archivo)
    if not os.path.exists(f): return
    exec(open(f,encoding='utf-8').read(),XS:={})
    items=EXM['items'];bib=[b['ref'] for b in EXM['biblio']]
    vistos={' '.join(q['s'].lower().split()):q['n'] for q in items}
    for x in XS['X']:
        assert x['t'] in EXM['temas'],(EXM['id'],x['t'])
        assert x['l'] in (1,2,3,4),(EXM['id'],x['s'][:60])
        assert len(x['o'])==4 and len(set(x['o']))==4,(EXM['id'],x['s'][:60])
        k=' '.join(x['s'].lower().split());assert k not in vistos,(EXM['id'],'enunciado repetido',vistos.get(k));vistos[k]=len(items)+1
        it={'n':len(items)+1,'l':x['l'],'t':x['t'],'tt':x['t'],'s':x['s'],'o':x['o'],'e':x['e']}
        r=[x['r']] if isinstance(x.get('r'),str) else list(x.get('r') or [])
        idx=[]
        for frag in r:
            m=[i+1 for i,b in enumerate(bib) if frag in b];assert m,(EXM['id'],'lectura no encontrada',frag);idx.append(m[0])
        if idx: it['r']=idx
        if x.get('c') or x['s'].startswith(CASO): it['c']=1
        if x.get('f'): it['f']=x['f']
        items.append(it)
    larga=sum(1 for q in XS['X'] if len(q['o'][0])>max(len(o) for o in q['o'][1:])*1.25)
    print('  %-8s +%d de ampliación · total %d · niveles %s · correcta más larga en %d de las nuevas'%(EXM['id'],len(XS['X']),len(items),[sum(1 for q in items if q['l']==l) for l in (1,2,3,4)],larga))
add_x(CARDIO,'cardio_x.py');add_x(RESP,'resp_x.py');add_x(INF,'inf_x.py')

# ---------- Módulos nuevos (un archivo <id>_bank.py por módulo) ----------
# Cada archivo define: ID, NOMBRE, CORTO, CAT ('neo'|'ped'|'consejo'), DESC, ESTUDIOS, ESTUDIOS_OBS, SIMULACRO (opcional),
# BIB {clave: cita completa}, TEMAS {tema: {'foco':..., 'lect':[clave o texto]}}, y las listas A (forma A, 100), B (hermanos), X (ampliación).
# La numeración es solo de anexión: A 1–100, B 101–175, X 176 en adelante. Nunca se borra ni se reordena un reactivo publicado.
import importlib.util
def load(name):
    spec=importlib.util.spec_from_file_location(name.replace(os.sep,'_'),os.path.join(D,name+'.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def nuevo(m):
    keys=list(m.BIB.keys());idx={k:i+1 for i,k in enumerate(keys)}
    def refs(r):
        r=[r] if isinstance(r,str) else list(r or [])
        for k in r: assert k in idx,(m.ID,'cita desconocida',k)
        return [idx[k] for k in r]
    def item(n,x,extra=None):
        assert x['t'] in m.TEMAS,(m.ID,x['t'])
        assert x['l'] in (1,2,3,4),(m.ID,x['s'][:60])
        assert len(x['o'])==4 and len(set(x['o']))==4,(m.ID,x['s'][:60])
        assert x['e'].strip() and x['s'].strip(),(m.ID,x['s'][:60])
        it={'n':n,'l':x['l'],'t':x['t'],'tt':x.get('tt',x['t']),'s':x['s'],'o':x['o'],'e':x['e'],'r':refs(x['r'])}
        assert it['r'],(m.ID,'sin fuente',x['s'][:60])
        for k in ('c','en','f'):
            if x.get(k): it[k]=x[k]
        if extra: it.update(extra)
        return it
    # Los casos en inglés van al final de la forma A (sección «Clinical cases in English»); el orden es estable.
    orden=sorted(range(len(m.A)),key=lambda i:(1 if m.A[i].get('en') else 0,i))
    nuevoN={old+1:k+1 for k,old in enumerate(orden)}
    items=[item(k+1,m.A[old]) for k,old in enumerate(orden)]
    assert len(items)==100,(m.ID,'la forma A debe tener 100 reactivos',len(items))
    EXM={'id':m.ID,'nombre':m.NOMBRE,'corto':m.CORTO,'descripcion':m.DESC,'cat':m.CAT,'minimo':60,'diasReintento':14,
         'estudios':m.ESTUDIOS,'estudiosObs':m.ESTUDIOS_OBS,'items':items,
         'temas':{k:{'foco':v['foco'],'lecturas':[m.BIB[c] if c in m.BIB else c for c in v['lect']]} for k,v in m.TEMAS.items()},
         'biblio':[{'k':k,'ref':m.BIB[k]} for k in keys]}
    if getattr(m,'SIMULACRO',False): EXM['simulacro']=True
    if m.B:
        QB=[]
        for x in m.B:
            p=m.A[x['par']-1]; y=dict(x); y['par']=nuevoN[x['par']]; y['l']=p['l']; y['t']=p['t']
            if p.get('en'): y['en']=1; y['tt']=p.get('tt')
            y['r']=x.get('r') or p['r']
            QB.append(y)
        byn={q['n']:q for q in items};nxt=len(items)+1;swap={}
        for x in QB:
            p=byn[x['par']];assert x['par'] not in swap,(m.ID,'hermano repetido',x['par'])
            it=item(nxt,x,{'par':p['n']});it['tt']=p['tt']
            items.append(it);swap[p['n']]=nxt;nxt+=1
        Aids=[q['n'] for q in items if 'par' not in q]
        EXM['formas']={'A':Aids,'B':[swap.get(n,n) for n in Aids]}
        assert len(set(EXM['formas']['A'])&set(EXM['formas']['B']))<=25,(m.ID,'la forma B debe cambiar al menos 75 reactivos')
    else:
        EXM['formas']={'A':[q['n'] for q in items],'B':[q['n'] for q in items]}
    nxt=len(items)+1
    for x in getattr(m,'X',[]):
        items.append(item(nxt,x)); nxt+=1
    # control de calidad: enunciados únicos y sesgo de la opción más larga
    vistos={}
    for q in items:
        k=' '.join(q['s'].lower().split()); assert k not in vistos,(m.ID,'enunciado repetido',q['n'],vistos.get(k)); vistos[k]=q['n']
    larga=sum(1 for q in items if len(q['o'][0])>max(len(o) for o in q['o'][1:])*1.25)
    print('  %-8s %3d reactivos · niveles %s · correcta más larga en %d%%'%(m.ID,len(items),[sum(1 for q in items if q['l']==l) for l in (1,2,3,4)],round(100*larga/len(items))))
    return EXM

EX={'cardio':CARDIO,'resp':RESP,'inf':INF}
for name in ['lact','prem','rn9','cneo','neurodes','gastro','neuroped','cped']:
    f=os.path.join(D,name,'banco.py')
    if os.path.exists(f):
        m=load(os.path.join(name,'banco')); EX[m.ID]=nuevo(m)

for E in EX.values():
    for f in E['formas'].values():
        for q in f: assert E['items'][q-1]['n']==q
    for i,q in enumerate(E['items']): assert q['n']==i+1
# La numeración publicada no puede cambiar: se compara con la huella del banco anterior.
prev=os.path.join(D,'numeracion.json')
huella={k:[[q['n'],q['s'][:50]] for q in v['items']] for k,v in EX.items()}
if os.path.exists(prev):
    old=json.load(open(prev,encoding='utf-8'))
    for k,lst in old.items():
        if k in huella:
            for n,s0 in lst:
                assert n<=len(huella[k]) and huella[k][n-1][1]==s0,('numeración alterada',k,n)
json.dump(huella,open(prev,'w',encoding='utf-8'),ensure_ascii=False)
out=os.path.join(D,'..','bank.mjs')
open(out,'w',encoding='utf-8').write('/* Banco de exámenes para residentes de Neonatología (generado por residentes/src/genbank.py). SOLO SERVIDOR: contiene la clave (la opción correcta es siempre la primera, o[0]); el servidor baraja las opciones por intento. formas.A y formas.B: lista fija de reactivos del examen mixto (igual para todos los residentes). r: fuentes del reactivo (índices de biblio). */\nexport default '+json.dumps(EX,ensure_ascii=False,separators=(',',':'))+';\n')
print('bank OK', {k:(len(v['items']),len(v['formas']['A']),len(set(v['formas']['A'])&set(v['formas']['B']))) for k,v in EX.items()})
