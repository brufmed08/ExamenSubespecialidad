function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const G=(t,m,s,a)=>a*Math.exp(-((t-m)*(t-m))/(2*s*s));

/* ---------- ECG ---------- */
function ecgSpec(type){
  const P=[],R=[];let ex=null,dur=4;
  const r=(t,o)=>R.push(Object.assign({t,w:1,qt:.26,tA:.3,tSd:.04},o||{}));
  if(type==="normal"){for(let t=.12;t<dur;t+=.41){P.push({t});r(t+.1)}}
  if(type==="svt"){for(let t=.08;t<dur;t+=.214)r(t,{qt:.2,tA:.18,tSd:.025})}
  if(type==="flutter"){ex=t=>-.32*((t/.136)%1)+.16;for(let t=.1;t<dur;t+=.272)r(t,{qt:.2,tA:.08})}
  if(type==="wpw"){for(let t=.1;t<dur;t+=.43){P.push({t});r(t+.068,{d:1,w:1.6,tA:.2})}}
  if(type==="chb"){for(let t=.05;t<dur;t+=.43)P.push({t});for(let t=.5;t<dur;t+=1.25)r(t,{w:1.7,qt:.38,tA:.35,tSd:.05})}
  if(type==="lqt"){let i=0;for(let t=.05;t<dur;t+=.333,i++){P.push({t});if(i%2===0)r(t+.12,{qt:.42,tA:.3,tSd:.055})}}
  if(type==="hyperk"){for(let t=.1;t<dur;t+=.46){P.push({t,a:.05});r(t+.11,{w:2.2,qt:.3,tA:.85,tSd:.022})}}
  if(type==="vt"){for(let t=.1;t<dur;t+=.27)r(t,{w:3.2,qt:.3,tA:-.55,tSd:.05});for(let t=.25;t<dur;t+=.4)P.push({t,a:.12})}
  if(type==="pac"){for(let t=.1;t<dur;t+=.8){P.push({t});r(t+.1);P.push({t:t+.37,a:.12,s:.011})}}
  if(type==="mon"){dur=12;for(let t=.08;t<4.4;t+=.214)r(t,{qt:.2,tA:.18,tSd:.025});P.push({t:5.6});for(let t=6.4;t<dur;t+=.43){P.push({t});r(t+.075,{d:1,w:1.5,tA:.22})}}
  return{P,R,ex,dur}
}
function ecgV(sp,t){
  let v=sp.ex?sp.ex(t):0;
  for(const p of sp.P)if(Math.abs(t-p.t)<.08)v+=G(t,p.t,p.s||.014,p.a==null?.15:p.a);
  for(const b of sp.R){
    if(t<b.t-.15||t>b.t+b.qt+.1)continue;const w=b.w;
    if(b.d)v+=G(t,b.t-.032,.02,.5);
    v+=G(t,b.t-.018*w,.006*w,-.12)+G(t,b.t,.008*w,w>2.5?1.0:1.3)+G(t,b.t+.021*w,.008*w,w>2.5?-.6:-.35);
    const tp=b.t-.03+b.qt-2.2*b.tSd;v+=G(t,tp,b.tSd,b.tA);
  }
  return v
}
function ecgPathD(sp,pxs,y0,mv){
  let d="";for(let t=0;t<=sp.dur;t+=.002){const x=t*pxs,y=y0-ecgV(sp,t)*mv;d+=(t?"L":"M")+x.toFixed(1)+","+y.toFixed(1)}
  return d
}
function figECG(type,label){
  const W=800,H=210,sp=ecgSpec(type);
  let g="";for(let x=0;x<=W;x+=8)g+=`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${x%40?"#f4cfc9":"#e39b92"}" stroke-width="${x%40?.5:1}"/>`;
  for(let y=0;y<=H;y+=8)g+=`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${y%40?"#f4cfc9":"#e39b92"}" stroke-width="${y%40?.5:1}"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="ecg" role="img" aria-label="Trazo electrocardiográfico ${label||""}"><rect width="${W}" height="${H}" fill="#fff7f5"/>${g}<path d="${ecgPathD(sp,200,130,80)}" fill="none" stroke="#1b1b1b" stroke-width="1.7" stroke-linejoin="round"/><rect x="6" y="6" width="190" height="22" fill="#fff7f5" opacity=".85"/><text x="12" y="22" font-size="14" font-family="Arial" fill="#333">DII · 25 mm/s · 10 mm/mV</text></svg>`
}
function figMonitor(){
  const sp=ecgSpec("mon"),pxs=200,W=800,H=230;
  const d=ecgPathD(sp,pxs,140,75);
  return `<svg viewBox="0 0 ${W} ${H}" class="anim" role="img" aria-label="Video del monitor: taquicardia, adenosina, pausa y ritmo sinusal"><rect width="${W}" height="${H}" fill="#06140d"/>
  <g stroke="#0f2f1f" stroke-width="1">${Array.from({length:21},(_,i)=>`<line x1="${i*40}" y1="0" x2="${i*40}" y2="${H}"/>`).join("")}${Array.from({length:6},(_,i)=>`<line x1="0" y1="${i*40+20}" x2="${W}" y2="${i*40+20}"/>`).join("")}</g>
  <g><animateTransform attributeName="transform" type="translate" values="0 0;-1600 0" dur="8s" repeatCount="indefinite"/>
  <path d="${d}" fill="none" stroke="#3dff8f" stroke-width="2"/>
  <line x1="${4.3*pxs}" y1="30" x2="${4.3*pxs}" y2="215" stroke="#ffd166" stroke-dasharray="5 5"/><text x="${4.3*pxs+8}" y="48" fill="#ffd166" font-size="16" font-family="Arial">Adenosina 0.1 mg/kg IV rápida</text>
  <text x="${6.6*pxs}" y="48" fill="#9fe8ff" font-size="16" font-family="Arial">Después de la conversión</text></g>
  <rect x="0" y="0" width="170" height="30" fill="#06140d"/><text x="12" y="21" fill="#3dff8f" font-size="15" font-family="Arial">II · monitor UCIN</text></svg>`
}

