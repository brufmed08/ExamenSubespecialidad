# Arma residentes/index.html (página pública) a partir de page.html + figs.js + figs_resp.js + figs_inf.js (generadores de figuras).
# La clave del examen vive solo en bank.mjs, que no se publica.
import os
d=os.path.dirname(os.path.abspath(__file__))
r=lambda p:open(os.path.join(d,p),encoding='utf-8').read()
open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(r('page.html').replace('/*__FIGS__*/',r('figs.js')).replace('/*__FIGS_RESP__*/',r('figs_resp.js')).replace('/*__FIGS_INF__*/',r('figs_inf.js')))
print('residentes/index.html OK')
