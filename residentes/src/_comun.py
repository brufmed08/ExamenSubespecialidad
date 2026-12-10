# Utilidades comunes para escribir los bancos de los módulos nuevos.
# q() agrega un reactivo de la forma A; b() agrega su «hermano» de la forma B (mismo tema y nivel) que lo sustituye en el 2.º intento;
# x() agrega un reactivo de ampliación (solo para las formas por nivel). La primera opción es siempre la correcta (el servidor baraja).
# r: clave(s) de la bibliografía del módulo (BIB) en la que se basa el reactivo.
import os

def nuevo_banco():
    A = []; B = []; X = []
    def _d(l, t, s, o, e, r, c, f, en, tt):
        d = {'l': l, 't': t, 's': s, 'o': o, 'e': e, 'r': r}
        if c: d['c'] = 1
        if f: d['f'] = f
        if en: d['en'] = 1; d['tt'] = tt
        return d
    def q(l, t, s, o, e, r, c=0, f=None, en=0, tt=None):
        A.append(_d(l, t, s, o, e, r, c, f, en, tt))
    def b(s, o, e, r=None, c=0, f=None):
        d = {'par': len(A), 's': s, 'o': o, 'e': e}
        if r: d['r'] = r
        if c: d['c'] = 1
        if f: d['f'] = f
        B.append(d)
    def x(l, t, s, o, e, r, c=0, f=None, en=0, tt=None):
        X.append(_d(l, t, s, o, e, r, c, f, en, tt))
    return A, B, X, q, b, x

def partes(carpeta, g):
    """Ejecuta, en orden, los archivos tNN.py de la carpeta del módulo con las funciones q, b, x y las constantes de temas."""
    for f in sorted(os.listdir(carpeta)):
        if f.startswith('t') and f.endswith('.py'):
            exec(open(os.path.join(carpeta, f), encoding='utf-8').read(), g)

def lab(h, v): return {'k': 'lab', 'h': h, 'v': v}
def gas(v): return {'k': 'gas', 'v': v}
def vit(v): return {'k': 'vit', 'v': v}