/* ---------- ECO (esquemas) ---------- */
function sector(inner,label,seed){
  const R=rng(seed||7);let sp="";for(let i=0;i<260;i++){const a=(-40+80*R())*Math.PI/180,r=20+260*R();sp+=`<circle cx="${(200+r*Math.sin(a)).toFixed(1)}" cy="${(10+r*Math.cos(a)).toFixed(1)}" r="${(.6+R()*1.6).toFixed(1)}" fill="#bbb" opacity="${(.15+R()*.35).toFixed(2)}"/>`}
  const id="c"+(seed||7);
  return `<svg viewBox="0 0 400 300" class="anim" role="img" aria-label="${label}"><rect width="400" height="300" fill="#000"/><defs><clipPath id="${id}"><path d="M200,10 L20,224 A280,280 0 0 0 380,224 Z"/></clipPath></defs><g clip-path="url(#${id})"><path d="M200,10 L20,224 A280,280 0 0 0 380,224 Z" fill="#141414"/>${sp}${inner}</g><text x="10" y="20" fill="#ccc" font-size="12" font-family="Arial">${label}</text><text x="10" y="290" fill="#888" font-size="11" font-family="Arial">Esquema didáctico animado</text></svg>`
}
const LB=(x,y,t,a)=>`<text x="${x}" y="${y}" fill="#fff" font-size="13" font-family="Arial" font-weight="bold" text-anchor="${a||"middle"}" stroke="#000" stroke-width="3" paint-order="stroke">${t}</text>`;
const beat=(attr,a,b)=>`<animate attributeName="${attr}" values="${a};${b};${a}" dur="0.6s" repeatCount="indefinite"/>`;
function figEcho(s){
  if(s==="hlhs")return sector(`<path d="M80,230 C70,120 130,50 200,45 C270,50 320,120 318,230 Z" fill="#8a8a8a" opacity=".85"/>
   <ellipse cx="165" cy="135" rx="62" ry="78" fill="#050505">${beat("rx",62,52)}</ellipse>
   <ellipse cx="262" cy="160" rx="11" ry="24" fill="#050505">${beat("ry",24,20)}</ellipse>
   <ellipse cx="158" cy="250" rx="52" ry="34" fill="#050505"/><ellipse cx="258" cy="246" rx="24" ry="18" fill="#050505"/>
   ${LB(165,140,"VD")}${LB(262,120,"VI")}${LB(158,256,"AD")}${LB(258,252,"AI")}`,"Apical 4 cámaras",11);
  if(s==="avsd")return sector(`<path d="M70,240 C65,120 130,50 200,45 C270,50 335,120 330,240 Z" fill="#8a8a8a" opacity=".85"/>
   <ellipse cx="150" cy="140" rx="52" ry="72" fill="#050505">${beat("rx",52,44)}</ellipse><ellipse cx="250" cy="140" rx="52" ry="72" fill="#050505">${beat("rx",52,44)}</ellipse>
   <rect x="160" y="190" width="80" height="70" fill="#050505"/>
   <ellipse cx="150" cy="248" rx="50" ry="34" fill="#050505"/><ellipse cx="250" cy="248" rx="50" ry="34" fill="#050505"/>
   <rect x="196" y="80" width="8" height="112" fill="#8a8a8a"/><rect x="196" y="252" width="8" height="45" fill="#8a8a8a"/>
   <line x1="112" y1="202" x2="288" y2="202" stroke="#ddd" stroke-width="4"><animate attributeName="y2" values="202;222;202" dur="0.6s" repeatCount="indefinite"/><animate attributeName="y1" values="202;222;202" dur="0.6s" repeatCount="indefinite"/></line>
   ${LB(150,130,"VD")}${LB(250,130,"VI")}${LB(150,272,"AD")}${LB(250,272,"AI")}${LB(200,236,"defecto")}`,"Apical 4 cámaras",23);
  if(s==="tga")return sector(`<path d="M40,260 C80,120 300,110 360,260 Z" fill="#8a8a8a" opacity=".8"/>
   <path d="M120,200 L150,90 L190,90 L165,205 Z" fill="#050505"/><path d="M200,210 L215,95 L255,95 L245,212 Z" fill="#050505"/>
   <ellipse cx="140" cy="235" rx="60" ry="28" fill="#050505">${beat("ry",28,22)}</ellipse><ellipse cx="250" cy="240" rx="60" ry="28" fill="#050505">${beat("ry",28,22)}</ellipse>
   <path d="M215,95 L200,60 M255,95 L275,58" stroke="#050505" stroke-width="16"/>
   ${LB(108,150,"Ao","middle")}${LB(108,168,"(anterior)","middle")}${LB(300,150,"AP","middle")}${LB(300,168,"(posterior)","middle")}${LB(140,242,"VD")}${LB(250,247,"VI")}`,"Eje largo: grandes arterias en paralelo",31);
  if(s==="pdarl"){
    return `<svg viewBox="0 0 400 300" class="anim" role="img" aria-label="Doppler color ductal"><rect width="400" height="300" fill="#000"/>
    <path d="M200,10 L20,224 A280,280 0 0 0 380,224 Z" fill="#151515"/>
    <path d="M60,120 C110,90 170,92 205,110" stroke="#777" stroke-width="44" fill="none"/>
    <path d="M300,60 C305,130 300,200 296,285" stroke="#777" stroke-width="40" fill="none"/>
    <path d="M200,112 C235,125 262,140 292,150" stroke="#777" stroke-width="22" fill="none"/>
    <path d="M60,120 C110,90 170,92 205,110" stroke="#0a0a0a" stroke-width="34" fill="none"/>
    <path d="M300,60 C305,130 300,200 296,285" stroke="#0a0a0a" stroke-width="30" fill="none"/>
    <path d="M196,111 C235,125 262,140 296,150" stroke="#0a0a0a" stroke-width="13" fill="none"/>
    <path d="M196,111 C235,125 262,140 296,150" stroke="#1f6bff" stroke-width="11" fill="none" stroke-dasharray="9 7"><animate attributeName="stroke-dashoffset" values="32;0" dur="0.5s" repeatCount="indefinite"/></path>
    <path d="M298,150 C300,190 298,230 296,280" stroke="#3aa0ff" stroke-width="16" fill="none" stroke-dasharray="12 10" opacity=".8"><animate attributeName="stroke-dashoffset" values="44;0" dur="0.5s" repeatCount="indefinite"/></path>
    ${LB(110,85,"Arteria pulmonar")}${LB(250,108,"Ductus")}${LB(345,248,"Ao desc.","middle")}
    <rect x="372" y="40" width="12" height="60" fill="url(#cb)"/><defs><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd23a"/><stop offset=".45" stop-color="#d22"/><stop offset=".55" stop-color="#1f6bff"/><stop offset="1" stop-color="#7fe7ff"/></linearGradient></defs>
    <text x="10" y="20" fill="#ccc" font-size="12" font-family="Arial">Vista ductal (supraesternal alta) · Doppler color</text><text x="10" y="290" fill="#888" font-size="11" font-family="Arial">Esquema didáctico animado</text></svg>`
  }
}

