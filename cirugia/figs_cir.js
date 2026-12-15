/* Figuras del simulador de Cirugía Pediátrica: esquemas didácticos en SVG (no son imágenes de pacientes).
   Se insertan en la página con residentes/build.py y usan rng() de residentes/figs.js. */
function figCir(s){
  const W=400,H=360,R=rng(s.charCodeAt(1)*97+s.length*31+(+s.slice(1)||1)*7),id='cq'+s,n=(a,b)=>a+(b-a)*R(),f=v=>(+v).toFixed(1);
  const pie=t=>`<rect x="0" y="338" width="${W}" height="22" fill="#000" opacity=".72"/><text x="390" y="353" fill="#d2d2d2" font-size="11.5" font-family="Arial" text-anchor="end">${t||'Esquema didáctico'}</text>`;
  const lado=`<text x="14" y="26" fill="#fff" font-size="18" font-family="Arial" font-weight="bold">D</text>`;
  const defs=`<defs><filter id="${id}b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter><filter id="${id}c" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
   <radialGradient id="${id}g" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#7d7d7d"/><stop offset=".72" stop-color="#676767"/><stop offset="1" stop-color="#2b2b2b"/></radialGradient>
   <radialGradient id="${id}a" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#0c0c0c"/><stop offset=".8" stop-color="#101010"/><stop offset="1" stop-color="#2a2a2a"/></radialGradient>
   <linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfcfcf"/></linearGradient></defs>`;
  const svg=(c,l)=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${l}">${defs}<rect width="${W}" height="${H}" fill="#040404"/>${c}</svg>`;
  /* abdomen en proyección frontal: silueta, pulmones, costillas, columna y pelvis */
  const vert=(x,y0,y1,o)=>{let v="";for(let y=y0;y<y1;y+=21)v+=`<rect x="${x-13}" y="${y}" width="26" height="16" rx="4" fill="#d6d6d6" opacity="${o}"/><circle cx="${x-7}" cy="${y+8}" r="2.6" fill="#8d8d8d" opacity="${o}"/><circle cx="${x+7}" cy="${y+8}" r="2.6" fill="#8d8d8d" opacity="${o}"/>`;return v};
  const abd=o=>`<g filter="url(#${id}b)"><path d="M72,0 C62,70 50,120 54,190 C56,250 74,300 92,360 L308,360 C326,300 344,250 346,190 C350,120 338,70 328,0 Z" fill="url(#${id}g)"/>
   <path d="M88,0 C84,30 88,48 96,58 C126,32 168,30 194,52 L194,0 Z M312,0 C316,30 312,46 304,56 C276,32 232,30 206,52 L206,0 Z" fill="#0c0c0c"/>
   ${[0,1,2].map(i=>`<path d="M188,${12+i*22} C150,${6+i*22} 108,${18+i*22} 80,${52+i*24}" stroke="#b9b9b9" stroke-width="4" fill="none" opacity=".4"/><path d="M212,${12+i*22} C250,${6+i*22} 292,${18+i*22} 320,${52+i*24}" stroke="#b9b9b9" stroke-width="4" fill="none" opacity=".4"/>`).join("")}
   ${vert(200,0,300,o||.6)}
   <path d="M200,292 C176,286 150,270 128,272 C112,276 112,300 124,318 C138,334 160,330 172,344 M200,292 C224,286 250,270 272,272 C288,276 288,300 276,318 C262,334 240,330 228,344" stroke="#d0d0d0" stroke-width="13" fill="none" opacity=".55" stroke-linecap="round"/></g>`;
  const moteado=(x0,x1,y0,y1,k,c,a)=>{let o="";for(let i=0;i<k;i++)o+=`<circle cx="${f(n(x0,x1))}" cy="${f(n(y0,y1))}" r="${f(n(.5,1.7))}" fill="${c||'#c8c8c8'}" opacity="${n(.08,a||.4).toFixed(2)}"/>`;return o};
  const sector=c=>{const p=`M200,-70 L392,300 A420,420 0 0 1 8,300 Z`;return `<clipPath id="${id}s"><path d="${p}"/></clipPath><g clip-path="url(#${id}s)"><rect width="400" height="360" fill="#3a3a3a"/>${moteado(0,400,0,340,900,'#d5d5d5',.42)}${c}</g>`};

  if(s==='f1')return svg(abd()+`<g filter="url(#${id}b)"><path d="M214,78 C248,58 306,70 312,112 C316,158 278,186 240,176 C214,168 204,146 208,112 Z" fill="url(#${id}a)"/><path d="M146,96 C172,90 190,106 188,134 C186,160 162,172 142,160 C124,148 122,106 146,96 Z" fill="url(#${id}a)"/><path d="M186,128 C194,120 200,118 210,122" stroke="#1b1b1b" stroke-width="7" fill="none"/></g>`+lado+pie('Esquema de Rx de abdomen AP'),'Radiografía de abdomen en proyección anteroposterior');

  if(s==='f2'){ /* asas distendidas con gas lineal y en burbujas dentro de la pared */
    const asas=['M96,118 C130,96 176,108 180,134 C184,160 140,166 106,158 C84,152 78,130 96,118 Z','M212,110 C250,92 306,102 310,132 C312,160 262,164 228,156 C204,150 196,122 212,110 Z','M88,186 C124,168 186,176 190,206 C192,232 138,238 102,230 C76,222 70,196 88,186 Z','M208,178 C246,164 312,172 316,202 C318,230 258,236 222,228 C198,220 192,188 208,178 Z','M118,250 C156,236 244,236 280,252 C296,264 286,286 252,288 C210,292 160,292 128,284 C104,276 102,258 118,250 Z'];
    let o="";asas.forEach((d,i)=>{o+=`<path d="${d}" fill="#262626" stroke="#9c9c9c" stroke-width="9" opacity=".95"/><path d="${d}" fill="none" stroke="#050505" stroke-width="2.6" opacity=".95"/><path d="${d}" fill="none" stroke="#060606" stroke-width="5.4" stroke-dasharray="1.5 ${7+i}" stroke-linecap="round" opacity=".95"/>`});
    return svg(abd(.4)+`<g filter="url(#${id}b)" style="filter:blur(.5px)">${o}</g>`+lado+pie('Esquema de Rx de abdomen AP'),'Radiografía de abdomen en proyección anteroposterior')}

  if(s==='f3')return svg(abd(.5)+`<g filter="url(#${id}b)"><path d="M200,62 C268,56 318,112 322,186 C324,258 276,306 200,308 C124,306 76,258 78,186 C82,112 132,56 200,62 Z" fill="#0b0b0b" opacity=".88"/>
    <path d="M182,66 C176,104 170,134 158,168" stroke="#dcdcdc" stroke-width="3.6" fill="none" opacity=".95"/><path d="M92,150 C112,96 160,80 178,96 C186,126 170,164 142,186 C118,196 94,184 92,150 Z" fill="#6f6f6f" opacity=".85"/>
    ${['M196,190 C226,174 282,182 284,208 C284,232 236,236 208,228 C188,220 184,198 196,190 Z','M150,242 C186,228 252,232 258,256 C260,280 206,286 168,278 C140,270 136,250 150,242 Z'].map(d=>`<path d="${d}" fill="#141414" stroke="#cfcfcf" stroke-width="3.4"/>`).join("")}</g>${vert(200,62,290,.2)}`+lado+pie('Esquema de Rx de abdomen en supino'),'Radiografía de abdomen en decúbito supino');

  if(s==='f4'){ /* contraste: estómago, píloro y duodeno que desciende en espiral a la derecha de la columna */
    let esp="",y=172,x=150,w=17;for(let i=0;i<7;i++){const dx=i%2?-1:1,x2=x+dx*26;esp+=`<path d="M${f(x)},${f(y)} C${f(x+dx*4)},${f(y+10)} ${f(x2+dx*8)},${f(y+4)} ${f(x2)},${f(y+19)}" stroke="url(#${id}w)" stroke-width="${f(w)}" fill="none" stroke-linecap="round"/>`;x=x2;y+=19;w=Math.max(6,w-1.7)}
    return svg(abd(.5)+`<g filter="url(#${id}b)"><path d="M262,52 C300,48 320,84 312,122 C304,156 268,168 236,160 C216,154 200,146 190,140 L192,126 C206,130 220,130 232,122 C244,110 238,58 262,52 Z" fill="url(#${id}w)"/><path d="M190,133 C178,130 170,134 162,142 C154,150 150,160 150,172" stroke="url(#${id}w)" stroke-width="18" fill="none" stroke-linecap="round"/>${esp}</g>`+lado+pie('Esquema de serie con contraste'),'Serie esofagogastroduodenal con medio de contraste')}

  if(s==='f5'){ /* ecografía: canal pilórico longitudinal con calibradores */
    const x0=118,x1=288,yc=182;
    return svg(sector(`<g filter="url(#${id}b)"><ellipse cx="318" cy="186" rx="74" ry="62" fill="#0b0b0b"/><ellipse cx="86" cy="196" rx="40" ry="30" fill="#161616"/>
      <path d="M${x0},${yc-12} C${x0+10},${yc-50} ${x1-14},${yc-52} ${x1},${yc-14} L${x1},${yc-8} L${x0},${yc-7} Z M${x0},${yc+12} C${x0+10},${yc+50} ${x1-14},${yc+52} ${x1},${yc+14} L${x1},${yc+8} L${x0},${yc+7} Z" fill="#1d1d1d"/>
      <path d="M${x0-4},${yc-4} C170,${yc-9} 230,${yc-2} ${x1+4},${yc-5} M${x0-4},${yc+4} C170,${yc+8} 230,${yc+2} ${x1+4},${yc+5}" stroke="#f2f2f2" stroke-width="4.5" fill="none"/><path d="M${x0},${yc} L${x1},${yc}" stroke="#555" stroke-width="2"/>
      <path d="M${x0-4},${yc-16} C${x0+8},${yc-56} ${x1-12},${yc-58} ${x1+4},${yc-18} M${x0-4},${yc+16} C${x0+8},${yc+56} ${x1-12},${yc+58} ${x1+4},${yc+18}" stroke="#d8d8d8" stroke-width="2.4" fill="none"/></g>`)+
      `<g stroke="#ffd166" stroke-width="1.8" font-family="Arial" font-size="13"><path d="M203,${yc-45} L203,${yc-9}" stroke-dasharray="3 3"/><path d="M197,${yc-45} h12 M203,${yc-51} v12 M197,${yc-9} h12 M203,${yc-15} v12"/><path d="M${x0},${yc+64} L${x1},${yc+64}" stroke-dasharray="3 3"/><path d="M${x0-6},${yc+64} h12 M${x0},${yc+58} v12 M${x1-6},${yc+64} h12 M${x1},${yc+58} v12"/></g>
      <text x="214" y="${yc-50}" fill="#ffd166" font-size="13" font-family="Arial">1</text><text x="${x1+8}" y="${yc+69}" fill="#ffd166" font-size="13" font-family="Arial">2</text>
      <text x="12" y="22" fill="#ffd166" font-size="14" font-family="Arial">1  Grosor muscular  5.2 mm</text><text x="12" y="41" fill="#ffd166" font-size="14" font-family="Arial">2  Longitud del canal  19 mm</text>`+pie('Esquema de ecografía, corte longitudinal'),'Ecografía abdominal en corte longitudinal con mediciones')}

  if(s==='f6')return svg(sector(`<g filter="url(#${id}b)"><ellipse cx="200" cy="184" rx="96" ry="88" fill="#101010"/><ellipse cx="200" cy="184" rx="96" ry="88" fill="none" stroke="#cfcfcf" stroke-width="3"/><ellipse cx="201" cy="184" rx="74" ry="67" fill="#8f8f8f"/>${moteado(140,262,130,240,160,'#ffffff',.5)}<ellipse cx="201" cy="185" rx="57" ry="51" fill="#1a1a1a"/><ellipse cx="203" cy="186" rx="41" ry="36" fill="#a5a5a5"/>${moteado(170,236,158,214,90,'#ffffff',.5)}<ellipse cx="205" cy="187" rx="24" ry="20" fill="#232323"/><ellipse cx="205" cy="187" rx="9" ry="6" fill="#d9d9d9"/><ellipse cx="236" cy="160" rx="9" ry="6" fill="#161616"/></g>`)+`<text x="12" y="22" fill="#9fe8ff" font-size="13" font-family="Arial">Fosa iliaca derecha · corte transversal</text>`+pie('Esquema de ecografía'),'Ecografía abdominal en corte transversal');

  if(s==='f7'){ /* tórax AP con cuerpo extraño y recuadro lateral */
    return svg(`<g filter="url(#${id}b)"><path d="M56,350 C38,230 46,90 118,46 L282,46 C354,90 362,230 344,350 Z" fill="url(#${id}g)"/><path d="M76,286 C70,190 88,96 178,78 L178,286 Z M324,286 C330,190 312,96 222,78 L222,286 Z" fill="#0b0b0b"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M188,${76+i*27} C140,${64+i*27} 92,${80+i*27} 62,${116+i*27} M212,${76+i*27} C260,${64+i*27} 308,${80+i*27} 338,${116+i*27}" stroke="#a5a5a5" stroke-width="3" fill="none" opacity=".4"/>`).join("")}${vert(200,30,330,.4)}<path d="M186,150 C168,168 160,235 172,282 L262,282 C284,256 274,200 246,178 C232,166 222,152 214,150 Z" fill="#cfcfcf" opacity=".8"/><path d="M56,300 C80,256 160,252 198,294 L198,352 L56,352 Z M344,300 C320,256 240,252 202,294 L202,352 L344,352 Z" fill="#bdbdbd" opacity=".75"/></g>
     <circle cx="200" cy="112" r="25" fill="#fdfdfd"/><circle cx="200" cy="112" r="19.5" fill="none" stroke="#8c8c8c" stroke-width="2.6"/><circle cx="200" cy="112" r="17.5" fill="#f4f4f4"/>
     <rect x="290" y="16" width="98" height="110" rx="6" fill="#0a0a0a" stroke="#6d6d6d"/><text x="339" y="32" fill="#cfcfcf" font-size="11" font-family="Arial" text-anchor="middle">Lateral</text><path d="M331,46 h9 v7 h6 v42 h-6 v7 h-9 Z" fill="#fbfbfb"/>`+lado+pie('Esquema de Rx de tórax'),'Radiografía de tórax con proyección lateral en recuadro')}

  if(s==='f8'){ /* cistouretrografía */
    let div="";for(let i=0;i<15;i++){const a=i/15*Math.PI*2,r=62+(i%2?9:1);div+=`${i?'L':'M'}${f(196+r*1.05*Math.cos(a))},${f(128+r*.86*Math.sin(a))}`}
    return svg(`<g filter="url(#${id}b)"><rect width="400" height="360" fill="#4b4b4b"/><path d="M0,250 C60,214 120,222 150,250 L132,360 L0,360 Z M400,250 C340,214 280,222 250,250 L268,360 L400,360 Z" fill="#8a8a8a" opacity=".55"/>${vert(200,0,92,.4)}
      <path d="${div} Z" fill="url(#${id}w)" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>${[[134,92,9],[260,96,8],[128,150,8],[268,150,9],[160,70,7]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#f2f2f2"/>`).join("")}
      <path d="M176,190 C158,206 156,238 176,256 C186,264 204,264 212,254 C226,236 224,208 212,190 Z" fill="url(#${id}w)"/><path d="M194,258 C196,282 204,306 222,334" stroke="#f1f1f1" stroke-width="4.2" fill="none"/>
      <path d="M248,150 C282,158 268,112 300,104 C326,98 300,62 326,44 C340,34 344,20 340,4" stroke="#efefef" stroke-width="13" fill="none" stroke-linecap="round"/></g>`+lado+pie('Esquema de cistouretrografía miccional'),'Cistouretrografía miccional')}

  if(s==='f9'){ /* colangiorresonancia: conductos brillantes sobre fondo oscuro */
    return svg(`<rect width="400" height="360" fill="#080808"/><path d="M40,60 C120,16 290,12 346,70 C366,120 330,196 250,204 C170,212 70,200 46,150 Z" fill="#1d1d1d"/>${moteado(40,350,30,330,240,'#9a9a9a',.16)}<g filter="url(#${id}b)" stroke="#f1f1f1" fill="none" stroke-linecap="round">
      <path d="M196,168 C178,146 152,134 128,130" stroke-width="15"/><path d="M196,168 C214,144 244,128 274,122" stroke-width="14"/><path d="M136,130 C118,112 100,104 84,102 M128,132 C110,138 92,148 78,158" stroke-width="5"/><path d="M268,122 C288,106 304,98 320,94 M274,124 C294,128 310,136 322,146" stroke-width="5"/>
      <ellipse cx="112" cy="122" rx="17" ry="13" fill="#f4f4f4" stroke="none"/><ellipse cx="92" cy="152" rx="11" ry="9" fill="#ededed" stroke="none"/><ellipse cx="294" cy="112" rx="16" ry="12" fill="#f4f4f4" stroke="none"/><ellipse cx="150" cy="138" rx="13" ry="10" fill="#f4f4f4" stroke="none"/>
      <path d="M196,164 C150,186 150,262 196,280 C244,266 246,190 196,164 Z" fill="#fafafa" stroke="none"/><path d="M196,278 C198,294 206,304 218,312" stroke-width="5"/><path d="M220,312 C262,300 304,286 344,262" stroke-width="2.6"/><path d="M152,214 C132,216 118,226 112,240" stroke-width="4"/><path d="M112,238 C90,238 80,262 88,284 C96,302 118,298 122,276 C124,258 122,244 112,238 Z" fill="#e2e2e2" stroke="none"/></g>
      <path d="M212,300 C236,300 242,330 228,352 L206,352 C218,330 214,316 206,308 Z" fill="#b9b9b9" opacity=".7" filter="url(#${id}b)"/>`+lado+pie('Esquema de colangiorresonancia'),'Colangiorresonancia en proyección coronal')}

  if(s==='f10')return svg(`<g filter="url(#${id}b)"><rect width="400" height="360" fill="#565656"/><path d="M118,360 C92,300 96,250 128,226 M282,360 C308,300 304,250 272,226" stroke="#a9a9a9" stroke-width="24" fill="none" opacity=".5"/>${vert(200,0,210,.4)}
      <path d="M198,336 C194,312 206,292 202,268 C198,248 188,238 186,222" stroke="#f3f3f3" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M186,226 C180,208 170,200 160,188" stroke="#f3f3f3" stroke-width="24" fill="none" stroke-linecap="round"/>
      <path d="M166,200 C128,176 110,130 142,92 C176,56 236,66 252,104 C262,132 292,132 316,104 C338,78 336,40 322,14" stroke="url(#${id}w)" stroke-width="54" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${[[132,150],[138,108],[176,78],[226,84],[262,124],[306,108],[330,64]].map(p=>`<path d="M${p[0]-20},${p[1]+6} q20,-12 38,-4" stroke="#b9b9b9" stroke-width="3" fill="none" opacity=".7"/>`).join("")}</g><path d="M198,338 L196,360" stroke="#ddd" stroke-width="5"/>`+lado+pie('Esquema de colon por enema'),'Colon por enema con medio de contraste');

  if(s==='f11')return svg(`<g filter="url(#${id}b)"><path d="M0,330 C20,250 40,200 96,160 C130,120 168,78 226,66 C296,56 344,104 346,164 C346,206 322,226 300,240 C326,268 352,306 366,360 L0,360 Z" fill="#5c5c5c"/><path d="M230,86 C262,82 300,100 308,132" stroke="#777" stroke-width="18" fill="none" opacity=".5"/>
      ${[0,1,2,3,4,5,6,7].map(i=>{const t=i/7,x=58+t*178,y=236-Math.sin(t*1.25)*122;return `<rect x="${f(x-10)}" y="${f(y-8)}" width="20" height="14" rx="4" fill="#dadada" opacity=".85" transform="rotate(${f(-46+t*52)} ${f(x)} ${f(y)})"/>`}).join("")}
      <path d="M40,300 C88,276 116,232 156,206 C188,184 222,160 236,146 C250,136 264,148 256,164 C240,192 206,220 180,244 C150,272 120,300 84,326 Z" fill="#080808"/><path d="M112,330 C150,310 190,296 224,304" stroke="#1a1a1a" stroke-width="22" fill="none" stroke-linecap="round"/></g>
      <circle cx="322" cy="104" r="7" fill="#fff"/><path d="M260,146 L316,108" stroke="#ffd166" stroke-width="2" stroke-dasharray="5 4"/><path d="M256,140 l8,12 M312,102 l8,12" stroke="#ffd166" stroke-width="2"/><text x="286" y="152" fill="#ffd166" font-size="15" font-family="Arial">21 mm</text><text x="334" y="92" fill="#fff" font-size="12" font-family="Arial">Marca en</text><text x="334" y="106" fill="#fff" font-size="12" font-family="Arial">la piel</text>`+pie('Esquema de Rx lateral en prono'),'Radiografía lateral con el paciente en prono');
  return ''
}
/* Extiende el despachador de figuras. Todas van sobre fondo negro y a tamaño normal. */
function figLight(){return false}
function figWide(){return false}
(function(){const base=renderFig;renderFig=function(x){return x&&x.k==='cir'?figCir(x.s):base(x)}})();
