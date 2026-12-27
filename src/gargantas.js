// Gargantas de la tribuna: arma los gritos y el murmullo a partir de cuentas, sin grabaciones.
// Lo usan dos lados: el hilo aparte (hilo-gargantas.js) y, si el celular no lo permite, el juego mismo (main.js).
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=l=>l[Math.random()*l.length|0];
export const HZ=24000,azar=(a,b)=>a+Math.random()*(b-a);
const FO={a:[830,1300,2650,3600],e:[580,1850,2650,3600],i:[360,2200,2900,3700],o:[560,930,2550,3400],u:[370,760,2400,3300],n:[270,1250,2300,3300],l:[380,1080,2500,3400],b:[230,900,2200,3300],g:[930,1420,2700,3700],h:[820,1250,2600,3600]};
const GA={a:[1,.9,.62,.4],e:[1,.9,.75,.45],i:[.9,.65,.6,.4],o:[1,.85,.42,.26],u:[1,.5,.17,.1],n:[.55,.14,.08,.04],l:[.6,.3,.12,.08],b:[.12,.04,.01,.01],g:[1,.95,.5,.3],h:[1,.9,.42,.25]};
// una persona gritando: k son las letras con su segundo, tono la curva de la voz
function persona(L,R,o){
 const N=L.length,n0=o.t*HZ|0,n=o.d*HZ|0,y1=[0,0,0,0],y2=[0,0,0,0],c1=[0,0,0,0],c2=[0,0,0,0],g=[0,0,0,0],pi=azar(.15,.85),gl=Math.cos(pi*1.57)*o.g,gr=Math.sin(pi*1.57)*o.g,fi=azar(0,6),vi=azar(4.6,6.4),ga=o.ga||azar(.93,1.09),ro=o.ro??azar(.05,.4);let ph=Math.random(),w=0,par=1,jit=1,j=0,am=0;
 for(let i=0;i<n;i++){
  if(i%48==0){const t=i/HZ;while(j<o.k.length-2&&t>o.k[j+1][0])j++;const A=o.k[j],B=o.k[j+1]||A,q=clamp((t-A[0])/(B[0]-A[0]||1),0,1);
   for(let f=0;f<4;f++){const hz=Math.min(11000,(FO[A[1]][f]*(1-q)+FO[B[1]][f]*q)*ga),r=Math.exp(-Math.PI*[95,110,170,240][f]/HZ),te=2*Math.PI*hz/HZ;c1[f]=2*r*Math.cos(te);c2[f]=r*r;g[f]=(1-r)*2*Math.sin(te)*(GA[A[1]][f]*(1-q)+GA[B[1]][f]*q)*(f%2?-1:1)}
   w=o.f*o.tono(t/o.d)*(1+.011*Math.sin(t*vi*6.28+fi))/HZ;am=Math.min(1,t/(o.up||.05))*Math.min(1,(o.d-t)/(o.dn||.3))}
  ph+=w*jit;if(ph>1){ph-=1;par=-par;jit=1+azar(-.018,.018)}
  const x=((1-2*ph)*(par>0?1:1-ro)+azar(-.09,.09))*am;let s=0;
  for(let f=0;f<4;f++){const y=g[f]*x+c1[f]*y1[f]-c2[f]*y2[f];y2[f]=y1[f];y1[f]=y;s+=y}
  const p=(n0+i)%N;L[p]+=s*gl;R[p]+=s*gr}}
