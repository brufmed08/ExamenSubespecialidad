/* Figuras del examen de Infectología Neonatal (se insertan en page.html por build.py).
   Tipos: lab (tabla de laboratorio o estudio con título), vit (monitor de signos vitales). Gasometrías: tipo gas de figs_resp.js. */
function escF(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function labInf(h,v){
  const rows=Object.entries(v||{}),H=70+rows.length*38;
  return `<svg viewBox="0 0 520 ${H}" role="img" aria-label="${escF(h||'Resultados de laboratorio')}"><rect width="520" height="${H}" fill="#fbfdfe"/>
  <rect x="14" y="14" width="492" height="${H-28}" rx="10" fill="#fff" stroke="#c9d6dd"/>
  <text x="30" y="42" font-size="15" font-family="Arial" font-weight="bold" fill="#0c2130">${escF(h||'Laboratorio')}</text>
  ${rows.map(([k,val],i)=>`<line x1="30" y1="${56+i*38}" x2="490" y2="${56+i*38}" stroke="#e8eef1"/><text x="30" y="${82+i*38}" font-size="15" font-family="Arial" fill="#1b3c52">${escF(k)}</text><text x="490" y="${82+i*38}" font-size="16" font-family="Arial" font-weight="bold" fill="#0c2130" text-anchor="end">${escF(val)}</text>`).join("")}</svg>`
}
function vitInf(v){
  const rows=Object.entries(v||{}),cols=2,rh=74,H=40+Math.ceil(rows.length/cols)*rh;
  const alarm=k=>/FC|PA|Llenado|Lactato|Diuresis/.test(k);
  return `<svg viewBox="0 0 560 ${H}" role="img" aria-label="Monitor de signos vitales"><rect width="560" height="${H}" fill="#050d14"/>
  <text x="18" y="26" font-size="13" font-family="Arial" fill="#9fe8ff">Monitor · signos vitales y perfusión</text>
  ${rows.map(([k,val],i)=>{const x=14+(i%cols)*270,y=36+Math.floor(i/cols)*rh;return `<rect x="${x}" y="${y}" width="262" height="${rh-8}" rx="8" fill="#0b1824" stroke="#16324a"/><text x="${x+12}" y="${y+22}" font-size="13" font-family="Arial" fill="#7fd8ff">${escF(k)}</text><text x="${x+12}" y="${y+54}" font-size="24" font-family="Arial" font-weight="bold" fill="${alarm(k)?'#ffb347':'#3dff8f'}">${escF(val)}</text>`}).join("")}</svg>`
}
/* Extiende el despachador de figuras. */
(function(){
  const base=renderFig,baseLight=figLight,baseWide=figWide;
  renderFig=function(f){if(!f)return "";if(f.k==="lab")return labInf(f.h,f.v);if(f.k==="vit")return vitInf(f.v);return base(f)};
  figLight=function(f){return !!f&&(f.k==="lab"||baseLight(f))};
  figWide=function(f){return baseWide(f)};
})();