/* ---------- Doppler espectral ---------- */
function figDop(s){
  const W=400,H=260,cfg={
   tr:{base:36,ppm:42,max:5,dir:1,cyc:.4,f:p=>p<.19?4*Math.pow(Math.sin(Math.PI*p/.19),.55):0,title:"CW · insuficiencia tricuspídea",note:"Vmáx 4.0 m/s"},
   pda:{base:220,ppm:72,max:2.5,dir:-1,cyc:.35,f:p=>p<.1?.3+1.5*Math.sin(Math.PI/2*p/.1):.3+1.5*Math.exp(-(p-.1)/.05),title:"PW · ductus arterioso",note:"Pico 1.8 m/s · fin diástole 0.3 m/s"},
   coarc:{base:220,ppm:150,max:1.25,dir:-1,cyc:.4,f:p=>p<.2?.32+.4*Math.sin(Math.PI/2*p/.2):.32+.4*Math.exp(-(p-.2)/.12),title:"PW · aorta abdominal",note:"Ascenso lento, flujo diastólico continuo"}
  }[s];
  const pxs=250;let up="",lo="";const pts=[];
  for(let x=0;x<=W;x+=2){const t=x/pxs,p=(t%cfg.cyc),v=cfg.f(p);pts.push([x,cfg.base+cfg.dir*v*cfg.ppm])}
  const d="M0,"+cfg.base+" "+pts.map(p=>"L"+p[0]+","+p[1].toFixed(1)).join(" ")+" L"+W+","+cfg.base+" Z";
  let ticks="";for(let v=(cfg.max>3?1:.5);v<=cfg.max;v+=(cfg.max>3?1:.5)){const y=cfg.base+cfg.dir*v*cfg.ppm;ticks+=`<line x1="${W-14}" y1="${y}" x2="${W}" y2="${y}" stroke="#888"/><text x="${W-18}" y="${y+4}" fill="#aaa" font-size="11" font-family="Arial" text-anchor="end">${cfg.dir>0?"−":""}${v}</text>`}
  const id="dc"+s;
  return `<svg viewBox="0 0 ${W} ${H}" class="anim" role="img" aria-label="Doppler espectral: ${cfg.title}"><rect width="${W}" height="${H}" fill="#000"/>
  <defs><linearGradient id="g${id}" x1="0" y1="${cfg.dir>0?0:1}" x2="0" y2="${cfg.dir>0?1:0}"><stop offset="0" stop-color="#666"/><stop offset="1" stop-color="#f2f2f2"/></linearGradient><clipPath id="${id}"><rect x="0" y="0" width="${W}" height="${H}"><animate attributeName="width" values="0;${W}" dur="1.6s" repeatCount="indefinite"/></rect></clipPath></defs>
  <line x1="0" y1="${cfg.base}" x2="${W}" y2="${cfg.base}" stroke="#4aa3ff"/>${ticks}
  <g clip-path="url(#${id})"><path d="${d}" fill="url(#g${id})" opacity=".92"/></g>
  <text x="10" y="${cfg.dir>0?H-28:20}" fill="#ccc" font-size="12" font-family="Arial">${cfg.title}</text><text x="10" y="${cfg.dir>0?H-12:36}" fill="#ffd166" font-size="13" font-family="Arial">${cfg.note}</text><text x="${W-4}" y="${cfg.dir>0?28:14}" fill="#aaa" font-size="11" font-family="Arial" text-anchor="end">m/s</text></svg>`
}