const TONO={gol:q=>q<.08?.72+q*3.6:1.01-.1*q*q-(q>.85?(q-.85)*1.4:0),bien:q=>q<.12?.8+q*2.2:1.06-.2*q,uh:q=>q<.16?.92+q*1.1:1.1-.62*(q-.16),eh:q=>1.08-.3*q,habla:q=>1.1-.25*q,rug:q=>q<.12?.8+q*2:1.04-.16*q};
// ---------- Voces: cada texto se convierte en sílabas y una garganta generada las dice ----------
// tr: [segundos, vocal o letra de FO, volumen, acento, soplido, tono del soplido]
const CIF=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'];
function silabas(x){
 x=x.toLowerCase().replace(/\d/g,d=>CIF[d]+' ').replace(/qu/g,'k').replace(/gu(?=[eiéí])/g,'g').replace(/ch/g,'C').replace(/ll|y(?=[aeiouáéíóú])/g,'Y').replace(/y/g,'i').replace(/rr/g,'R').replace(/c(?=[eiéí])/g,'s').replace(/g(?=[eiéí])/g,'j').replace(/[cq]/g,'k').replace(/z/g,'s').replace(/v/g,'b').replace(/ñ/g,'n').replace(/h/g,'').replace(/ü/g,'u');
 const fr=[];let tr=[],V='aeiouáéíóú',SI='aeiouaeiou';
 const cierra=(p,fin)=>{if(tr.length){for(let i=tr.length-1;i>=0;i--)if(tr[i][6]){tr[i][0]*=fin?1.75:1.35;break}fr.push({tr,p,fin})}tr=[]};
 for(const w of x.match(/[a-zA-Záéíóú]+|[.,;:!?…]+/g)||[]){
  if(/[.,;:!?…]/.test(w[0])){cierra(w.includes('…')?.5:/[.!?]/.test(w)?.3:.16,w.includes('?')?'?':w.includes('!')?'!':/[.…]/.test(w)?'.':'');continue}
  const vs=[...w].map((c,i)=>V.includes(c)?i:-1).filter(i=>i>=0),ti=vs.find(i=>'áéíóú'.includes(w[i])),ac=ti!==undefined?ti:vs.length<2?(w.length>3?vs[0]:-1):vs[vs.length-(/[aeiouns]$/.test(w)?2:1)];
  [...w].forEach((c,i)=>{const v=V.indexOf(c),k=V.includes(w[i+1]);
   if(v>=0){const a=i==ac;tr.push([(a?.118:.074)*azar(.88,1.14),SI[v],a?1:.74,a?1:0,0,0,1])}
   else if('mn'.includes(c))tr.push([.056,'n',.62,0,0,0]);else if(c=='l')tr.push([.05,'l',.66,0,0,0]);
   else if(c=='r')tr.push([.026,'l',.3,0,.02,1500]);else if(c=='R')tr.push([.024,'l',.6,0,0,0],[.02,'l',.16,0,0,0],[.026,'l',.6,0,0,0],[.02,'l',.16,0,0,0]);
   else if('bdgw'.includes(c))tr.push([.042,'b',.5,0,0,0]);else if('ptk'.includes(c))tr.push([.042,'b',0,0,0,0],[.014,'e',.1,0,.42,c=='t'?3600:c=='k'?1900:900]);
   else if(c=='s')tr.push(k||i==w.length-1?[.075,'e',0,0,.3,5600]:[.05,'e',.1,0,.12,1900]);
   else if(c=='Y')tr.push([.078,'i',.12,0,.36,2900]);else if(c=='C')tr.push([.034,'b',0,0,0,0],[.06,'i',0,0,.42,3300]);
   else if(c=='f')tr.push([.065,'u',0,0,.17,4300]);else if(c=='j')tr.push([.066,'a',0,0,.26,1650]);else tr.push([.05,'b',.4,0,0,0])})}
 cierra(.05,'.');return fr}
