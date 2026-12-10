# Resumen de avance de un banco nuevo: python3 estado.py <carpeta>
import sys, os, importlib.util, collections
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
name = sys.argv[1]
spec = importlib.util.spec_from_file_location(name + '_banco', os.path.join(D, name, 'banco.py')); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
lv = lambda L: [sum(1 for q in L if q['l'] == l) for l in (1, 2, 3, 4)]
print(m.ID, 'A', len(m.A), lv(m.A), '· B', len(m.B), lv([m.A[x['par'] - 1] for x in m.B]), '· X', len(m.X), lv(m.X), '· inglés A', sum(1 for q in m.A if q.get('en')))
tot = [a + b + c for a, b, c in zip(lv(m.A), lv([m.A[x['par'] - 1] for x in m.B]), lv(m.X))]
print('total', len(m.A) + len(m.B) + len(m.X), tot)
por = collections.OrderedDict((t, [0, 0, 0]) for t in m.TEMAS)
for q in m.A: por[q['t']][0] += 1
for x in m.B: por[m.A[x['par'] - 1]['t']][1] += 1
for q in m.X: por[q['t']][2] += 1
for t, v in por.items(): print('  %-55s A %2d  B %2d  X %2d' % (t[:55], *v))
todos = m.A + m.B + m.X
larga = [q for q in todos if len(q['o'][0]) > max(len(o) for o in q['o'][1:]) * 1.25]
print('correcta notablemente más larga: %d de %d (%d%%)' % (len(larga), len(todos), round(100 * len(larga) / max(1, len(todos)))))
for q in todos:
    assert len(q['o']) == 4 and len(set(q['o'])) == 4, q['s'][:60]
    for k in ([q['r']] if isinstance(q.get('r'), str) else (q.get('r') or [])): assert k in m.BIB, k
s = [' '.join(q['s'].lower().split()) for q in todos]; dup = [k for k, c in collections.Counter(s).items() if c > 1]
print('enunciados repetidos:', dup)
