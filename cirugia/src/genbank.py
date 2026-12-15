# Genera cirugia/bank.mjs (reactivos) y cirugia/oral.mjs (casos orales) a partir de base.py, tNN_*.txt y orales.txt:
#   python3 cirugia/src/genbank.py
# - Todos los simulacros comparten una sola lista de reactivos (n = 1, 2, 3…). La numeración publicada no cambia nunca:
#   se guarda en numeracion.json y los reactivos nuevos se numeran al final.
# - Forma A de cada simulacro: sus reactivos propios (sin repetirse entre simulacros), en un orden fijo que mezcla las áreas.
# - Forma B (2.º intento): otros reactivos del banco con las mismas áreas y el nivel más cercano. Ninguno repite la forma A.
#   Las formas se guardan en formas.json para que todos los residentes presenten siempre el mismo examen.
import json, os, sys, hashlib, collections
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from base import SIMS, AREA, TEMAS, BIB, ESCALA, MINIMO, META, DIAS
from leer import leer, archivos

norm = lambda s: ' '.join(s.lower().split())
h = lambda s: int(hashlib.sha256(s.encode('utf-8')).hexdigest()[:12], 16)
todos = []
for f in archivos():
    t = AREA[os.path.basename(f)[:3]]
    for q in leer(f): q['t'] = t; todos.append(q)
claves = list(BIB); idx = {k: i + 1 for i, k in enumerate(claves)}
vistos = {}
for q in todos:
    for r in q['r']: assert r in idx, ('cita desconocida', r, q['src'])
    k = norm(q['s']); assert k not in vistos, ('enunciado repetido', q['src'], vistos.get(k)); vistos[k] = q['src']
assert not [k for k in BIB if k not in {r for q in todos for r in q['r']}], 'hay fichas sin usar'

# numeración estable
pn = os.path.join(D, 'numeracion.json'); num = json.load(open(pn, encoding='utf-8')) if os.path.exists(pn) else {}
sig = max(num.values(), default=0) + 1
for q in todos:
    k = norm(q['s'])
    if k not in num: num[k] = sig; sig += 1
    q['n'] = num[k]
