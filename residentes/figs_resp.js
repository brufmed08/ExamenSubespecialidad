/* ---------- Figuras del examen de Respiratorio Neonatal (esquemas didácticos SVG) ----------
   Requiere rng() de figs.js. Tipos: rx, lus, vent, gas, apnea. */
function rxResp(s){
  const R=rng(s.length*131+7),W=400,H=360;
  const shift={ptx:-26,cdh:-34,eff:22}[s]||0;           // desplazamiento del mediastino (px, + hacia la derecha de la imagen)
  const dia={rds:268,ttn:292,mas:312,bpd:312,ptx:292,pie:282,pneumomed:288,cdh:292,eff:292,tef:290}[s]||290;
  const diaR=s==="ptx"?318:dia;                          // hemidiafragma izquierdo del paciente (derecha de la imagen)
  let ov="";                                             // opacidades sobre los pulmones
  const inLung=(x,y)=>y>70&&y<dia-8&&((x>72&&x<176)||(x>224&&x<330));
  const dots=(n,a,side)=>{let o="";for(let i=0;i<n;i++){const x=60+R()*280,y=70+R()*(dia-70);if(!inLung(x,y))continue;if(side==="L"&&x>200)continue;if(side==="R"&&x<200)continue;o+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1+R()*1.6).toFixed(1)}" fill="#cfcfcf" opacity="${a}"/>`}return o};
  const vessels=(n,w,a,side)=>{let o="";for(const sd of side||[-1,1])for(let i=0;i<n;i++){const hx=200+sd*30+shift,hy=165,an=(-65+130*R())*Math.PI/180,L=35+60*R();o+=`<path d="M${hx},${hy} q${(sd*L*.5*Math.cos(an)).toFixed(0)},${(L*.6*Math.sin(an)).toFixed(0)} ${(sd*L*Math.cos(an)).toFixed(0)},${(L*Math.sin(an)).toFixed(0)}" stroke="#d0d0d0" stroke-width="${w}" opacity="${a}" fill="none"/>`}return o};
  if(s==="rds"){ov=`<g opacity=".95"><path d="M72,80 C75,180 80,240 90,${dia} L176,${dia} L176,80 Z M224,80 L224,${dia} L318,${dia} C326,240 328,180 330,80 Z" fill="#8c8c8c" opacity=".38"/>${dots(900,.55)}</g>`;
    for(const sd of[-1,1])for(let i=0;i<5;i++){const a=(20+i*28)*Math.PI/180;ov+=`<path d="M${200+sd*24},170 l${(sd*55*Math.sin(a)).toFixed(0)},${(55*Math.cos(a)-20).toFixed(0)} l${(sd*28*Math.sin(a+.2)).toFixed(0)},${(30*Math.cos(a)).toFixed(0)}" stroke="#0c0c0c" stroke-width="3.2" fill="none" opacity=".9"/>`}}
  if(s==="ttn"){ov=vessels(16,1.8,.42)+`<path d="M78,178 C110,172 150,174 176,176" stroke="#e6e6e6" stroke-width="2.6" fill="none"/><path d="M76,${dia-4} q10,-26 22,-6" fill="#bdbdbd" opacity=".7"/><path d="M328,${dia-4} q-10,-22 -20,-4" fill="#bdbdbd" opacity=".55"/>`}
  if(s==="mas"){for(let i=0;i<46;i++){const x=70+R()*262,y=80+R()*(dia-95);if(!inLung(x,y))continue;ov+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(5+R()*13).toFixed(0)}" ry="${(4+R()*9).toFixed(0)}" fill="#cfcfcf" opacity="${(.25+R()*.35).toFixed(2)}"/>`}ov+=vessels(5,1.2,.35)}
  if(s==="pie"){ov=`<path d="M72,80 C75,180 80,240 90,${dia} L176,${dia} L176,80 Z M224,80 L224,${dia} L318,${dia} C326,240 328,180 330,80 Z" fill="#8c8c8c" opacity=".33"/>`+dots(500,.45);
    for(let i=0;i<70;i++){const x=228+R()*98,y=86+R()*(dia-100);ov+=R()<.55?`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2.5+R()*5).toFixed(1)}" fill="#050505" stroke="#a9a9a9" stroke-width=".8"/>`:`<path d="M${x.toFixed(0)},${y.toFixed(0)} l${(6+R()*12).toFixed(0)},${(R()*10-5).toFixed(0)}" stroke="#050505" stroke-width="2.4"/>`}}
  if(s==="bpd"){for(let i=0;i<60;i++){const x=70+R()*262,y=80+R()*(dia-95);if(!inLung(x,y))continue;ov+=`<path d="M${x.toFixed(0)},${y.toFixed(0)} l${(R()*34-17).toFixed(0)},${(R()*30-15).toFixed(0)}" stroke="#d5d5d5" stroke-width="${(1.5+R()*2.5).toFixed(1)}" opacity=".6"/>`}
    for(let i=0;i<26;i++){const x=72+R()*258,y=90+R()*(dia-110);if(!inLung(x,y))continue;ov+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3+R()*7).toFixed(1)}" fill="#030303" stroke="#bdbdbd" stroke-width="1.2"/>`}}
  if(s==="ptx"){ov=vessels(10,1.6,.45,[-1])+`<path d="M232,140 C252,130 262,160 258,200 C254,226 240,232 230,226 Z" fill="#9a9a9a" opacity=".75" stroke="#e0e0e0" stroke-width="1.4"/>`}
  if(s==="cdh"){ov=vessels(6,1.4,.4,[-1]);for(let i=0;i<20;i++){const x=232+R()*90,y=95+R()*(dia-110);ov+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(9+R()*9).toFixed(0)}" fill="#0a0a0a" stroke="#c6c6c6" stroke-width="2.2"/>`}}
  if(s==="eff"){ov=vessels(10,1.6,.45,[1])+`<path d="M66,${dia} L66,150 C80,118 110,120 150,140 C168,150 178,170 182,${dia} Z" fill="#d2d2d2" opacity=".93"/>`}
  if(s==="ttn"||s==="tef"||s==="pneumomed")ov+=s==="ttn"?"":vessels(11,1.7,.45);
  let ribs="";for(let i=0;i<9;i++){const y=74+i*27;if(y>Math.max(dia,diaR)+6)break;ribs+=`<path d="M${188+shift*.3},${y} C140,${y-12} 92,${y+4} 62,${y+40}" stroke="#a5a5a5" stroke-width="3" fill="none" opacity=".45"/><path d="M${212+shift*.3},${y} C260,${y-12} 308,${y+4} 338,${y+40}" stroke="#a5a5a5" stroke-width="3" fill="none" opacity=".45"/>`}
  const hx=shift;
  const heart=s==="cdh"?`M${172+hx},150 C${140+hx},170 ${132+hx},240 ${150+hx},${dia-4} L${226+hx},${dia-4} C${238+hx},250 ${232+hx},190 ${212+hx},158 Z`
    :`M${186+hx},150 C${168+hx},168 ${160+hx},235 ${172+hx},${dia-4} L${262+hx},${dia-4} C${284+hx},${dia-30} ${274+hx},200 ${246+hx},178 C${232+hx},166 ${222+hx},152 ${214+hx},150 Z`;
  let extra="";
  if(s==="pneumomed")extra=`<path d="M${206},150 L${270},96 L${262},150 Z" fill="#e3e3e3" stroke="#050505" stroke-width="5" paint-order="stroke"/><path d="M${194},150 L${136},104 L${144},150 Z" fill="#e3e3e3" stroke="#050505" stroke-width="5" paint-order="stroke"/>`;
  if(s==="tef")extra=`<path d="M200,6 L200,52 C200,60 210,62 214,70 C220,82 206,92 196,86 C186,80 192,66 204,66 C216,66 214,82 202,82" stroke="#fff" stroke-width="3.2" fill="none"/><ellipse cx="200" cy="72" rx="14" ry="18" fill="#060606" opacity=".7"/><ellipse cx="282" cy="${diaR+24}" rx="34" ry="16" fill="#050505"/>`;
  else if(s!=="cdh")extra+=`<ellipse cx="282" cy="${diaR+26}" rx="26" ry="12" fill="#060606" opacity=".85"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Esquema de radiografía de tórax"><defs><filter id="rb${s}"><feGaussianBlur stdDeviation="1.3"/></filter><radialGradient id="rg${s}" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#3b3b3b"/><stop offset="1" stop-color="#171717"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="#040404"/>
  <g filter="url(#rb${s})"><path d="M56,350 C38,230 46,90 118,46 L282,46 C354,90 362,230 344,350 Z" fill="url(#rg${s})"/>
  <path d="M72,${dia} C66,190 84,92 178,74 L178,${dia} Z" fill="#090909"/><path d="M328,${diaR} C334,190 316,92 222,74 L222,${diaR} Z" fill="${s==="ptx"?"#000":"#090909"}"/>
  ${ov}${ribs}
  <rect x="${192+shift*.35}" y="30" width="16" height="320" fill="#8e8e8e" opacity=".55"/>
  <path d="${heart}" fill="#d9d9d9" opacity=".9"/>
  <path d="M56,${dia+14} C80,${dia-30} 160,${dia-34} 198,${dia+8} L198,352 L56,352 Z M344,${diaR+14} C320,${diaR-30} 240,${diaR-34} 202,${dia+8} L202,352 L344,352 Z" fill="#c4c4c4" opacity=".85"/>
  ${extra}</g>
  <text x="14" y="26" fill="#fff" font-size="18" font-family="Arial" font-weight="bold">D</text><text x="386" y="352" fill="#8a8a8a" font-size="11" font-family="Arial" text-anchor="end">Esquema didáctico de Rx AP (no es imagen de paciente)</text></svg>`
}

function lusResp(s){
  const R=rng(s.length*53+3),W=400,H=300;
  const pleura=72;let body="",lab="";
  const ribs=`<path d="M30,52 q30,-14 60,0" stroke="#e8e8e8" stroke-width="5" fill="none"/><rect x="30" y="54" width="60" height="246" fill="#000"/><path d="M310,52 q30,-14 60,0" stroke="#e8e8e8" stroke-width="5" fill="none"/><rect x="310" y="54" width="60" height="246" fill="#000"/>`;
  const speckle=(x0,x1,y0,y1,n,a)=>{let o="";for(let i=0;i<n;i++)o+=`<circle cx="${(x0+R()*(x1-x0)).toFixed(0)}" cy="${(y0+R()*(y1-y0)).toFixed(0)}" r="${(.6+R()*1.4).toFixed(1)}" fill="#bbb" opacity="${(.12+R()*.3).toFixed(2)}"/>`;return o};
  const aLines=(x0,x1)=>[144,216,288].map((y,i)=>`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#d8d8d8" stroke-width="${3-i*.6}" opacity="${.75-i*.2}"/>`).join("");
  const bLines=(x0,x1,n,w)=>{let o="";for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n+(R()*6-3);o+=`<rect x="${(x-w/2).toFixed(0)}" y="${pleura}" width="${w}" height="${H-pleura}" fill="url(#bl${s})" opacity="${(.55+R()*.35).toFixed(2)}"/>`}return o};
  const defs=`<defs><linearGradient id="bl${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f2f2"/><stop offset="1" stop-color="#9a9a9a"/></linearGradient></defs>`;
  const skin=`<rect width="${W}" height="48" fill="#3a3a3a"/>${speckle(0,W,0,48,120,.4)}`;
  if(s==="white"){body=speckle(0,W,pleura,H,240,.4)+bLines(92,308,16,16)+`<path d="M92,${pleura} ${Array.from({length:22},(_,i)=>`L${92+i*10},${pleura+(i%2?4:-3)+R()*4}`).join(" ")}" stroke="#fff" stroke-width="5" fill="none"/>`;
    lab="Pulmón blanco · líneas B coalescentes, pleura irregular"}
  if(s==="dlp"){body=speckle(0,W,pleura,H,200,.35)+aLines(92,198)+bLines(206,308,9,13)+`<line x1="92" y1="${pleura}" x2="308" y2="${pleura}" stroke="#fff" stroke-width="3.5"/><line x1="202" y1="${pleura+6}" x2="202" y2="${H}" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="6 5"/>`
    +`<text x="145" y="${H-30}" fill="#9fe8ff" font-size="12" font-family="Arial" text-anchor="middle">← zona superior</text><text x="255" y="${H-30}" fill="#9fe8ff" font-size="12" font-family="Arial" text-anchor="middle">zona inferior →</text>`;
    lab="Corte longitudinal en el límite entre ambas zonas"}
  if(s==="barcode"){
    const half=`${skin.replace(/width="400"/,'width="200"')}<g>${speckle(0,200,pleura,H,90,.25)}</g><line x1="0" y1="${pleura}" x2="200" y2="${pleura}" stroke="#fff" stroke-width="3.5"/>${[144,216,288].map((y,i)=>`<line x1="0" y1="${y}" x2="200" y2="${y}" stroke="#d8d8d8" stroke-width="${3-i*.6}" opacity="${.75-i*.2}"/>`).join("")}`;
    let mm="";for(let y=4;y<H;y+=4+Math.floor(R()*4))mm+=`<line x1="210" y1="${y}" x2="${W}" y2="${y}" stroke="${y<pleura-4?"#7a7a7a":y<pleura+4?"#fff":"#9a9a9a"}" stroke-width="${y>pleura-4&&y<pleura+4?3:1+R()*1.4}" opacity="${(.45+R()*.45).toFixed(2)}"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ecografía pulmonar modo B y modo M"><rect width="${W}" height="${H}" fill="#000"/>${half}<rect x="204" y="0" width="2" height="${H}" fill="#444"/>${mm}
    <line x1="100" y1="0" x2="100" y2="${H}" stroke="#ffd166" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="8" y="16" fill="#ccc" font-size="12" font-family="Arial">Modo B · sin deslizamiento pleural</text><text x="214" y="16" fill="#ccc" font-size="12" font-family="Arial">Modo M en la línea punteada</text><text x="8" y="${H-8}" fill="#888" font-size="11" font-family="Arial">Esquema didáctico</text></svg>`}
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ecografía pulmonar">${defs}<rect width="${W}" height="${H}" fill="#000"/>${skin}${body}${ribs}
  <text x="8" y="16" fill="#ddd" font-size="12" font-family="Arial">Sonda lineal · ${lab}</text><text x="8" y="${H-8}" fill="#888" font-size="11" font-family="Arial">Esquema didáctico</text></svg>`
}

function ventResp(s){
  if(s==="overdist"){
    const W=420,H=320,ox=60,oy=270,sx=11,sy=1.9;
    let ins="",exp="";
    for(let p=0;p<=28;p+=.5){const v=p<4?p*2:p<20?8+(p-4)*6.5:112+(p-20)*1.1;ins+=(p?"L":"M")+(ox+p*sx).toFixed(1)+","+(oy-v*sy).toFixed(1)}
    for(let p=28;p>=0;p-=.5){const v=p>22?121-(28-p)*.6:p>6?117-(22-p)*4.1:Math.max(0,51-(6-p)*8.5);exp+="L"+(ox+p*sx).toFixed(1)+","+(oy-v*sy).toFixed(1)}
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Curva presión-volumen"><rect width="${W}" height="${H}" fill="#06140d"/>
    <line x1="${ox}" y1="${oy}" x2="${ox+330}" y2="${oy}" stroke="#4d6" stroke-width="1"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="20" stroke="#4d6" stroke-width="1"/>
    ${[0,10,20,30].map(p=>`<text x="${ox+p*sx}" y="${oy+16}" fill="#9fe8c0" font-size="11" font-family="Arial" text-anchor="middle">${p}</text>`).join("")}
    <text x="${ox+165}" y="${oy+34}" fill="#9fe8c0" font-size="12" font-family="Arial" text-anchor="middle">Presión (cmH₂O)</text><text x="16" y="150" fill="#9fe8c0" font-size="12" font-family="Arial" transform="rotate(-90 16 150)" text-anchor="middle">Volumen (mL)</text>
    <path d="${ins}${exp}Z" fill="rgba(61,255,143,.12)" stroke="#3dff8f" stroke-width="2.4"/>
    <circle cx="${ox+25*sx}" cy="${oy-118*sy}" r="22" fill="none" stroke="#ffd166" stroke-dasharray="4 3"/>
    <text x="14" y="18" fill="#3dff8f" font-size="13" font-family="Arial">Lazo presión-volumen · ventilación limitada por presión</text></svg>`}
  const W=640,H=330,pxs=110,dur=12,cyc=s==="trap"?1:1.2,ti=s==="trap"?.5:.35;
  const ch=[{n:"Presión",u:"cmH₂O",y:70,sc:1.6,c:"#ffd166"},{n:"Flujo",u:"L/min",y:175,sc:5.2,c:"#3dff8f"},{n:"Volumen",u:"mL",y:300,sc:3.4,c:"#7fd8ff"}];
  const P=t=>{const p=t%cyc;return p<ti?(p<.04?6+22*p/.04:28):6};
  const F=t=>{const p=t%cyc;if(p<ti)return p<.05?7*p/.05:7*Math.exp(-(p-.05)/(s==="trap"?.25:.06));const q=p-ti;return s==="trap"?-8*Math.exp(-q/.32):-(s==="leak"?5:7.5)*Math.exp(-q/.07)};
  const V=t=>{const p=t%cyc;if(p<ti){const v=s==="leak"?20:22;return v*(1-Math.exp(-p/(s==="trap"?.2:.07)))}const q=p-ti,top=s==="leak"?20:22*(1-Math.exp(-ti/.2));if(s==="leak")return 8+12*Math.exp(-q/.07);return s==="trap"?6+(top-6)*Math.exp(-q/.3):top*Math.exp(-q/.07)};
  let paths="";
  for(const [k,c] of ch.entries()){const f=[P,F,V][k];let d="";for(let t=0;t<=dur;t+=.008){const x=t*pxs,y=c.y-f(t)*c.sc;d+=(t?"L":"M")+x.toFixed(1)+","+y.toFixed(1)}paths+=`<path d="${d}" fill="none" stroke="${c.c}" stroke-width="2"/>`}
  const base=ch.map(c=>`<line x1="0" y1="${c.y}" x2="${W}" y2="${c.y}" stroke="#2b4" stroke-width=".6" stroke-dasharray="3 5"/>`).join("");
  const labels=ch.map(c=>`<rect x="0" y="${c.y-60}" width="108" height="20" fill="#06140d"/><text x="8" y="${c.y-45}" fill="${c.c}" font-size="13" font-family="Arial">${c.n} (${c.u})</text>`).join("");
  const nums=s==="leak"?`<rect x="430" y="4" width="206" height="44" rx="6" fill="#0d2a1b"/><text x="440" y="22" fill="#fff" font-size="13" font-family="Arial">VTi 6.0 mL/kg · VTe 3.5 mL/kg</text><text x="440" y="40" fill="#ff8a7a" font-size="13" font-family="Arial" font-weight="bold">Fuga 42 %</text>`
    :`<rect x="470" y="4" width="166" height="44" rx="6" fill="#0d2a1b"/><text x="480" y="22" fill="#fff" font-size="13" font-family="Arial">FR 60 · Ti 0.50 s</text><text x="480" y="40" fill="#fff" font-size="13" font-family="Arial">PIP 28 · PEEP 6</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="anim" role="img" aria-label="Video de curvas del ventilador"><rect width="${W}" height="${H}" fill="#06140d"/>${base}
  <g><animateTransform attributeName="transform" type="translate" values="0 0;${-pxs*cyc*4} 0" dur="${cyc*4}s" repeatCount="indefinite"/>${paths}</g>${labels}${nums}</svg>`
}

