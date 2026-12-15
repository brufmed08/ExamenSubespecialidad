# Lee los archivos de reactivos (tNN_*.txt) del módulo de Cirugía Pediátrica.
# Formato de cada reactivo (se separan con una línea en blanco):
#   @<simulacro 1-6> <nivel 1-4> <CLAVE1,CLAVE2>      claves de BIB (base.py)
#   enunciado (una o varias líneas)
#   !lab Título | dato = valor | …     (opcional: figura; también !gas, !vit y !cir <nombre de FIG>)
#   + respuesta correcta
#   - distractor (tres)
#   = justificación
import os, re, glob
D = os.path.dirname(os.path.abspath(__file__))
CASO = re.compile(r'\b(RN|[Rr]eci[ée]n nacid|[Pp]rematur|[Ll]actante|[Pp]reescolar|[Ee]scolar|[Aa]dolescente|[Nn]iñ[oa]|[Ff]eto|[Nn]eonato|[Pp]aciente|[Ee]mbaraz|[Hh]erman)')
EDAD = re.compile(r'\d[\d,.]*\s*(semanas|meses|mes|años|año|días|día|horas|h|kg|g)\b')

# Esquemas de cirugia/figs_cir.js. En la página viajan con un código neutro para no dar pistas del diagnóstico.
FIG = {'doble_burbuja': 'f1', 'neumatosis': 'f2', 'neumoperitoneo': 'f3', 'sacacorchos': 'f4', 'piloro': 'f5', 'diana': 'f6', 'pila': 'f7', 'valvas': 'f8', 'coledoco': 'f9', 'transicion': 'f10', 'invertograma': 'f11'}

def figura(txt):
    k, _, r = txt.partition(' ')
    if k in ('lab', 'gas', 'vit'):
        partes = [p.strip() for p in r.split('|')]
        h = partes.pop(0) if k == 'lab' else None
        v = {}
        for p in partes:
            a, _, b = p.partition('=')
            assert b.strip(), ('dato sin valor', txt)
            v[a.strip()] = b.strip()
        f = {'k': k, 'v': v}
        if h: f['h'] = h
        return f
    if k == 'cir': return {'k': k, 's': FIG[r.strip()]}
    raise AssertionError(('figura desconocida', txt))

def leer(ruta):
    out = []
    for i, blo in enumerate(re.split(r'\n\s*\n', open(ruta, encoding='utf-8').read().strip())):
        ls = [l.rstrip() for l in blo.split('\n') if l.strip() and not l.startswith('#')]
        if not ls: continue
        don = os.path.basename(ruta) + ' · bloque %d · %s' % (i + 1, ls[1][:60] if len(ls) > 1 else ls[0])
        m = re.match(r'^@(\d) (\d) (\S+)$', ls[0]); assert m, ('encabezado', don, ls[0])
        q = {'sim': int(m[1]), 'l': int(m[2]), 'r': m[3].split(','), 's': '', 'o': [], 'e': '', 'src': don}
        mal = []
        for l in ls[1:]:
            c, t = l[0], l[1:].strip()
            if c == '!': q['f'] = figura(t)
            elif c == '+' and l[1] == ' ': assert not q['o'], ('dos correctas', don); q['o'].append(t)
            elif c == '-' and l[1] == ' ': mal.append(t)
            elif c == '=' and l[1] == ' ': q['e'] = t
            else:
                assert not q['o'], ('línea fuera de lugar', don, l); q['s'] = (q['s'] + ' ' + l.strip()).strip()
        q['o'] += mal
        assert q['sim'] in range(1, 7) and q['l'] in (1, 2, 3, 4), don
        assert len(q['o']) == 4 and len(set(q['o'])) == 4, ('opciones', don, q['o'])
        assert q['s'] and q['e'], ('incompleto', don)
        if CASO.search(q['s']) and EDAD.search(q['s']): q['c'] = 1
        out.append(q)
    return out

def archivos(): return sorted(glob.glob(os.path.join(D, 't[0-9][0-9]_*.txt')))