perdidos = [k for k in num if k not in vistos]
assert not perdidos, ('reactivos publicados que ya no están (si cambió un enunciado, corrija también numeracion.json)', perdidos[:3])
json.dump(num, open(pn, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
todos.sort(key=lambda q: q['n']); byn = {q['n']: q for q in todos}

# formas
pf = os.path.join(D, 'formas.json'); formas = json.load(open(pf)) if os.path.exists(pf) else {}
uso = collections.Counter(n for s in formas.values() for n in s['B'])
mezcla = lambda ids, semilla: sorted(ids, key=lambda n: h(semilla + '|' + str(n)))
for s in SIMS:
    if s['id'] in formas: continue
    A = [q['n'] for q in todos if q['sim'] == s['num']]; enA = set(A); B = []
    # los niveles con menos candidatos se asignan primero para que la distribución por nivel quede lo más parecida posible
    for n in sorted(A, key=lambda n: (-byn[n]['l'], h(s['id'] + str(n)))):
        q = byn[n]
        cand = [c for c in todos if c['t'] == q['t'] and c['n'] not in enA and c['n'] not in B]
        c = min(cand, key=lambda c: (abs(c['l'] - q['l']), uso[c['n']], h(s['id'] + 'B' + str(c['n']))))
        B.append(c['n']); uso[c['n']] += 1
    formas[s['id']] = {'A': mezcla(A, s['id'] + 'A'), 'B': mezcla(B, s['id'] + 'B')}
json.dump(formas, open(pf, 'w'), separators=(',', ':'))

items = [dict({'n': q['n'], 'l': q['l'], 't': q['t'], 'tt': q['t'], 's': q['s'], 'o': q['o'], 'e': q['e'], 'r': [idx[r] for r in q['r']], 'sim': q['sim']}, **{k: q[k] for k in ('c', 'f') if q.get(k)}) for q in todos]
temas = {t: {'foco': v['foco'], 'lecturas': [BIB[k] for k in v['lect']]} for t, v in TEMAS.items()}
sims = []
for s in SIMS:
    A, B = formas[s['id']]['A'], formas[s['id']]['B']
    assert len(A) == len(B) and not set(A) & set(B) and len(set(B)) == len(B), s['id']
    area = lambda ids: sorted(collections.Counter(byn[n]['t'] for n in ids).items())
    assert area(A) == area(B), (s['id'], 'las áreas de la forma B no coinciden')
    sims.append(dict(s, total=len(A), formas={'A': A, 'B': B}))
    nv = lambda ids: [sum(1 for n in ids if byn[n]['l'] == l) for l in (1, 2, 3, 4)]
    print('  %-6s %3d reactivos · %d min · niveles A %s B %s · casos clínicos %d · figuras %d' % (s['id'], len(A), s['minutos'], nv(A), nv(B), sum(1 for n in A if byn[n].get('c')), sum(1 for n in A if byn[n].get('f'))))
larga = sum(1 for q in items if len(q['o'][0]) > max(len(o) for o in q['o'][1:]) * 1.25)
out = {'sims': sims, 'items': items, 'temas': temas, 'biblio': [{'k': k, 'ref': BIB[k]} for k in claves], 'escala': ESCALA, 'minimo': MINIMO, 'meta': META, 'diasReintento': DIAS}
open(os.path.join(D, '..', 'bank.mjs'), 'w', encoding='utf-8').write('/* Banco del simulador de Cirugía Pediátrica (generado por cirugia/src/genbank.py). SOLO SERVIDOR: contiene la clave (la opción correcta es siempre la primera, o[0]); el servidor baraja las opciones por intento. */\nexport default ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('cirugia/bank.mjs OK · %d reactivos · %d fuentes · correcta más larga en %d%%' % (len(items), len(claves), round(100 * larga / len(items))))

# ---------- casos para examen oral ----------
casos = []
for ln in open(os.path.join(D, 'orales.txt'), encoding='utf-8'):
    ln = ln.rstrip('\n')
    if not ln.strip() or ln.startswith('//'): continue
    m, x = ln[0], ln[2:].strip()
    if m == '#':
        i, t, mi, r = [p.strip() for p in x.split('|')]; r = r.split(',')
        assert all(k in BIB for k in r), ('cita desconocida', i, r)
        casos.append({'id': i, 'tema': AREA[t], 'minutos': int(mi), 'titulo': '', 'caso': '', 'preguntas': [], 'fuentes': [BIB[k] for k in r]})
    elif m == 'T': casos[-1]['titulo'] = x
    elif m == 'C': casos[-1]['caso'] = x
    elif m == 'P': casos[-1]['preguntas'].append({'p': x, 'r': []})
    elif m in '!-': casos[-1]['preguntas'][-1]['r'].append({'t': x, 'i': 1} if m == '!' else {'t': x})
    else: raise SystemExit('línea no reconocida en orales.txt: ' + ln)
assert len({c['id'] for c in casos}) == len(casos)
for c in casos:
    assert c['titulo'] and c['caso'] and len(c['preguntas']) >= 4, c['id']
    for p in c['preguntas']: assert len(p['r']) >= 3, (c['id'], p['p'])
    assert sum(1 for p in c['preguntas'] for r in p['r'] if r.get('i')) >= 4, c['id']
open(os.path.join(D, '..', 'oral.mjs'), 'w', encoding='utf-8').write('/* Casos para examen oral de Cirugía Pediátrica (generado por cirugia/src/genbank.py). SOLO SERVIDOR. */\nexport default ' + json.dumps(casos, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('cirugia/oral.mjs OK · %d casos · %d preguntas · %d elementos de la lista de cotejo' % (len(casos), sum(len(c['preguntas']) for c in casos), sum(len(p['r']) for c in casos for p in c['preguntas'])))