function gasResp(v){
  const rows=Object.entries(v);
  return `<svg viewBox="0 0 420 ${70+rows.length*38}" role="img" aria-label="Gasometría arterial"><rect width="420" height="${70+rows.length*38}" fill="#fbfdfe"/>
  <rect x="14" y="14" width="392" height="${42+rows.length*38}" rx="10" fill="#fff" stroke="#c9d6dd"/>
  <text x="30" y="42" font-size="15" font-family="Arial" font-weight="bold" fill="#0c2130">Gasometría arterial</text><text x="390" y="42" font-size="12" font-family="Arial" fill="#5d7688" text-anchor="end">37 °C</text>
  ${rows.map(([k,val],i)=>`<line x1="30" y1="${56+i*38}" x2="390" y2="${56+i*38}" stroke="#e8eef1"/><text x="30" y="${82+i*38}" font-size="16" font-family="Arial" fill="#1b3c52">${k}</text><text x="390" y="${82+i*38}" font-size="18" font-family="Arial" font-weight="bold" fill="#0c2130" text-anchor="end">${val}</text>`).join("")}</svg>`
}

function apneaResp(){
  const W=800,H=270,pxs=34,dur=48;
  const hr=t=>t<14?150:t<20?150-(t-14)*9:t<30?95-(t-20)*2.7:t<34?68+(t-30)*20:150;
  let ecg="",resp="",pl="",beat=0;
  const beats=[];for(let t=.2;t<dur;){beats.push(t);t+=60/hr(t)}
  for(let t=0;t<=dur;t+=.01){const x=t*pxs;let v=0;for(const b of beats){if(Math.abs(t-b)<.06)v+=Math.exp(-((t-b)**2)/(2*.008**2))*1}ecg+=(t?"L":"M")+x.toFixed(1)+","+(60-v*28).toFixed(1);
    const apnea=t>8&&t<30.5;resp+=(t?"L":"M")+x.toFixed(1)+","+(145-(apnea?0:Math.sin(2*Math.PI*t/1.1)*16)).toFixed(1);
    const amp=t<22?1:t<32?.55:1;let pv=0;for(const b of beats){const d=t-b;if(d>=0&&d<.45)pv=Math.max(pv,Math.sin(Math.PI*d/.45)*amp)}pl+=(t?"L":"M")+x.toFixed(1)+","+(235-pv*24).toFixed(1)}
  return `<svg viewBox="0 0 ${W} ${H}" class="anim" role="img" aria-label="Video del monitor: apnea con bradicardia y desaturación"><rect width="${W}" height="${H}" fill="#050d14"/>
  <g><animateTransform attributeName="transform" type="translate" values="0 0;${-(dur*pxs-620)} 0" dur="14s" repeatCount="indefinite"/>
  <path d="${ecg}" fill="none" stroke="#3dff8f" stroke-width="1.8"/><path d="${resp}" fill="none" stroke="#ffd166" stroke-width="2"/><path d="${pl}" fill="none" stroke="#7fd8ff" stroke-width="2"/>
  <line x1="${8*pxs}" y1="110" x2="${8*pxs}" y2="180" stroke="#ff8a7a" stroke-dasharray="4 4"/><line x1="${30.5*pxs}" y1="110" x2="${30.5*pxs}" y2="180" stroke="#ff8a7a" stroke-dasharray="4 4"/>
  <text x="${19*pxs}" y="118" fill="#ff8a7a" font-size="14" font-family="Arial" text-anchor="middle">22 s sin respiración</text><text x="${33*pxs}" y="196" fill="#9fe8ff" font-size="13" font-family="Arial">estimulación táctil</text></g>
  <rect x="620" y="0" width="180" height="${H}" fill="#0b1824"/>
  <text x="632" y="30" fill="#3dff8f" font-size="13" font-family="Arial">FC (lpm)</text><text x="632" y="72" fill="#ff5a4a" font-size="38" font-family="Arial" font-weight="bold">68</text>
  <text x="632" y="118" fill="#ffd166" font-size="13" font-family="Arial">Resp · impedancia</text><text x="632" y="154" fill="#ff5a4a" font-size="22" font-family="Arial" font-weight="bold">APNEA 22 s</text>
  <text x="632" y="204" fill="#7fd8ff" font-size="13" font-family="Arial">SpO₂ (%)</text><text x="632" y="246" fill="#ff5a4a" font-size="38" font-family="Arial" font-weight="bold">78</text>
  <text x="8" y="18" fill="#3dff8f" font-size="12" font-family="Arial">II</text><text x="8" y="104" fill="#ffd166" font-size="12" font-family="Arial">Resp</text><text x="8" y="200" fill="#7fd8ff" font-size="12" font-family="Arial">Pleth</text></svg>`
}

/* Extiende el despachador de figuras del examen de cardiología. */
(function(){
  const base=renderFig,baseVid=isVideo;
  renderFig=function(f){if(!f)return "";if(f.k==="rx")return rxResp(f.s);if(f.k==="lus")return lusResp(f.s);if(f.k==="vent")return ventResp(f.s);if(f.k==="gas")return gasResp(f.v);if(f.k==="apnea")return apneaResp();return base(f)};
  isVideo=function(f){return !!f&&((f.k==="vent"&&f.s!=="overdist")||f.k==="apnea"||baseVid(f))};
})();
function figLight(f){return !!f&&(f.k==="ecg"||f.k==="sat"||f.k==="gas")}
function figWide(f){return !!f&&(f.k==="ecg"||f.k==="mon"||f.k==="vent"&&f.s!=="overdist"||f.k==="apnea")}