/* ---------- Rx de tórax (esquemas) ---------- */
function figCXR(s){
  const R=rng(s.length*97);
  const heart={
   boot:"M186,60 L186,150 C166,165 160,240 172,280 L262,283 C292,280 302,255 292,232 C281,212 256,214 241,200 C229,186 226,160 216,150 L216,60 Z",
   egg:"M191,80 L191,160 C150,175 146,272 190,286 C252,302 304,272 304,226 C304,180 252,160 212,160 L212,80 Z",
   snowman:"M148,92 C146,58 254,58 252,92 C256,124 246,150 234,160 C292,176 306,262 260,285 L180,285 C148,270 144,200 168,162 C154,150 146,122 148,92 Z",
   box:"M180,70 L180,118 C108,128 92,250 118,292 L302,294 C328,250 314,128 222,118 L222,70 Z",
   obstr:"M188,70 L188,166 C172,180 172,250 182,276 L246,278 C268,265 268,215 250,190 C240,176 228,169 214,166 L214,70 Z"
  }[s];
  const vasc={boot:"olig",box:"olig",egg:"pleth",snowman:"pleth",obstr:"ret"}[s];
  let lines="";
  const n=vasc==="pleth"?16:vasc==="olig"?6:10;
  for(const side of[-1,1])for(let i=0;i<n;i++){const hx=200+side*28,hy=160,a=(-70+140*R())*Math.PI/180,L=40+70*R();lines+=`<path d="M${hx},${hy} q${(side*L*.5*Math.cos(a)).toFixed(0)},${(L*.6*Math.sin(a)).toFixed(0)} ${(side*L*Math.cos(a)).toFixed(0)},${(L*Math.sin(a)).toFixed(0)}" stroke="#cfcfcf" stroke-width="${vasc==="pleth"?2.4:1}" opacity="${vasc==="olig"?.22:.45}" fill="none"/>`}
  let ret="";if(vasc==="ret")for(let i=0;i<220;i++){const x=70+R()*260,y=70+R()*210;if(Math.abs(x-200)<38)continue;ret+=`<path d="M${x.toFixed(0)},${y.toFixed(0)} l${(R()*14-7).toFixed(0)},${(R()*14-7).toFixed(0)}" stroke="#d8d8d8" stroke-width="1.2" opacity=".45"/>`}
  let ribs="";for(let i=0;i<7;i++){const y=75+i*30;ribs+=`<path d="M190,${y} C140,${y-12} 90,${y+4} 62,${y+40}" stroke="#9a9a9a" stroke-width="3" fill="none" opacity=".45"/><path d="M210,${y} C260,${y-12} 310,${y+4} 338,${y+40}" stroke="#9a9a9a" stroke-width="3" fill="none" opacity=".45"/>`}
  return `<svg viewBox="0 0 400 360" role="img" aria-label="Esquema de radiografía de tórax"><defs><filter id="bl${s}"><feGaussianBlur stdDeviation="1.6"/></filter><radialGradient id="th${s}" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#3a3a3a"/><stop offset="1" stop-color="#151515"/></radialGradient></defs>
  <rect width="400" height="360" fill="#050505"/>
  <g filter="url(#bl${s})"><path d="M60,330 C40,220 50,90 120,50 L280,50 C350,90 360,220 340,330 Z" fill="url(#th${s})"/>
  <path d="M75,300 C70,180 95,90 180,70 L180,300 C140,285 100,290 75,300 Z" fill="#080808"/><path d="M325,300 C330,180 305,90 220,70 L220,300 C260,285 300,290 325,300 Z" fill="#080808"/>
  ${vasc==="ret"?`<rect x="70" y="70" width="260" height="230" fill="#9a9a9a" opacity=".16"/>`:""}${lines}${ret}${ribs}
  <rect x="192" y="40" width="16" height="300" fill="#8d8d8d" opacity=".55"/>
  <path d="${heart}" fill="#dadada" opacity=".9"/>
  <path d="M60,302 C110,268 160,280 198,300 C240,280 290,268 340,302 L340,340 L60,340 Z" fill="#c9c9c9" opacity=".85"/>
  <path d="M110,58 C140,52 170,58 192,62 M290,58 C260,52 230,58 208,62" stroke="#bbb" stroke-width="5" fill="none"/></g>
  <text x="14" y="26" fill="#fff" font-size="18" font-family="Arial" font-weight="bold">D</text><text x="386" y="350" fill="#888" font-size="11" font-family="Arial" text-anchor="end">Esquema didáctico de Rx AP (no es imagen de paciente)</text></svg>`
}