// v: tono, garganta (más chica, más aguda), aire, ritmo, cuánto canta. Devuelve la frase dicha
function decir(x,v){
 const fr=silabas(x),ri=v.ri||1;let T=.03;for(const q of fr)T+=q.tr.reduce((s,a)=>s+a[0],0)/ri+q.p;
 const N=T*HZ|0,O=new Float32Array(N+HZ*.1|0),F=[500,1400,2500,3500],G=[0,0,0,0],y1=[0,0,0,0],y2=[0,0,0,0],c1=[0,0,0,0],c2=[0,0,0,0],g=[0,0,0,0],ai=v.ai??.1,ca=v.ca??1;
 let n=.03*HZ|0,ph=0,jit=1,shi=1,am=0,so=0,fh=3000,f0=v.f,n1=0,n2=0,der=0,ds=0,e1=0,e2=0;
 for(const q of fr){const tot=q.tr.reduce((s,a)=>s+a[0],0);let ido=0;const sube=azar(.96,1.05);
  for(const a of[...q.tr,[q.p*ri,'',0,0,0,0]]){const m=a[0]/ri*HZ|0,pa=!a[1],sor=a[5];
   for(let i=0;i<m&&n<O.length;i++,n++){
    if(i%24==0){const z=Math.min(1,(ido+a[0]*i/m)/tot),k=.13;if(!pa)for(let f=0;f<4;f++){F[f]+=(FO[a[1]][f]*v.ga-F[f])*k;G[f]+=(GA[a[1]][f]-G[f])*k}
     ds+=(azar(-1,1)-ds)*.02;der+=(ds-der)*.05;
     let c=1.1-.2*z+(a[3]?.13*Math.sin(3.14*Math.min(1,i/m*1.1)):0);if(q.fin=='?')c+=z>.68?(z-.68)*1.5:-.03;if(q.fin=='!')c+=.16*(1-z);if(q.fin==='')c+=z>.75?(z-.75)*.5:0;
     f0+=(v.f*sube*(1+(c-1)*ca+der*.55)-f0)*.09;
     for(let f=0;f<4;f++){const hz=Math.min(10500,F[f]),r=Math.exp(-Math.PI*[80,105,165,240][f]/HZ);c1[f]=2*r*Math.cos(6.28318*hz/HZ);c2[f]=r*r;g[f]=(1-r)*2*Math.sin(6.28318*hz/HZ)*G[f]*(f%2?-1:1)}
     if(sor)fh=sor}
    am+=((pa?0:a[2])-am)*.006;so+=((pa?0:a[4])-so)*.012;
    ph+=f0*jit/HZ;if(ph>=1){ph-=1;jit=1+azar(-.012,.012);shi=1+azar(-.07,.07)}
    const u=ph/.62,ru=Math.random()*2-1,p=u<1?(2*u-3*u*u)*1.5:0,x=(p*shi+ru*ai*(u<1?1:.35))*am;let s=0;
    for(let f=0;f<4;f++){const y=g[f]*x+c1[f]*y1[f]-c2[f]*y2[f];y2[f]=y1[f];y1[f]=y;s+=y}
    // el soplido de la s, la j y la sh
    if(so>.002){const w=6.28318*fh/HZ,r=.82,y=ru*so*.42+2*r*Math.cos(w)*n1-r*r*n2;n2=n1;n1=y;s+=y*.34}
    O[n]=s}
   ido+=pa?0:a[0]}}
 return O.subarray(0,Math.min(n+HZ*.05|0,O.length))}
