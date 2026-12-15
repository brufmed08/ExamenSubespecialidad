# Avance del banco:  python3 cirugia/src/estado.py [tNN]     (sin argumento: todas las áreas)
import sys, os, re, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from leer import leer, archivos
META = {'t01': [14,14,16,18,22,21], 't02': [15,15,13,20,21,21], 't03': [12,13,13,9,19,18], 't04': [10,11,13,4,16,16], 't05': [8,8,7,25,11,11], 't06': [8,9,10,4,12,13],
        't07': [7,7,9,4,11,11], 't08': [7,7,9,4,11,11], 't09': [5,5,4,12,8,8], 't10': [5,6,5,0,9,10], 't11': [6,3,0,0,6,6], 't12': [3,2,1,0,4,4]}
solo = sys.argv[1] if len(sys.argv) > 1 else None
todos = []
for f in archivos():
    t = os.path.basename(f)[:3]; L = leer(f); todos += [(t, q) for q in L]
    if solo and t != solo: continue
    n = [sum(1 for q in L if q['sim'] == s) for s in range(1, 7)]
    niv = [[sum(1 for q in L if q['sim'] == s and q['l'] == l) for l in (1, 2, 3, 4)] for s in range(1, 7)]
    larga = [q for q in L if len(q['o'][0]) > max(len(o) for o in q['o'][1:]) * 1.25]
    print('%-22s %3d · por simulacro %s %s · niveles %s · casos %d · figuras %d · correcta más larga %d' % (os.path.basename(f), len(L), n, 'OK' if n == META[t] else 'META %s' % META[t], niv, sum(1 for q in L if q.get('c')), sum(1 for q in L if q.get('f')), len(larga)))
    if solo:
        for q in larga: print('   larga %d/%d  %s' % (len(q['o'][0]), max(len(o) for o in q['o'][1:]), q['s'][:90]))
tok = lambda s: set(w for w in re.sub(r'[^\wáéíóúñü ]', ' ', s.lower()).split() if len(w) > 3)
T = [(t, q, tok(q['s'] + ' ' + q['o'][0])) for t, q in todos]
for i in range(len(T)):
    for j in range(i):
        if solo and solo not in (T[i][0], T[j][0]): continue
        a, b = T[i][2], T[j][2]
        if a and b and len(a & b) / min(len(a), len(b)) > .62: print('   parecidos:', T[j][0], T[j][1]['sim'], T[j][1]['s'][:70], '<->', T[i][0], T[i][1]['sim'], T[i][1]['s'][:70])
print('total', len(todos), '· refs usadas', len({r for _, q in todos for r in q['r']}))