/* ---------- Oximetría pre/posductal ---------- */
function figSat(pre,post){
  const card=(x,y,t,v,c)=>`<rect x="${x}" y="${y}" width="170" height="62" rx="10" fill="#fff" stroke="${c}" stroke-width="2"/><text x="${x+12}" y="${y+22}" font-size="13" font-family="Arial" fill="#333">${t}</text><text x="${x+12}" y="${y+50}" font-size="26" font-family="Arial" font-weight="bold" fill="${c}">SpO₂ ${v} %</text>`;
  return `<svg viewBox="0 0 520 300" role="img" aria-label="Saturación preductal ${pre} y posductal ${post}"><rect width="520" height="300" fill="#f3f8fd"/>
  <g fill="#f6d7c3" stroke="#c99b80" stroke-width="2"><circle cx="260" cy="70" r="40"/><rect x="215" y="108" width="90" height="105" rx="40"/>
  <path d="M222,130 L160,175 L150,165" fill="none" stroke-width="16" stroke-linecap="round"/><path d="M298,130 L360,175 L370,165" fill="none" stroke-width="16" stroke-linecap="round"/>
  <path d="M238,205 L215,262 L196,272" fill="none" stroke-width="18" stroke-linecap="round"/><path d="M282,205 L305,262 L324,272" fill="none" stroke-width="18" stroke-linecap="round"/></g>
  <circle cx="152" cy="168" r="9" fill="#d33"/><circle cx="322" cy="272" r="9" fill="#d33"/>
  <path d="M143,168 L110,120" stroke="#447DC0" stroke-width="2"/><path d="M331,272 L360,250" stroke="#E0784F" stroke-width="2"/>
  ${card(14,56,"Mano derecha (preductal)",pre,"#2f69b0")}${card(338,214,"Pie (posductal)",post,"#c4552c")}
  <text x="260" y="292" font-size="11" font-family="Arial" fill="#666" text-anchor="middle">Esquema didáctico</text></svg>`
}

function renderFig(f){
  if(!f)return "";
  if(f.k==="ecg")return figECG(f.s);
  if(f.k==="mon")return figMonitor();
  if(f.k==="echo")return figEcho(f.s);
  if(f.k==="dop")return figDop(f.s);
  if(f.k==="cxr")return figCXR(f.s);
  if(f.k==="sat")return figSat(f.pre,f.post);
  return ""
}
const isVideo=f=>!!f&&(f.k==="mon"||f.k==="echo"||(f.k==="dop"&&!!f.a));