const chamuyo=()=>{let s='';for(let i=0,n=azar(2,7)|0;i<n;i++){for(let j=0,m=azar(1,4)|0;j<m;j++)s+=pick(['l','m','n','t','d','k','p','r','s','b','g','','j','ll'])+pick(['a','e','o','a','e','i','u']);s+=pick(['','','n','s','r'])+' '}return s+pick(['.',',','?','.','!'])};
// guarda, ecualiza y camas los pone quien llama: no son iguales en el hilo aparte y en el juego
export async function preparar({guarda,ecualiza,camas}){
 const pausa=()=>new Promise(r=>setTimeout(r,0)),grito=()=>Math.random()<.25?azar(330,450):azar(185,305);
 const masa=async(n,seg,cant,f,nivel=.24)=>{const L=new Float32Array(seg*HZ|0),R=new Float32Array(L.length);for(let i=0;i<cant;i++){persona(L,R,f(i));await pausa()}guarda(n,L,R,nivel)};
 await masa('uh',2,20,()=>{const d=azar(1.1,1.7);return{t:azar(0,.16),d,f:grito()*.95,g:azar(.6,1),k:[[0,'u'],[d*.6,'u'],[d,'o']],tono:TONO.uh,up:.07,dn:.5}});
 await masa('gol',3,26,i=>{const d=azar(1.5,2.6),t=i<18?azar(0,.14):azar(.2,.4);return{t,d:Math.min(d,2.95-t),f:grito()*1.08,g:azar(.6,1),k:[[0,'b'],[.045,'u'],[.12,'o'],[d-.32,'o'],[d-.16,'l'],[d,'l']],tono:TONO.gol,up:.035,dn:.22}});
 await masa('bien',2.3,22,()=>{const d=azar(1.3,1.95);return{t:azar(0,.13),d,f:grito(),g:azar(.6,1),k:[[0,'b'],[.05,'i'],[.17,'i'],[.28,'e'],[d-.42,'e'],[d-.24,'n'],[d,'n']],tono:TONO.bien,up:.035,dn:.2}});
 // el rugido: ciento diez personas gritando a la vez. Explota en medio segundo y se sostiene
 await masa('rugido',7,110,i=>{const t=i<62?azar(0,.42)**1.3:i<92?azar(.5,2.2):azar(2,3.8),d=Math.min(6.9-t,i<62?azar(1.6,3.8):azar(1.2,2.8)),v=()=>'ghgoaeg'[Math.random()*7|0];return{t,d,f:Math.random()<.4?azar(380,620):azar(210,390),g:azar(.45,1)*(i<62?1:i<92?.75:.42),k:[[0,v()],[d*.3,v()],[d*.7,v()],[d,'h']],tono:TONO.rug,up:.09,dn:d*.45,ro:azar(.2,.6)}});await ecualiza('rugido');
 await masa('eh',.9,16,()=>({t:azar(0,.07),d:azar(.4,.75),f:grito(),g:azar(.6,1),k:[[0,'e'],[.8,'e']],tono:TONO.eh,up:.025,dn:.2}));

 // el murmullo: 85 personas charlando frases distintas, repartidas tres veces por la tribuna, y el aire de la cancha. Da la vuelta sin corte
 {const N=13*HZ,A=[new Float32Array(N),new Float32Array(N)],L=new Float32Array(N),R=new Float32Array(N);
  for(let i=0;i<85;i++){let n=azar(0,13)*HZ|0,le=0;const mu=Math.random()<.35,v={f:mu?azar(175,250):azar(92,165),ga:mu?azar(1.08,1.2):azar(.9,1.06),ai:azar(.12,.4),ri:azar(.85,1.2),ca:azar(.8,1.7)},g=azar(.55,1),pl=azar(.15,.85);
   while(le<N){const b=decir(chamuyo(),v),e=g*azar(.6,1);for(let j=0;j<b.length&&le+j<N;j++){const k=(n+j)%N;A[0][k]+=b[j]*e*(1-pl);A[1][k]+=b[j]*e*pl}const q=b.length+azar(.1,1.5)*HZ|0;n+=q;le+=q;await pausa()}}
  let e=0;for(let i=0;i<N;i++)e+=A[0][i]**2;e=Math.sqrt(e/N);let r1=0,r2=0;
  for(let i=0;i<N;i++){const a=(i+N*.37|0)%N,b=(i+N*.71|0)%N;r1+=(azar(-1,1)-r1)*.3;r2+=(azar(-1,1)-r2)*.3;L[i]=A[0][i]+A[1][a]*.9+A[0][b]*.8+r1*e*4;R[i]=A[1][i]+A[0][a]*.9+A[1][b]*.8+r2*e*4}
  guarda('charla',L,R,.2);await ecualiza('charla')}
 // silbidos con los dedos: suben, se sostienen y caen, cada uno por su lado
 {const N=7*HZ,L=new Float32Array(N),R=new Float32Array(N);for(let i=0;i<34;i++){let t=azar(0,1.6);const b=azar(2850,3600),p=azar(.1,.9);while(t<7){const d=azar(.7,2),dos=Math.random()<.28,a=azar(.4,1),n=d*HZ|0,n0=t*HZ|0,vi=azar(5,9);let ph=0;for(let j=0;j<n;j++){const q=j/n,s=j/HZ,f=b*(dos?(q<.42?.8+q*.6:1.22-(q-.42)*.75):q<.18?.68+q*1.8:1.004-(q>.7?(q-.7)*1.1:0))*(1+.008*Math.sin(s*vi*6.28));ph+=f/HZ;const e=Math.min(1,s/.03)*Math.min(1,(d-s)/.09)*(dos?1-.85*Math.exp(-(((q-.42)/.04)**2)):1)*a,x=(Math.sin(ph*6.2832)+.16*Math.sin(ph*12.566)+azar(-.07,.07))*e,k=(n0+j)%N;L[k]+=x*(1-p);R[k]+=x*p}t+=d+azar(.15,1.4)}await pausa()}guarda('silba',L,R,.2)}
 {const N=2.4*HZ|0,L=new Float32Array(N),R=new Float32Array(N);for(let i=0;i<520;i++){const t=Math.random()**1.25*2.3,n0=t*HZ|0,a=azar(.3,1)*(1-t/2.6),p=Math.random(),w=azar(900,2100)*6.283/HZ;let y1=0,y2=0;for(let j=0;j<700&&n0+j<N;j++){const y=azar(-1,1)*Math.exp(-j/85)*a+1.86*Math.cos(w)*y1-.865*y2;y2=y1;y1=y;L[n0+j]+=y*(1-p);R[n0+j]+=y*p}}guarda('palmas',L,R,.13)}
 camas()}
