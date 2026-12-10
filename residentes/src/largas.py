# Lista los reactivos cuya opción correcta es notablemente más larga que los distractores: python3 largas.py <carpeta> [archivo tNN]
import sys, os, importlib.util
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from _comun import nuevo_banco, lab, gas, vit
name = sys.argv[1]; solo = sys.argv[2] if len(sys.argv) > 2 else None
spec = importlib.util.spec_from_file_location(name + '_b', os.path.join(D, name, 'banco.py')); m = importlib.util.module_from_spec(spec)
src = open(os.path.join(D, name, 'banco.py'), encoding='utf-8').read().replace("partes(os.path.dirname(os.path.abspath(__file__)), globals())", "")
g = {'__file__': os.path.join(D, name, 'banco.py')}; exec(src, g)
A, B, X, q, b, x = nuevo_banco(); g.update(q=q, b=b, x=x, A=A, B=B, X=X)
for f in sorted(os.listdir(os.path.join(D, name))):
    if f.startswith('t') and f.endswith('.py') and (not solo or f == solo):
        exec(open(os.path.join(D, name, f), encoding='utf-8').read(), g)
for q in A + B + X:
    o = q['o']; mx = max(len(v) for v in o[1:])
    if len(o[0]) > mx * 1.25: print('%4d/%-4d %s' % (len(o[0]), mx, q['s'][:70]))
