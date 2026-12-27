import{HZ,azar,preparar}from'./gargantas.js';
import{VOCES}from'./voces.js';

// ---------- Clubes (categorías de la temporada 2027) ----------
// nombre, camiseta, detalle, short, medias, dibujo
// dibujo: 0 lisa, 1 bastones, 2 aros, 3 banda cruzada, 4 mitades, 6 franja al pecho, 9 V
const W0='#fff',K='#1b1b1f',CE='#79bfe8',AZ='#16387f',RO='#d6162a',VE='#0f7d3d',AM='#ffd21f';
const T=[
// Primera División
['Argentinos',RO,W0,RO,RO,0],['Atl. Tucumán',CE,W0,CE,W0,1],['Banfield',VE,W0,W0,VE,1],['Barracas Central',RO,W0,RO,RO,1],['Belgrano','#5fb4e6',K,K,'#5fb4e6',0],
['Boca Juniors',AZ,AM,AZ,AZ,6],['Central Córdoba',K,W0,K,K,1],['Defensa y Justicia',AM,VE,VE,AM,0],['Dep. Madryn',AM,K,K,AM,1],['Dep. Riestra',K,W0,K,K,0],
['Estudiantes (LP)',RO,W0,K,W0,1],['Gimnasia (LP)',W0,'#17264f',W0,W0,6],['Gimnasia (Mza)',W0,K,K,W0,1],['Godoy Cruz','#1f4fae',W0,'#1f4fae','#1f4fae',1],['Huracán',W0,RO,W0,W0,0],
['Independiente','#d90f1f',W0,'#d90f1f','#d90f1f',0],['Ind. Rivadavia','#173f9e',W0,W0,'#173f9e',0],['Instituto',RO,W0,W0,RO,1],['Lanús','#7a1630',W0,'#7a1630','#7a1630',0],["Newell's",RO,K,K,K,4],
['Platense',W0,'#6b3f22','#6b3f22',W0,6],['Racing Club',CE,W0,'#17264f',CE,1],['River Plate',W0,RO,K,W0,3],['Rosario Central','#1a3f94',AM,'#1a3f94',AM,1],['San Lorenzo','#1a2f73','#c41a2c','#1a2f73','#1a2f73',1],
['Sarmiento (J)',VE,W0,W0,VE,0],['Talleres (Cba)','#17264f',W0,'#17264f','#17264f',1],['Tigre','#1d4a9e',RO,'#1d4a9e','#1d4a9e',6],['Unión',RO,W0,'#17264f',W0,1],['Vélez Sarsfield',W0,'#1d4a9e',W0,W0,9],
// Primera Nacional
['Aldosivi',AM,VE,VE,AM,1],['All Boys',W0,K,K,W0,0],['Almagro','#1f58b5',W0,K,'#1f58b5',1],['Almirante Brown',AM,K,K,AM,1],['Arsenal',CE,RO,CE,CE,3],
['Atlanta',AM,'#1f3f94','#1f3f94',AM,1],['Atl. Rafaela','#f7eccb',CE,CE,'#f7eccb',0],['Chacarita',RO,K,K,K,1],['Colón',RO,K,K,K,4],['Def. de Belgrano',RO,K,K,RO,1],
['Dep. Morón',W0,RO,RO,W0,0],['Estudiantes (RC)','#6db9e6',W0,W0,'#6db9e6',0],['Ferro',VE,W0,W0,VE,0],['Gimnasia (Jujuy)',CE,W0,W0,CE,1],['Los Andes',RO,W0,W0,RO,1],
['Quilmes',W0,'#17264f','#17264f',W0,0],['Racing (Cba)',CE,W0,K,W0,1],['San Martín (T)',RO,W0,W0,RO,1],['San Martín (SJ)',VE,K,K,VE,1],['Temperley','#5fb4e6',W0,'#5fb4e6','#5fb4e6',0],
// Primera B
['Arg. de Merlo',CE,W0,K,CE,1],['Arg. de Quilmes',CE,W0,W0,CE,1],['Berazategui','#ff7d1a',K,K,'#ff7d1a',0],['Brown (Adrogué)','#1d4a9e',RO,'#1d4a9e','#1d4a9e',0],['Comunicaciones',AM,K,K,AM,1],
['Dep. Armenio',RO,'#1d4a9e','#1d4a9e','#ff8a1f',0],['Dep. Laferrere',VE,W0,W0,VE,0],['Dep. Merlo','#1d4a9e',W0,W0,'#1d4a9e',1],['Dock Sud',AM,'#1d4a9e','#1d4a9e',AM,0],['Flandria',AM,W0,W0,AM,0],
['Nueva Chicago',VE,K,K,VE,1],['San Miguel',VE,W0,W0,VE,0],['Talleres (RE)',RO,W0,K,RO,1],['Villa Dálmine','#6a2c91',W0,'#6a2c91','#6a2c91',0]
].map(([n,a,b,s,m,p])=>({n,a,b,s,m,p}));
const CAT=['Primera División','Primera Nacional','Primera B'],CATS0=[[0,30],[30,50],[50,64]].map(([a,b])=>T.slice(a,b).map((_,i)=>a+i));
const id=n=>T.findIndex(t=>t.n==n);
const CLAS=[['River Plate','Boca Juniors'],['Racing Club','Independiente'],['San Lorenzo','Huracán'],['Estudiantes (LP)','Gimnasia (LP)'],['Rosario Central',"Newell's"],['Talleres (Cba)','Belgrano'],['Unión','Colón'],['Banfield','Lanús'],['Tigre','Platense'],['Godoy Cruz','Ind. Rivadavia'],['Gimnasia (Mza)','Ind. Rivadavia'],['Atl. Tucumán','San Martín (T)'],['Chacarita','Atlanta'],['Temperley','Los Andes'],['Quilmes','Arg. de Quilmes'],['All Boys','Nueva Chicago'],['Dep. Morón','Almirante Brown'],['Instituto','Racing (Cba)'],['Dep. Merlo','Arg. de Merlo'],['Vélez Sarsfield','Ferro'],['Argentinos','Platense']].map(p=>p.map(id));
const rivals=t=>CLAS.filter(p=>p.includes(t)).map(p=>p[0]==t?p[1]:p[0]);
const BIG=['River Plate','Boca Juniors','Racing Club','Independiente','San Lorenzo'].map(id);
const CUP=['32avos de final','16avos de final','Octavos de final','Cuartos de final','Semifinal','Final'];

// ---------- Dificultad, del nivel 0 al 4 ----------
const TUNE={
  arrow:[330,360,390,420,450],     // velocidad de la flecha (px/s)
  commit:[.62,.56,.5,.45,.4],      // cuántas veces el arquero rival se cree el amague
  gkSpeed:[380,400,415,430,445],   // velocidad de su estirada
  lead:[.4,.36,.33,.3,.27],         // cuánto antes del remate aparece el marcador rojo
  react:[.27,.25,.23,.21,.19],     // reflejos del arquero rival si no compra el amague
  mySpeed:560, run:.88, flight:.46, rise:520
};
const $=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

let S={me:22,car:null,cup:null,match:null,fame:[],mute:false};
try{Object.assign(S,JSON.parse(localStorage.getItem('doce1')||'{}'))}catch{}
const save=()=>{try{localStorage.setItem('doce1',JSON.stringify(S.match?.red?{...S,match:S.match.guardada||null}:S))}catch{}};

const AC=(()=>{const mix=(a,b,t)=>a+(b-a)*t,PI=Math.PI,NO='#0f1638';let X,S=1,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- dibujo: sombra plana a la izquierda y filo de luz a la derecha
const D=s=>new Path2D(s),corr=(p,x,y)=>{const q=new Path2D();q.rect(-900,-900,1800,1800);q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return q};
function f(p,col,sh=1,luz=1){X.fillStyle=col;X.fill(p);if(!sh)return;X.save();X.clip(p);X.fillStyle='#101a4461';X.fill(corr(p,5*sh,-2*sh),'evenodd');if(luz){X.fillStyle='#ffe9bd80';X.fill(corr(p,-1.7*sh,.9*sh),'evenodd')}X.restore()}
const dentro=(p,g)=>{X.save();X.clip(p);g();X.restore()};
const el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
function tubo(x0,y0,cx,cy,x2,y2,w0,w2,wm=(w0+w2)/2){const I=[],Q=[],n=16;let a0,a;for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x2,y=u*u*y0+2*u*t*cy+t*t*y2,dx=u*(cx-x0)+t*(x2-cx),dy=u*(cy-y0)+t*(y2-cy);a=Math.atan2(dy,dx);if(!i)a0=a;const w=u*u*w0+2*u*t*wm+t*t*w2;I.push([x+Math.sin(a)*w,y-Math.cos(a)*w]);Q.push([x-Math.sin(a)*w,y+Math.cos(a)*w])}
 const p=new Path2D();I.forEach(q=>p.lineTo(...q));p.arc(x2,y2,w2,a-PI/2,a+PI/2);Q.reverse().forEach(q=>p.lineTo(...q));p.arc(x0,y0,w0,a0+PI/2,a0+PI*1.5);p.closePath();return p}
const raya=(d,col,w)=>{X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.stroke(D(d))};
const pon=(p,x,y,a,s,v=1)=>{const q=new Path2D(),m=new DOMMatrix().translate(x,y).rotate(a*180/PI).scale(s,s*v);q.addPath(p,m);return q};
function mano(x,y,a,s,pose,piel,v=1){const h=(p,k=.5)=>f(pon(p,x,y,a,s,v),piel,k*s);
 if(pose=='puno'){h(tubo(2,-3,8,-12,15,-8,3.6,3.4));const p=D('M-2-8Q8-12 17-8Q20 0 17 8Q8 12-2 8Z');h(p,.8);for(const i of[-3.6,.6,4.8]){const q=new Path2D();q.moveTo(10,i);q.lineTo(17,i);X.strokeStyle='#5c2c2266';X.lineWidth=1.1*s;X.stroke(pon(q,x,y,a,s,v))}return}
 if(pose=='dedo'){h(tubo(10,-5,20,-6,31,-7,3.4,2.7));h(tubo(4,-5,5,-14,13,-13,3.4,3));h(D('M-3-7Q6-10 14-7Q17 0 14 8Q6 11-3 7Z'),.8);return}
 for(let i=0;i<4;i++)h(tubo(9,-6+i*4,18,-8+i*5.4,[23,27,26,21][i],-10+i*6.6,3.4,2.7),.4);h(tubo(2,-5,4,-14,11,-18,3.6,2.9),.4);h(el(6,0,9.5,8.4),.7)}

// ---------- caras
const GES={habla:{ce:0,an:0,oj:1,pu:1,bo:.5,cu:.35},enojo:{ce:-3,an:.55,oj:.72,pu:.8,bo:.75,cu:-.7},susto:{ce:7,an:-.38,oj:1.3,pu:.45,bo:.9,cu:-.25},risa:{ce:4,an:-.12,oj:0,pu:1,bo:1,cu:1}};
let G,gn,T,k; // gesto, nombre del gesto, tiempo y grado (0 a 1)
const m=(a,b)=>mix(a,b,k);
const habla=()=>gn=='habla'?.25+Math.abs(Math.sin(T*9)*Math.cos(T*3.1))*.9:.88+Math.sin(T*7)*.12;
function ojo(x,y,r,iris='#3c2416'){const o=G.oj;if(o<.05){raya(`M${x-r} ${y+r*.3}Q${x} ${y-r*.9} ${x+r} ${y+r*.3}`,'#2a1512',r*.34);return}
 const b=(T%3.4)<.11?.08:1,ry=r*1.08*(o>1?mix(1,o,m(.6,1)):o)*b,rx=r*(o>1?mix(1,1.12,k):1),p=el(x,y,rx,ry);X.fillStyle='#fffaf0';X.fill(p);dentro(p,()=>{X.fillStyle='#101a4430';X.fillRect(x-20,y-ry,40,ry*.45);const mx=Math.sin(T*.9)*r*.22;X.fillStyle=iris;X.fill(el(x+mx,y+r*.08,r*.56*G.pu));X.fillStyle='#120a08';X.fill(el(x+mx,y+r*.08,r*.32*G.pu));X.fillStyle='#fff';X.fill(el(x+mx+r*.2,y-r*.18,r*.16))})}
const ceja=(x,y,s,l,w,col)=>{const a=G.an*m(.8,1.25),c=G.ce*m(.7,1.3);raya(`M${x-s*l} ${y-c+a*l*.9}Q${x} ${y-c-w*1.1} ${x+s*l} ${y-c-a*l*.7}`,col,w)};
function boca(x,y,w,labio){const o=habla()*G.bo*w*m(.8,1.2),c=G.cu*w*.42,W=w*(gn=='susto'?.62:gn=='risa'?1.18:1),p=D(`M${x-W} ${y-c}Q${x} ${y+c*.75-(gn=='enojo'?w*.35:0)} ${x+W} ${y-c}Q${x+W*.78} ${y+o*1.35} ${x} ${y+o*1.35+Math.max(0,c*.5)}Q${x-W*.78} ${y+o*1.35} ${x-W} ${y-c}Z`);
 X.fillStyle='#4a0d1a';X.fill(p);dentro(p,()=>{X.fillStyle='#fff8ea';X.fillRect(x-W,y-w-2,W*2,w+2+Math.max(1.5,o*.16)+c*.3);X.fillStyle='#d5525e';X.fill(el(x+W*.1,y+o*1.5,W*.6,o*.55))});if(labio){X.strokeStyle=labio;X.lineWidth=w*.2;X.lineJoin='round';X.stroke(p)}}
const gotas=(x,y,r)=>{if(gn!='susto')return;for(let i=0;i<4;i++){const u=(T*.8+i*.27)%1,s=i%2?1:-1;X.globalAlpha=1-u;f(D(`M${x+s*(r+u*13)} ${y-14-i*4+u*24}q4 6 0 9q-5-2 0-9Z`),'#bfe9ff',.2);X.globalAlpha=1}};
const cachete=(x,y,a,b)=>{X.fillStyle='#e0564a3d';X.fill(el(x,y,a,b))};

const parp=(x,y,r,q,piel)=>dentro(el(x,y,r*1.1,r*1.2),()=>{X.fillStyle=piel;X.fillRect(x-r*2,y-r*2,r*4,r*(.85+q*1.9));X.fillStyle='#5c2c22';X.fillRect(x-r*2,y+r*(q*1.9-1.15),r*4,r*.2)});
const cab=(cx,cy,w,h,j,col,sh=1)=>f(D(`M${cx-w} ${cy-h*.2}C${cx-w} ${cy-h*1.2} ${cx+w} ${cy-h*1.2} ${cx+w} ${cy-h*.2}C${cx+w*1.03} ${cy+h*.4} ${cx+w*j} ${cy+h} ${cx} ${cy+h}C${cx-w*j} ${cy+h} ${cx-w*1.03} ${cy+h*.4} ${cx-w} ${cy-h*.2}Z`),col,sh);
const nariz=(cx,cy,w,h,col)=>f(D(`M${cx-w*.35} ${cy-h*.6}Q${cx-w*.9} ${cy+h*.2} ${cx-w} ${cy+h*.35}Q${cx-w*.7} ${cy+h*.72} ${cx} ${cy+h*.6}Q${cx+w*.9} ${cy+h*.7} ${cx+w} ${cy+h*.3}Q${cx+w*.7} ${cy} ${cx+w*.35} ${cy-h*.6}Z`),col,.6);
const br=(x,y,cx,cy,hx,hy,w0,w1,col,ms,a,pose,piel,v=1,puno)=>{f(tubo(x,y,cx,cy,hx,hy,w0,w1),col);if(puno)f(el(hx,hy,w1*1.1),puno,.4);if(pose)mano(hx+Math.cos(a)*w1*.6,hy+Math.sin(a)*w1*.6,a,ms,pose,piel,v)};
const zapato=(x,y,s,l,h,col)=>f(D(`M${x-s*l*.42} ${y}L${x-s*l*.42} ${y-h}Q${x+s*l*.1} ${y-h*1.25} ${x+s*l*.36} ${y-h*.72}Q${x+s*l*.72} ${y-h*.6} ${x+s*l*.7} ${y}Z`),col,.6);
function copita(x,y,s,c='#ffc928'){X.save();X.translate(x,y);X.scale(s,s);raya('M-9-10q-9 1-6 9q2 5 8 5M9-10q9 1 6 9q-2 5-8 5',c,2.6);f(D('M-10-14h20q0 18-7 22v5h6v5h-18v-5h6v-5q-7-4-7-22Z'),c,.4);X.restore()}
function brazosChiqui(sy,hw,ca){const P='#dda074',TR='#27407f',le=30;
 for(const[x,y,a]of[[-40,-le-26,-.3],[-26,-le-30,.15],[34,-le-28,.25]]){X.save();X.translate(x,y);X.rotate(a);f(D('M-9-22h18v26h-18Z'),'#fff8dc',.3);raya('M-5-15h10M-5-9h10','#9aa0b4',1.6);X.restore()}copita(50,-le-34,.9);copita(20,-le-34,.7,'#c9cede');raya(`M-52 ${-le-20}h40M14 ${-le-20}h44`,'#16285a',4);
 br(-hw*.92,sy+12,-128,sy+76,-112,sy+16,20,13,TR,1.25,-2,'abre',P,-1,'#fbf7ef');
 const q=Math.sin(T*1.1)*.16,hx=112+q*10,hy=sy-34-q*20,a=-1.02+q;raya(`M${hx-Math.cos(a)*10} ${hy-14-Math.sin(a)*10}L${hx+Math.cos(a)*118} ${hy-14+Math.sin(a)*118}`,'#e9c56a',5);f(el(hx+Math.cos(a)*120,hy-14+Math.sin(a)*120,5),'#d8202f',.2);br(hw*.92,sy+12,142,sy+52,hx,hy,20,13,TR,1.25,-1.3,'puno',P,1,'#fbf7ef')}

function chiqui(){const P='#cf9569',TR='#263a68',le=30,hw=70,b=Math.sin(T*2.2)*1.2,sy=-126,cx=Math.sin(T*1.7)*3,cy=-204+b*1.4,O='#2a2426';
 for(const s of[-1,1]){f(tubo(s*30,-le-6,s*32,-15,s*33,-8,24,17),TR);zapato(s*35,0,s,34,13,'#3a2118')}
 const to=D(`M-35 ${sy-14}Q-74 ${sy-8} -74 ${sy+24}Q-86 ${-le-32} -72 ${-le+6}Q0 ${-le+20} 72 ${-le+6}Q86 ${-le-32} 74 ${sy+24}Q74 ${sy-8} 35 ${sy-14}Z`);f(to,TR,1.4);
 dentro(to,()=>{X.fillStyle='#fbf9f4';X.fill(D(`M-34 ${sy-20}L34 ${sy-20}L7 ${-le+22}L-7 ${-le+22}Z`));X.fillStyle=P;X.fill(D(`M-17 ${sy-20}L17 ${sy-20}L0 ${sy+50}Z`));X.fillStyle='#101a4461';X.fill(D(`M-30 ${sy-20}H30L22 ${sy+3}Q0 ${sy+14} -22 ${sy+3}Z`));
  for(const s of[-1,1]){f(D(`M${s*14} ${sy-20}L${s*36} ${sy-14}L${s*25} ${sy+22}L${s*2} ${sy+44}Z`),'#fff',.5);f(D(`M${s*32} ${sy-18}L${s*52} ${sy-8}L${s*50} ${sy+24}L${s*38} ${sy+28}L${s*42} ${sy+38}L${s*7} ${-le+14}Z`),s<0?'#1f3058':'#304678',.5)}raya(`M2 ${sy+52}V${-le+14}`,'#c9ccd8',1.4)});f(el(44,sy+12,4,5),'#d7dbe6',.3);
 for(const s of[-1,1]){f(el(cx+s*55,cy+6,8,15),P,.7);raya(`M${cx+s*56} ${cy}q${s*4} 5 0 11`,'#9a6242',2)}
 const ca=D(`M${cx-51} ${cy-22}C${cx-54} ${cy-74} ${cx+54} ${cy-74} ${cx+51} ${cy-22}C${cx+57} ${cy+12} ${cx+62} ${cy+44} ${cx+42} ${cy+61}Q${cx} ${cy+78} ${cx-42} ${cy+61}C${cx-62} ${cy+44} ${cx-57} ${cy+12} ${cx-51} ${cy-22}Z`);f(ca,P,1.9);
 dentro(ca,()=>{X.fillStyle='#77757d';for(const s of[-1,1])X.fill(D(`M${cx+s*70} ${cy-80}H${cx+s*34}Q${cx+s*45} ${cy-46} ${cx+s*44} ${cy-26}Q${cx+s*47} ${cy-12} ${cx+s*48} ${cy+6}L${cx+s*70} ${cy+6}Z`));
  X.fillStyle='#4a464f26';X.fill(D(`M${cx-64} ${cy+14}Q${cx-40} ${cy+20} ${cx-28} ${cy+27}Q${cx} ${cy+20} ${cx+28} ${cy+27}Q${cx+40} ${cy+20} ${cx+64} ${cy+14}V${cy+82}H${cx-64}Z`))});
 raya(`M${cx-24} ${cy+63}Q${cx} ${cy+71} ${cx+24} ${cy+63}`,'#96603f',2.6);raya(`M${cx-20} ${cy-37}q20-5 40 0`,'#b0764f',2.2);
 // jopo canoso peinado hacia arriba
 f(D(`M${cx-49} ${cy-26}Q${cx-58} ${cy-52} ${cx-51} ${cy-68}L${cx-45} ${cy-65}Q${cx-42} ${cy-84} ${cx-30} ${cy-90}L${cx-26} ${cy-85}Q${cx-15} ${cy-101} ${cx-2} ${cy-103}L${cx+1} ${cy-97}Q${cx+16} ${cy-107} ${cx+31} ${cy-101}L${cx+31} ${cy-94}Q${cx+47} ${cy-96} ${cx+55} ${cy-82}L${cx+50} ${cy-77}Q${cx+61} ${cy-58} ${cx+49} ${cy-26}Q${cx+44} ${cy-46} ${cx+32} ${cy-52}Q${cx+8} ${cy-60} ${cx-22} ${cy-52}Q${cx-42} ${cy-47} ${cx-49} ${cy-26}Z`),'#aeb1ba',1.5);
 raya(`M${cx-36} ${cy-55}Q${cx-34} ${cy-73} ${cx-22} ${cy-80}M${cx-10} ${cy-60}Q${cx-6} ${cy-83} ${cx+10} ${cy-93}M${cx+18} ${cy-60}Q${cx+26} ${cy-78} ${cx+42} ${cy-84}`,'#edeff4',3.4);raya(`M${cx-24} ${cy-57}Q${cx-21} ${cy-77} ${cx-8} ${cy-88}M${cx+4} ${cy-61}Q${cx+10} ${cy-80} ${cx+27} ${cy-91}M${cx+33} ${cy-54}Q${cx+42} ${cy-66} ${cx+49} ${cy-68}`,'#73767f',3);
 // ojos chicos con párpado pesado, cejas oscuras y bajas
 for(const s of[-1,1]){const x=cx+s*21,y=cy-9;ojo(x,y,7.6);parp(x,y,7.6,.36,'#b87d55');raya(`M${x-10} ${y+11}q10 6 20 0`,'#a06a48',2.2);raya(`M${x+s*12} ${y+1}l${s*6} 3`,'#a06a48',1.8);f(D(`M${cx+s*6} ${cy-16}Q${cx+s*9} ${cy-24} ${cx+s*25} ${cy-30}Q${cx+s*37} ${cy-29} ${cx+s*42} ${cy-17}Q${cx+s*30} ${cy-23} ${cx+s*22} ${cy-21}Q${cx+s*12} ${cy-18} ${cx+s*6} ${cy-16}Z`),O,.4);raya(`M${cx+s*21} ${cy+20}Q${cx+s*34} ${cy+27} ${cx+s*32} ${cy+45}`,'#9a6242',2.6)}
 raya(`M${cx-3} ${cy-22}v7M${cx+4} ${cy-22}v7`,'#a56c49',1.8);nariz(cx,cy+7,20,34,'#dba076');raya(`M${cx-11} ${cy+21}q3-4 6 0M${cx+5} ${cy+21}q3-4 6 0`,'#8a5236',2);
 X.save();X.translate(cx+1,cy+41);X.rotate(-.07);boca(0,0,18);raya('M-24 -1Q-20 -4 -17 -4M18 -5Q24 -8 27 -12','#7a3f2c',2.6);X.restore();
 brazosChiqui(sy,hw,0)}


const ESQ=(()=>{const R=Math.PI/180,mix=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const hex=(c)=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mz=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(mix(v,y[i],t)).toString(16).padStart(2,'0')).join('')};
let sem=1;const rn=()=>{sem=(sem*16807)%2147483647;return sem/2147483647};
const hoja=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

// ---------- poses: [flexión, apertura, rodilla, punta] por pierna; [flexión, apertura, codo] por brazo
const P=(t,x,z,yaw,lean,roll,tw,LL,RL,LA,RA,hop=0)=>({t,v:[x,z,yaw,lean,roll,tw,...LL,...RL,...LA,...RA,hop]});
const K=[
 P(0,-104,-118,30,6,0,0,[10,5,14,0],[-10,5,14,0],[-6,14,28],[8,14,30]),
 P(.18,-88,-100,30,12,0,8,[-24,3,28,22],[42,3,48,0],[38,16,78],[-36,18,72],2),
 P(.36,-70,-79,28,13,0,-8,[42,3,44,0],[-26,3,46,24],[-40,18,72],[38,16,80],2),
 P(.54,-51,-56,26,12,0,8,[-26,3,40,24],[44,3,50,0],[40,20,76],[-38,22,66],3),
 P(.7,-36,-34,24,2,-6,-10,[40,2,12,-8],[-26,8,66,28],[-18,62,24],[22,26,44],4),
 P(.8,-29,-21,22,-5,-15,-24,[20,-4,24,0],[-40,15,102,34],[-34,82,14],[2,38,42]),
 P(.88,-25,-13,17,4,-15,4,[4,-6,24,0],[20,13,30,44],[14,72,20],[-28,38,34]),
 P(1.02,-22,-4,2,12,-10,24,[-8,-5,10,24],[60,20,24,34],[58,34,40],[-48,42,24],2),
 P(1.28,-18,6,-2,8,-2,10,[-16,3,18,20],[30,3,24,0],[24,24,34],[-20,26,34]),
 P(1.7,-14,10,4,3,0,0,[4,6,8,0],[-4,6,8,0],[2,14,22],[2,14,22]),
 P(2.6,-14,10,4,3,0,0,[4,6,8,0],[-4,6,8,0],[2,14,22],[2,14,22])];
function pose(t){let i=0;while(i<K.length-2&&t>K[i+1].t)i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],u=cl((t-b.t)/(c.t-b.t),0,1),h=c.t-b.t;
 return b.v.map((_,j)=>{const m1=i?(c.v[j]-a.v[j])/(c.t-a.t)*h*.8:0,m2=i<K.length-2?(d.v[j]-b.v[j])/(d.t-b.t)*h*.8:0,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b.v[j]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c.v[j]+(u3-u2)*m2})}
const GUARDA=[0,0,180,16,0,0, 26,20,48,0, 26,20,48,0, 24,44,40, 24,44,40, 0];
const vuelo=(s,q)=>[0,0,180,mix(16,4,q),s*mix(0,72,q),0,...(s>0?[mix(26,-6,q),20,mix(48,14,q),30*q,mix(26,40,q),20,mix(48,70,q),20*q]:[mix(26,40,q),20,mix(48,70,q),20*q,mix(26,-6,q),20,mix(48,14,q),30*q]),mix(24,150,q),mix(44,14,q),mix(40,10,q),mix(24,150,q),mix(44,14,q),mix(40,10,q),q*42];

// ---------- esqueleto: y arriba, z hacia el arco, en centímetros
const PIT=15*R;
function huesos(v){const[x,z,yaw,lean,roll,tw,lf,la,lk,lp,rf,ra,rk,rp,af,aa,ae,bf,ba,be,hop]=v;
 const giro=(p,y)=>[p[0]*Math.cos(y)+p[2]*Math.sin(y),p[1],-p[0]*Math.sin(y)+p[2]*Math.cos(y)],mas=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
 const Y=yaw*R,T=(yaw+tw)*R,acostado=Math.abs(roll)>30,rr=roll*R;
 const vira=p=>acostado?[p[0]*Math.cos(rr)+p[1]*Math.sin(rr),-p[0]*Math.sin(rr)+p[1]*Math.cos(rr),p[2]]:p;
 const dir=(fl,ab,s,y)=>vira(giro([Math.sin(ab*R)*s,-Math.cos(fl*R)*Math.cos(ab*R),Math.sin(fl*R)*Math.cos(ab*R)],y));
 const o=[0,0,0],J={},ro=acostado?0:rr*.8;
 J.up=vira(giro([Math.sin(ro),Math.cos(ro)*Math.cos(lean*R),Math.sin(lean*R)],Y));
 for(const[n,s,f,a,k,p]of[['L',-1,lf,la,lk,lp],['R',1,rf,ra,rk,rp]]){const h=J['h'+n]=mas(o,vira(giro([s*9,ro*-10*s,0],Y))),kn=J['k'+n]=mas(h,dir(f,a,s,Y),44),an=J['a'+n]=mas(kn,dir(f-k,a*.7,s,Y),42);J['t'+n]=mas(an,dir(f-k+90-p,a*.3+7,s,Y),17);J['e'+n]=mas(an,dir(f-k+90-p,0,s,Y),-5);J['s'+n+'d']=dir(f-k,a*.7,s,Y)}
 J.n=mas(o,J.up,51);J.c=mas(o,J.up,47);
 for(const[n,s,f,a,e]of[['L',-1,af,aa,ae],['R',1,bf,ba,be]]){const h=J['s'+n]=mas(J.c,vira(giro([s*17.5,-ro*s*14,0],T))),el=J['b'+n]=mas(h,dir(f,a,s,T),30),w=J['m'+n]=mas(el,dir(f+e,a*.62,s,T),26);J['g'+n]=mas(w,dir(f+e+8,a*.5,s,T),9)}
 J.H=mas(J.n,vira(giro([Math.sin(ro)*.5,1,.22+lean/90],Y)),15.2);
 const bajo=Math.min(J.aL[1]-8,J.aR[1]-8,J.tL[1]-4,J.tR[1]-4),dy=-bajo+hop;
 for(const k in J)if(!/up|d$/.test(k)){J[k]=[J[k][0],J[k][1]+dy,J[k][2]]}
 J.yaw=Y;J.tw=T;J.x=x;J.z=z;J.acostado=acostado;return J}
const pr=p=>({x:p[0],y:-(p[1]*Math.cos(PIT)+p[2]*Math.sin(PIT)),z:p[2]*Math.cos(PIT)-p[1]*Math.sin(PIT)*.2,k:1-p[2]/900});

function pelota(c,x,y,r,rot,est){c.save();c.translate(x,y);const g=c.createRadialGradient(r*.35,-r*.4,r*.1,0,0,r*1.05);g.addColorStop(0,'#fff');g.addColorStop(.55,'#f1f0ee');g.addColorStop(1,est.cel?'#c9cbd8':'#7d84a3');c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=g;c.fill();c.clip();c.rotate(rot);c.fillStyle='#1c1d28';for(let i=0;i<6;i++){const a=i*1.2566,d=i==5?0:r*.86,w=i==5?r*.34:r*.32;c.beginPath();for(let j=0;j<5;j++){const b=a+j*1.2566+(i==5?0:Math.PI);c.lineTo(Math.cos(a)*d+Math.cos(b)*w,Math.sin(a)*d+Math.sin(b)*w)}c.fill()}c.restore()}

return{pose,huesos,pr,PIT,mz,pelota,cl,hoja,azar:s=>{sem=s;return rn}}})();

const {pose,huesos,pr,PIT,mz,pelota,cl,hoja,azar}=ESQ,TAU=PI*2,$=0;k=1;
const kit=(a,b,s,m,v,p,c)=>({a,b,s,m,v,p,c});
const CLUB={boca:['Boca',kit('#1c459c','#ffd21f','#1c459c','#1c459c','#ffd21f',6,'#ffffff')],central:['Rosario Central',kit('#2450b4','#ffd21f','#2450b4','#ffd21f','#2450b4',1,'#ffffff')],chaca:['Chacarita',kit('#d8202f','#23222b','#23222b','#23222b','#ffffff',1,'#ffffff')],banfield:['Banfield',kit('#148545','#ffffff','#f6f4ee','#148545','#ffffff',1,'#17171c')],chicago:['Nueva Chicago',kit('#148545','#23222b','#23222b','#148545','#ffffff',1,'#ffffff')],dock:['Dock Sud',kit('#ffd21f','#2456b0','#2456b0','#ffd21f','#2456b0',0,'#2456b0')]};
let club='boca',sel='tanque';const K_=()=>CLUB[club][1],osc=(c,t)=>mz(c,'#141a48',t);
const gir=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
// sombra y filo de luz sobre algo ya pintado
const volumen=(p,sh=1)=>{X.save();X.clip(p);X.fillStyle='#101a4461';X.fill(corr(p,5*sh,-2*sh),'evenodd');X.fillStyle='#ffe9bd80';X.fill(corr(p,-1.7*sh,.9*sh),'evenodd');X.restore()};
const gestos=(oj,pu,bo,cu,n='x')=>{G={oj,pu,bo,cu,an:0,ce:0};gn=n};
const sub=(q,a,b)=>{const P=t=>{const u=1-t;return[u*u*q[0]+2*u*t*q[2]+t*t*q[4],u*u*q[1]+2*u*t*q[3]+t*t*q[5]]},u=(a+b)/2,A=P(a),B=P(b),M=P(u);return[...A,2*M[0]-(A[0]+B[0])/2,2*M[1]-(A[1]+B[1])/2,...B]};
const porCodo=(a,m,b)=>[...a,2*m[0]-(a[0]+b[0])/2,2*m[1]-(a[1]+b[1])/2,...b];

// tela con boca abierta: el final es recto, no redondo. ini=1 también corta recto al empezar
function funda(q,w0,w2,ini){const[x0,y0,cx,cy,x2,y2]=q,I=[],O=[],n=10;let a=0,a0=0;for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x2,y=u*u*y0+2*u*t*cy+t*t*y2;a=Math.atan2(u*(cy-y0)+t*(y2-cy),u*(cx-x0)+t*(x2-cx));if(!i)a0=a;const w=mix(w0,w2,t);I.push([x+Math.sin(a)*w,y-Math.cos(a)*w]);O.push([x-Math.sin(a)*w,y+Math.cos(a)*w])}const p=new Path2D(),e=I[n],o=O[n],b=w2*.28;I.forEach(z=>p.lineTo(...z));p.quadraticCurveTo((e[0]+o[0])/2+Math.cos(a)*b,(e[1]+o[1])/2+Math.sin(a)*b,...o);O.reverse().forEach(z=>p.lineTo(...z));if(!ini)p.arc(x0,y0,w0,a0+PI/2,a0+PI*1.5);p.closePath();return p}

// ---------- cabezas: cada una con su forma y su gesto. e = 'foco' | 'festejo'
const CAB={
 tanque(e){const P='#c58a62',H='#2a1a16',r=e=='festejo',q=Math.sin(T*16)*(r?1:0);
  for(const s of[-1,1]){f(el(s*45,4,9,13),P,.7);raya(`M${s*46} -2q${s*5} 6 0 11`,'#8a5236',2.4)}
  cab(0,0,45,50,1.05,P,1.6);f(D('M-46 -6Q-52 -46 -38 -56Q0 -70 38 -56Q52 -46 46 -6Q42 -24 34 -31Q0 -39 -34 -31Q-42 -24 -46 -6Z'),H,1.1);raya('M-30 -50Q-6 -60 20 -56','#5a3d33',4);
  // barba en punta, como una pala
  f(D(`M-47 -8Q-40 6 -30 10Q-18 6 0 11Q18 6 30 10Q40 6 47 -8Q56 24 46 44L38 41L33 59L20 54L8 ${70+q}L-4 57L-18 ${66+q}L-24 53L-38 56L-40 42L-48 44Q-56 24 -47 -8Z`),H,1.5);
  gestos(r?.85:.62,.8,r?1:0,-.2);for(const s of[-1,1]){ojo(s*17,-9,8.6);raya(`M${s*10} 3q${s*9} 4 ${s*17} -1`,'#8a5236',2.2);f(D(`M${s*3} ${r?-20:-14}Q${s*18} -30 ${s*37} -26L${s*39} -19Q${s*20} -19 ${s*5} ${r?-10:-5}Z`),H,.5)}
  if(r){boca(0,24,19)}else{f(D('M-15 28Q0 20 15 28Q0 33 -15 28Z'),'#a8574c',.4);raya('M-15 28Q0 24 15 28','#4a1420',2.6)}
  nariz(0,6,15,24,'#d89c74');f(pon(D('M-11 -4h22v8h-22Z'),1,-3,-.12,1),'#f3e3c8',.3);
  },
 pibe(e){const P='#dea274',H='#ffd95a',N='#4a2d20',r=e=='festejo';
  for(const s of[-1,1]){f(el(s*45,5,13,17,s*.2),P,.8);raya(`M${s*47} -3q${s*7} 7 0 15`,'#a5684a',2.4)}f(el(-50,24,4.6),'#fff3b0',.3);
  cab(0,0,42,47,.66,P,1.5);f(D('M-43 -2Q-48 -40 -30 -48H30Q48 -40 43 -2Q39 -22 31 -30H-31Q-39 -22 -43 -2Z'),N,.8);
  const w=Math.sin(T*5)*(r?5:1.5);f(D(`M-37 -26Q-52 -48 -40 -62L-30 -56Q-36 -78 -17 ${-86}L-9 -74Q-6 -98 ${16+w} -101L17 -84Q28 -98 ${43+w} -88L34 -72Q50 -72 ${54+w*.6} -56Q44 -52 38 -28Q30 -40 20 -34Q12 -44 2 -34Q-8 -44 -16 -33Q-28 -40 -37 -26Z`),H,1.3);raya('M-24 -46Q-24 -62 -14 -71M0 -48Q0 -68 9 -82M20 -48Q22 -64 33 -74','#d99a22',3.4);raya('M-14 -48Q-13 -62 -5 -72M10 -50Q12 -68 22 -80','#fff2b8',3);
  gestos(r?0:1.12,1.05,1,1,r?'risa':'x');for(const s of[-1,1]){ojo(s*17,-4,12);raya(`M${s*7} ${r?-25:-22+(s>0?-4:2)}Q${s*18} ${r?-34:-30} ${s*30} ${r?-24:-22}`,N,4.4);cachete(s*27,13,8,5)}
  for(const[x,y]of[[-25,8],[-20,13],[22,8],[28,12]]){X.fillStyle='#a5684a99';X.fill(el(x,y,1.5))}nariz(0,8,7.5,13,'#efb78c');
  if(r){boca(0,22,17);X.fillStyle='#4a0d1a';X.fillRect(-1.2,16,2.4,8)}else{raya('M-13 25Q2 33 17 22','#6b2a22',3.2);f(D('M4 28Q13 27 16 23Q22 36 13 39Q5 39 4 28Z'),'#ef7f8c',.4)}},
 capitan(e){const P='#d79f79',H='#b3b5bf',O='#5b5862',r=e=='festejo';
  for(const s of[-1,1]){f(el(s*39,2,8,14),P,.6);raya(`M${s*40} -4q${s*4} 6 0 12`,'#9a6242',2.2)}
  const ca=D('M-37 -20C-40 -66 40 -66 37 -20C40 4 42 26 36 44Q28 62 0 63Q-28 62 -36 44C-42 26 -40 4 -37 -20Z');f(ca,P,1.6);dentro(ca,()=>{X.fillStyle='#5b586238';X.fill(D('M-44 6Q-34 24 -22 22Q0 14 22 22Q34 24 44 6V70H-44Z'));X.fillStyle='#8f909b';for(const s of[-1,1])X.fill(D(`M${s*50} -60H${s*24}Q${s*33} -36 ${s*32} -14L${s*34} 4H${s*50}Z`))});
  f(D('M-38 -22Q-46 -52 -30 -64Q-14 -84 22 -78Q52 -76 44 -44Q43 -30 37 -20Q34 -38 24 -44Q0 -40 -16 -50Q-30 -42 -38 -22Z'),H,1.3);raya('M-20 -56Q0 -72 30 -66M-8 -52Q12 -60 34 -52','#f3f4f8',3.4);raya('M-24 -52Q-10 -68 12 -71','#7c7e8a',2.6);
  raya('M-18 -32Q0 -37 18 -32M-14 -25Q0 -29 14 -25','#b57a58',2.2);
  gestos(r?0:.6,.9,0,0);for(const s of[-1,1]){if(r)raya(`M${s*8} -6Q${s*16} -1 ${s*25} -8`,'#3b2a2c',3.6);else{ojo(s*16,-8,7.4,'#46606f');parp(s*16,-8,7.4,.4,'#c08863')}raya(`M${s*8} 4q${s*8} 5 ${s*16} 0`,'#a5684a',2.2);raya(`M${s*27} -8l${s*7} -3M${s*27} -4l${s*7} 1`,'#a5684a',1.8);f(D(`M${s*4} ${r?-15:-13}Q${s*14} -26 ${s*32} -21L${s*33} -14Q${s*18} -16 ${s*5} ${r?-7:-5}Z`),O,.4);raya(`M${s*15} 18Q${s*27} 24 ${s*25} 40`,'#a0664a',2.6)}
  nariz(0,8,11,26,'#e5b08a');raya(r?'M-15 37Q0 31 15 37':'M-15 35Q0 34 16 33','#6b2a22',3.6);raya('M-7 45q7 3 14 0','#a0664a',2.2);raya('M0 53v7','#a0664a',2.6)},
 zurdo(e){const P='#cf9668',H='#3a231c',r=e=='festejo',w=Math.sin(T*1.6)*3;
  cab(0,2,32,54,.6,P,1.5);dentro(D('M-34 16Q-22 28 -12 26Q0 20 12 26Q22 28 34 16V62H-34Z'),()=>cab(0,2,32,54,.6,'#a5744f',0));
  gestos(.72,.95,0,0);for(const s of[-1,1]){ojo(s*14,-8,9.4);parp(s*14,-8,9.4,.5,'#bb8257');raya(`M${s*6} 3q${s*8} 4 ${s*15} -1`,'#94603f',2.2);raya(`M${s*5} ${-22+(s>0?-3:1)}Q${s*14} -29 ${s*25} -22`,H,4.6)}
  nariz(0,8,9.5,27,'#deaa7e');f(D('M-13 28Q0 21 13 27Q7 31 0 29Q-7 32 -13 28Z'),H,.3);raya('M-10 34Q3 38 15 29','#5c1f1c',3.2);raya('M15 25q5 3 4 7','#94603f',2.2);f(D('M-7 45Q0 41 7 45Q6 60 0 62Q-6 60 -7 45Z'),H,.4);
  for(const s of[-1,1]){f(D(`M${s*2} -54Q${s*30} -62 ${s*42} -34Q${s*50} -8 ${s*42} 14Q${s*38} 30 ${s*50+w} 46Q${s*58+w} 62 ${s*46+w} 78Q${s*46+w} 66 ${s*36+w} 66Q${s*30} 48 ${s*28} 26Q${s*34} 2 ${s*30} -14Q${s*26} -34 ${s*2} -42Z`),H,1.1);raya(`M${s*26} -44Q${s*40} -22 ${s*36} 6Q${s*32} 28 ${s*42+w} 48`,'#7a5040',3)}
  f(D('M-6 -44Q-30 -40 -34 -18Q-46 -56 -14 -65Q16 -72 32 -50Q20 -52 -6 -44Z'),H,1);raya('M-26 -44Q-8 -58 14 -58','#7a5040',3.4)},
 loco(e){const P='#e5ae86',H='#8a3f1f',r=e=='festejo',q=Math.sin(T*9)*(r?2.5:.8);
  const R=[[-34,-30,17],[-43,-8,14],[-42,12,11],[34,-30,17],[43,-8,14],[42,12,11],[-20,-50,18],[2,-58,20],[23,-50,18]];X.fillStyle=H;R.forEach(([x,y,a],i)=>f(el(x+q*(i%2?1:-1),y,a),H,.7));
  for(const s of[-1,1])f(el(s*36,6,8,11),P,.5);cab(0,2,35,46,.78,P,1.5);
  gestos(1.25,.45,1,1,r?'risa':'x');G.oj=1.25;const og=gn;gn='x';ojo(-15,-5,13.5,'#4f8f72');ojo(17,-6,9.6,'#4f8f72');gn=og;
  raya('M-28 -17Q-17 -29 -4 -19',H,5);raya('M9 -23Q19 -26 28 -15',H,5);raya('M-26 10q9 6 19 2M9 6q8 5 16 1','#b0704e',2.2);
  G.cu=.9;G.bo=r?1:.62;boca(1,21,19);X.fillStyle='#4a0d1a';X.fillRect(5,15,5,8);nariz(0,8,9,20,'#f2c19c');f(D('M-9 41Q0 36 10 41Q9 58 1 64Q-7 58 -9 41Z'),H,.5);
  f(D('M-37 -25Q0 -40 37 -25L38 -11Q0 -26 -38 -11Z'),'#fbf7ef',.8);raya('M-34 -14Q0 -29 34 -14','#d8202f',2.6);[[-22,-34,9],[-6,-38,10],[11,-38,10],[25,-33,8]].forEach(([x,y,a],i)=>f(el(x+q*(i%2?.6:-.6),y,a),H,.5));
  f(D(`M36 -20Q${54+q*2} -24 ${60+q*3} -10Q${50+q} -10 38 -13Z`),'#fbf7ef',.5)}};
// nucas, para verlos patear de atrás
const NUCA={
 tanque(){for(const s of[-1,1])f(el(s*45,4,9,13),'#c58a62',.7);cab(0,0,45,48,1,'#c58a62',1.4);f(D('M-46 4Q-54 -46 -36 -57Q0 -70 36 -57Q54 -46 46 4Q30 20 0 18Q-30 20 -46 4Z'),'#2a1a16',1.2);raya('M-20 40Q0 45 20 40','#94603f',3)},
 pibe(){for(const s of[-1,1])f(el(s*45,5,13,17),'#dea274',.8);cab(0,0,42,45,.7,'#dea274',1.4);f(D('M-43 6Q-48 -40 -30 -50H30Q48 -40 43 6Q24 24 0 22Q-24 24 -43 6Z'),'#4a2d20',1);f(D('M-40 -18Q-54 -46 -40 -62L-30 -56Q-34 -78 -17 -86L-9 -74Q-6 -98 16 -101L17 -84Q28 -98 43 -88L36 -70Q52 -66 52 -52Q42 -44 40 -18Q28 -8 14 -16Q0 -6 -14 -16Q-28 -8 -40 -18Z'),'#ffd95a',1.2);raya('M-20 -28Q-22 -52 -12 -68M2 -28Q2 -58 10 -78M22 -28Q24 -52 34 -68','#d99a22',3.4)},
 capitan(){for(const s of[-1,1])f(el(s*39,2,8,14),'#d79f79',.6);cab(0,2,37,54,.95,'#d79f79',1.4);f(D('M-38 8Q-46 -52 -26 -66Q0 -82 28 -70Q50 -56 38 8Q22 26 0 24Q-22 26 -38 8Z'),'#b3b5bf',1.2);raya('M-20 -50Q-6 -66 18 -62M-22 -30Q-4 -44 24 -38','#f3f4f8',3)},
 zurdo(){const w=Math.sin(T*6)*4;f(D(`M-34 -20Q-38 -62 0 -66Q38 -62 40 -20Q48 14 ${44+w} 48Q${50+w} 66 ${36+w} 80L${26+w} 66L${14+w} 84L${2+w} 68L${-12+w} 84L${-22+w} 67L${-36+w} 78Q${-50+w} 60 -42 40Q-48 10 -34 -20Z`),'#3a231c',1.4);raya(`M-22 -44Q-30 0 ${-24+w} 50M-2 -52Q-6 0 ${2+w} 54M20 -44Q28 4 ${26+w} 52`,'#7a5040',3.4)},
 loco(){const H='#8a3f1f';[[-34,-30,17],[-43,-8,14],[-40,12,13],[34,-30,17],[43,-8,14],[40,12,13],[-20,-50,18],[2,-58,20],[23,-50,18],[-22,20,14],[0,24,15],[22,20,14]].forEach(q=>f(el(...q),H,.6));f(el(0,-14,40,36),H,.8);f(D('M-46 -22Q0 -8 46 -22V-7Q0 8 -46 -7Z'),'#fbf7ef',.8);f(D('M-4 -8L-16 24L-4 20L2 -4L10 22L20 18L6 -8Z'),'#fbf7ef',.5)}};

// ---------- cuerpos: h altura de cadera, c apertura, L largo de torso, s hombros. Torso en su propio marco: cadera en 0, cuello en -L
const PJ={
 tanque:{n:'El Tanque',num:'9',P:'#c58a62',h:88,c:29,L:106,s:76,w:[21,14],z:[24,17],ms:1.75,pie:1.35,med:.8,cab:.92,cy:-24,bot:'#23222b',
  tor:L=>`M-24 ${-L}Q-84 ${-L-12} -92 ${-L+30}Q-84 -58 -70 -20Q-66 12 -58 16Q0 28 58 16Q66 12 70 -20Q84 -58 92 ${-L+30}Q84 ${-L-12} 24 ${-L}Z`,
  f:'El 9 de área. Medio ropero, medio locomotora. No corre: avanza.',fe:'Se golpea el pecho y tiembla el alambrado.'},
 pibe:{n:'El Pibe',num:'11',P:'#dea274',h:68,c:15,L:62,s:32,w:[8,6],z:[8,6],ms:1,pie:1.25,med:.55,cab:.98,cy:-30,bot:'#ff4f8b',
  tor:L=>`M-13 ${-L}Q-38 ${-L+1} -43 ${-L+18}Q-40 -26 -47 26Q-24 37 0 33Q24 37 47 26Q40 -26 43 ${-L+18}Q38 ${-L+1} 13 ${-L}Z`,
  f:'Diecisiete años. La camiseta es talle XL. La confianza, también.',fe:'Bailecito con toda la cara.'},
 capitan:{n:'El Capitán',num:'5',P:'#d79f79',h:102,c:19,L:90,s:54,w:[14,10],z:[15,11],ms:1.25,pie:1.1,med:.52,cab:.82,cy:-44,bot:'#23222b',
  tor:L=>`M-17 ${-L}Q-60 ${-L-5} -68 ${-L+22}Q-54 -40 -36 -6Q-37 10 -34 13Q0 21 34 13Q37 10 36 -6Q54 -40 68 ${-L+22}Q60 ${-L-5} 17 ${-L}Z`,
  f:'Mil tandas encima. Una vez sonrió, en 1998, y fue sin querer.',fe:'Aprieta el puño. Para él, eso es una fiesta.'},
 zurdo:{n:'El Zurdo',num:'10',P:'#cf9668',h:112,c:14,L:80,s:36,w:[10,7],z:[9,7],ms:1.05,pie:1.05,med:.6,cab:.84,cy:-46,bot:'#f4f1ea',zurdo:1,
  tor:L=>`M-12 ${-L}Q-40 ${-L} -46 ${-L+20}Q-36 -40 -31 -6Q-34 12 -35 17Q0 24 34 16Q32 8 30 -6Q34 -40 46 ${-L+20}Q40 ${-L} 12 ${-L}Z`,
  f:'El distinto. Zurda de seda y cero apuro: parece que espera el colectivo.',fe:'Manda a callar a una tribuna entera.'},
 loco:{n:'El Loco',num:'7',P:'#e5ae86',h:88,c:15,L:78,s:42,w:[10,7],z:[10,7],ms:1.2,pie:1.2,med:.6,cab:.92,cy:-38,bot:'#7be04a',tat:1,
  tor:L=>`M-13 ${-L}Q-46 ${-L-3} -53 ${-L+20}Q-42 -36 -30 -8Q-34 8 -34 14Q0 22 34 14Q34 8 30 -8Q42 -36 53 ${-L+20}Q46 ${-L-3} 13 ${-L}Z`,
  f:'Nadie sabe para dónde patea. Él tampoco.',fe:'Sale corriendo y revolea la camiseta.'}};
const ORD=Object.keys(PJ);
const BOTA=D('M-9 -13Q-12 2 -10 5H24Q30 5 29 -2Q26 -9 13 -10Q9 -12 9 -17Z'),SUELA=D('M-11 3H29Q30 9 26 9H-9Q-12 8 -11 3Z');

function tela(p,kk,L,num){const pa=D(p);X.fillStyle=kk.a;X.fill(pa);dentro(pa,()=>{X.fillStyle=kk.b;if(kk.p==2)for(let i=0;i<9;i++)X.fillRect(-120,-L-4+i*26,240,13);if(kk.p==3)X.fill(D(`M-96 ${-L-12}H-40L96 -2V34H44L-96 ${-L+24}Z`));if(kk.p==4)X.fillRect(0,-L-30,140,L+80);if(kk.p==9)X.fill(D(`M-96 ${-L-6}L0 ${-L*.36}L96 ${-L-6}V${-L+24}L0 ${-L*.06}L-96 ${-L+24}Z`));
  if(kk.p==1)for(let i=-4;i<=4;i++){const x=i*25;X.fill(D(`M${x-6.5} 40Q${x*1.04-6.5} ${-L*.4} ${x*1.1-6.5} ${-L-20}H${x*1.1+6.5}Q${x*1.04+6.5} ${-L*.4} ${x+6.5} 40Z`))}
  if(kk.p==6)X.fill(D(`M-110 ${-L*.66}Q0 ${-L*.56} 110 ${-L*.66}V${-L*.34}Q0 ${-L*.22} -110 ${-L*.34}Z`))});return pa}
function muneco(id,Q){const p=PJ[id],kk=Q.k||K_(),[hx,hy]=Q.h,a=Q.a||0,L=p.L*(Q.L||1),sx=Q.sx||1,H=(x,y)=>{const g=gir(x*sx,y,a);return[hx+g[0],hy+g[1]]},R=Q.ropa||kk;
 const pierna=i=>{const s=i?1:-1,o=Q.p[i],c=[hx+s*p.c*sx,hy-2],q=porCodo(c,o.k,o.f),[w0,w1]=p.w;f(tubo(...q,w0,w1),p.P,.9);const me=sub(q,p.med,Q.esp?1:.86);f(tubo(...me,w1*1.35,w1*1.12,w1*1.42),kk.m,.8);const v=sub(q,p.med,Math.min(1,p.med+.07));f(funda(v,w1*1.6,w1*1.6,1),kk.v,.3);
  if(Q.esp){const t=o.t;f(tubo(...o.f,(o.f[0]+t[0])/2,(o.f[1]+t[1])/2,...t,w1*1.25,w1*.95),p.bot,.7)}else{f(pon(SUELA,...o.f,(o.a||0)*o.d,p.pie*.95*(o.d<0?-1:1),o.d<0?-1:1),'#fff',.3);f(pon(BOTA,...o.f,(o.a||0)*o.d,p.pie*.95*(o.d<0?-1:1),o.d<0?-1:1),p.bot,.6)}
  const sh=sub(q,0,.36),A=w0*1.3+1,Z=w0*1.42+3,pa=funda(sh,A,Z);f(pa,kk.s,1);dentro(pa,()=>f(funda(sub(q,.31,.37),Z+2,Z+2,1),kk.v,0));volumen(pa,.6)};
 const brazo=i=>{const o=Q.b[i],s=i?1:-1,c=H(s*p.s,-L+(id=='tanque'?22:16)),q=porCodo(c,o.c,o.m),[w0,w1]=p.z;const pa=tubo(...q,w0,w1);f(pa,p.P,.9);
  if(p.tat)dentro(pa,()=>{for(const t of[.5,.56,.72,.86]){const z=sub(q,t,t+.03);raya(`M${z[0]-9} ${z[1]-5}L${z[4]+9} ${z[5]+5}`,'#2f5a86',t==.72?5:2.4)}});
  const n=o.a??Math.atan2(o.m[1]-q[3],o.m[0]-q[2]);const guan=()=>mano(o.m[0]+Math.cos(n)*w1*.6,o.m[1]+Math.sin(n)*w1*.6,n,p.ms,o.p||'abre',p.guante||p.P,o.v||1);if(!p.larga)guan();
  if(!Q.ropa){const mw=id=='pibe'?w0*1.5+7:w0*1.18+3,lar=p.larga?.93:.42,sl=funda(sub(q,0,lar),w0*1.16+1,p.larga?w1*1.4:mw);X.fillStyle=kk.a;X.fill(sl);dentro(sl,()=>{X.fillStyle=kk.b;X.fill(funda(sub(q,lar-.05,lar+.02),mw+3,mw+3,1));if(id=='capitan'&&i){X.fillStyle=kk.a=='#ffd21f'||kk.b=='#ffd21f'?'#fff':'#ffc928';X.fill(funda(sub(q,.14,.28),mw+3,mw+3,1))}});volumen(sl,.9);if(p.larga)guan()}};
 const cabeza=()=>{const[x,y]=H(0,-L),g=Q.c||{},ca=(a*.4)+(g.a||0),o=gir(g.x||0,p.cy*p.cab+(g.y||0),a*.6);f(tubo(x,y+8,(x+x+o[0])/2,y-2,x+o[0]*.8,y+o[1]*.75,p.z[0]*1.15,p.z[0]*1.05),p.P,.8);X.save();X.translate(x+o[0],y+o[1]);X.rotate(ca);const ce=p.cab*(Q.esp?.8:1);X.scale(ce*(g.sx||1),ce*(g.sy||1));Q.esp?NUCA[id]():CAB[id](Q.e||'foco');X.restore()};
 if(Q.solo){Q.solo.forEach(brazo);return} const ord=Q.o||[0,1];if(Q.det!==undefined)brazo(Q.det);if(Q.dl)pierna(Q.dl[0]),pierna(Q.dl[1]);else{pierna(0);pierna(1)}
 X.save();X.translate(hx,hy);X.rotate(a);X.scale(sx,1);f(D(`M${-p.c-p.w[0]*1.3} -12H${p.c+p.w[0]*1.3}L${p.c+p.w[0]*1.25} 12Q0 26 ${-p.c-p.w[0]*1.25} 12Z`),kk.s,.8);
 const tp=p.tor(L);if(Q.ropa){const c=D(tp);f(c,'#f6f4ee',1.4);raya(`M-14 ${-L+4}Q0 ${-L+26} 14 ${-L+4}`,'#c9ccd8',3)}else{const c=tela(tp,kk,L);
  dentro(c,()=>{X.fillStyle='#101a4430';p.det&&p.det(L);X.fillStyle='#101a4430';X.fill(D(`M${-p.s} ${-L*.2}Q-10 ${L*.02} ${p.s*.7} ${-L*.16}Q0 ${L*.16} ${-p.s} ${-L*.02}Z`));X.fill(D(`M${p.s*.9} ${-L*.62}Q${p.s*.5} ${-L*.3} ${p.s*.62} 20L${p.s*.42} 20Q${p.s*.3} ${-L*.34} ${p.s*.9} ${-L*.62}Z`))});volumen(c,1.4);
  if(Q.esp){X.font=`${p.s*.7+20}px Anton,Impact,sans-serif`;X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.strokeStyle=kk.c=='#ffffff'?osc(kk.a,.4):'#fff';X.lineWidth=6;X.strokeText(p.num,0,-L*.36);X.fillStyle=kk.c;X.fillText(p.num,0,-L*.36);raya(`M-16 ${-L+2}Q0 ${-L+8} 16 ${-L+2}`,kk.b,6)}
  else{const q=id=='pibe'?16:p.s*.3+4;X.fillStyle=p.P;X.fill(D(`M${-q} ${-L-3}Q0 ${-L+20} ${q} ${-L-3}Z`));raya(`M${-q} ${-L-1}Q0 ${-L+21} ${q} ${-L-1}`,kk.b,6)}}
 X.restore();if(Q.tarde){cabeza();for(const i of ord)if(i!==Q.det)brazo(i)}else{for(const i of ord)if(i!==Q.det&&i!==Q.ult)brazo(i);cabeza();if(Q.ult!==undefined){const[x,y]=Q.b[Q.ult].m,z=id=='zurdo';z&&raya(`M${x-4} ${y-4}L${x-7} ${y-42}`,'#4a201866',15);brazo(Q.ult);z&&raya(`M${x-1} ${y-17}L${x-4} ${y-40}`,'#f3c79c',4)}}}

// ---------- poses con intención. Pies en y=0
const pie=(x,y,d,a=0)=>({f:[x,y],d,a});
const POSE={
 tanque(m){const p=PJ.tanque,b=Math.sin(T*2)*1.6;if(m=='parado')return{h:[0,-p.h+b],p:[{k:[-40,-50],...pie(-44,-13,-1)},{k:[40,-50],...pie(44,-13,1)}],b:[{c:[-124,-126+b],m:[-102,-74+b],a:1.35,p:'puno'},{c:[124,-126+b],m:[102,-74+b],a:1.8,p:'puno',v:-1}],e:'foco',c:{y:b}};
  const u=T*2.1%1,z=Math.floor(T*2.1)%2,g=Math.exp(-u*5),q=u<.5?1-u*2:(u-.5)*2,iz=z?1:0,B=(s,h)=>h?{c:[s*124,-138],m:[s*mix(34,82,1-q),-142-(1-q)*16],a:s>0?Math.PI*.98:.05,p:'puno',v:s>0?-1:1}:{c:[s*132,-160],m:[s*116,-216+q*8],a:s>0?-1.8:-1.3,p:'puno',v:s>0?-1:1};
  return{h:[0,-p.h+g*7],a:(z?1:-1)*.07*q,L:1-g*.05,p:[{k:[-50,-50],...pie(-54,-13,-1)},{k:[50,-50],...pie(54,-13,1)}],b:[B(-1,!iz),B(1,iz)],e:'festejo',c:{a:(z?1:-1)*-.12*q,y:g*5}}},
 pibe(m){const p=PJ.pibe,b=Math.sin(T*3)*1.2;if(m=='parado')return{h:[6,-p.h+b],a:-.06,p:[{k:[-11,-34],...pie(-17,-11,-1)},{k:[34,-38],...pie(22,-12,1,.35)}],b:[{c:[-60,-70+b],m:[-48,-38+b],a:1.5},{c:[74,-122+b],m:[56,-158+b],a:-2.2,v:-1}],e:'foco',c:{a:-.16},det:1};
  const s=Math.sin(T*6.4),d=Math.abs(Math.cos(T*6.4)),x=s*17,l=s>0?1:0;return{h:[x,-p.h+7-d*11],a:-s*.2,p:[{k:[-26+x*.7,-34-(l?0:16)],...pie(-24-(l?0:8),-11-(l?0:20),-1,l?0:-.5)},{k:[26+x*.7,-34-(l?16:0)],...pie(24+(l?8:0),-11-(l?20:0),1,l?-.5:0)}],b:[{c:[-66+x,-98-s*26],m:[-70+x*.4,-146-s*46],a:-1.7-s*.5},{c:[66+x,-98+s*26],m:[70+x*.4,-146+s*46],a:-1.4-s*.5,v:-1}],e:'festejo',c:{a:s*.26,sy:1+d*.05-.02,sx:1-d*.04}}},
 capitan(m){const p=PJ.capitan,b=Math.sin(T*1.7)*1.2;if(m=='parado')return{h:[0,-p.h],L:1+b*.008,p:[{k:[-25,-56],...pie(-29,-11,-1)},{k:[25,-56],...pie(29,-11,1)}],b:[{c:[-72,-130+b],m:[26,-140+b],a:-.12,p:'puno'},{c:[72,-128+b],m:[-24,-128+b],a:3.3,p:'puno',v:-1}],e:'foco',c:{}};
  const q=Math.sin(T*13)*2*Math.max(0,Math.sin(T*2));return{h:[-3,-p.h+5],a:.06,p:[{k:[-32,-56],...pie(-42,-11,-1)},{k:[30,-60],...pie(36,-11,1)}],b:[{c:[-84,-140],m:[-66,-90],a:1.4,p:'puno'},{c:[100,-136],m:[62+q,-184+q],a:-1.75,p:'puno',v:-1}],e:'festejo',c:{a:.14,x:-2,y:4}}},
 zurdo(m){const p=PJ.zurdo,b=Math.sin(T*1.2)*1.6;if(m=='parado')return{h:[-9,-p.h],a:.1,p:[{k:[-19,-60],...pie(-15,-10,-1)},{k:[22,-62],...pie(44,-10,1)}],b:[{c:[-78,-140+b],m:[-32,-112],a:.5,p:'puno'},{c:[58,-136+b],m:[52,-84+b],a:1.6}],e:'foco',c:{a:-.2,x:4,y:b}};
  return{h:[-6,-p.h],a:-.12,p:[{k:[-20,-60],...pie(-24,-10,-1)},{k:[20,-62],...pie(40,-10,1)}],b:[{c:[-92,-172+b],m:[-122,-196+b*2],a:-2.3,v:1},{c:[74,-130],m:[-11,-171+b],a:-1.66,p:'dedo',v:-1}],ult:1,e:'festejo',c:{a:-.12+b*.012,x:0,y:0}}},
 loco(m){const p=PJ.loco,b=Math.sin(T*4)*1.4;if(m=='parado')return{h:[0,-p.h+6+b],a:-.12,p:[{k:[-10,-50],...pie(-36,-12,-1)},{k:[12,-50],...pie(36,-12,1)}],b:[{c:[-76,-146+b],m:[-96,-112+b*3],a:2.2},{c:[72,-142+b],m:[98,-170+b*3],a:-.6,v:-1}],e:'foco',c:{a:.24,x:5}};
  const w=T*11,A=Math.sin(w),B=Math.sin(w+PI),paso=(s,v)=>({k:[s*12+v*34+8,-58-Math.max(0,v)*22],...pie(s*10+v*54-(v<0?8:0),-12-Math.max(0,-v)*34-Math.max(0,v)*8,1,v<0?.9:-.25)});
  return{h:[0,-p.h-Math.abs(Math.cos(w))*10],a:.2,sx:.9,p:[paso(-1,A),paso(1,B)],b:[{c:[-60+A*10,-126],m:[-66-A*40,-104-Math.abs(A)*16],a:A>0?2.4:.4,p:'abre'},{c:[92,-180],m:[84,-244],a:-1.6,p:'puno',v:-1}],e:'festejo',c:{a:-.1+A*.09,x:6},ropa:1}}};


// ---------- actores (dentro del módulo de dibujo)
const FILA=['zurdo','pibe','tanque','loco','capitan'],EF={zurdo:1.62,pibe:1.86,tanque:1.62,loco:1.66,capitan:1.62},PISO=752,XF={};
{const an=i=>PJ[i].s*EF[i]+(i=='tanque'?16:26);let x=0;FILA.forEach((id,i)=>{if(i)x+=an(FILA[i-1])*.93+an(id)*.93;XF[id]=x});const d=720-(x+an('capitan')-an('zurdo'))/2;for(const id of FILA)XF[id]+=d}
const F=1,OR={};let CK;
const spr=(n,w,h,ox,oy,e,g,gris)=>OR[n]||(OR[n]=(()=>{const c=hoja(w,h),x=c.getContext('2d'),a=X;X=x;x.setTransform(e,0,0,e,ox,oy);g();if(gris){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#10183f78';x.fillRect(0,0,w,h)}X=a;return{c,ox,oy}})());
const NF=14,PER=TAU/1.5,fas=(t,i)=>Math.floor((((t+i*.7)/PER)%1+1)%1*NF);
const hombro=(id,s)=>[XF[id]+s*PJ[id].s*EF[id],PISO-(PJ[id].h+PJ[id].L-(id=='tanque'?22:16))*EF[id]];
// a quién toca cada brazo: el de afuera queda libre
const LIBRE={zurdo:{c:[-80,-138],m:[-36,-112],a:.5,p:'puno'},capitan:{c:[84,-138],m:[66,-86],a:1.7,p:'puno',v:-1}};
function brazosFila(id){const i=FILA.indexOf(id),e=EF[id];return[-1,1].map((s,j)=>{const v=FILA[i+s];if(!v)return LIBRE[id];const h=hombro(v,-s),m=[(h[0]+s*20-XF[id])/e,(h[1]-8-PISO)/e],o=[s*PJ[id].s,-(PJ[id].h+PJ[id].L-16)];return{c:[(o[0]+m[0])/2,(o[1]+m[1])/2-6],m,a:0,p:'puno'}})}
const libre=id=>id=='zurdo'?0:id=='capitan'?1:-1;
function cuerpoFila(id,ph){T=ph/NF*PER;const Q=POSE[id]('parado'),l=libre(id);Q.k=CK;Q.a=(Q.a||0)*.3;Q.b=brazosFila(id);Q.o=l<0?[]:[l];Q.det=Q.ult=undefined;Q.c={...Q.c,a:(Q.c.a||0)*.8};return Q}
let capaK='',atras,manos;
function capas(hechos,fuera){const n=hechos.join()+'|'+fuera;if(n==capaK)return;capaK=n;atras=hoja(1440,900);manos=hoja(1440,900);const g=atras.getContext('2d'),m=manos.getContext('2d'),a=X;
 for(const id of FILA){if(id==fuera)continue;X=g;g.setTransform(EF[id],0,0,EF[id],XF[id],PISO);const Q=cuerpoFila(id,0),l=libre(id);Q.solo=[0,1].filter(i=>i!=l);muneco(id,Q);
  X=m;[-1,1].forEach(s=>{const v=FILA[FILA.indexOf(id)+s];if(!v||v==fuera)return;const h=hombro(v,-s);m.setTransform(1,0,0,1,0,0);mano(h[0]+s*(v=='pibe'?4:22),h[1]-10,PI/2-s*.35,PJ[id].ms*EF[id]*.82,'abre',PJ[id].P,s)})}
 X=a}
return{FILA,XF,EF,PISO,PJ,
 club(k){if(CK===k)return;CK=k;for(const n in OR)delete OR[n];capaK=''},
 fila(c,t,hechos,sale,q){capas(hechos,q>.12?sale:'');c.fillStyle='#0a10334d';for(const id of FILA){if(id==sale&&q>.12)continue;c.beginPath();c.ellipse(XF[id]-8,PISO+4,(PJ[id].s+16)*EF[id],13,0,0,7);c.fill()}
  c.drawImage(atras,0,0);for(const id of FILA){if(id==sale&&q>.12)continue;const h=hechos.includes(id),n=fas(t,FILA.indexOf(id)),s=spr(`f${id}${n}${h}`,360,560,180,530,EF[id],()=>muneco(id,cuerpoFila(id,n)),h);c.drawImage(s.c,XF[id]-s.ox,PISO-s.oy)}c.drawImage(manos,0,0)},
 solo(c,id,t,x,y,e){const n=fas(t,0),s=spr(`s${id}${n}`,700,720,350,690,EF[id]*1.3,()=>{T=n/NF*PER;const Q=POSE[id]('parado');Q.k=CK;if(id=='loco')Q.b[1]={c:[74,-116],m:[82,-74+Math.sin(T*3)*3],a:1.2,v:-1};muneco(id,Q)}),z=e/1.3;c.fillStyle='#0a10334d';c.beginPath();c.ellipse(x-8,y+4,(PJ[id].s+16)*EF[id]*e,14*e,0,0,7);c.fill();c.drawImage(s.c,x-s.ox*z,y-s.oy*z,s.c.width*z,s.c.height*z)},
 suelto(c,id,t,x,y,e,modo){const n=fas(t,FILA.indexOf(id)),s=spr(`p${id}${n}${modo}${e}`,420,560,210,530,e,()=>{T=n/NF*PER;const Q=POSE[id](modo);Q.k=CK;Q.ropa=0;muneco(id,Q)});c.fillStyle='#0a10334d';c.beginPath();c.ellipse(x-8,y+3,(PJ[id].s+14)*e,11*e,0,0,7);c.fill();c.drawImage(s.c,x-s.ox,y-s.oy)},
 chiqui(c,t,x,y,e){X=c;c.save();c.translate(x,y);c.scale(e,e);G=GES.habla;gn='habla';k=1;T=t;c.fillStyle='#0a10334d';c.fill(el(-6,3,88,11));chiqui();c.restore()},
 pelota(c,x,y,r){pelota(c,x,y,r,.5,{cel:true})}};
})();
const CAN=(()=>{const R=Math.PI/180,mix=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const hex=(c)=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mz=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(mix(v,y[i],t)).toString(16).padStart(2,'0')).join('')};
let sem=1;const rn=()=>{sem=(sem*16807)%2147483647;return sem/2147483647};
const hoja=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

// ---------- poses: [flexión, apertura, rodilla, punta] por pierna; [flexión, apertura, codo] por brazo
const P=(t,x,z,yaw,lean,roll,tw,LL,RL,LA,RA,hop=0)=>({t,v:[x,z,yaw,lean,roll,tw,...LL,...RL,...LA,...RA,hop]});
const K=[
 P(0,-104,-118,30,6,0,0,[10,5,14,0],[-10,5,14,0],[-6,14,28],[8,14,30]),
 P(.18,-88,-100,30,12,0,8,[-24,3,28,22],[42,3,48,0],[38,16,78],[-36,18,72],2),
 P(.36,-70,-79,28,13,0,-8,[42,3,44,0],[-26,3,46,24],[-40,18,72],[38,16,80],2),
 P(.54,-51,-56,26,12,0,8,[-26,3,40,24],[44,3,50,0],[40,20,76],[-38,22,66],3),
 P(.7,-36,-34,24,2,-6,-10,[40,2,12,-8],[-26,8,66,28],[-18,62,24],[22,26,44],4),
 P(.8,-29,-21,22,-5,-15,-24,[20,-4,24,0],[-40,15,102,34],[-34,82,14],[2,38,42]),
 P(.88,-25,-13,17,4,-15,4,[4,-6,24,0],[20,13,30,44],[14,72,20],[-28,38,34]),
 P(1.02,-22,-4,2,12,-10,24,[-8,-5,10,24],[60,20,24,34],[58,34,40],[-48,42,24],2),
 P(1.28,-18,6,-2,8,-2,10,[-16,3,18,20],[30,3,24,0],[24,24,34],[-20,26,34]),
 P(1.7,-14,10,4,3,0,0,[4,6,8,0],[-4,6,8,0],[2,14,22],[2,14,22]),
 P(2.6,-14,10,4,3,0,0,[4,6,8,0],[-4,6,8,0],[2,14,22],[2,14,22])];
function pose(t){let i=0;while(i<K.length-2&&t>K[i+1].t)i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],u=cl((t-b.t)/(c.t-b.t),0,1),h=c.t-b.t;
 return b.v.map((_,j)=>{const m1=i?(c.v[j]-a.v[j])/(c.t-a.t)*h*.8:0,m2=i<K.length-2?(d.v[j]-b.v[j])/(d.t-b.t)*h*.8:0,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b.v[j]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c.v[j]+(u3-u2)*m2})}
const GUARDA=[0,0,180,16,0,0, 26,20,48,0, 26,20,48,0, 24,44,40, 24,44,40, 0];
const vuelo=(s,q)=>[0,0,180,mix(16,4,q),s*mix(0,72,q),0,...(s>0?[mix(26,-6,q),20,mix(48,14,q),30*q,mix(26,40,q),20,mix(48,70,q),20*q]:[mix(26,40,q),20,mix(48,70,q),20*q,mix(26,-6,q),20,mix(48,14,q),30*q]),mix(24,150,q),mix(44,14,q),mix(40,10,q),mix(24,150,q),mix(44,14,q),mix(40,10,q),q*42];

// ---------- esqueleto: y arriba, z hacia el arco, en centímetros
const PIT=15*R;
function huesos(v){const[x,z,yaw,lean,roll,tw,lf,la,lk,lp,rf,ra,rk,rp,af,aa,ae,bf,ba,be,hop]=v;
 const giro=(p,y)=>[p[0]*Math.cos(y)+p[2]*Math.sin(y),p[1],-p[0]*Math.sin(y)+p[2]*Math.cos(y)],mas=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
 const Y=yaw*R,T=(yaw+tw)*R,acostado=Math.abs(roll)>30,rr=roll*R;
 const vira=p=>acostado?[p[0]*Math.cos(rr)+p[1]*Math.sin(rr),-p[0]*Math.sin(rr)+p[1]*Math.cos(rr),p[2]]:p;
 const dir=(fl,ab,s,y)=>vira(giro([Math.sin(ab*R)*s,-Math.cos(fl*R)*Math.cos(ab*R),Math.sin(fl*R)*Math.cos(ab*R)],y));
 const o=[0,0,0],J={},ro=acostado?0:rr*.8;
 J.up=vira(giro([Math.sin(ro),Math.cos(ro)*Math.cos(lean*R),Math.sin(lean*R)],Y));
 for(const[n,s,f,a,k,p]of[['L',-1,lf,la,lk,lp],['R',1,rf,ra,rk,rp]]){const h=J['h'+n]=mas(o,vira(giro([s*9,ro*-10*s,0],Y))),kn=J['k'+n]=mas(h,dir(f,a,s,Y),44),an=J['a'+n]=mas(kn,dir(f-k,a*.7,s,Y),42);J['t'+n]=mas(an,dir(f-k+90-p,a*.3+7,s,Y),17);J['e'+n]=mas(an,dir(f-k+90-p,0,s,Y),-5);J['s'+n+'d']=dir(f-k,a*.7,s,Y)}
 J.n=mas(o,J.up,51);J.c=mas(o,J.up,47);
 for(const[n,s,f,a,e]of[['L',-1,af,aa,ae],['R',1,bf,ba,be]]){const h=J['s'+n]=mas(J.c,vira(giro([s*17.5,-ro*s*14,0],T))),el=J['b'+n]=mas(h,dir(f,a,s,T),30),w=J['m'+n]=mas(el,dir(f+e,a*.62,s,T),26);J['g'+n]=mas(w,dir(f+e+8,a*.5,s,T),9)}
 J.H=mas(J.n,vira(giro([Math.sin(ro)*.5,1,.22+lean/90],Y)),15.2);
 const bajo=Math.min(J.aL[1]-8,J.aR[1]-8,J.tL[1]-4,J.tR[1]-4),dy=-bajo+hop;
 for(const k in J)if(!/up|d$/.test(k)){J[k]=[J[k][0],J[k][1]+dy,J[k][2]]}
 J.yaw=Y;J.tw=T;J.x=x;J.z=z;J.acostado=acostado;return J}
const pr=p=>({x:p[0],y:-(p[1]*Math.cos(PIT)+p[2]*Math.sin(PIT)),z:p[2]*Math.cos(PIT)-p[1]*Math.sin(PIT)*.2,k:1-p[2]/900});

// ---------- estilos
const EST=[
 {n:'A',cab:1.22,gor:1.1,cel:true},
 {n:'B',cab:1.1,gor:1.05},
 {n:'C',cab:.97,gor:.95,real:true}];
const CL={boca:{n:'Boca',a:'#17418f',b:'#ffc928',s:'#17418f',m:'#17418f',v:'#ffc928',p:6,c:'#ffffff'},river:{n:'River',a:'#f6f4f1',b:'#d9222f',s:'#1b1b22',m:'#f6f4f1',v:'#d9222f',p:3,c:'#17171c'},racing:{n:'Racing',a:'#8cc8ec',b:'#ffffff',s:'#1a2347',m:'#8cc8ec',v:'#ffffff',p:1,c:'#17171c'}};
const ARQ={a:'#ef7d1e',b:'#ef7d1e',s:'#1d1e27',m:'#ef7d1e',v:'#ffffff',p:0,c:'#ffffff',guante:'#f4f4f4'};
const PIEL='#b87a52',PELO='#1d1413',SOM='#101a44',LUZ='#ffe3ae';

// figura en su propio lienzo: E escala px/cm, (ox,oy) = punto del piso bajo la cadera
function figura(v,est,kit,W,H,E,ox,oy,frente){
 const J=huesos(v),F=hoja(W,H),f=F.getContext('2d'),L=hoja(W,H),l=L.getContext('2d'),S=hoja(W,H),s=S.getContext('2d'),q={};for(const k in J)if(Array.isArray(J[k])&&!/up|d$/.test(k))q[k]=pr(J[k]);
 const g=est.gor,partes=[],abs=(c)=>c.setTransform(E,0,0,E,ox,oy),nol=c=>c.setTransform(1,0,0,1,0,0);
 const pieza=(z,dib,o={})=>partes.push({z,dib,o});
 const silueta=(dx,dy,bl,col,al)=>{nol(s);s.globalCompositeOperation='source-over';s.clearRect(0,0,W,H);s.fillStyle=col;s.fillRect(0,0,W,H);s.globalCompositeOperation='destination-out';s.filter=bl?`blur(${bl*E}px)`:'none';s.drawImage(L,dx*E,dy*E);s.filter='none';nol(l);l.globalCompositeOperation='source-atop';l.globalAlpha=al;l.drawImage(S,0,0);l.globalAlpha=1;l.globalCompositeOperation='source-over'};
 function pinta({dib,o}){nol(l);l.globalCompositeOperation='source-over';l.clearRect(0,0,W,H);abs(l);dib(l);const k=o.k??1;
  if(est.cel){silueta(3.1*k,-1.1*k,.12,SOM,.4);silueta(-1.1*k,.5*k,.12,LUZ,o.piel?.45:.3)}
  else if(!est.real){silueta(4.4*k,-2*k,2.6*k,SOM,.66);silueta(-2.2*k,1.2*k,1.3*k,LUZ,.5)}
  else{silueta(6.4*k,-2.6*k,3.4*k,'#070b26',.84);silueta(1.2*k,-.6*k,.7*k,'#070b26',.3);silueta(-3*k,1.6*k,2*k,LUZ,.42);silueta(-.9*k,.45*k,.28*k,'#fff3d6',.85);silueta(.5*k,.2*k,.35*k,'#6f9bff',.22)}
  // sombra de contacto sobre lo que ya está dibujado
  if(!o.sinSombra){nol(f);f.globalCompositeOperation='source-atop';f.filter=est.cel?'none':`blur(${1.6*E}px)`;nol(s);s.globalCompositeOperation='source-over';s.clearRect(0,0,W,H);s.drawImage(L,0,0);s.globalCompositeOperation='source-in';s.fillStyle='#0a1033';s.fillRect(0,0,W,H);f.globalAlpha=est.cel?.28:.5;f.drawImage(S,-1.3*E,1.9*E);f.globalAlpha=1;f.filter='none';f.globalCompositeOperation='source-over'}
  nol(f);f.drawImage(L,0,0)}
 // tramo con perfil de anchos: [posición, izquierda, derecha]
 const perfil=(c,a,b,pf,tapa=1)=>{const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,ux=dx/d,uy=dy/d,nx=-uy,ny=ux,k=(a.k+b.k)/2,I=[],D=[];for(const[t,wl,wr]of pf){const x=a.x+dx*t,y=a.y+dy*t;I.push([x+nx*wl*k,y+ny*wl*k]);D.push([x-nx*wr*k,y-ny*wr*k])}
  c.beginPath();c.moveTo(...I[0]);suave(c,I);c.lineTo(...D[D.length-1]);suave(c,D.reverse());c.closePath();c.fill();if(tapa){const p0=pf[0],p1=pf[pf.length-1];for(const[p,w]of[[a,(p0[1]+p0[2])/2],[b,(p1[1]+p1[2])/2]])if(tapa&(p==a?1:2)){c.beginPath();c.arc(p.x,p.y,w*k,0,7);c.fill()}}};
 const suave=(c,p)=>{for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],e=p[Math.min(p.length-1,i+2)];c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}};
 const cerrada=(c,p)=>{const n=p.length;c.beginPath();c.moveTo(...p[0]);for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],d=p[(i+1)%n],e=p[(i+2)%n];c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}c.closePath()};
 const en=(a,b,t)=>({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t),z:mix(a.z,b.z,t),k:mix(a.k,b.k,t)});
 // mancha suave: músculos y pliegues
 const roce=(c,x1,y1,x2,y2,w,col,al,cx=(x1+x2)/2,cy=(y1+y2)/2)=>{if(est.cel)return;c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=al;c.filter=`blur(${w*.42*E}px)`;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(cx,cy,x2,y2);c.stroke();c.restore()};
 const pliegue=(c,x1,y1,x2,y2,w,al,cx,cy)=>{roce(c,x1,y1,x2,y2,w,'#0a1033',al,cx,cy);roce(c,x1+w*.7,y1-w*.35,x2+w*.7,y2-w*.35,w*.7,'#fff3d6',al*.62,cx===undefined?undefined:cx+w*.7,cy===undefined?undefined:cy-w*.35)};
 const trama=(c,x,y,a,b)=>{if(!est.real||E<2)return;c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=.1;c.lineWidth=.22;for(let i=-b;i<b;i+=.75){c.strokeStyle='#fff';c.beginPath();c.moveTo(x-a,y+i);c.lineTo(x+a,y+i);c.stroke()}c.globalAlpha=.08;for(let i=-a;i<a;i+=.75){c.strokeStyle='#000';c.beginPath();c.moveTo(x+i,y-b);c.lineTo(x+i,y+b);c.stroke()}c.restore()};

 const zt=(q.sL.z+q.sR.z)/4+(q.hL.z+q.hR.z)/4-3;
 // ---- piernas
 for(const n of['L','R']){const sg=n=='L'?-1:1,h=q['h'+n],k=q['k'+n],a=q['a'+n],t=q['t'+n],e=q['e'+n],af=sg<0?[1,.86]:[.86,1];
  // rodilla y muslo a la vista
  pieza((h.z+k.z*3)/4+.6,c=>{c.fillStyle=PIEL;perfil(c,en(h,k,.4),k,[[0,8.6*g,8.6*g],[.55,7*g,7*g],[1,5.3*g,5.3*g]],2);perfil(c,k,en(k,a,.3),[[0,5.3*g,5.3*g],[1,5.6*g,5.6*g]],1);
   if(!frente){roce(c,k.x-2.6,k.y-9,k.x-1.8,k.y+3,1.6,'#4a2016',.5);roce(c,k.x+2.6,k.y-9,k.x+1.8,k.y+3,1.6,'#4a2016',.42);roce(c,k.x-2.5,k.y+1,k.x+2.5,k.y+1,1.2,'#4a2016',.4)}else{roce(c,k.x-3,k.y+3,k.x+3,k.y+3,1.4,'#4a2016',.45);roce(c,k.x,k.y-1.5,k.x+1,k.y+.5,4,'#ffd9ac',.3)}},{piel:1});
  // media
  pieza((k.z+a.z)/2,c=>{c.fillStyle=kit.m;const i=en(k,a,.17);perfil(c,i,a,[[0,5.7*g,5.7*g],[.2,6.5*g*af[0],6.5*g*af[1]],[.42,5.9*g*af[0],5.9*g*af[1]],[.75,3.8*g,3.8*g],[1,3.5*g,3.5*g]],2);
   c.save();c.globalCompositeOperation='source-atop';c.fillStyle=kit.v;perfil(c,en(k,a,.2),en(k,a,.27),[[0,9,9],[1,9,9]],0);c.restore();
   if(!frente){roce(c,mix(k.x,a.x,.32)-.4,mix(k.y,a.y,.32),mix(k.x,a.x,.55),mix(k.y,a.y,.55),1.5,'#0a1033',.34);roce(c,mix(k.x,a.x,.3)+2.6,mix(k.y,a.y,.3),mix(k.x,a.x,.46)+2.2,mix(k.y,a.y,.46),2.4,'#fff3d6',.26)}
   for(const u of[.86,.93])pliegue(c,mix(k.x,a.x,u)-3.6,mix(k.y,a.y,u)+.6,mix(k.x,a.x,u)+3.6,mix(k.y,a.y,u)-.4,.8,.42);if(est.real&&E>2){c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=.09;c.strokeStyle='#000';c.lineWidth=.25;for(let i=-7;i<8;i+=.8){c.beginPath();c.moveTo(k.x+i,k.y);c.lineTo(a.x+i*.6,a.y);c.stroke()}c.restore()}});
  // botín
  pieza(Math.min(a.z,(t.z+e.z)/2)-1,c=>{const col=est.cel?'#ff5a3c':'#e9482e',ta={x:e.x,y:e.y+3.4,k:e.k},pu={x:t.x,y:t.y+.4,k:t.k},me=en(ta,pu,.68);
   c.fillStyle='#16161d';perfil(c,{...ta,y:ta.y+1.3},{...me,y:me.y+1.3},[[0,3.5,3.5],[1,4.6,4.6]],3);perfil(c,{...me,y:me.y+1.3},{...pu,y:pu.y+1.3},[[0,4.6,4.6],[1,3.2,3.2]],3);
   c.fillStyle=col;perfil(c,a,ta,[[0,3.9,3.9],[1,3.8,3.8]],3);perfil(c,ta,me,[[0,3.7,3.7],[1,4.5,4.5]],3);perfil(c,me,pu,[[0,4.5,4.5],[1,3,3]],3);perfil(c,a,me,[[0,3.7,3.7],[1,4.1,4.1]],3);
   if(!frente){c.save();c.globalCompositeOperation='source-atop';c.fillStyle='#fff';c.globalAlpha=.9;c.fillRect(ta.x-.7,ta.y-5,1.4,5.4);c.restore();roce(c,a.x-3,a.y-1.2,a.x+3,a.y-1.2,1,'#2a0610',.6)}else{c.save();c.globalCompositeOperation='source-atop';c.strokeStyle='#fff';c.lineWidth=.8;for(let i=0;i<3;i++){const m=en(a,pu,.45+i*.14);c.beginPath();c.moveTo(m.x-1.9,m.y);c.lineTo(m.x+1.9,m.y);c.stroke()}c.restore()}
   // suela a la vista cuando el pie queda atrás
   if(!frente&&J['t'+n][1]<J['e'+n][1]-7){c.fillStyle='#1b1b24';perfil(c,{...ta,y:ta.y+.6},{...me,y:me.y+.6},[[0,2.8,2.8],[.5,2.5,2.5],[1,3.8,3.8]],3);perfil(c,me,pu,[[0,3.8,3.8],[1,2.4,2.4]],3);c.fillStyle='#ffc928';for(const[u,w]of[[.03,1.5],[.55,2.3],[.8,2],[1,.1]]){const m=en(ta,pu,u);for(const x of[-w,w]){c.beginPath();c.arc(m.x+x,m.y+.6,.75,0,7);c.fill()}}}},{k:.62});
  // pierna del pantalón
  pieza(Math.max((h.z*2+k.z)/3-.8,zt+1.5),c=>{c.fillStyle=kit.s;const fin=en(h,k,.6),vu=J.acostado?0:cl((h.z-k.z)*.04,-1,1);perfil(c,{...h,y:h.y-1},fin,[[0,8*g,8*g],[.5,9.8*g,9.8*g],[1,10.6*g+(sg>0?vu:.8),10.6*g+(sg<0?vu:.8)]],1);
   c.save();c.globalCompositeOperation='source-atop';c.fillStyle=kit.v;c.globalAlpha=.95;const x=h.x+sg*7*g,X=fin.x+sg*7*g;c.beginPath();c.moveTo(x,h.y-8);c.lineTo(x+1.7,h.y-8);c.lineTo(X+1.7,fin.y+4);c.lineTo(X,fin.y+4);c.fill();c.restore();
   pliegue(c,h.x-sg*7,h.y+3,fin.x+sg*5,fin.y-3,2.6,.42);pliegue(c,h.x-sg*2,h.y+1,fin.x+sg*1,fin.y,1.9,.34);pliegue(c,h.x+sg*5,h.y+2,fin.x-sg*4,fin.y,1.7,.25);roce(c,fin.x-10,fin.y-1.6,fin.x+10,fin.y-1.6,.6,'#0a1033',.4);trama(c,h.x,h.y+12,16,22)})}
 // ---- cadera
 {const a=q.hL,b=q.hR,m=en(a,b,.5),w=Math.hypot(11*Math.cos(J.yaw),9*Math.sin(J.yaw))+3.4;pieza(Math.max(m.z-1.4,zt+1),c=>{c.fillStyle=kit.s;c.beginPath();const y=m.y-1,u=pr(J.up);u.x=J.up[0];c.moveTo(m.x-w+u.x*10,y-11);c.lineTo(m.x+w+u.x*10,y-11);c.quadraticCurveTo(b.x+11,b.y,b.x+9.5,b.y+8);c.quadraticCurveTo(m.x,m.y+12,a.x-9.5,a.y+8);c.quadraticCurveTo(a.x-11,a.y,m.x-w+u.x*10,y-11);c.fill();if(!frente){pliegue(c,m.x,m.y-4,m.x+.5,m.y+9,1.8,.42);roce(c,a.x+1,a.y-1,a.x+3,a.y+3,7,'#fff3d6',.14);roce(c,b.x-1,b.y-2,b.x+1,b.y+2,7,'#fff3d6',.2)}},{sinSombra:1})}
 // ---- torso
 const sl=q.sL,sr=q.sR,nn=q.n,hm=en(q.hL,q.hR,.5),sm=en(sl,sr,.5);let dx=sr.x-sl.x,dy=sr.y-sl.y;const inv=frente?-1:1;dx*=inv;dy*=inv;const dl=Math.hypot(dx,dy)||1,Dx=dx/dl,Dy=dy/dl,aw=Math.hypot(17.5*Math.cos(J.tw),10.5*Math.sin(J.tw)),bw=Math.hypot(15*Math.cos(J.yaw),11*Math.sin(J.yaw));
 {const izq=inv>0?sl:sr,der=inv>0?sr:sl,bajo={x:hm.x+(hm.x-sm.x)*.12,y:hm.y+(hm.y-sm.y)*.12+1.5},pt=(t,w)=>[mix(sm.x,bajo.x,t)+Dx*w,mix(sm.y,bajo.y,t)+Dy*w*(1-t*.7)];
 pieza(sm.z*.5+hm.z*.5-3,c=>{c.fillStyle=kit.a;const nk=[nn.x-Dx*5.6,nn.y-Dy*5.6+.4],nk2=[nn.x+Dx*5.6,nn.y+Dy*5.6+.4];
   cerrada(c,[nk,[mix(nk[0],izq.x,.55),mix(nk[1],izq.y,.55)-2.6],[izq.x-Dx*3.4,izq.y-Dy*3.4-2],pt(.2,-aw*1.02),pt(.62,-mix(aw,bw,.7)*.92*g),pt(1,-(bw+3.6)*g),[bajo.x,bajo.y+1.6],pt(1,(bw+3.6)*g),pt(.62,mix(aw,bw,.7)*.92*g),pt(.2,aw*1.02),[der.x+Dx*3.4,der.y+Dy*3.4-2],[mix(nk2[0],der.x,.55),mix(nk2[1],der.y,.55)-2.6],nk2]);c.fill();
   c.save();c.globalCompositeOperation='source-atop';const W1=aw+3;c.transform(Dx*W1,Dy*W1,(bajo.x-sm.x),(bajo.y-sm.y),sm.x,sm.y);c.fillStyle=kit.b;
   if(kit.p==1)for(const x of[-.86,-.36,.14,.64])c.fillRect(x,-.3,.24,1.6);
   if(kit.p==6)c.fillRect(-2,.24,4,.25);
   if(kit.p==3){c.beginPath();c.moveTo(-1.15,-.25);c.lineTo(-.55,-.25);c.lineTo(1.2,1.0);c.lineTo(1.2,1.35);c.lineTo(.72,1.2);c.fill()}c.restore();
   // tela
   const p=(x,y)=>pt(y,x*aw),li=(x1,y1,x2,y2,w,al,X,Y)=>pliegue(c,...p(x1,y1),...p(x2,y2),w,al,...(X===undefined?[]:p(X,Y))),tor=cl((J.tw-J.yaw)/R/25,-1,1);
   if(!frente){roce(c,...p(-.42,.12),...p(-.36,.36),6.5,'#fff3d6',.15);roce(c,...p(.42,.1),...p(.4,.34),7,'#fff3d6',.24);roce(c,...p(0,.08),...p(0,.8),2.2,'#0a1033',.3);roce(c,...p(-.7,.3),...p(-.3,.44),2.6,'#0a1033',.26);roce(c,...p(.7,.3),...p(.32,.44),2.6,'#0a1033',.2)}
   else{roce(c,...p(-.5,.26),...p(.5,.26),3,'#0a1033',.22,...p(0,.36))}
   li(-.9,.24,-.2,.6,2.2,.4,-.6,.5);li(.9,.24,.25,.56,2.2,.34,.6,.48);li(-.85,.66,.5+tor*.3,.86,2.4,.44,-.2,.86);li(.85,.62,-.2+tor*.3,.8,2,.36,.4,.8);li(-.6,.82,.1,.98,1.7,.4);li(.7,.8,.2,.99,1.7,.34);li(-.3,.7,.35,.76,1.3,.26,0,.8);
   roce(c,bajo.x-20,bajo.y-1.4,bajo.x+20,bajo.y-1.4,.6,'#0a1033',.45);trama(c,mix(sm.x,bajo.x,.5),mix(sm.y,bajo.y,.5),24,34);
   // cuello
   c.save();c.globalCompositeOperation='source-atop';c.strokeStyle=kit.b==kit.a?'#1d1e27':kit.b;c.lineWidth=2.2;c.beginPath();c.moveTo(nk[0]-1.4,nk[1]+.2);c.quadraticCurveTo(nn.x,nn.y+(frente?6.5:3.4),nk2[0]+1.4,nk2[1]+.2);c.stroke();c.restore();
   if(!frente){c.save();c.transform(Dx*aw/17.5,Dy*aw/17.5,(bajo.x-sm.x)/52,(bajo.y-sm.y)/52,sm.x,sm.y);c.globalCompositeOperation='source-atop';c.textAlign='center';c.font='24px Anton,Impact,sans-serif';c.lineJoin='round';const out=kit.c=='#ffffff'?mz(kit.a,'#0a1033',.35):'#ffffff';c.lineWidth=2.4;c.strokeStyle=out;c.strokeText('10',0,33);c.fillStyle=kit.c;c.fillText('10',0,33);c.restore();li(-.25,.5,.3,.42,1.2,.18);li(.1,.3,.35,.56,1.4,.16)}
  })}
 // ---- brazos
 for(const n of['L','R']){const s0=q['s'+n],b=q['b'+n],m=q['m'+n],gg=q['g'+n],sg=n=='L'?-1:1;
  const zb=s0.z*.35+b.z*.65+(b.z>s0.z+4?4:-5);
  pieza(zb+.4,c=>{c.fillStyle=PIEL;if(kit.guante)c.fillStyle=kit.a;perfil(c,en(s0,b,.3),b,[[0,5.6*g,5.6*g],[.5,5.4*g,5.4*g],[1,4.1*g,4.1*g]],3);const u=en(s0,b,.75);roce(c,u.x+1.2,u.y-3,u.x+1,u.y+3,3,'#ffd9ac',.22)},{piel:!kit.guante,k:.75});
  pieza((b.z+m.z)/2+(m.z>s0.z+6?3:-6),c=>{c.fillStyle=kit.guante?kit.a:PIEL;perfil(c,b,m,[[0,4.1*g,4.1*g],[.28,4.7*g,4.5*g],[.7,3.2*g,3.2*g],[1,2.5*g,2.5*g]],3);
   const hx=gg.x-m.x,hy=gg.y-m.y,an=Math.atan2(hy,hx);c.save();c.translate(mix(m.x,gg.x,.55),mix(m.y,gg.y,.55));c.rotate(an);const G=kit.guante?1.55:1;c.fillStyle=kit.guante||PIEL;c.beginPath();c.roundRect(-4.2*G,-3.3*G,7.6*G,6.6*G,2.4*G);c.fill();for(let i=0;i<4;i++){c.beginPath();c.roundRect(1.5*G,(-3.3+i*1.68)*G,(i==0||i==3?5:6.1)*G,1.5*G,.75*G);c.fill()}c.save();c.rotate(-.65*sg);c.beginPath();c.roundRect(-1.5*G,-4.4*G*sg-.8*G,5.4*G,1.8*G,.9*G);c.fill();c.restore();if(kit.guante){c.fillStyle='#1d1e27';c.fillRect(-6,-3.4*G,3,6.8*G)}c.restore()},{piel:!kit.guante,k:.7});
  pieza(b.z<s0.z-9?zb-.4:zt+.5,c=>{c.fillStyle=kit.a;const fi=en(s0,b,kit.guante?.8:.58);perfil(c,s0,fi,[[0,6.1*g,6.1*g],[.45,6.9*g,6.9*g],[1,7.3*g,7.3*g]],1);c.save();c.globalCompositeOperation='source-atop';if(kit.p==1){c.fillStyle=kit.b;perfil(c,s0,fi,[[-.6,1.5,1.5],[1,1.7,1.7]],0)}c.fillStyle=kit.b==kit.a?mz(kit.a,'#000000',.25):kit.b;perfil(c,en(s0,fi,.9),en(s0,fi,1.1),[[0,12,12],[1,12,12]],0);c.restore();pliegue(c,s0.x-sg*4,s0.y+3,fi.x+sg*3,fi.y-2,1.8,.38);pliegue(c,s0.x+sg*1,s0.y-2,fi.x+sg*5,fi.y-3,1.5,.26);trama(c,s0.x,s0.y+8,16,18)},{k:.6,sinSombra:1})}
 // ---- cuello y cabeza
 const hd=q.H,cb=est.cab;pieza(hm.z*.3+nn.z*.7-(frente?2:1.5),c=>{c.fillStyle=PIEL;perfil(c,{...nn,y:nn.y+2},hd,[[0,6.6*g,6.6*g],[.4,5.5*g,5.5*g],[1,5.6*g,5.6*g]],2);if(!frente){roce(c,nn.x-2,nn.y+1,hd.x-2,hd.y+7,1.4,'#4a2016',.35);roce(c,nn.x+2,nn.y+1,hd.x+2,hd.y+7,1.4,'#4a2016',.3)}},{piel:1,k:.7});
 pieza(-999,c=>{c.save();c.translate(hd.x,hd.y);const inc=J.acostado?Math.atan2(J.up[0],J.up[1]):Math.atan2(J.up[0],1)*.6;c.rotate(inc);c.scale(cb,cb);
   c.fillStyle=PIEL;for(const e of[-1,1]){c.beginPath();c.ellipse(e*7.9,1.2,1.7,3,e*.15,0,7);c.fill()}
   c.beginPath();c.moveTo(-7.6,-2);c.bezierCurveTo(-8.4,-14.5,8.4,-14.5,7.6,-2);c.bezierCurveTo(7.6,5,6,9.4,frente?2.6:4.8,frente?12:9.6);c.quadraticCurveTo(0,frente?13:10.4,frente?-2.6:-4.8,frente?12:9.6);c.bezierCurveTo(-6,9.4,-7.6,5,-7.6,-2);c.fill();
   if(!frente){// nuca con degradé de peluquería
    const d=c.createLinearGradient(0,-12,0,8.6);d.addColorStop(0,PELO);d.addColorStop(.62,PELO);d.addColorStop(.8,est.cel?PELO:PELO+'d0');d.addColorStop(1,est.cel?PELO:PELO+'10');c.fillStyle=d;c.beginPath();c.moveTo(-7.9,1.4);c.bezierCurveTo(-9.6,-16.2,9.6,-16.2,7.9,1.4);c.quadraticCurveTo(6.6,2.4,6.2,5);c.quadraticCurveTo(4,8.4,0,7.8);c.quadraticCurveTo(-4,8.4,-6.2,5);c.quadraticCurveTo(-6.6,2.4,-7.9,1.4);c.fill();
    if(!est.cel){c.save();c.globalCompositeOperation='source-atop';c.lineCap='round';sem=7;const N=est.real?520:90;for(let i=0;i<N;i++){const a=rn()*6.28,r0=Math.sqrt(rn()),x=Math.cos(a)*7.6*r0,y=-4.6+Math.sin(a)*8.4*r0,l=est.real?1.5:2.6;c.globalAlpha=(est.real?.34:.3)*(y>1?.5:1);c.strokeStyle=rn()<.42+x*.03?'#8a6a55':'#050304';c.lineWidth=est.real?.22:.5;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+x*.05,y+l*.5,x+x*.14+(rn()-.5)*.7,y+l);c.stroke()}c.restore();roce(c,2.6,-10.5,5.6,-5,2.6,'#ffe3ae',.3)}}
   else{c.fillStyle=PELO;c.beginPath();c.moveTo(-8,-1);c.bezierCurveTo(-9.6,-16.5,9.6,-16.5,8,-1);c.quadraticCurveTo(7,-5.6,5,-7.2);c.quadraticCurveTo(0,-8.6,-5,-7);c.quadraticCurveTo(-7,-5.4,-8,-1);c.fill();
    for(const e of[-1,1]){c.fillStyle='#f7efe6';c.beginPath();c.ellipse(e*3.2,-.6,1.6,.85,0,0,7);c.fill();c.fillStyle='#1c0f0a';c.beginPath();c.arc(e*3.2,-.6,.85,0,7);c.fill();c.strokeStyle=PELO;c.lineWidth=.9;c.lineCap='round';c.beginPath();c.moveTo(e*1.5,-2.5);c.lineTo(e*4.8,-3.1);c.stroke()}
    roce(c,.8,-1,1.3,3.6,1.6,'#4a2016',.4);c.strokeStyle='#6b2f22';c.lineWidth=.6;c.beginPath();c.moveTo(-1.4,3.9);c.quadraticCurveTo(0,4.7,1.4,3.9);c.stroke();c.lineWidth=.9;c.beginPath();c.moveTo(-2.3,7.2);c.lineTo(2.3,7.2);c.stroke();roce(c,-5,7,5,7,4,'#2a1712',.3,0,14)}
   c.restore()},{piel:1,k:.8});
 partes.sort((a,b)=>b.z-a.z).forEach(pinta);return{F,J,q}}

function pelota(c,x,y,r,rot,est){c.save();c.translate(x,y);const g=c.createRadialGradient(r*.35,-r*.4,r*.1,0,0,r*1.05);g.addColorStop(0,'#fff');g.addColorStop(.55,'#f1f0ee');g.addColorStop(1,est.cel?'#c9cbd8':'#7d84a3');c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=g;c.fill();c.clip();c.rotate(rot);c.fillStyle='#1c1d28';for(let i=0;i<6;i++){const a=i*1.2566,d=i==5?0:r*.86,w=i==5?r*.34:r*.32;c.beginPath();for(let j=0;j<5;j++){const b=a+j*1.2566+(i==5?0:Math.PI);c.lineTo(Math.cos(a)*d+Math.cos(b)*w,Math.sin(a)*d+Math.sin(b)*w)}c.fill()}c.restore()}
const sombra=(c,x,y,a,b,al)=>{c.save();c.translate(x,y);c.scale(a,b);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(6,20,34,${al})`);g.addColorStop(.5,`rgba(6,20,34,${al*.6})`);g.addColorStop(1,'rgba(6,20,34,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()};


// ---------- mundo: las mismas medidas y tiempos del juego
const CX=361,G={l:203,r:520,top:110,line:220},SPOT={x:361,y:374},HOME={x:361,y:188},XL=-119,YA=-84,VW=960,VH=600,TAU=Math.PI*2;
const TU={arrow:390,commit:.5,gk:415,react:.23,run:.88,flight:.46,rise:520};
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const kit=(a,b,s,m,v,p,c)=>({a,b,s,m,v,p,c});
const CLUB={
 dock:{n:'Dock Sud',e:0,k:kit('#ffd21f','#1d4a9e','#1d4a9e','#ffd21f','#1d4a9e',0,'#1d4a9e'),t:['DOCK SUD','EL DOCKE'],h:'empujon'},
 chicago:{n:'Nueva Chicago',e:0,k:kit('#0f7d3d','#1b1b1f','#1b1b1f','#0f7d3d','#1b1b1f',1,'#ffffff'),t:['MATADEROS','CHICAGO'],h:'apuro'},
 banfield:{n:'Banfield',e:1,k:kit('#0f7d3d','#ffffff','#ffffff','#0f7d3d','#ffffff',1,'#17171c'),t:['BANFIELD','EL TALADRO'],h:'silbido'},
 chaca:{n:'Chacarita',e:1,k:kit('#d6162a','#1b1b1f','#1b1b1f','#1b1b1f','#ffffff',1,'#ffffff'),t:['CHACARITA','FUNEBREROS'],h:'bombo'},
 barracas:{n:'Barracas Central',e:1,k:kit('#d6162a','#ffffff','#d6162a','#ffffff','#d6162a',1,'#17171c'),t:['BARRACAS','EL GUAPO'],h:'apuro'},
 boca:{n:'Boca',e:2,k:kit('#16387f','#ffd21f','#16387f','#16387f','#ffd21f',6,'#ffffff'),t:['LA BOCA','XENEIZES'],h:'ola'},
 central:{n:'Rosario Central',e:2,k:kit('#1a3f94','#ffd21f','#1a3f94','#ffd21f','#1a3f94',1,'#ffffff'),t:['ARROYITO','CANALLAS'],h:'pulso'}};
const VIS=kit('#8cc8ec','#ffffff','#1a2347','#1a2347','#ffffff',1,'#17171c');
const HOST={
 empujon:['Te empujan a gritos','Cada tanto la tribuna grita y la flecha pega un volantazo. Justo antes se pone naranja: pateá antes o esperá a que pase.'],
 apuro:['Te apuran','Tenés menos tiempo que en cualquier otra cancha. Si dudás, el tiro sale hacia donde esté la flecha.'],
 silbido:['La silbatina crece','La flecha arranca lenta y acelera cada segundo. Cuanto más dudás, más difícil se pone.'],
 bombo:['El bombo manda','La flecha avanza con cada golpe y casi se frena en el medio. Agarrale el ritmo.'],
 ola:['La tribuna late','Cuando salta, la flecha se acelera. Cuando toma aire, se calma: ese es tu momento.'],
 pulso:['Te tiembla el pulso','La flecha avanza temblando. Va exactamente adonde la ves, pero hay que tener buena mano.']};
const PAS={
 buena:['Pasto impecable','La pelota sale igual que siempre.'],
 seca:['Cancha pelada','La pelota pica y se levanta más rápido. Mantené menos el clic o se va arriba.'],
 barro:['Cancha embarrada','La pelota pesa: sube menos y viaja más lento, así que el arquero llega un poco más.'],
 pozo:['Pozo en el punto penal','La pelota sale desviada hacia el pozo. Mirá de qué lado está y apuntá un poco al otro.']};
let muerte=false,club='boca',local=false,pasto='buena',capa,ph='aim',pt=0,clock=0,A,shot,gk,ball,lado=-1,msg='',gol=0,tot=0,net=9,netX=0,netY=0,alegre=0;

const vista=c=>c.setTransform(Z,0,0,Z,-XL*Z,-YA*Z);
let Z=1.5,OP={};const lz=c=>{const n=parseInt(c.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
const hojaV=f=>{const c=hoja(VW*Z,VH*Z),g=c.getContext('2d');vista(g);f(g);return c};
const caja=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const poli=(g,c,...p)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.fill()};
const osc=(c,t)=>mz(c,'#141a48',t),cla=(c,t)=>mz(c,'#ffe9bd',t);
// diseño del club sobre cualquier tela: x,y,w,h
function tela(g,k,x,y,w,h){caja(g,k.a,x,y,w,h);g.fillStyle=k.b;if(k.p==1){const n=Math.max(2,Math.round(w/h*1.6)),s=w/(n*2+1);for(let i=0;i<n;i++)g.fillRect(x+s*(i*2+1),y,s,h)}else if(k.p==6)g.fillRect(x,y+h*.33,w,h*.34);else if(k.p==4)g.fillRect(x+w/2,y,w/2,h);else if(k.p==2)for(let i=0;i<3;i++)g.fillRect(x,y+h*(i*2+1)/7,w,h/7);else if(k.p==3)poli(g,k.b,x,y,x+w*.24,y,x+w,y+h,x+w*.76,y+h);else if(k.p==9)poli(g,k.b,x,y,x+w*.16,y,x+w/2,y+h*.62,x+w*.84,y,x+w,y,x+w/2,y+h);else{g.fillRect(x,y,w,h*.24);g.fillRect(x,y+h*.76,w,h*.24)}}
const tinta=k=>{const f=k.p==6&&lz(k.b)>.3?k.b:k.a,o=f==k.b?k.a:k.b;return[f,Math.abs(lz(f)-lz(o))>.27?o:lz(f)>.5?'#17171c':'#ffffff']};
// trapo con el nombre real del barrio o el apodo, o solo con los colores
function trapo(g,k,x,y,w,h,tx){const[f,o]=tinta(k);g.save();g.translate(x,y);g.rotate((rn()-.5)*.035);g.fillStyle='#0a10334d';g.fillRect(2,3,w,h);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(w/2,3.4,w,0);g.lineTo(w-1,h);g.quadraticCurveTo(w/2,h+3.4,1,h);g.closePath();g.clip();
 if(tx){caja(g,f,0,0,w,h+5);caja(g,o,0,0,w,2.4);caja(g,o,0,h-1.2,w,5);g.font=`${h*.66}px Anton,Impact,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=o;g.fillText(tx,w/2,h*.56,w-10)}else tela(g,k,0,0,w,h+5);
 g.fillStyle='#101a4438';for(let i=w*.2;i<w;i+=w*.3)poli(g,'#101a442e',i,0,i+5,0,i+2,h+5,i-4,h+5);g.restore()}
const PIELES=['#e8b48c','#c98d62','#a56a44','#f0c6a2'],PELOS=['#241a1e','#4b2a18','#17120f','#7a5a3a'];
function gente(g,k,x,y,e,no,up,q){const r=q*97%1,c=r<.5?k.a:r<.86?k.b:['#e8e2d6','#3c4258','#8b3f3a'][q*50%3|0],t=no?.26:.1,sk=osc(PIELES[q*4|0],t),co=osc(c,t);
 if(up){g.strokeStyle=sk;g.lineWidth=2.1*e;g.lineCap='round';g.beginPath();g.moveTo(x-3.4*e,y+5*e);g.lineTo(x-5.4*e,y-6*e);g.moveTo(x+3.4*e,y+5*e);g.lineTo(x+5.4*e,y-6*e);g.stroke();if(q*31%1<.16){const w=14*e;g.save();g.translate(x-w/2,y-9*e);g.fillStyle=osc(k.a,t);g.fillRect(0,0,w,2.4*e);g.fillStyle=osc(k.b,t);g.fillRect(0,2.4*e,w,2*e);g.restore()}}
 g.fillStyle=co;g.beginPath();g.roundRect(x-4.3*e,y+2.6*e,8.6*e,12*e,3.4*e);g.fill();g.fillStyle='#101a4440';g.fillRect(x-4.3*e,y+4*e,2.6*e,10*e);
 g.fillStyle=sk;g.beginPath();g.arc(x,y,3.2*e,0,7);g.fill();g.fillStyle=osc(r<.18?k.a:PELOS[q*13%4|0],t);g.beginPath();g.arc(x,y-.7*e,3.3*e,Math.PI*.96,.12);g.fill()}

function construir(){
 const C=CLUB[club],C2=OP.dos==null?C:CLUB[OP.dos],k=C.k,e=OP.e??C.e,KX=x=>x<CX?k:C2.k,CT=x=>x<CX?C.t:C2.t;sem=(+club+3)*977+e*31;const no=e==2,P=[],zonas=[];
 const fila=(x0,x1,y,es,den,z=0)=>{for(let x=x0+rn()*5;x<x1;x+=9*es)if(rn()<den)P.push([x+rn()*2,y+rn()*2,es,rn(),z])};
 const ban=[];
 const fondo=hojaV(g=>{
  const cielo=[['#58a9e2','#8ccbef','#c6e8f5'],['#6d5aa8','#e07f6a','#ffc27a'],['#0c1138','#1a1f56','#33296b']][e];cielo.forEach((c,i)=>caja(g,c,XL,YA+i*36,VW,170));
  if(e==0)for(const[x,y,s]of[[-40,-52,1],[240,-60,1.2],[640,-48,.9]]){g.fillStyle='#fff';g.beginPath();for(const[a,b,r]of[[0,0,13],[16,-6,17],[35,0,12]])g.ellipse(x+a*s,y+b*s,r*s,r*.6*s,0,0,7);g.fill()}
  if(e==1){g.fillStyle='#fff0b8';g.beginPath();g.arc(700,-20,26,0,7);g.fill()}
  if(no)for(let i=0;i<60;i++)caja(g,'#ffffff99',XL+rn()*VW,YA+rn()*40,1.2,1.2);
  if(e==0){ // casas, árboles, medianera y un solo lado con tablones
   for(let x=XL;x<XL+VW;){const w=44+rn()*46,h=26+rn()*22,c=['#e2b184','#d5d9d2','#c98a68','#e9d3a6'][rn()*4|0];caja(g,c,x,42-h,w,h+40);caja(g,osc(c,.25),x,42-h,w*.22,h+40);if(rn()<.5)poli(g,'#a8523c',x-4,42-h,x+w/2,26-h,x+w+4,42-h);else{caja(g,osc(c,.35),x-2,40-h,w+4,4);if(rn()<.6){caja(g,'#7f8a96',x+w*.6,28-h,16,12);caja(g,'#5f6a78',x+w*.6+2,40-h,2,4)}}for(let i=0;i<w/22-1;i++)caja(g,'#4f6d86',x+9+i*20,52-h,9,10);x+=w+2}
   for(const[x,s]of[[40,1],[176,1.3],[420,1.1]]){caja(g,'#6b4630',x-3,20,6,40);for(const[a,b,r,c]of[[0,0,24,'#3f8a47'],[-16,8,17,'#357a3f'],[17,7,18,'#4c9c52'],[4,-12,17,'#58ab5b']]){g.fillStyle=c;g.beginPath();g.arc(x+a*s,12+b*s,r*s,0,7);g.fill()}}
   // medianera pintada con los colores del club
   caja(g,'#e9e2d2',XL,62,620,62);caja(g,k.a,XL,62,620,62);caja(g,k.b,XL,71,620,46);g.font='34px Anton,Impact,sans-serif';g.textBaseline='middle';g.textAlign='center';g.fillStyle=Math.abs(lz(k.a)-lz(k.b))>.27?k.a:lz(k.b)>.5?'#17171c':'#ffffff';g.fillText(C.t[0],88,94.5,230);g.fillText(C.t[1],345,94.5,220);for(let i=0;i<34;i++){g.fillStyle='#101a4418';g.fillRect(XL+rn()*610,62+rn()*58,8+rn()*16,3)}caja(g,'#b9b2a4',XL,59,620,4);
   for(let x=XL+20;x<470;x+=16+rn()*34)P.push([x,54,1.05,rn(),1]);
   // parrilla con techito del club
   caja(g,'#7a4a32',-104,72,92,54);for(let i=0;i<8;i++)poli(g,i%2?k.b:k.a,-112+i*13.5,64,-98.5+i*13.5,64,-96+i*13.5-2,82,-112+i*13.5-2,82);caja(g,'#2a1a18',-94,88,72,20);gente(g,k,-60,88,1.3,0,0,.33);caja(g,'#c9a06a',-100,106,84,5);
   // tablones
   poli(g,'#6d4a30',506,126,506,96,XL+VW,-10,XL+VW,126);for(let i=0;i<9;i++){const y=100-i*12.4,x=506;caja(g,i%2?'#a97b4e':'#b98a5a',x+i*4,y,VW,5);caja(g,'#5a3c28',x+i*4,y+5,VW,2.4);fila(x+i*4+8,XL+VW,y-13,1.08,.62)}caja(g,'#d8dce2',502,8,4,118);
   ban.push([540,88],[660,64],[780,88],[610,34],[740,24]);
   caja(g,'#8c949e',486,-66,5,190);caja(g,'#5b6470',470,-70,38,12);for(let i=0;i<3;i++){g.fillStyle='#e6eef2';g.beginPath();g.arc(477+i*12,-64,4,0,7);g.fill()}zonas.push([506,XL+VW,-10,110])}
  if(e==1){ // edificios con balcones y dos bandejas de cemento
   for(let x=XL;x<XL+VW;){const w=58+rn()*50,h=54+rn()*56,c=['#8d5f74','#a96f6a','#6f5a80','#b98270'][rn()*4|0];caja(g,c,x,16-h,w,h+40);caja(g,osc(c,.3),x,16-h,w*.2,h+40);for(let y=24-h;y<0;y+=17)for(let i=0;i<w/19-1;i++){const lu=rn()<.4;caja(g,lu?'#ffd98a':'#4a3f63',x+15+i*18,y,9,9);if(rn()<.42){caja(g,cla(c,.3),x+12+i*18,y+9,15,3.4);if(rn()<.5)gente(g,k,x+19+i*18,y+1,.72,0,0,rn());if(rn()<.35)tela(g,k,x+12.5+i*18,y+10,14,8)}}x+=w+1}
   caja(g,'#a59aa6',XL,0,VW,126);for(let i=0;i<9;i++){caja(g,i%2?'#b7abb2':'#a89da8',XL,2+i*13.4,VW,13.4);caja(g,'#6f6684',XL,13.6+i*13.4,VW,1.8);fila(XL,XL+VW,-6+i*13.4,1.02,.84)}
   for(const x of[70,361,652]){caja(g,'#8b8098',x-9,2,18,124);for(let y=6;y<124;y+=6)caja(g,'#6f6684',x-9,y,18,1.6)}
   for(const x of[-40,762]){caja(g,'#4b4560',x-4,-66,8,190);poli(g,'#3a3550',x-34,-80,x+34,-80,x+30,-54,x-30,-54);for(let i=0;i<10;i++){g.fillStyle='#fff3c4';g.beginPath();g.arc(x-24+i%5*12,-73+(i>4)*12,4.4,0,7);g.fill()}}
   ban.push([0,60],[140,38],[250,74],[450,42],[560,70],[720,48],[790,82],[-70,84]);zonas.push([XL,XL+VW,0,110])}
  if(e==2){ // tres bandejas con frentes pintados
   for(const[y0,h,n,es,den]of[[-66,44,4,.74,.95],[-12,52,4,.88,.96],[52,74,6,1.02,.97]]){caja(g,'#262a58',XL,y0-6,VW,h+8);for(let i=0;i<n;i++){caja(g,i%2?'#333a70':'#2c3264',XL,y0+i*h/n,VW,h/n);fila(XL,XL+VW,y0-4+i*h/n,es,den)}
    if(y0<50)zonas.push(['frente',y0+h-2])}
   ban.push([-60,-34],[110,-40],[330,-36],[560,-42],[760,-34],[-20,30],[200,24],[470,28],[690,22],[60,96],[290,88],[500,92],[720,98]);
   for(const x of[-60,780]){caja(g,'#3b416f',x-4,YA,8,30)}for(const x of[-60,210,512,780]){caja(g,'#11163f',x-40,YA+1,80,11);for(let i=0;i<7;i++){g.fillStyle='#fffbe0';g.beginPath();g.arc(x-33+i*11,YA+7,4,0,7);g.fill()}}}
 });
 const grupos=[0,1].map(up=>[0,1,2].map(n=>hojaV(g=>{P.forEach((p,i)=>{if(i%3==n)gente(g,KX(p[0]),p[0],p[1],p[2],no,up&&!p[4]&&p[3]*7%1<.85,p[3])});g.globalCompositeOperation='source-atop';for(const[y,h]of e==2?[[-80,50],[-22,56],[42,70]]:e==1?[[-12,100]]:[]){const d=g.createLinearGradient(0,y,0,y+h);d.addColorStop(0,e==2?'#0a0f3ab0':'#3a2a5c80');d.addColorStop(1,'#0a0f3a00');g.fillStyle=d;g.fillRect(XL,y,VW,h)}g.globalCompositeOperation='source-over'})));
 const frente=hojaV(g=>{
  // frentes de bandeja, con colores y nombres de verdad
  for(const z of zonas)if(z[0]=='frente'){const y=z[1];caja(g,osc(k.a,.3),XL,y,VW,13);caja(g,osc(C2.k.a,.3),CX,y,XL+VW-CX,13);let i=0;for(let x=XL+14;x<XL+VW-60;i++){const w=[74,96,58][i%3];trapo(g,KX(x),x,y-1,w,13,i%4==1?CT(x)[i%8==1?0:1]:'');x+=w+16+rn()*18}}
  // alambrado y trapos
  const a0=e==0?506:XL;g.strokeStyle='#dfe6ea55';g.lineWidth=.8;g.beginPath();for(let x=XL-50;x<XL+VW;x+=8){g.moveTo(x,94);g.lineTo(x+40,134);g.moveTo(x+40,94);g.lineTo(x,134)}g.stroke();for(let x=XL;x<XL+VW;x+=64)caja(g,'#5d6678',x,90,2.6,44);caja(g,'#7a8496',XL,92,VW,2);
  let i=1,tn=0;for(let x=a0+12;x<XL+VW-50;i++){const w=[92,62,112,70][i%4];if(x+w>XL+VW-4)break;const libre=x+w<G.l-8||x>G.r+8;trapo(g,KX(x),x,99,w,21,libre&&(i%2==1||e==0)?CT(x)[tn++%2]:'');x+=w+14+rn()*26}
  // zócalo con los colores del club, sin publicidad
  for(let x=XL;x<XL+VW;x+=48){caja(g,osc(KX(x).a,.12),x,126,48,12);caja(g,osc(KX(x).b,.08),x,126,24,12)}caja(g,'#101a4455',XL,135,VW,3);
  cesped(g,e);borde(g,k,e)});
 const luz=hojaV(g=>{const halo=(x,y,r,c)=>{const d=g.createRadialGradient(x,y,2,x,y,r);d.addColorStop(0,c+'b0');d.addColorStop(.25,c+'48');d.addColorStop(1,c+'00');g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2)};if(e==1){g.globalCompositeOperation='screen';halo(-40,-67,95,'#ffdf9a');halo(762,-67,95,'#ffdf9a');g.globalCompositeOperation='source-over'}if(e==2){g.globalCompositeOperation='screen';for(const x of[-60,210,512,780])halo(x,YA+7,78,'#ffe9b8');for(const[x,d]of[[-60,240],[780,-240]])poli(g,'#ffe9b816',x-34,YA+12,x+34,YA+12,x+d+230,520,x+d-190,520);g.globalCompositeOperation='source-over'}if(e==1)caja(g,'#ff9a5a1c',XL,YA,VW,VH);if(e==2)caja(g,'#141a4814',XL,YA,VW,VH);const v=g.createRadialGradient(CX,250,300,CX,250,620);v.addColorStop(0,'#0a103300');v.addColorStop(1,e==2?'#0a103380':'#0a103338');g.fillStyle=v;g.fillRect(XL,YA,VW,VH)});
 capa={fondo,grupos,frente,luz,ban,k,e,KX};}
function mancha(g,c,x,y,a,b){g.fillStyle=c;g.beginPath();const n=14,q=[];for(let i=0;i<n;i++){const t=i/n*TAU,r=.76+rn()*.34;q.push([x+Math.cos(t)*a*r,y+Math.sin(t)*b*r])}for(let i=0;i<n;i++){const p=q[i],s=q[(i+1)%n];i||g.moveTo((p[0]+q[n-1][0])/2,(p[1]+q[n-1][1])/2);g.quadraticCurveTo(p[0],p[1],(p[0]+s[0])/2,(p[1]+s[1])/2)}g.fill()}
function cesped(g,e){const t=pasto,V=[['#4f9f4f','#5fb05a'],['#5a9350','#6aa459'],['#2f8353','#3c9560']][e],V2=t=='seca'?['#9a9a52','#a8a45c']:t=='barro'?['#56803f','#628b47']:V,B=t=='barro'?'#6b4a2e':'#c39a5e',B2=t=='barro'?'#533722':'#ad8449';
 [138,172,220,294,382,480].forEach((y,i)=>caja(g,V2[i%2],XL,y,VW,140));
 if(t=='buena')for(let i=-9;i<9;i+=2){const h=y=>(y+210)/726;poli(g,'#ffffff12',CX+i*96*h(138),138,CX+(i+1)*96*h(138),138,CX+(i+1)*96*h(516),516,CX+i*96*h(516),516)}
 else{sem=77;for(let i=0;i<(t=='pozo'?7:22);i++){const y=150+rn()*350,s=.4+(y-138)/380;mancha(g,rn()<.5?B:B2,XL+rn()*VW,y,(16+rn()*46)*s,(4+rn()*8)*s)}mancha(g,B,CX,226,150,11);mancha(g,B2,CX+20,228,84,6);mancha(g,B,SPOT.x-22,392,104,24);mancha(g,B2,SPOT.x-40,398,60,12)}
 if(t=='barro'){sem=12;for(const[x,y,a,b]of[[250,240,56,7],[452,262,74,10],[150,352,86,13],[560,380,96,15],[330,432,110,14],[30,250,66,8],[720,300,80,11]]){mancha(g,'#3f2a1c',x,y,a*1.12,b*1.25);mancha(g,e==2?'#4a5a86':e==1?'#8a7f9c':'#8fb6cc',x,y,a,b);mancha(g,'#ffffff40',x+a*.2,y-b*.2,a*.5,b*.3)}}
 sem=5;for(let i=0;i<(t=='seca'?700:1500);i++){const y=142+rn()**1.2*372,s=.5+(y-138)/330;g.fillStyle=rn()<.5?'#0b3d3630':'#e2f79a30';g.fillRect(XL+rn()*VW,y,1.3*s,2.8*s)}
 g.strokeStyle=t=='buena'?'#fffffff0':t=='pozo'?'#ffffffc8':'#ffffff8c';for(const[y,w]of[[220,1.8],[295,2.3],[474,3.6]]){g.lineWidth=w;if(t!='buena')g.setLineDash([rn()*60+60,7,34,4,90,12]);g.beginPath();g.moveTo(XL,y);g.lineTo(XL+VW,y);g.stroke()}g.setLineDash([]);for(const s of[-1,1]){g.lineWidth=2;g.beginPath();g.moveTo(CX+s*206,220);g.lineTo(CX+s*250,295);g.stroke()}
 if(t=='seca'){sem=9;g.strokeStyle='#7d5c33';g.lineWidth=1.2;for(let i=0;i<26;i++){let x=SPOT.x-110+rn()*180,y=376+rn()*34;g.beginPath();g.moveTo(x,y);for(let j=0;j<3;j++)g.lineTo(x+=(rn()-.5)*18,y+=(rn()-.3)*7);g.stroke()}}
 g.fillStyle='#fff';g.beginPath();g.ellipse(SPOT.x,SPOT.y+7,7,2.6,0,0,7);g.fill()}

const EA=EST[0];
// ---------- la gente al borde de la cancha
function borde(g,k,e){const pant='#2a3048';
 const foto=(x,y,s,i)=>{const p=PIELES[i%4];g.fillStyle='#0a103340';g.beginPath();g.ellipse(x,y+1,17,3.4,0,0,7);g.fill();g.lineCap='round';g.strokeStyle=pant;g.lineWidth=6.4;g.beginPath();g.moveTo(x-s*6,y-5);g.lineTo(x+s*7,y-13);g.lineTo(x+s*9,y-2);g.stroke();g.fillStyle='#e9ecf2';g.beginPath();g.roundRect(x-s*4-7.5,y-27,15,24,5);g.fill();g.fillStyle='#8d97ad';g.fillRect(x-s*4-7.5,y-14,15,2.4);g.fillStyle=p;g.beginPath();g.arc(x-s*2,y-32,5,0,7);g.fill();g.fillStyle=PELOS[i%4];g.beginPath();g.arc(x-s*2,y-33,5.2,Math.PI*.95,.15);g.fill();g.strokeStyle='#e9ecf2';g.lineWidth=4.2;g.beginPath();g.moveTo(x-s*3,y-22);g.lineTo(x+s*5,y-26);g.stroke();g.fillStyle='#14151c';g.fillRect(x+s*4-4,y-34,8,7);g.fillRect(x+s*9-5,y-33,10,5.4);g.fillStyle='#7fb2d8';g.fillRect(x+s*14-1,y-33,2,5.4)};
 const pibe=(x,y,i)=>{g.fillStyle='#0a103340';g.beginPath();g.ellipse(x,y+1,11,3,0,0,7);g.fill();for(const d of[-3.6,3.6]){caja(g,PIELES[i%4],x+d-1.7,y-13,3.4,9);caja(g,k.m,x+d-1.9,y-7,3.8,6);caja(g,'#15161c',x+d-2.4,y-2,4.8,2.6)}g.fillStyle=k.s;g.beginPath();g.roundRect(x-6.6,y-23,13.2,11,2.5);g.fill();g.save();g.beginPath();g.roundRect(x-7,y-40,14,19,5);g.clip();tela(g,k,x-7,y-40,14,19);g.restore();g.strokeStyle=PIELES[i%4];g.lineCap='round';g.lineWidth=3.2;g.beginPath();g.moveTo(x-7,y-36);g.lineTo(x-8,y-25);g.lineTo(x-2,y-24);g.moveTo(x+7,y-36);g.lineTo(x+8,y-25);g.lineTo(x+3,y-24);g.stroke();g.fillStyle=PIELES[i%4];g.beginPath();g.arc(x,y-45,4.9,0,7);g.fill();g.fillStyle=PELOS[i%4];g.beginPath();g.arc(x,y-46,5.1,Math.PI*.95,.15);g.fill();pelota(g,x,y-24,5.2,i,EA)};
 if(e==0){foto(585,186,-1,1);pibe(150,188,2)}
 if(e==1){foto(118,184,1,0);foto(566,184,-1,2);pibe(48,188,1);pibe(720,188,3)}
 if(e==2){foto(76,184,1,0);foto(116,186,1,3);foto(158,184,1,1);foto(556,185,-1,2);foto(706,185,-1,0);pibe(-10,188,1);pibe(760,188,2)}}
return{CLUB,osc,mz,EA,pelota,registra(o){for(const n in CLUB)delete CLUB[n];Object.assign(CLUB,o)},armar:(c,p='buena')=>{OP=typeof p=='string'?{p}:p;Z=OP.z||1.5;club=c;pasto=OP.p||'buena';construir();return capa}}})();

const AN=(()=>{const mix=(a,b,t)=>a+(b-a)*t,PI=Math.PI,NO='#0f1638';let X,S=1,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- dibujo: sombra plana a la izquierda y filo de luz a la derecha
const D=s=>new Path2D(s),corr=(p,x,y)=>{const q=new Path2D();q.rect(-900,-900,1800,1800);q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return q};
function f(p,col,sh=1,luz=1){X.fillStyle=col;X.fill(p);if(!sh)return;X.save();X.clip(p);X.fillStyle='#101a4461';X.fill(corr(p,5*sh,-2*sh),'evenodd');if(luz){X.fillStyle='#ffe9bd80';X.fill(corr(p,-1.7*sh,.9*sh),'evenodd')}X.restore()}
const dentro=(p,g)=>{X.save();X.clip(p);g();X.restore()};
const el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
function tubo(x0,y0,cx,cy,x2,y2,w0,w2,wm=(w0+w2)/2){const I=[],Q=[],n=16;let a0,a;for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x2,y=u*u*y0+2*u*t*cy+t*t*y2,dx=u*(cx-x0)+t*(x2-cx),dy=u*(cy-y0)+t*(y2-cy);a=Math.atan2(dy,dx);if(!i)a0=a;const w=u*u*w0+2*u*t*wm+t*t*w2;I.push([x+Math.sin(a)*w,y-Math.cos(a)*w]);Q.push([x-Math.sin(a)*w,y+Math.cos(a)*w])}
 const p=new Path2D();I.forEach(q=>p.lineTo(...q));p.arc(x2,y2,w2,a-PI/2,a+PI/2);Q.reverse().forEach(q=>p.lineTo(...q));p.arc(x0,y0,w0,a0+PI/2,a0+PI*1.5);p.closePath();return p}
const raya=(d,col,w)=>{X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.stroke(D(d))};
const pon=(p,x,y,a,s,v=1)=>{const q=new Path2D(),m=new DOMMatrix().translate(x,y).rotate(a*180/PI).scale(s,s*v);q.addPath(p,m);return q};
function mano(x,y,a,s,pose,piel,v=1){const h=(p,k=.5)=>f(pon(p,x,y,a,s,v),piel,k*s);
 if(pose=='puno'){h(tubo(2,-3,8,-12,15,-8,3.6,3.4));const p=D('M-2-8Q8-12 17-8Q20 0 17 8Q8 12-2 8Z');h(p,.8);for(const i of[-3.6,.6,4.8]){const q=new Path2D();q.moveTo(10,i);q.lineTo(17,i);X.strokeStyle='#5c2c2266';X.lineWidth=1.1*s;X.stroke(pon(q,x,y,a,s,v))}return}
 if(pose=='dedo'){h(tubo(10,-5,20,-6,31,-7,3.4,2.7));h(tubo(4,-5,5,-14,13,-13,3.4,3));h(D('M-3-7Q6-10 14-7Q17 0 14 8Q6 11-3 7Z'),.8);return}
 for(let i=0;i<4;i++)h(tubo(9,-6+i*4,18,-8+i*5.4,[23,27,26,21][i],-10+i*6.6,3.4,2.7),.4);h(tubo(2,-5,4,-14,11,-18,3.6,2.9),.4);h(el(6,0,9.5,8.4),.7)}

// ---------- caras
const GES={habla:{ce:0,an:0,oj:1,pu:1,bo:.5,cu:.35},enojo:{ce:-3,an:.55,oj:.72,pu:.8,bo:.75,cu:-.7},susto:{ce:7,an:-.38,oj:1.3,pu:.45,bo:.9,cu:-.25},risa:{ce:4,an:-.12,oj:0,pu:1,bo:1,cu:1}};
let G,gn,T,k; // gesto, nombre del gesto, tiempo y grado (0 a 1)
const m=(a,b)=>mix(a,b,k);
const habla=()=>gn=='habla'?.25+Math.abs(Math.sin(T*9)*Math.cos(T*3.1))*.9:.88+Math.sin(T*7)*.12;
function ojo(x,y,r,iris='#3c2416'){const o=G.oj;if(o<.05){raya(`M${x-r} ${y+r*.3}Q${x} ${y-r*.9} ${x+r} ${y+r*.3}`,'#2a1512',r*.34);return}
 const b=(T%3.4)<.11?.08:1,ry=r*1.08*(o>1?mix(1,o,m(.6,1)):o)*b,rx=r*(o>1?mix(1,1.12,k):1),p=el(x,y,rx,ry);X.fillStyle='#fffaf0';X.fill(p);dentro(p,()=>{X.fillStyle='#101a4430';X.fillRect(x-20,y-ry,40,ry*.45);const mx=Math.sin(T*.9)*r*.22;X.fillStyle=iris;X.fill(el(x+mx,y+r*.08,r*.56*G.pu));X.fillStyle='#120a08';X.fill(el(x+mx,y+r*.08,r*.32*G.pu));X.fillStyle='#fff';X.fill(el(x+mx+r*.2,y-r*.18,r*.16))})}
const ceja=(x,y,s,l,w,col)=>{const a=G.an*m(.8,1.25),c=G.ce*m(.7,1.3);raya(`M${x-s*l} ${y-c+a*l*.9}Q${x} ${y-c-w*1.1} ${x+s*l} ${y-c-a*l*.7}`,col,w)};
function boca(x,y,w,labio){const o=habla()*G.bo*w*m(.8,1.2),c=G.cu*w*.42,W=w*(gn=='susto'?.62:gn=='risa'?1.18:1),p=D(`M${x-W} ${y-c}Q${x} ${y+c*.75-(gn=='enojo'?w*.35:0)} ${x+W} ${y-c}Q${x+W*.78} ${y+o*1.35} ${x} ${y+o*1.35+Math.max(0,c*.5)}Q${x-W*.78} ${y+o*1.35} ${x-W} ${y-c}Z`);
 X.fillStyle='#4a0d1a';X.fill(p);dentro(p,()=>{X.fillStyle='#fff8ea';X.fillRect(x-W,y-w-2,W*2,w+2+Math.max(1.5,o*.16)+c*.3);X.fillStyle='#d5525e';X.fill(el(x+W*.1,y+o*1.5,W*.6,o*.55))});if(labio){X.strokeStyle=labio;X.lineWidth=w*.2;X.lineJoin='round';X.stroke(p)}}
const gotas=(x,y,r)=>{if(gn!='susto')return;for(let i=0;i<4;i++){const u=(T*.8+i*.27)%1,s=i%2?1:-1;X.globalAlpha=1-u;f(D(`M${x+s*(r+u*13)} ${y-14-i*4+u*24}q4 6 0 9q-5-2 0-9Z`),'#bfe9ff',.2);X.globalAlpha=1}};
const cachete=(x,y,a,b)=>{X.fillStyle='#e0564a3d';X.fill(el(x,y,a,b))};

const parp=(x,y,r,q,piel)=>dentro(el(x,y,r*1.1,r*1.2),()=>{X.fillStyle=piel;X.fillRect(x-r*2,y-r*2,r*4,r*(.85+q*1.9));X.fillStyle='#5c2c22';X.fillRect(x-r*2,y+r*(q*1.9-1.15),r*4,r*.2)});
const cab=(cx,cy,w,h,j,col,sh=1)=>f(D(`M${cx-w} ${cy-h*.2}C${cx-w} ${cy-h*1.2} ${cx+w} ${cy-h*1.2} ${cx+w} ${cy-h*.2}C${cx+w*1.03} ${cy+h*.4} ${cx+w*j} ${cy+h} ${cx} ${cy+h}C${cx-w*j} ${cy+h} ${cx-w*1.03} ${cy+h*.4} ${cx-w} ${cy-h*.2}Z`),col,sh);
const nariz=(cx,cy,w,h,col)=>f(D(`M${cx-w*.35} ${cy-h*.6}Q${cx-w*.9} ${cy+h*.2} ${cx-w} ${cy+h*.35}Q${cx-w*.7} ${cy+h*.72} ${cx} ${cy+h*.6}Q${cx+w*.9} ${cy+h*.7} ${cx+w} ${cy+h*.3}Q${cx+w*.7} ${cy} ${cx+w*.35} ${cy-h*.6}Z`),col,.6);

const ESQ=(()=>{const R=Math.PI/180,mix=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const hex=(c)=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mz=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(mix(v,y[i],t)).toString(16).padStart(2,'0')).join('')};
let sem=1;const rn=()=>{sem=(sem*16807)%2147483647;return sem/2147483647};
const hoja=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

// ---------- poses: [flexión, apertura, rodilla, punta] por pierna; [flexión, apertura, codo] por brazo
const P=(t,x,z,yaw,lean,roll,tw,LL,RL,LA,RA,hop=0)=>({t,v:[x,z,yaw,lean,roll,tw,...LL,...RL,...LA,...RA,hop]});
const K=[
 P(0,-104,-118,30,6,0,0,[10,5,14,0],[-10,5,14,0],[-6,14,28],[8,14,30]),
 P(.18,-88,-100,30,12,0,8,[-24,3,28,22],[42,3,48,0],[38,16,78],[-36,18,72],2),
 P(.36,-70,-79,28,13,0,-8,[42,3,44,0],[-26,3,46,24],[-40,18,72],[38,16,80],2),
 P(.54,-51,-56,26,12,0,8,[-26,3,40,24],[44,3,50,0],[40,20,76],[-38,22,66],3),
 P(.7,-36,-34,24,2,-6,-10,[40,2,12,-8],[-26,8,66,28],[-18,62,24],[22,26,44],4),
 P(.8,-29,-21,22,-5,-15,-24,[20,-4,24,0],[-40,15,102,34],[-34,82,14],[2,38,42]),
 P(.88,-25,-13,17,4,-15,4,[4,-6,24,0],[20,13,30,44],[14,72,20],[-28,38,34]),
 P(1.02,-22,-4,2,12,-10,24,[-8,-5,10,24],[60,20,24,34],[58,34,40],[-48,42,24],2),
 P(1.28,-18,6,-2,8,-2,10,[-16,3,18,20],[30,3,24,0],[24,24,34],[-20,26,34]),
 P(1.7,-14,10,4,3,0,0,[4,6,8,0],[-4,6,8,0],[2,14,22],[2,14,22]),
 P(2.6,-14,10,4,3,0,0,[4,6,8,0],[-4,6,8,0],[2,14,22],[2,14,22])];
function pose(t){let i=0;while(i<K.length-2&&t>K[i+1].t)i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(K.length-1,i+2)],u=cl((t-b.t)/(c.t-b.t),0,1),h=c.t-b.t;
 return b.v.map((_,j)=>{const m1=i?(c.v[j]-a.v[j])/(c.t-a.t)*h*.8:0,m2=i<K.length-2?(d.v[j]-b.v[j])/(d.t-b.t)*h*.8:0,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b.v[j]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*c.v[j]+(u3-u2)*m2})}
const GUARDA=[0,0,180,16,0,0, 26,20,48,0, 26,20,48,0, 24,44,40, 24,44,40, 0];
const vuelo=(s,q)=>[0,0,180,mix(16,4,q),s*mix(0,72,q),0,...(s>0?[mix(26,-6,q),20,mix(48,14,q),30*q,mix(26,40,q),20,mix(48,70,q),20*q]:[mix(26,40,q),20,mix(48,70,q),20*q,mix(26,-6,q),20,mix(48,14,q),30*q]),mix(24,150,q),mix(44,14,q),mix(40,10,q),mix(24,150,q),mix(44,14,q),mix(40,10,q),q*42];

// ---------- esqueleto: y arriba, z hacia el arco, en centímetros
const PIT=15*R;
function huesos(v){const[x,z,yaw,lean,roll,tw,lf,la,lk,lp,rf,ra,rk,rp,af,aa,ae,bf,ba,be,hop]=v;
 const giro=(p,y)=>[p[0]*Math.cos(y)+p[2]*Math.sin(y),p[1],-p[0]*Math.sin(y)+p[2]*Math.cos(y)],mas=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
 const Y=yaw*R,T=(yaw+tw)*R,acostado=Math.abs(roll)>30,rr=roll*R;
 const vira=p=>acostado?[p[0]*Math.cos(rr)+p[1]*Math.sin(rr),-p[0]*Math.sin(rr)+p[1]*Math.cos(rr),p[2]]:p;
 const dir=(fl,ab,s,y)=>vira(giro([Math.sin(ab*R)*s,-Math.cos(fl*R)*Math.cos(ab*R),Math.sin(fl*R)*Math.cos(ab*R)],y));
 const o=[0,0,0],J={},ro=acostado?0:rr*.8;
 J.up=vira(giro([Math.sin(ro),Math.cos(ro)*Math.cos(lean*R),Math.sin(lean*R)],Y));
 for(const[n,s,f,a,k,p]of[['L',-1,lf,la,lk,lp],['R',1,rf,ra,rk,rp]]){const h=J['h'+n]=mas(o,vira(giro([s*9,ro*-10*s,0],Y))),kn=J['k'+n]=mas(h,dir(f,a,s,Y),44),an=J['a'+n]=mas(kn,dir(f-k,a*.7,s,Y),42);J['t'+n]=mas(an,dir(f-k+90-p,a*.3+7,s,Y),17);J['e'+n]=mas(an,dir(f-k+90-p,0,s,Y),-5);J['s'+n+'d']=dir(f-k,a*.7,s,Y)}
 J.n=mas(o,J.up,51);J.c=mas(o,J.up,47);
 for(const[n,s,f,a,e]of[['L',-1,af,aa,ae],['R',1,bf,ba,be]]){const h=J['s'+n]=mas(J.c,vira(giro([s*17.5,-ro*s*14,0],T))),el=J['b'+n]=mas(h,dir(f,a,s,T),30),w=J['m'+n]=mas(el,dir(f+e,a*.62,s,T),26);J['g'+n]=mas(w,dir(f+e+8,a*.5,s,T),9)}
 J.H=mas(J.n,vira(giro([Math.sin(ro)*.5,1,.22+lean/90],Y)),15.2);
 const bajo=Math.min(J.aL[1]-8,J.aR[1]-8,J.tL[1]-4,J.tR[1]-4),dy=-bajo+hop;
 for(const k in J)if(!/up|d$/.test(k)){J[k]=[J[k][0],J[k][1]+dy,J[k][2]]}
 J.yaw=Y;J.tw=T;J.x=x;J.z=z;J.acostado=acostado;return J}
const pr=p=>({x:p[0],y:-(p[1]*Math.cos(PIT)+p[2]*Math.sin(PIT)),z:p[2]*Math.cos(PIT)-p[1]*Math.sin(PIT)*.2,k:1-p[2]/900});

function pelota(c,x,y,r,rot,est){c.save();c.translate(x,y);const g=c.createRadialGradient(r*.35,-r*.4,r*.1,0,0,r*1.05);g.addColorStop(0,'#fff');g.addColorStop(.55,'#f1f0ee');g.addColorStop(1,est.cel?'#c9cbd8':'#7d84a3');c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=g;c.fill();c.clip();c.rotate(rot);c.fillStyle='#1c1d28';for(let i=0;i<6;i++){const a=i*1.2566,d=i==5?0:r*.86,w=i==5?r*.34:r*.32;c.beginPath();for(let j=0;j<5;j++){const b=a+j*1.2566+(i==5?0:Math.PI);c.lineTo(Math.cos(a)*d+Math.cos(b)*w,Math.sin(a)*d+Math.sin(b)*w)}c.fill()}c.restore()}

return{pose,huesos,pr,PIT,mz,pelota,cl,hoja,azar:s=>{sem=s;return rn}}})();

const {pose,huesos,pr,PIT,mz,pelota,cl,hoja,azar}=ESQ,TAU=PI*2,$=0;k=1;
const kit=(a,b,s,m,v,p,c)=>({a,b,s,m,v,p,c});
const CLUB={boca:['Boca',kit('#1c459c','#ffd21f','#1c459c','#1c459c','#ffd21f',6,'#ffffff')],central:['Rosario Central',kit('#2450b4','#ffd21f','#2450b4','#ffd21f','#2450b4',1,'#ffffff')],chaca:['Chacarita',kit('#d8202f','#23222b','#23222b','#23222b','#ffffff',1,'#ffffff')],banfield:['Banfield',kit('#148545','#ffffff','#f6f4ee','#148545','#ffffff',1,'#17171c')],chicago:['Nueva Chicago',kit('#148545','#23222b','#23222b','#148545','#ffffff',1,'#ffffff')],dock:['Dock Sud',kit('#ffd21f','#2456b0','#2456b0','#ffd21f','#2456b0',0,'#2456b0')]};
let club='boca',sel='tanque';const K_=()=>CLUB[club][1],osc=(c,t)=>mz(c,'#141a48',t);
const gir=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
// sombra y filo de luz sobre algo ya pintado
const volumen=(p,sh=1)=>{X.save();X.clip(p);X.fillStyle='#101a4461';X.fill(corr(p,5*sh,-2*sh),'evenodd');X.fillStyle='#ffe9bd80';X.fill(corr(p,-1.7*sh,.9*sh),'evenodd');X.restore()};
const gestos=(oj,pu,bo,cu,n='x')=>{G={oj,pu,bo,cu,an:0,ce:0};gn=n};
const sub=(q,a,b)=>{const P=t=>{const u=1-t;return[u*u*q[0]+2*u*t*q[2]+t*t*q[4],u*u*q[1]+2*u*t*q[3]+t*t*q[5]]},u=(a+b)/2,A=P(a),B=P(b),M=P(u);return[...A,2*M[0]-(A[0]+B[0])/2,2*M[1]-(A[1]+B[1])/2,...B]};
const porCodo=(a,m,b)=>[...a,2*m[0]-(a[0]+b[0])/2,2*m[1]-(a[1]+b[1])/2,...b];

// tela con boca abierta: el final es recto, no redondo. ini=1 también corta recto al empezar
function funda(q,w0,w2,ini){const[x0,y0,cx,cy,x2,y2]=q,I=[],O=[],n=10;let a=0,a0=0;for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x2,y=u*u*y0+2*u*t*cy+t*t*y2;a=Math.atan2(u*(cy-y0)+t*(y2-cy),u*(cx-x0)+t*(x2-cx));if(!i)a0=a;const w=mix(w0,w2,t);I.push([x+Math.sin(a)*w,y-Math.cos(a)*w]);O.push([x-Math.sin(a)*w,y+Math.cos(a)*w])}const p=new Path2D(),e=I[n],o=O[n],b=w2*.28;I.forEach(z=>p.lineTo(...z));p.quadraticCurveTo((e[0]+o[0])/2+Math.cos(a)*b,(e[1]+o[1])/2+Math.sin(a)*b,...o);O.reverse().forEach(z=>p.lineTo(...z));if(!ini)p.arc(x0,y0,w0,a0+PI/2,a0+PI*1.5);p.closePath();return p}

// ---------- cabezas: cada una con su forma y su gesto. e = 'foco' | 'festejo'
const CAB={
 tanque(e){const P='#c58a62',H='#2a1a16',r=e=='festejo',q=Math.sin(T*16)*(r?1:0);
  for(const s of[-1,1]){f(el(s*45,4,9,13),P,.7);raya(`M${s*46} -2q${s*5} 6 0 11`,'#8a5236',2.4)}
  cab(0,0,45,50,1.05,P,1.6);f(D('M-46 -6Q-52 -46 -38 -56Q0 -70 38 -56Q52 -46 46 -6Q42 -24 34 -31Q0 -39 -34 -31Q-42 -24 -46 -6Z'),H,1.1);raya('M-30 -50Q-6 -60 20 -56','#5a3d33',4);
  // barba en punta, como una pala
  f(D(`M-47 -8Q-40 6 -30 10Q-18 6 0 11Q18 6 30 10Q40 6 47 -8Q56 24 46 44L38 41L33 59L20 54L8 ${70+q}L-4 57L-18 ${66+q}L-24 53L-38 56L-40 42L-48 44Q-56 24 -47 -8Z`),H,1.5);
  gestos(r?.85:.62,.8,r?1:0,-.2);for(const s of[-1,1]){ojo(s*17,-9,8.6);raya(`M${s*10} 3q${s*9} 4 ${s*17} -1`,'#8a5236',2.2);f(D(`M${s*3} ${r?-20:-14}Q${s*18} -30 ${s*37} -26L${s*39} -19Q${s*20} -19 ${s*5} ${r?-10:-5}Z`),H,.5)}
  if(r){boca(0,24,19)}else{f(D('M-15 28Q0 20 15 28Q0 33 -15 28Z'),'#a8574c',.4);raya('M-15 28Q0 24 15 28','#4a1420',2.6)}
  nariz(0,6,15,24,'#d89c74');f(pon(D('M-11 -4h22v8h-22Z'),1,-3,-.12,1),'#f3e3c8',.3);
  },
 pibe(e){const P='#dea274',H='#ffd95a',N='#4a2d20',r=e=='festejo';
  for(const s of[-1,1]){f(el(s*45,5,13,17,s*.2),P,.8);raya(`M${s*47} -3q${s*7} 7 0 15`,'#a5684a',2.4)}f(el(-50,24,4.6),'#fff3b0',.3);
  cab(0,0,42,47,.66,P,1.5);f(D('M-43 -2Q-48 -40 -30 -48H30Q48 -40 43 -2Q39 -22 31 -30H-31Q-39 -22 -43 -2Z'),N,.8);
  const w=Math.sin(T*5)*(r?5:1.5);f(D(`M-37 -26Q-52 -48 -40 -62L-30 -56Q-36 -78 -17 ${-86}L-9 -74Q-6 -98 ${16+w} -101L17 -84Q28 -98 ${43+w} -88L34 -72Q50 -72 ${54+w*.6} -56Q44 -52 38 -28Q30 -40 20 -34Q12 -44 2 -34Q-8 -44 -16 -33Q-28 -40 -37 -26Z`),H,1.3);raya('M-24 -46Q-24 -62 -14 -71M0 -48Q0 -68 9 -82M20 -48Q22 -64 33 -74','#d99a22',3.4);raya('M-14 -48Q-13 -62 -5 -72M10 -50Q12 -68 22 -80','#fff2b8',3);
  gestos(r?0:1.12,1.05,1,1,r?'risa':'x');for(const s of[-1,1]){ojo(s*17,-4,12);raya(`M${s*7} ${r?-25:-22+(s>0?-4:2)}Q${s*18} ${r?-34:-30} ${s*30} ${r?-24:-22}`,N,4.4);cachete(s*27,13,8,5)}
  for(const[x,y]of[[-25,8],[-20,13],[22,8],[28,12]]){X.fillStyle='#a5684a99';X.fill(el(x,y,1.5))}nariz(0,8,7.5,13,'#efb78c');
  if(r){boca(0,22,17);X.fillStyle='#4a0d1a';X.fillRect(-1.2,16,2.4,8)}else{raya('M-13 25Q2 33 17 22','#6b2a22',3.2);f(D('M4 28Q13 27 16 23Q22 36 13 39Q5 39 4 28Z'),'#ef7f8c',.4)}},
 capitan(e){const P='#d79f79',H='#b3b5bf',O='#5b5862',r=e=='festejo';
  for(const s of[-1,1]){f(el(s*39,2,8,14),P,.6);raya(`M${s*40} -4q${s*4} 6 0 12`,'#9a6242',2.2)}
  const ca=D('M-37 -20C-40 -66 40 -66 37 -20C40 4 42 26 36 44Q28 62 0 63Q-28 62 -36 44C-42 26 -40 4 -37 -20Z');f(ca,P,1.6);dentro(ca,()=>{X.fillStyle='#5b586238';X.fill(D('M-44 6Q-34 24 -22 22Q0 14 22 22Q34 24 44 6V70H-44Z'));X.fillStyle='#8f909b';for(const s of[-1,1])X.fill(D(`M${s*50} -60H${s*24}Q${s*33} -36 ${s*32} -14L${s*34} 4H${s*50}Z`))});
  f(D('M-38 -22Q-46 -52 -30 -64Q-14 -84 22 -78Q52 -76 44 -44Q43 -30 37 -20Q34 -38 24 -44Q0 -40 -16 -50Q-30 -42 -38 -22Z'),H,1.3);raya('M-20 -56Q0 -72 30 -66M-8 -52Q12 -60 34 -52','#f3f4f8',3.4);raya('M-24 -52Q-10 -68 12 -71','#7c7e8a',2.6);
  raya('M-18 -32Q0 -37 18 -32M-14 -25Q0 -29 14 -25','#b57a58',2.2);
  gestos(r?0:.6,.9,0,0);for(const s of[-1,1]){if(r)raya(`M${s*8} -6Q${s*16} -1 ${s*25} -8`,'#3b2a2c',3.6);else{ojo(s*16,-8,7.4,'#46606f');parp(s*16,-8,7.4,.4,'#c08863')}raya(`M${s*8} 4q${s*8} 5 ${s*16} 0`,'#a5684a',2.2);raya(`M${s*27} -8l${s*7} -3M${s*27} -4l${s*7} 1`,'#a5684a',1.8);f(D(`M${s*4} ${r?-15:-13}Q${s*14} -26 ${s*32} -21L${s*33} -14Q${s*18} -16 ${s*5} ${r?-7:-5}Z`),O,.4);raya(`M${s*15} 18Q${s*27} 24 ${s*25} 40`,'#a0664a',2.6)}
  nariz(0,8,11,26,'#e5b08a');raya(r?'M-15 37Q0 31 15 37':'M-15 35Q0 34 16 33','#6b2a22',3.6);raya('M-7 45q7 3 14 0','#a0664a',2.2);raya('M0 53v7','#a0664a',2.6)},
 zurdo(e){const P='#cf9668',H='#3a231c',r=e=='festejo',w=Math.sin(T*1.6)*3;
  cab(0,2,32,54,.6,P,1.5);dentro(D('M-34 16Q-22 28 -12 26Q0 20 12 26Q22 28 34 16V62H-34Z'),()=>cab(0,2,32,54,.6,'#a5744f',0));
  gestos(.72,.95,0,0);for(const s of[-1,1]){ojo(s*14,-8,9.4);parp(s*14,-8,9.4,.5,'#bb8257');raya(`M${s*6} 3q${s*8} 4 ${s*15} -1`,'#94603f',2.2);raya(`M${s*5} ${-22+(s>0?-3:1)}Q${s*14} -29 ${s*25} -22`,H,4.6)}
  nariz(0,8,9.5,27,'#deaa7e');f(D('M-13 28Q0 21 13 27Q7 31 0 29Q-7 32 -13 28Z'),H,.3);raya('M-10 34Q3 38 15 29','#5c1f1c',3.2);raya('M15 25q5 3 4 7','#94603f',2.2);f(D('M-7 45Q0 41 7 45Q6 60 0 62Q-6 60 -7 45Z'),H,.4);
  for(const s of[-1,1]){f(D(`M${s*2} -54Q${s*30} -62 ${s*42} -34Q${s*50} -8 ${s*42} 14Q${s*38} 30 ${s*50+w} 46Q${s*58+w} 62 ${s*46+w} 78Q${s*46+w} 66 ${s*36+w} 66Q${s*30} 48 ${s*28} 26Q${s*34} 2 ${s*30} -14Q${s*26} -34 ${s*2} -42Z`),H,1.1);raya(`M${s*26} -44Q${s*40} -22 ${s*36} 6Q${s*32} 28 ${s*42+w} 48`,'#7a5040',3)}
  f(D('M-6 -44Q-30 -40 -34 -18Q-46 -56 -14 -65Q16 -72 32 -50Q20 -52 -6 -44Z'),H,1);raya('M-26 -44Q-8 -58 14 -58','#7a5040',3.4)},
 loco(e){const P='#e5ae86',H='#8a3f1f',r=e=='festejo',q=Math.sin(T*9)*(r?2.5:.8);
  const R=[[-34,-30,17],[-43,-8,14],[-42,12,11],[34,-30,17],[43,-8,14],[42,12,11],[-20,-50,18],[2,-58,20],[23,-50,18]];X.fillStyle=H;R.forEach(([x,y,a],i)=>f(el(x+q*(i%2?1:-1),y,a),H,.7));
  for(const s of[-1,1])f(el(s*36,6,8,11),P,.5);cab(0,2,35,46,.78,P,1.5);
  gestos(1.25,.45,1,1,r?'risa':'x');G.oj=1.25;const og=gn;gn='x';ojo(-15,-5,13.5,'#4f8f72');ojo(17,-6,9.6,'#4f8f72');gn=og;
  raya('M-28 -17Q-17 -29 -4 -19',H,5);raya('M9 -23Q19 -26 28 -15',H,5);raya('M-26 10q9 6 19 2M9 6q8 5 16 1','#b0704e',2.2);
  if(e=='serio')raya('M-12 29Q2 20 16 28','#6b2a22',4.6);else{G.cu=.9;G.bo=r?1:.62;boca(1,21,19);X.fillStyle='#4a0d1a';X.fillRect(5,15,5,8)}nariz(0,8,9,20,'#f2c19c');f(D('M-9 41Q0 36 10 41Q9 58 1 64Q-7 58 -9 41Z'),H,.5);
  f(D('M-37 -25Q0 -40 37 -25L38 -11Q0 -26 -38 -11Z'),'#fbf7ef',.8);raya('M-34 -14Q0 -29 34 -14','#d8202f',2.6);[[-22,-34,9],[-6,-38,10],[11,-38,10],[25,-33,8]].forEach(([x,y,a],i)=>f(el(x+q*(i%2?.6:-.6),y,a),H,.5));
  f(D(`M36 -20Q${54+q*2} -24 ${60+q*3} -10Q${50+q} -10 38 -13Z`),'#fbf7ef',.5)}};
// nucas, para verlos patear de atrás
const NUCA={
 tanque(){for(const s of[-1,1])f(el(s*45,4,9,13),'#c58a62',.7);cab(0,0,45,48,1,'#c58a62',1.4);f(D('M-46 4Q-54 -46 -36 -57Q0 -70 36 -57Q54 -46 46 4Q30 20 0 18Q-30 20 -46 4Z'),'#2a1a16',1.2);raya('M-20 40Q0 45 20 40','#94603f',3)},
 pibe(){for(const s of[-1,1])f(el(s*45,5,13,17),'#dea274',.8);cab(0,0,42,45,.7,'#dea274',1.4);f(D('M-43 6Q-48 -40 -30 -50H30Q48 -40 43 6Q24 24 0 22Q-24 24 -43 6Z'),'#4a2d20',1);f(D('M-40 -18Q-54 -46 -40 -62L-30 -56Q-34 -78 -17 -86L-9 -74Q-6 -98 16 -101L17 -84Q28 -98 43 -88L36 -70Q52 -66 52 -52Q42 -44 40 -18Q28 -8 14 -16Q0 -6 -14 -16Q-28 -8 -40 -18Z'),'#ffd95a',1.2);raya('M-20 -28Q-22 -52 -12 -68M2 -28Q2 -58 10 -78M22 -28Q24 -52 34 -68','#d99a22',3.4)},
 capitan(){for(const s of[-1,1])f(el(s*39,2,8,14),'#d79f79',.6);cab(0,2,37,54,.95,'#d79f79',1.4);f(D('M-38 8Q-46 -52 -26 -66Q0 -82 28 -70Q50 -56 38 8Q22 26 0 24Q-22 26 -38 8Z'),'#b3b5bf',1.2);raya('M-20 -50Q-6 -66 18 -62M-22 -30Q-4 -44 24 -38','#f3f4f8',3)},
 zurdo(){const w=Math.sin(T*6)*4;f(D(`M-34 -20Q-38 -62 0 -66Q38 -62 40 -20Q48 14 ${44+w} 48Q${50+w} 66 ${36+w} 80L${26+w} 66L${14+w} 84L${2+w} 68L${-12+w} 84L${-22+w} 67L${-36+w} 78Q${-50+w} 60 -42 40Q-48 10 -34 -20Z`),'#3a231c',1.4);raya(`M-22 -44Q-30 0 ${-24+w} 50M-2 -52Q-6 0 ${2+w} 54M20 -44Q28 4 ${26+w} 52`,'#7a5040',3.4)},
 loco(){const H='#8a3f1f';[[-34,-30,17],[-43,-8,14],[-40,12,13],[34,-30,17],[43,-8,14],[40,12,13],[-20,-50,18],[2,-58,20],[23,-50,18],[-22,20,14],[0,24,15],[22,20,14]].forEach(q=>f(el(...q),H,.6));f(el(0,-14,40,36),H,.8);f(D('M-46 -22Q0 -8 46 -22V-7Q0 8 -46 -7Z'),'#fbf7ef',.8);f(D('M-4 -8L-16 24L-4 20L2 -4L10 22L20 18L6 -8Z'),'#fbf7ef',.5)}};

// ---------- cuerpos: h altura de cadera, c apertura, L largo de torso, s hombros. Torso en su propio marco: cadera en 0, cuello en -L
const PJ={
 tanque:{n:'El Tanque',num:'9',P:'#c58a62',h:88,c:29,L:106,s:76,w:[21,14],z:[24,17],ms:1.75,pie:1.35,med:.8,cab:.92,cy:-24,bot:'#23222b',
  tor:L=>`M-24 ${-L}Q-84 ${-L-12} -92 ${-L+30}Q-84 -58 -70 -20Q-66 12 -58 16Q0 28 58 16Q66 12 70 -20Q84 -58 92 ${-L+30}Q84 ${-L-12} 24 ${-L}Z`,
  f:'El 9 de área. Medio ropero, medio locomotora. No corre: avanza.',fe:'Se golpea el pecho y tiembla el alambrado.'},
 pibe:{n:'El Pibe',num:'11',P:'#dea274',h:68,c:15,L:62,s:32,w:[8,6],z:[8,6],ms:1,pie:1.25,med:.55,cab:.98,cy:-30,bot:'#ff4f8b',
  tor:L=>`M-13 ${-L}Q-38 ${-L+1} -43 ${-L+18}Q-40 -26 -47 26Q-24 37 0 33Q24 37 47 26Q40 -26 43 ${-L+18}Q38 ${-L+1} 13 ${-L}Z`,
  f:'Diecisiete años. La camiseta es talle XL. La confianza, también.',fe:'Bailecito con toda la cara.'},
 capitan:{n:'El Capitán',num:'5',P:'#d79f79',h:102,c:19,L:90,s:54,w:[14,10],z:[15,11],ms:1.25,pie:1.1,med:.52,cab:.82,cy:-44,bot:'#23222b',
  tor:L=>`M-17 ${-L}Q-60 ${-L-5} -68 ${-L+22}Q-54 -40 -36 -6Q-37 10 -34 13Q0 21 34 13Q37 10 36 -6Q54 -40 68 ${-L+22}Q60 ${-L-5} 17 ${-L}Z`,
  f:'Mil tandas encima. Una vez sonrió, en 1998, y fue sin querer.',fe:'Aprieta el puño. Para él, eso es una fiesta.'},
 zurdo:{n:'El Zurdo',num:'10',P:'#cf9668',h:112,c:14,L:80,s:36,w:[10,7],z:[9,7],ms:1.05,pie:1.05,med:.6,cab:.84,cy:-46,bot:'#f4f1ea',zurdo:1,
  tor:L=>`M-12 ${-L}Q-40 ${-L} -46 ${-L+20}Q-36 -40 -31 -6Q-34 12 -35 17Q0 24 34 16Q32 8 30 -6Q34 -40 46 ${-L+20}Q40 ${-L} 12 ${-L}Z`,
  f:'El distinto. Zurda de seda y cero apuro: parece que espera el colectivo.',fe:'Manda a callar a una tribuna entera.'},
 loco:{n:'El Loco',num:'7',P:'#e5ae86',h:88,c:15,L:78,s:42,w:[10,7],z:[10,7],ms:1.2,pie:1.2,med:.6,cab:.92,cy:-38,bot:'#7be04a',tat:1,
  tor:L=>`M-13 ${-L}Q-46 ${-L-3} -53 ${-L+20}Q-42 -36 -30 -8Q-34 8 -34 14Q0 22 34 14Q34 8 30 -8Q42 -36 53 ${-L+20}Q46 ${-L-3} 13 ${-L}Z`,
  f:'Nadie sabe para dónde patea. Él tampoco.',fe:'Sale corriendo y revolea la camiseta.'}};
const ORD=Object.keys(PJ);
const BOTA=D('M-9 -13Q-12 2 -10 5H24Q30 5 29 -2Q26 -9 13 -10Q9 -12 9 -17Z'),SUELA=D('M-11 3H29Q30 9 26 9H-9Q-12 8 -11 3Z');

function tela(p,kk,L,num){const pa=D(p);X.fillStyle=kk.a;X.fill(pa);dentro(pa,()=>{X.fillStyle=kk.b;if(kk.p==2)for(let i=0;i<9;i++)X.fillRect(-120,-L-4+i*26,240,13);if(kk.p==3)X.fill(D(`M-96 ${-L-12}H-40L96 -2V34H44L-96 ${-L+24}Z`));if(kk.p==4)X.fillRect(0,-L-30,140,L+80);if(kk.p==9)X.fill(D(`M-96 ${-L-6}L0 ${-L*.36}L96 ${-L-6}V${-L+24}L0 ${-L*.06}L-96 ${-L+24}Z`));
  if(kk.p==1)for(let i=-4;i<=4;i++){const x=i*25;X.fill(D(`M${x-6.5} 40Q${x*1.04-6.5} ${-L*.4} ${x*1.1-6.5} ${-L-20}H${x*1.1+6.5}Q${x*1.04+6.5} ${-L*.4} ${x+6.5} 40Z`))}
  if(kk.p==6)X.fill(D(`M-110 ${-L*.66}Q0 ${-L*.56} 110 ${-L*.66}V${-L*.34}Q0 ${-L*.22} -110 ${-L*.34}Z`))});return pa}
function muneco(id,Q){vr=tono(id,Q.k);const p=PJ[id],kk=Q.k||K_(),[hx,hy]=Q.h,a=Q.a||0,L=p.L*(Q.L||1),sx=Q.sx||1,H=(x,y)=>{const g=gir(x*sx,y,a);return[hx+g[0],hy+g[1]]},R=Q.ropa||kk;
 const pierna=i=>{const s=i?1:-1,o=Q.p[i],c=[hx+s*p.c*sx,hy-2],q=porCodo(c,o.k,o.f),[w0,w1]=p.w;f(tubo(...q,w0,w1),p.P,.9);const me=sub(q,p.med,Q.esp?1:.86);f(tubo(...me,w1*1.35,w1*1.12,w1*1.42),kk.m,.8);const v=sub(q,p.med,Math.min(1,p.med+.07));f(funda(v,w1*1.6,w1*1.6,1),kk.v,.3);
  if(Q.esp){const t=o.t;f(tubo(...o.f,(o.f[0]+t[0])/2,(o.f[1]+t[1])/2,...t,w1*1.25,w1*.95),p.bot,.7)}else{f(pon(SUELA,...o.f,(o.a||0)*o.d,p.pie*.95*(o.d<0?-1:1),o.d<0?-1:1),'#fff',.3);f(pon(BOTA,...o.f,(o.a||0)*o.d,p.pie*.95*(o.d<0?-1:1),o.d<0?-1:1),p.bot,.6)}
  const sh=sub(q,0,.36),A=w0*1.3+1,Z=w0*1.42+3,pa=funda(sh,A,Z);f(pa,kk.s,1);dentro(pa,()=>f(funda(sub(q,.31,.37),Z+2,Z+2,1),kk.v,0));volumen(pa,.6)};
 const brazo=i=>{const o=Q.b[i],s=i?1:-1,c=H(s*p.s,-L+(id=='tanque'?22:16)),q=porCodo(c,o.c,o.m),[w0,w1]=p.z;const pa=tubo(...q,w0,w1);f(pa,p.P,.9);
  if(p.tat)dentro(pa,()=>{for(const t of[.5,.56,.72,.86]){const z=sub(q,t,t+.03);raya(`M${z[0]-9} ${z[1]-5}L${z[4]+9} ${z[5]+5}`,'#2f5a86',t==.72?5:2.4)}});
  const n=o.a??Math.atan2(o.m[1]-q[3],o.m[0]-q[2]);const guan=()=>mano(o.m[0]+Math.cos(n)*w1*.6,o.m[1]+Math.sin(n)*w1*.6,n,p.ms,o.p||'abre',p.guante||p.P,o.v||1);if(!p.larga)guan();
  if(!Q.ropa){const mw=id=='pibe'?w0*1.5+7:w0*1.18+3,lar=p.larga?.93:.42,sl=funda(sub(q,0,lar),w0*1.16+1,p.larga?w1*1.4:mw);X.fillStyle=kk.a;X.fill(sl);dentro(sl,()=>{X.fillStyle=kk.b;X.fill(funda(sub(q,lar-.05,lar+.02),mw+3,mw+3,1));if(id=='capitan'&&i){X.fillStyle=kk.a=='#ffd21f'||kk.b=='#ffd21f'?'#fff':'#ffc928';X.fill(funda(sub(q,.14,.28),mw+3,mw+3,1))}});volumen(sl,.9);if(p.larga)guan()}};
 const cabeza=()=>{const[x,y]=H(0,-L),g=Q.c||{},ca=(a*.4)+(g.a||0),o=gir(g.x||0,p.cy*p.cab+(g.y||0),a*.6);f(tubo(x,y+8,(x+x+o[0])/2,y-2,x+o[0]*.8,y+o[1]*.75,p.z[0]*1.15,p.z[0]*1.05),p.P,.8);X.save();X.translate(x+o[0],y+o[1]);X.rotate(ca);const ce=p.cab*(Q.esp?.8:1);X.scale(ce*(g.sx||1),ce*(g.sy||1));Q.esp&&!Q.cara?(NUCA[id](),Q.mira&&perfil(id,Q.mira)):CAB[id](Q.e||'foco');X.restore()};
 const ord=Q.o||[0,1];if(Q.det!==undefined)brazo(Q.det);if(Q.dl)pierna(Q.dl[0]),pierna(Q.dl[1]);else{pierna(0);pierna(1)}
 X.save();X.translate(hx,hy);X.rotate(a);X.scale(sx,1);f(D(`M${-p.c-p.w[0]*1.3} -12H${p.c+p.w[0]*1.3}L${p.c+p.w[0]*1.25} 12Q0 26 ${-p.c-p.w[0]*1.25} 12Z`),kk.s,.8);
 const tp=p.tor(L);if(Q.ropa){const c=D(tp);f(c,'#f6f4ee',1.4);raya(`M-14 ${-L+4}Q0 ${-L+26} 14 ${-L+4}`,'#c9ccd8',3)}else{const c=tela(tp,kk,L);
  dentro(c,()=>{X.fillStyle='#101a4430';p.det&&p.det(L);X.fillStyle='#101a4430';X.fill(D(`M${-p.s} ${-L*.2}Q-10 ${L*.02} ${p.s*.7} ${-L*.16}Q0 ${L*.16} ${-p.s} ${-L*.02}Z`));X.fill(D(`M${p.s*.9} ${-L*.62}Q${p.s*.5} ${-L*.3} ${p.s*.62} 20L${p.s*.42} 20Q${p.s*.3} ${-L*.34} ${p.s*.9} ${-L*.62}Z`))});volumen(c,1.4);
  if(Q.esp){X.font=`${p.s*.7+20}px Anton,Impact,sans-serif`;X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.strokeStyle=kk.c=='#ffffff'?osc(kk.a,.4):'#fff';X.lineWidth=6;X.strokeText(p.num,0,-L*.36);X.fillStyle=kk.c;X.fillText(p.num,0,-L*.36);raya(`M-16 ${-L+2}Q0 ${-L+8} 16 ${-L+2}`,kk.b,6)}
  else{const q=id=='pibe'?16:p.s*.3+4;X.fillStyle=p.P;X.fill(D(`M${-q} ${-L-3}Q0 ${-L+20} ${q} ${-L-3}Z`));raya(`M${-q} ${-L-1}Q0 ${-L+21} ${q} ${-L-1}`,kk.b,6)}}
 X.restore();if(Q.tarde){cabeza();for(const i of ord)if(i!==Q.det)brazo(i)}else{for(const i of ord)if(i!==Q.det&&i!==Q.ult)brazo(i);cabeza();if(Q.ult!==undefined){const[x,y]=Q.b[Q.ult].m,z=id=='zurdo';z&&raya(`M${x-4} ${y-4}L${x-7} ${y-42}`,'#4a201866',15);brazo(Q.ult);z&&raya(`M${x-1} ${y-17}L${x-4} ${y-40}`,'#f3c79c',4)}}}

// ---------- poses con intención. Pies en y=0
const pie=(x,y,d,a=0)=>({f:[x,y],d,a});
const POSE={
 tanque(m){const p=PJ.tanque,b=Math.sin(T*2)*1.6;if(m=='parado')return{h:[0,-p.h+b],p:[{k:[-40,-50],...pie(-44,-13,-1)},{k:[40,-50],...pie(44,-13,1)}],b:[{c:[-124,-126+b],m:[-102,-74+b],a:1.35,p:'puno'},{c:[124,-126+b],m:[102,-74+b],a:1.8,p:'puno',v:-1}],e:'foco',c:{y:b}};
  const u=T*2.1%1,z=Math.floor(T*2.1)%2,g=Math.exp(-u*5),q=u<.5?1-u*2:(u-.5)*2,iz=z?1:0,B=(s,h)=>h?{c:[s*124,-138],m:[s*mix(34,82,1-q),-142-(1-q)*16],a:s>0?Math.PI*.98:.05,p:'puno',v:s>0?-1:1}:{c:[s*132,-160],m:[s*116,-216+q*8],a:s>0?-1.8:-1.3,p:'puno',v:s>0?-1:1};
  return{h:[0,-p.h+g*7],a:(z?1:-1)*.07*q,L:1-g*.05,p:[{k:[-50,-50],...pie(-54,-13,-1)},{k:[50,-50],...pie(54,-13,1)}],b:[B(-1,!iz),B(1,iz)],e:'festejo',c:{a:(z?1:-1)*-.12*q,y:g*5}}},
 pibe(m){const p=PJ.pibe,b=Math.sin(T*3)*1.2;if(m=='parado')return{h:[6,-p.h+b],a:-.06,p:[{k:[-11,-34],...pie(-17,-11,-1)},{k:[34,-38],...pie(22,-12,1,.35)}],b:[{c:[-60,-70+b],m:[-48,-38+b],a:1.5},{c:[74,-122+b],m:[56,-158+b],a:-2.2,v:-1}],e:'foco',c:{a:-.16},det:1};
  const s=Math.sin(T*6.4),d=Math.abs(Math.cos(T*6.4)),x=s*17,l=s>0?1:0;return{h:[x,-p.h+7-d*11],a:-s*.2,p:[{k:[-26+x*.7,-34-(l?0:16)],...pie(-24-(l?0:8),-11-(l?0:20),-1,l?0:-.5)},{k:[26+x*.7,-34-(l?16:0)],...pie(24+(l?8:0),-11-(l?20:0),1,l?-.5:0)}],b:[{c:[-66+x,-98-s*26],m:[-70+x*.4,-146-s*46],a:-1.7-s*.5},{c:[66+x,-98+s*26],m:[70+x*.4,-146+s*46],a:-1.4-s*.5,v:-1}],e:'festejo',c:{a:s*.26,sy:1+d*.05-.02,sx:1-d*.04}}},
 capitan(m){const p=PJ.capitan,b=Math.sin(T*1.7)*1.2;if(m=='parado')return{h:[0,-p.h],L:1+b*.008,p:[{k:[-25,-56],...pie(-29,-11,-1)},{k:[25,-56],...pie(29,-11,1)}],b:[{c:[-72,-130+b],m:[26,-140+b],a:-.12,p:'puno'},{c:[72,-128+b],m:[-24,-128+b],a:3.3,p:'puno',v:-1}],e:'foco',c:{}};
  const q=Math.sin(T*13)*2*Math.max(0,Math.sin(T*2));return{h:[-3,-p.h+5],a:.06,p:[{k:[-32,-56],...pie(-42,-11,-1)},{k:[30,-60],...pie(36,-11,1)}],b:[{c:[-84,-140],m:[-66,-90],a:1.4,p:'puno'},{c:[100,-136],m:[62+q,-184+q],a:-1.75,p:'puno',v:-1}],e:'festejo',c:{a:.14,x:-2,y:4}}},
 zurdo(m){const p=PJ.zurdo,b=Math.sin(T*1.2)*1.6;if(m=='parado')return{h:[-9,-p.h],a:.1,p:[{k:[-19,-60],...pie(-15,-10,-1)},{k:[22,-62],...pie(44,-10,1)}],b:[{c:[-78,-140+b],m:[-32,-112],a:.5,p:'puno'},{c:[58,-136+b],m:[52,-84+b],a:1.6}],e:'foco',c:{a:-.2,x:4,y:b}};
  return{h:[-6,-p.h],a:-.12,p:[{k:[-20,-60],...pie(-24,-10,-1)},{k:[20,-62],...pie(40,-10,1)}],b:[{c:[-92,-172+b],m:[-122,-196+b*2],a:-2.3,v:1},{c:[74,-130],m:[-11,-171+b],a:-1.66,p:'dedo',v:-1}],ult:1,e:'festejo',c:{a:-.12+b*.012,x:0,y:0}}},
 loco(m){const p=PJ.loco,b=Math.sin(T*4)*1.4;if(m=='parado')return{h:[0,-p.h+6+b],a:-.12,p:[{k:[-10,-50],...pie(-36,-12,-1)},{k:[12,-50],...pie(36,-12,1)}],b:[{c:[-76,-146+b],m:[-96,-112+b*3],a:2.2},{c:[72,-142+b],m:[98,-170+b*3],a:-.6,v:-1}],e:'foco',c:{a:.24,x:5}};
  const w=T*11,A=Math.sin(w),B=Math.sin(w+PI),paso=(s,v)=>({k:[s*12+v*34+8,-58-Math.max(0,v)*22],...pie(s*10+v*54-(v<0?8:0),-12-Math.max(0,-v)*34-Math.max(0,v)*8,1,v<0?.9:-.25)});
  return{h:[0,-p.h-Math.abs(Math.cos(w))*10],a:.2,sx:.9,p:[paso(-1,A),paso(1,B)],b:[{c:[-60+A*10,-126],m:[-66-A*40,-104-Math.abs(A)*16],a:A>0?2.4:.4,p:'abre'},{c:[92,-180],m:[84,-244],a:-1.6,p:'puno',v:-1}],e:'festejo',c:{a:-.1+A*.09,x:6},ropa:1}}};

// ---------- los de enfrente: cinco rivales propios. Se insertan dentro de AN, antes de «const espejo»
// vr: variante de piel y pelo (0 a 2), para que no sean siempre los mismos en todos los clubes
let vr=0;
const TONO={
 frio:[['#9c6844','#1c1518'],['#d9a57c','#5a3420'],['#7d5136','#d8b26a']],
 humo:[['#c48a5e','#2a1b1c'],['#e6b48e','#b8431f'],['#8f5e3e','#17131a']],
 topadora:[['#e2a586','#b4481c'],['#c68c62','#33211c'],['#ecc09c','#d9a441']],
 sobrador:[['#ddab82','#3a2016'],['#a87148','#1a1416'],['#eebf9b','#c98a2e']],
 verdugo:[['#ecc7a6','#8d8f9c'],['#b67c55','#241a1c'],['#d5a079','#4a2f22']]};
const piel=id=>TONO[id][vr][0],pelo=id=>TONO[id][vr][1];
Object.assign(CAB,{
 // pelo en cepillo, párpado a media asta y un escarbadientes que no suelta ni para patear
 frio(e){const P=piel('frio'),H=pelo('frio'),r=e=='festejo',O=osc(P,.42),w=Math.sin(T*1.3)*3;
  for(const s of[-1,1])f(el(s*36,3,8,13),P,.6);cab(0,2,35,55,.8,P,1.5);
  f(D('M-37 -10L-43 -78Q0 -88 43 -76L37 -10Q35 -30 27 -36Q0 -41 -27 -36Q-35 -30 -37 -10Z'),H,1.3);raya('M-32 -72Q0 -80 32 -71',mz(H,'#ffffff',.28),3.4);raya('M-30 -46Q0 -50 30 -46',mz(H,'#ffffff',.14),2.6);
  gestos(.62,.9,0,0);for(const s of[-1,1]){ojo(s*15,-9,9.6,'#5d7f8c');parp(s*15,-9,9.6,.58,osc(P,.12));raya(`M${s*7} 3q${s*8} 4 ${s*16} -1`,O,2.2);raya(`M${s*5} ${r&&s>0?-30:-21}L${s*27} ${r&&s>0?-33:-23}`,H=='#d8b26a'?'#8a6a34':H,5.4)}
  nariz(0,8,13,23,mz(P,'#ffd9b0',.18));raya(r?'M-13 33Q4 35 15 27':'M-14 33H14',O=='#000000'?'#3a1a18':'#4a1f1c',3.6);raya('M-6 44q6 2 12 0',O,2.2);
  raya(`M9 32L${36+w*.4} ${25+w}`,'#7a5a2c',5);raya(`M9 32L${36+w*.4} ${25+w}`,'#f3dca4',2.8)},
 // anteojos espejados adentro de la cancha, cadena y sonrisa de publicidad
 humo(e){const P=piel('humo'),H=pelo('humo'),r=e=='festejo',b=(T*.45)%1;
  for(const s of[-1,1]){f(el(s*37,5,8,12),P,.6);f(el(s*39,17,4.2),'#ffe07a',.3)}cab(0,2,36,51,.74,P,1.5);
  dentro(D('M-40 -60H40V-6H33Q34 -26 24 -32H-24Q-34 -26 -33 -6H-40Z'),()=>cab(0,2,36,51,.74,mz(P,H,.55),0));raya('M-35 -20l6 7l-5 1l6 8','#fff6e0',2.2);
  f(D(`M-25 -34Q-33 -66 -14 -74Q-10 -96 12 -92Q36 -92 32 -66Q34 -48 25 -34Q0 -44 -25 -34Z`),H,1.3);raya('M-14 -46Q-14 -68 4 -80M4 -46Q6 -64 20 -76',mz(H,'#ffffff',.32),3.2);
  gestos(1,1,r?1:.62,1,r?'risa':'x');for(const s of[-1,1])raya(`M${s*6} -23Q${s*18} -31 ${s*30} -22`,H,4);
  const L_=D('M-37 -17Q0 -23 37 -17L36 -3Q32 13 18 12Q6 11 3 -2Q0 -6 -3 -2Q-6 11 -18 12Q-32 13 -36 -3Z');f(L_,'#ff7a2e',.8);dentro(L_,()=>{X.fillStyle='#ffd23f';X.fillRect(-40,-20,80,11);X.fillStyle='#d6316b';X.fillRect(-40,4,80,12);X.fillStyle='#ffffffcc';X.fill(D(`M${-60+b*130} -24h12l-14 40h-12Z`))});X.strokeStyle='#17131a';X.lineWidth=2.8;X.stroke(L_);
  nariz(0,15,9,17,mz(P,'#ffd9b0',.25));boca(0,28,r?20:18);X.fillStyle='#ffd23f';X.fillRect(6,r?27:27,5,5)},
 // calvo, cuello de toro y un bigote que llega antes que él
 topadora(e){const P=piel('topadora'),H=pelo('topadora'),r=e=='festejo',q=Math.sin(T*11)*(r?4:.6),O=osc(P,.34);
  for(const s of[-1,1]){f(el(s*47,3,10,12),P,.8);raya(`M${s*47} -3q${s*6} 3 0 6q${s*-4} 3 ${s*2} 6`,O,2.4)}cab(0,3,47,50,1.12,P,1.7);
  X.fillStyle='#fff6';X.fill(el(-15,-36,13,6,-.4));raya('M-20 -31Q0 -26 20 -31M-15 -24Q0 -20 15 -24',O,2.4);f(pon(D('M-12 -4h24v8h-24Z'),25,-37,.7,1),'#f3e3c8',.3);raya('M21 -41l8 8M29 -41l-8 8','#c9ab84',1.8);
  gestos(r?.9:.7,.7,1,0);for(const s of[-1,1]){ojo(s*17,-6,7.6);raya(`M${s*9} 4q${s*9} 4 ${s*18} -1`,O,2.2)}f(D('M-35 -20Q-16 -25 0 -14Q16 -25 35 -20L34 -11Q16 -14 0 -6Q-16 -14 -34 -11Z'),H,.6);
  if(r)boca(0,30,17);nariz(0,9,17,22,mz(P,'#e0664a',.32));
  f(D(`M0 19Q-14 12 -28 21Q-40 30 -52 ${22+q}Q-58 ${12+q} -51 ${8+q}Q-60 ${4+q} -64 ${15+q}Q-66 ${38+q} -40 41Q-16 42 0 30Q16 42 40 41Q66 ${38-q} 64 ${15-q}Q60 ${4-q} 51 ${8-q}Q58 ${12-q} 52 ${22-q}Q40 30 28 21Q14 12 0 19Z`),H,1.2);raya('M-8 26Q-26 24 -38 33M8 26Q26 24 38 33',mz(H,'#ffffff',.28),2.8)},
 // jopo de galán, guiño y un chicle que infla mientras lo mirás
 sobrador(e){const P=piel('sobrador'),H=pelo('sobrador'),r=e=='festejo',O=osc(P,.34),u=(T*.42)%1,g=r?0:u<.72?u/.72:0,w=Math.sin(T*3)*1.6;
  for(const s of[-1,1])f(el(s*36,4,8,12),P,.6);cab(0,2,35,52,.68,P,1.5);
  for(const s of[-1,1])f(D(`M${s*37} -26L${s*36} 14L${s*25} 20Q${s*30} -4 ${s*28} -28Z`),H,.6);
  f(D(`M-38 -18Q-46 -50 -30 -62Q-26 -88 6 -92Q${46+w} -98 ${56+w} -72Q${60+w} -50 38 -44Q42 -34 37 -18Q34 -36 22 -39Q-4 -33 -24 -40Q-34 -34 -38 -18Z`),H,1.4);raya(`M-22 -52Q-14 -78 12 -80Q${34+w} -80 ${42+w} -66M-8 -48Q2 -66 22 -66`,mz(H,'#ffffff',.3),3.4);
  gestos(1,.9,0,0);if(r||u>.86)raya('M-25 -5Q-15 -13 -6 -5',osc(P,.75),3.6);else{ojo(-15,-7,9.4,'#5a7a3a');parp(-15,-7,9.4,.4,osc(P,.1))}ojo(16,-8,10,'#5a7a3a');parp(16,-8,10,.24,osc(P,.1));
  raya('M-27 -20Q-16 -23 -5 -18',H,4.8);raya('M6 -28Q18 -39 29 -28',H,4.8);nariz(0,9,9,22,mz(P,'#ffd9b0',.25));
  if(r){raya('M-14 28Q6 38 20 20','#5c1f1c',3.6);raya('M19 15q6 5 3 11',O,2.4)}else{raya('M-11 30Q4 34 15 25','#5c1f1c',3.6);raya('M17 20q5 4 3 9',O,2.4);if(g>.04){const R=3+g*17;f(el(4,31+R*.5,R,R*.94),'#ff8fb8',.7);X.fillStyle='#ffffffb0';X.fill(el(4+R*.36,31+R*.1,R*.2,R*.26))}else if(u>=.72&&u<.8)raya('M-10 26l-6-5M18 26l6-5M-8 42l-5 6M17 42l5 6M4 46v7','#ff8fb8',4)}raya('M-5 47q6 2 11 0',O,2)},
 // máscara protectora negra. Nadie sabe de qué se protege
 verdugo(e){const P=piel('verdugo'),H=pelo('verdugo'),r=e=='festejo',O=osc(P,.34);
  for(const s of[-1,1])f(el(s*39,3,8,13),P,.6);cab(0,1,39,56,1,P,1.6);dentro(D('M-42 -64H42V-16Q34 -40 0 -42Q-34 -40 -42 -16Z'),()=>cab(0,1,39,56,1,mz(P,H,.5),0));
  const M_=D('M-40 -27Q-20 -39 0 -31Q20 -39 40 -27L41 -4Q38 14 21 15Q11 15 7 25Q0 32 -7 25Q-11 15 -21 15Q-38 14 -41 -4Z');f(M_,'#24262f',1.3);raya('M-30 -26Q-14 -33 -2 -26','#6d7285',2.6);raya('M-41 -14H-46M41 -14H46','#17181f',5);
  gestos(.72,.72,0,0);for(const s of[-1,1]){X.fillStyle='#0e0f14';X.fill(el(s*17,-8,12.5,9.6,s*.12));ojo(s*17,-8,8.8,'#8fa4b8');f(D(`M${s*3} -11L${s*31} -23L${s*32} -16Q${s*18} -13 ${s*4} -5Z`),'#24262f',.4)}
  raya(r?'M-15 39Q0 35 15 39':'M-16 41Q0 34 16 41','#6b2a22',4);raya('M-8 50q8 3 16 0',O,2.4);raya('M22 24L30 44M21 35l9 -4','#a5604a',2.6)}});
Object.assign(NUCA,{
 frio(){const P=piel('frio'),H=pelo('frio');for(const s of[-1,1])f(el(s*36,3,8,13),P,.6);cab(0,2,35,53,.82,P,1.4);f(D('M-37 8L-43 -78Q0 -88 43 -76L37 8Q20 20 0 18Q-20 20 -37 8Z'),H,1.3);raya('M-32 -72Q0 -80 32 -71M-28 -40Q0 -34 28 -40',mz(H,'#ffffff',.24),3.2)},
 humo(){const P=piel('humo'),H=pelo('humo');for(const s of[-1,1]){f(el(s*37,5,8,12),P,.6);f(el(s*39,17,4.2),'#ffe07a',.3)}cab(0,2,36,51,.78,P,1.4);dentro(D('M-42 -60H42V14Q0 26 -42 14Z'),()=>cab(0,2,36,51,.78,mz(P,H,.55),0));raya('M-22 6l12 -8l-2 7l13 -7','#fff6e0',2.8);f(D('M-24 -12Q-34 -66 -14 -74Q-8 -96 12 -92Q36 -92 32 -66Q36 -34 22 -12Q0 6 -24 -12Z'),H,1.3);raya('M-12 -26Q-14 -58 2 -78M8 -24Q12 -54 20 -72',mz(H,'#ffffff',.3),3.2);raya('M-38 -8H38','#17131a',4.4)},
 topadora(){const P=piel('topadora'),H=pelo('topadora'),O=osc(P,.34);for(const s of[-1,1])f(D(`M${s*40} 18Q${s*66} 32 ${s*63} 10L${s*55} 6Q${s*56} 20 ${s*42} 12Z`),H,.6);for(const s of[-1,1])f(el(s*47,3,10,12),P,.8);cab(0,3,47,50,1.12,P,1.7);X.fillStyle='#fff6';X.fill(el(-14,-34,14,7,-.4));raya('M-26 22Q0 30 26 22M-22 33Q0 41 22 33',O,3)},
 sobrador(){const P=piel('sobrador'),H=pelo('sobrador');for(const s of[-1,1])f(el(s*36,4,8,12),P,.6);cab(0,2,35,51,.74,P,1.4);f(D('M-38 12Q-48 -46 -30 -62Q-26 -88 6 -92Q46 -96 54 -72Q58 -52 40 -42Q44 -14 38 12Q28 34 0 36Q-28 34 -38 12Z'),H,1.4);raya('M0 -40Q-3 -4 0 30M-22 -52Q-14 -76 12 -80M-24 -26Q-22 6 -8 26M24 -26Q22 6 8 26',mz(H,'#ffffff',.28),3.2)},
 verdugo(){const P=piel('verdugo'),H=pelo('verdugo');for(const s of[-1,1])f(el(s*39,3,8,13),P,.6);cab(0,1,39,55,1,P,1.5);dentro(D('M-44 -64H44V8Q0 24 -44 8Z'),()=>cab(0,1,39,55,1,mz(P,H,.5),0));raya('M-39 -10Q0 0 39 -10','#24262f',8);raya('M-38 -12Q0 -2 38 -12','#6d7285',1.8);raya('M-20 32Q0 38 20 32',osc(P,.34),3)}});
const ALT=(id,o)=>(Object.defineProperty(o,'P',{get:()=>piel(id),enumerable:true}),PJ[id]=o);
ALT('frio',{n:'El Frío',num:'10',h:114,c:15,L:84,s:41,w:[11,8],z:[11,8],ms:1.15,pie:1.1,med:.5,cab:.84,cy:-46,bot:'#23222b',larga:1,guante:'#1d1f29',
 tor:L=>`M-14 ${-L}Q-45 ${-L-2} -52 ${-L+20}Q-42 -40 -33 -6Q-35 12 -34 15Q0 23 34 15Q35 12 33 -6Q42 -40 52 ${-L+20}Q45 ${-L-2} 14 ${-L}Z`,
 f:'No pestañea. Si te movés primero, perdiste.',fe:'Se acomoda el guante. Eso es todo.'});
ALT('humo',{n:'El Vendehúmo',num:'11',h:96,c:16,L:76,s:44,w:[11,8],z:[11,8],ms:1.15,pie:1.2,med:.72,cab:.9,cy:-38,bot:'#ffc928',
 tor:L=>`M-14 ${-L}Q-48 ${-L-4} -56 ${-L+19}Q-44 -36 -29 -8Q-32 8 -32 13Q0 21 32 13Q32 8 29 -8Q44 -36 56 ${-L+19}Q48 ${-L-4} 14 ${-L}Z`,
 f:'Mil amagues, dos goles y un millón de seguidores.',fe:'Se señala a sí mismo, por si alguien no lo vio.'});
ALT('topadora',{n:'La Topadora',num:'9',h:76,c:32,L:114,s:66,w:[23,15],z:[23,17],ms:1.75,pie:1.4,med:.78,cab:.9,cy:-26,bot:'#7a3f1c',
 tor:L=>`M-26 ${-L}Q-68 ${-L-8} -80 ${-L+30}Q-82 -66 -88 -34Q-92 8 -64 18Q0 32 64 18Q92 8 88 -34Q82 -66 80 ${-L+30}Q68 ${-L-8} 26 ${-L}Z`,
 f:'No busca el ángulo. Busca atravesarte.',fe:'Panzazo al aire. Lo sintió hasta la platea.'});
ALT('sobrador',{n:'El Sobrador',num:'7',h:100,c:15,L:78,s:42,w:[11,8],z:[11,8],ms:1.15,pie:1.15,med:.6,cab:.88,cy:-40,bot:'#d8202f',
 tor:L=>`M-14 ${-L}Q-45 ${-L-2} -53 ${-L+20}Q-43 -38 -32 -8Q-35 10 -35 15Q0 23 35 15Q35 10 32 -8Q43 -38 53 ${-L+20}Q45 ${-L-2} 14 ${-L}Z`,
 f:'Te la pica al medio y te guiña el ojo.',fe:'Saluda a tu tribuna. Se toma su tiempo.'});
ALT('verdugo',{n:'El Verdugo',num:'5',h:104,c:21,L:94,s:58,w:[16,11],z:[17,12],ms:1.35,pie:1.15,med:.52,cab:.84,cy:-42,bot:'#23222b',
 tor:L=>`M-18 ${-L}Q-64 ${-L-8} -73 ${-L+24}Q-60 -44 -43 -8Q-44 10 -41 14Q0 22 41 14Q44 10 43 -8Q60 -44 73 ${-L+24}Q64 ${-L-8} 18 ${-L}Z`,
 f:'Nunca le tembló la pierna. Ni el pulso. Ni la cara.',fe:'Levanta un dedo. Lleva la cuenta.'});
Object.assign(POSE,{
 frio(m){const p=PJ.frio,b=Math.sin(T*1.1)*1.2;if(m=='parado')return{h:[0,-p.h],p:[{k:[-17,-62],...pie(-22,-11,-1)},{k:[17,-62],...pie(24,-11,1)}],b:[{c:[-68,-146+b],m:[-54,-94+b],a:1.45},{c:[68,-146+b],m:[54,-94+b],a:1.7,v:-1}],e:'foco',c:{y:b*.6}};
  return{h:[-4,-p.h],a:.03,p:[{k:[-18,-62],...pie(-26,-11,-1)},{k:[20,-62],...pie(30,-11,1)}],b:[{c:[-76,-140],m:[-4+Math.sin(T*3)*4,-142+b],a:.05,p:'puno'},{c:[74,-136],m:[26,-134+b],a:3.3,p:'abre',v:-1}],ult:1,e:'festejo',c:{a:.08,y:b*.6}}},
 humo(m){const p=PJ.humo,b=Math.sin(T*2.4)*1.6;if(m=='parado')return{h:[4,-p.h+b*.6],a:-.08,p:[{k:[-20,-50],...pie(-26,-11,-1)},{k:[30,-54],...pie(36,-11,1)}],b:[{c:[-94,-124+b],m:[-42,-98],a:.35,p:'puno'},{c:[92,-122+b],m:[44,-98],a:2.8,p:'puno',v:-1}],e:'foco',c:{a:-.1,x:-2,y:b}};
  const s=Math.sin(T*5.2),d=Math.abs(Math.cos(T*5.2));return{h:[s*8,-p.h+5-d*5],a:-.1-s*.06,p:[{k:[-24+s*4,-52],...pie(-34,-11,-1)},{k:[28+s*4,-52],...pie(36,-11,1)}],b:[{c:[-98+s*8,-158],m:[-34+s*8,-140-s*10],a:.05,p:'dedo'},{c:[98+s*8,-158],m:[40+s*8,-140+s*10],a:PI-.05,p:'dedo',v:-1}],e:'festejo',c:{a:s*.12}}},
 topadora(m){const p=PJ.topadora,b=Math.sin(T*1.9)*1.8;if(m=='parado')return{h:[0,-p.h+b],p:[{k:[-46,-44],...pie(-50,-13,-1)},{k:[46,-44],...pie(50,-13,1)}],b:[{c:[-126,-128+b],m:[-110,-70+b],a:1.3,p:'puno'},{c:[126,-128+b],m:[110,-70+b],a:1.85,p:'puno',v:-1}],e:'foco',c:{y:b}};
  const u=T*1.7%1,j=Math.sin(Math.min(1,u/.62)*PI),g=Math.max(0,1-Math.abs(u-.7)*6);return{h:[0,-p.h-j*26+g*8],L:1+j*.05-g*.07,a:j*-.05,p:[{k:[-50,-44-j*20],...pie(-56,-13-j*24,-1,-j*.3)},{k:[50,-44-j*20],...pie(56,-13-j*24,1,-j*.3)}],b:[{c:[-134,-150-j*30],m:[-132-j*8,-102-j*72],a:mix(1.8,-2,j),p:'puno'},{c:[134,-150-j*30],m:[132+j*8,-102-j*72],a:mix(1.3,-1.1,j),p:'puno',v:-1}],e:'festejo',c:{y:g*6-j*4}}},
 sobrador(m){const p=PJ.sobrador,b=Math.sin(T*1.7)*1.6;if(m=='parado')return{h:[8,-p.h],a:-.1,p:[{k:[-14,-54],...pie(-34,-11,-1)},{k:[24,-54],...pie(18,-11,1)}],b:[{c:[-70,-122+b],m:[-66,-72+b],a:1.5},{c:[92,-126+b],m:[40,-96],a:2.7,p:'puno',v:-1}],e:'foco',c:{a:.16,x:2,y:b}};
  const w=Math.sin(T*7);return{h:[6,-p.h],a:-.08,p:[{k:[-16,-54],...pie(-32,-11,-1)},{k:[24,-54],...pie(22,-11,1)}],b:[{c:[-92,-126],m:[-34,-98],a:.4,p:'puno'},{c:[86,-196],m:[92+w*16,-246+Math.abs(w)*4],a:-1.55+w*.34,v:-1}],e:'festejo',c:{a:-.1+w*.03}}},
 verdugo(m){const p=PJ.verdugo,b=Math.sin(T*1.5)*1.3;if(m=='parado')return{h:[0,-p.h],L:1+b*.008,p:[{k:[-30,-56],...pie(-36,-11,-1)},{k:[30,-56],...pie(36,-11,1)}],b:[{c:[-98,-142+b],m:[-80,-90+b],a:1.35,p:'puno'},{c:[98,-142+b],m:[80,-90+b],a:1.8,p:'puno',v:-1}],e:'foco',c:{y:4}};
  const q=Math.min(1,(T*.5%2)*2.2);return{h:[0,-p.h],a:-.03,p:[{k:[-32,-56],...pie(-40,-11,-1)},{k:[32,-56],...pie(40,-11,1)}],b:[{c:[-100,-142],m:[-82,-90],a:1.35,p:'puno'},{c:[mix(98,96,q),mix(-142,-196,q)],m:[mix(80,84,q),mix(-90,-248,q)],a:mix(1.8,-1.6,q),p:q>.5?'dedo':'puno',v:-1}],e:'festejo',c:{y:3}}}});

// ---------- diez más: dos por cada manera de patear
Object.assign(TONO,{
 siestero:[['#d8a27a','#4b2f22'],['#8a5a3c','#1c1518'],['#efc4a0','#a8552a']],
 contador:[['#e8bd9a','#2c1d1a'],['#a06a45','#17131a'],['#d39a70','#8d8f9c']],
 trompo:[['#b87a52','#2fae5f'],['#e4b088','#e0457f'],['#74492f','#ffb52e']],
 mosqueta:[['#dcaa80','#17131a'],['#b27a52','#3a231c'],['#efc6a4','#7a2f1c']],
 heladera:[['#e9b996','#d9b45a'],['#9a6643','#1c1518'],['#d79f79','#5a3420']],
 cascote:[['#c98f68','#2a1a16'],['#edc3a2','#b5512a'],['#83553a','#15121a']],
 nene:[['#f0c8a6','#e2b04a'],['#dba57c','#6a3d22'],['#f3cdb0','#c4602c']],
 tio:[['#dba27c','#3a2a26'],['#b98058','#8d8f9c'],['#e9b999','#8a4a26']],
 celador:[['#d2a07a','#20181a'],['#ecc4a4','#9a9ca8'],['#956243','#2a1f1e']],
 cirujano:[['#8f5f40','#1b1416'],['#e6b893','#6a3d22'],['#cc946b','#2a1f1e']]});
const luzp=(c,q)=>mz(c,'#ffffff',q);
Object.assign(CAB,{
 siestero(e){const P=piel('siestero'),H=pelo('siestero'),r=e=='festejo',O=osc(P,.36),w=Math.sin(T*1.1)*2;
  for(const s of[-1,1])f(el(s*38,5,9,13),P,.6);cab(0,3,37,52,.86,P,1.5);
  f(D(`M-39 -12Q-52 -30 -46 -48L-54 -56L-38 -62L-40 -78L-22 -72L-14 ${-90+w}L0 -76L16 ${-92-w}L20 -74L40 -80L36 -64L54 -60L44 -46Q50 -28 39 -12Q34 -34 0 -36Q-34 -34 -39 -12Z`),H,1.3);raya('M-26 -56Q-20 -66 -8 -68M6 -60Q16 -70 28 -66',luzp(H,.28),3);
  f(D('M-41 -40Q0 -54 41 -40L40 -20Q22 -14 6 -23Q0 -27 -6 -23Q-22 -14 -40 -20Z'),'#7a4fc0',.9);for(const s of[-1,1]){raya(`M${s*12} -33Q${s*21} -26 ${s*30} -34`,'#f3e9ff',2.8);raya(`M${s*15} -28l${s*-1} 4M${s*22} -27l${s} 5M${s*28} -30l${s*3} 4`,'#f3e9ff',2)}
  gestos(.6,.9,r?1.2:0,0);const u=T%5<.5;for(const s of[-1,1]){if(r||(s<0&&!u))raya(`M${s*7} -4Q${s*16} 3 ${s*26} -5`,osc(P,.72),3.6);else{ojo(s*16,-4,9.4);parp(s*16,-4,9.4,u?.42:.72,osc(P,.12))}raya(`M${s*8} 9q${s*8} 5 ${s*17} 0`,O,2.4);raya(`M${s*8} -15Q${s*17} -17 ${s*27} -12`,H,4)}
  nariz(0,12,11,20,luzp(P,.2));if(r)boca(0,31,13);else{raya('M-9 34Q2 31 11 36','#5c1f1c',3.4);f(D(`M10 37q5 ${7+w} 1 ${11+w}q-6-2-1-${11+w}Z`),'#bfe9ff',.2)}},
 contador(e){const P=piel('contador'),H=pelo('contador'),r=e=='festejo',O=osc(P,.36);
  for(const s of[-1,1])f(el(s*34,4,8,12),P,.6);cab(0,2,33,54,.7,P,1.5);
  f(D('M-35 -8Q-46 -50 -24 -62Q4 -76 30 -62Q44 -48 35 -8Q34 -26 27 -34Q4 -34 -16 -46Q-26 -36 -29 -28Q-34 -20 -35 -8Z'),H,1.2);raya('M-16 -47Q-14 -60 -4 -66M-4 -50Q12 -62 28 -52',luzp(H,.3),2.8);
  gestos(1.05,.7,0,0);for(const s of[-1,1]){X.fillStyle='#ffffff3a';X.fill(el(s*16,-5,14.5));ojo(s*16,-5,9.6,'#3f5d3a');raya(`M${s*8} ${-25-(r&&s>0?6:0)}Q${s*16} ${-30-(r&&s>0?6:0)} ${s*25} ${-24-(r&&s>0?4:0)}`,H,3.6);X.strokeStyle='#17131a';X.lineWidth=4;X.stroke(el(s*16,-5,14.5));raya(`M${s*30} -7L${s*36} -5`,'#17131a',3.4);raya(`M${s*16-7} -12l6 -4`,'#fff',2.8)}raya('M-2 -7Q0 -10 2 -7','#17131a',3.4);
  nariz(0,11,8,24,luzp(P,.2));raya(r?'M-9 36Q2 41 11 32':'M-9 36H9','#5c1f1c',3.2);raya('M-4 45q4 2 8 0',O,2);
  f(tubo(26,-14,40,-20,52,-27,2.8,2.8),'#ffc928',.3);f(D('M50 -30l10 -2l-6 8Z'),'#f3dca4',.2)},
 trompo(e){const P=piel('trompo'),H=pelo('trompo'),r=e=='festejo',w=Math.sin(T*(r?12:4))*(r?4:1.6);
  for(const s of[-1,1]){f(el(s*43,5,12,14,s*.2),P,.7);raya(`M${s*44} -1q${s*6} 6 0 12`,osc(P,.34),2.4)}cab(0,3,41,45,.8,P,1.5);
  dentro(D('M-46 -50H46V-12H36Q30 -30 0 -32Q-30 -30 -36 -12H-46Z'),()=>cab(0,3,41,45,.8,osc(P,.3),0));
  f(D(`M-13 -26Q-20 -50 ${-24+w} -64L${-12+w} -62L${-14+w} -88L${2+w} -76L${8+w} -100L${18+w} -76L${30+w} -84L${24+w} -58Q18 -44 13 -26Q0 -34 -13 -26Z`),H,1.3);raya(`M-4 -36Q-8 -58 ${-4+w} -70M6 -36Q8 -60 ${12+w} -78`,luzp(H,.45),3);
  gestos(1.15,.6,1,1,r?'risa':'x');for(const s of[-1,1]){ojo(s*17,-3,12,'#7a4a1c');cachete(s*28,14,8,5)}raya('M-30 -20Q-18 -28 -7 -19',osc(P,.7),4.6);raya('M7 -23L15 -26M19 -26L30 -20',osc(P,.7),4.6);
  nariz(0,9,9,13,luzp(P,.22));boca(0,22,r?19:16);X.fillStyle='#4a0d1a';X.fillRect(-1.4,17,2.8,8);f(el(-43,19,3.4),'#ffe07a',.2)},
 mosqueta(e){const P=piel('mosqueta'),H=pelo('mosqueta'),r=e=='festejo',O=osc(P,.36),w=Math.sin(T*2)*1.4;
  for(const s of[-1,1])f(el(s*35,2,8,12),P,.6);cab(0,2,35,55,.5,P,1.5);
  f(D('M-36 0Q-46 -46 -26 -60Q0 -76 28 -60Q46 -46 36 0Q35 -28 26 -38Q14 -44 0 -24Q-14 -44 -26 -38Q-35 -28 -36 0Z'),H,1.2);raya('M-24 -46Q-18 -60 -6 -64M4 -42Q8 -58 20 -58M-12 -44Q-6 -56 2 -60',luzp(H,.34),2.8);
  gestos(.8,.9,1,1);for(const s of[-1,1]){ojo(s*15,-7,9);parp(s*15,-7,9,s>0?.26:.46,osc(P,.1));raya(`M${s*7} 4q${s*8} 4 ${s*15} -1`,O,2.2)}raya('M-28 -20Q-16 -24 -5 -16',H,4.4);raya(`M5 ${-22-(r?4:0)}Q16 ${-38-(r?4:0)} 29 ${-25-(r?2:0)}`,H,4.4);
  nariz(0,8,9,25,luzp(P,.2));boca(1,29,r?17:13);X.fillStyle='#ffd23f';X.fillRect(-6,28,4,4.5);
  for(const s of[-1,1])f(D(`M0 23Q${s*10} 17 ${s*20} 22Q${s*29} 25 ${s*31} ${14+w*s}Q${s*34} ${24+w*s} ${s*25} 28Q${s*12} 29 0 26Z`),H,.4);f(D('M-4 47Q0 44 4 47L0 60Z'),H,.3)},
 heladera(e){const P=piel('heladera'),H=pelo('heladera'),r=e=='festejo',O=osc(P,.34);
  for(const s of[-1,1])f(el(s*44,-2,8,11),P,.7);f(D('M-40 -46Q0 -54 40 -46Q45 -10 50 20Q54 50 34 60Q0 68 -34 60Q-54 50 -50 20Q-45 -10 -40 -46Z'),P,1.7);
  f(D('M-42 -20L-45 -66Q0 -76 45 -66L42 -20Q38 -38 30 -42H-30Q-38 -38 -42 -20Z'),H,1.2);raya('M-36 -60Q0 -68 36 -60',luzp(H,.35),3.4);
  gestos(.7,.75,r?1:0,.4);for(const s of[-1,1]){ojo(s*16,-10,7);raya(`M${s*8} 0q${s*8} 4 ${s*16} 0`,O,2.2)}f(D('M-33 -26Q-14 -22 0 -16Q14 -22 33 -26L33 -17Q14 -13 0 -9Q-14 -13 -33 -17Z'),mz(H,'#2a1a16',.35),.5);nariz(0,8,14,20,luzp(P,.18));
  if(r)boca(0,32,22);else{raya('M-22 37Q0 30 22 37','#5c1f1c',4.2);for(const s of[-1,1])f(D(`M${s*11-4} 36L${s*11-3} 25H${s*11+3}L${s*11+4} 36Z`),'#fff8ea',.2)}raya('M0 51v7',O,3);raya('M-38 34q-3 9 2 16M38 34q3 9 -2 16',O,2.4)},
 cascote(e){const P=piel('cascote'),H=pelo('cascote'),r=e=='festejo',O=osc(P,.34),q=Math.sin(T*8)*(r?2:.5);
  [[-30,-46,15],[-12,-58,17],[10,-60,17],[30,-47,15]].forEach(([x,y,a],i)=>f(el(x+q*(i%2?1:-1),y,a),H,.7));for(const s of[-1,1]){f(el(s*45,5,11,11),P,.8);f(el(s*47,1,5,6),luzp(P,.12),.4)}cab(0,3,44,48,1.08,P,1.6);
  f(D('M-45 -18Q-46 -42 -38 -46Q0 -56 38 -46Q46 -42 45 -18Q0 -32 -45 -18Z'),'#f6f1e6',1);raya('M-44 -30Q0 -46 44 -28M-42 -38Q0 -40 45 -20','#c9c2b0',2.4);X.fillStyle='#c8404a99';X.fill(el(20,-36,8,5,-.2));f(D('M-44 -26l-14 -7l5 11l-9 8l18 -3Z'),'#f6f1e6',.4);
  X.fillStyle='#6a3f7a66';X.fill(el(17,-5,14,12));gestos(.8,.8,1,r?1:-.1);ojo(-17,-6,9);ojo(17,-5,7);parp(17,-5,7,.42,mz(P,'#6a3f7a',.4));raya('M-31 -21L-6 -13',H,6);raya('M7 -15L30 -19',H,6);raya('M-25 7q8 4 17 0',O,2.2);
  f(D('M-6 -10Q4 0 -4 6Q-20 14 -15 21Q-2 27 15 22Q21 13 9 7Q3 0 7 -10Z'),luzp(P,.16),.7);boca(0,31,r?20:16);X.fillStyle='#4a0d1a';X.fillRect(-9,23,6,11);X.fillRect(5,23,5,11);raya('M-34 24l8 9M-27 22l-6 12','#a5604a',2.4)},
 nene(e){const P=piel('nene'),H=pelo('nene'),r=e=='festejo',O=osc(P,.3),w=Math.sin(T*1.8)*1.6;
  for(const s of[-1,1])f(el(s*37,5,8,12),P,.6);cab(0,3,36,49,.78,P,1.5);
  f(D(`M-38 4Q-52 -34 -36 -56Q-14 -80 18 -70Q50 -62 44 -20Q44 -4 38 6Q38 -20 30 -34Q8 -30 -8 -46Q-14 -22 ${-34+w} -8Q-40 -4 -38 4Z`),H,1.3);raya('M-10 -46Q-30 -40 -34 -22M-4 -56Q14 -46 32 -46M4 -66Q24 -60 36 -44',luzp(H,.42),3);
  gestos(.95,.95,0,0);for(const s of[-1,1]){if(r)raya(`M${s*6} -5Q${s*15} -13 ${s*25} -5`,osc(P,.7),3.4);else{ojo(s*16,-6,10,'#4a86b8');parp(s*16,-6,10,.3,osc(P,.08))}raya(`M${s*6} ${-24-(s>0?3:0)}Q${s*16} ${-32-(s>0?3:0)} ${s*26} -24`,mz(H,'#4a2d20',.4),4);X.fillStyle='#f0708055';X.fill(el(s*24,13,9,5.5))}
  f(D('M-4 2Q-9 11 -8 14Q-3 19 0 15Q4 19 8 14Q9 10 4 2Z'),luzp(P,.25),.5);raya('M-3 15h1M3 15h1',O,2);if(r)boca(3,27,13);else{raya('M-8 30Q6 34 16 23','#8a2f2f',3.4);raya('M18 18q4 4 2 8',O,2.2)}},
 tio(e){const P=piel('tio'),H=pelo('tio'),r=e=='festejo',O=osc(P,.34),w=Math.sin(T*2.2)*2.4;
  for(const s of[-1,1]){f(el(s*43,4,10,14),P,.7);raya(`M${s*44} -3q${s*5} 6 0 12`,O,2.2)}f(el(0,38,34,20),P,1);cab(0,2,42,48,1,P,1.6);
  dentro(D('M-44 18Q-26 22 -16 20Q0 14 16 20Q26 22 44 18V62H-44Z'),()=>cab(0,2,42,48,1,mz(P,H,.32),0));X.fillStyle='#fff6';X.fill(el(-12,-38,13,5,-.3));
  for(const s of[-1,1])f(D(`M${s*44} -20Q${s*48} 6 ${s*40} 16Q${s*33} 10 ${s*36} -18Z`),H,.6);raya(`M38 -26Q18 -58 -30 ${-44+w}M40 -30Q14 -66 -36 ${-38+w}M36 -22Q18 -48 -24 ${-48+w}`,H,3.6);raya(`M-34 -40q-9 ${-5+w} -13 ${1+w}`,H,2.6);
  gestos(r?0:1,1,1,1,r?'risa':'x');for(const s of[-1,1]){ojo(s*17,-7,9.6);if(!r)parp(s*17,-7,9.6,.3,osc(P,.1));raya(`M${s*8} 5q${s*9} 5 ${s*18} -1`,O,2.4);raya(`M${s*7} -20Q${s*17} -29 ${s*29} -20`,H,6)}cachete(-27,13,10,7);cachete(27,13,10,7);
  f(D('M-6 -8Q-10 4 -15 9Q-16 20 0 21Q16 20 15 9Q10 4 6 -8Z'),mz(P,'#e0604a',.42),.8);boca(0,28,r?19:15);raya('M-18 50Q0 58 18 50',O,2.8)},
 celador(e){const P=piel('celador'),H=pelo('celador'),r=e=='festejo',O=osc(P,.36);
  for(const s of[-1,1])f(el(s*36,2,8,14),P,.6);f(D('M-34 -34C-34 -66 34 -66 34 -34L37 20Q38 50 22 64Q0 72 -22 64Q-38 50 -37 20Z'),P,1.6);
  f(D('M-37 -6Q-44 -52 -26 -62Q0 -74 28 -62Q44 -50 37 -6Q35 -26 30 -34Q16 -48 12 -58Q-8 -36 -30 -32Q-35 -24 -37 -6Z'),H,1.1);raya('M10 -58Q-8 -42 -28 -40M16 -56Q22 -46 32 -40',luzp(H,.3),2.8);raya('M-16 -28Q0 -32 16 -28',O,2.2);
  gestos(.85,.7,0,0);for(const s of[-1,1]){ojo(s*15,-10,9);f(D(`M${s*3} ${r&&s>0?-18:-13}Q${s*16} -26 ${s*31} -27L${s*32} -19Q${s*17} -17 ${s*4} ${r&&s>0?-10:-5}Z`),H,.4);const g=D(`M${s*5} 5H${s*27}Q${s*27} 19 ${s*16} 19Q${s*5} 19 ${s*5} 5Z`);X.fillStyle='#ffffff5c';X.fill(g);X.strokeStyle='#c9962a';X.lineWidth=2.8;X.stroke(g);raya(`M${s*27} 6L${s*37} 0`,'#c9962a',2.4);raya(`M${s*37} 2Q${s*46} 34 ${s*34} 58`,'#17131a',2)}raya('M-5 6H5','#c9962a',2.8);
  nariz(0,14,10,30,luzp(P,.18));raya('M-15 45Q0 36 15 45','#5c1f1c',3.8);raya('M-20 36q-5 8 -2 16M20 36q5 8 2 16',O,2.4);raya('M-6 54q6 3 12 0',O,2.2)},
 cirujano(e){const P=piel('cirujano'),H=pelo('cirujano'),r=e=='festejo',O=osc(P,.36);
  for(const s of[-1,1])f(el(s*38,4,8,13),P,.6);cab(0,2,37,53,.86,P,1.5);
  f(D('M-39 -18Q-50 -44 -34 -62Q0 -80 34 -62Q50 -44 39 -18Q0 -36 -39 -18Z'),'#2f9e94',1.3);raya('M-39 -22Q0 -40 39 -22','#1c6f68',4);raya('M-26 -46Q-18 -60 -4 -62','#a7e6df',3);f(el(0,-44,11),'#d9dee8',.6);f(el(0,-44,6.4),'#fff3b0',.2);
  gestos(.85,.8,0,0);for(const s of[-1,1]){ojo(s*16,-6,9.6,'#3a6a7a');parp(s*16,-6,9.6,.32,osc(P,.12));raya(`M${s*6} ${-19-(r&&s>0?6:0)}Q${s*16} ${-24-(r&&s>0?6:0)} ${s*27} -19`,H,5);raya(`M${s*8} 6q${s*8} 4 ${s*16} 0`,O,2.2)}
  nariz(0,10,11,23,luzp(P,.2));raya(r?'M-11 31Q3 35 13 27':'M-11 31Q0 29 11 31','#5c1f1c',3.4);
  f(D('M-34 40Q0 32 34 40Q32 64 0 70Q-32 64 -34 40Z'),'#bfe6e2',1);raya('M-26 48Q0 42 26 48M-22 56Q0 50 22 56','#7fbdb6',2.4);for(const s of[-1,1])raya(`M${s*33} 42Q${s*42} 26 ${s*40} 12`,'#d7f1ee',2.6)}});
Object.assign(NUCA,{
 siestero(){const P=piel('siestero'),H=pelo('siestero');for(const s of[-1,1])f(el(s*38,5,9,13),P,.6);cab(0,3,37,51,.86,P,1.4);f(D('M-38 14Q-54 -28 -46 -48L-54 -56L-38 -62L-40 -78L-22 -72L-14 -90L0 -76L16 -92L20 -74L40 -80L36 -64L54 -60L44 -46Q52 -28 38 14L26 24L14 16L0 28L-14 16L-26 24Z'),H,1.3);raya('M-22 -44Q-18 -58 -8 -66M8 -44Q14 -58 26 -62',luzp(H,.24),3);raya('M-46 -26Q0 -12 46 -26','#7a4fc0',7)},
 contador(){const P=piel('contador'),H=pelo('contador');for(const s of[-1,1])f(el(s*34,4,8,12),P,.6);cab(0,2,33,53,.74,P,1.4);f(D('M-35 14Q-46 -50 -24 -62Q4 -76 30 -62Q44 -48 35 14Q20 24 0 22Q-20 24 -35 14Z'),H,1.2);raya('M-14 -58Q-22 -30 -16 -10M0 -62Q8 -36 4 -8',luzp(H,.26),2.8);raya('M-36 -4h6M30 -4h6','#17131a',3.6);f(tubo(28,-10,42,-18,54,-26,2.8,2.8),'#ffc928',.3)},
 trompo(){const P=piel('trompo'),H=pelo('trompo'),w=Math.sin(T*6)*2;for(const s of[-1,1])f(el(s*43,5,12,14,s*.2),P,.7);cab(0,3,41,45,.84,P,1.4);dentro(D('M-46 -50H46V8Q0 24 -46 8Z'),()=>cab(0,3,41,45,.84,osc(P,.3),0));f(D(`M-11 30Q-18 -20 ${-20+w} -56L${-10+w} -58L${-14+w} -84L${2+w} -76L${8+w} -100L${18+w} -76L${28+w} -82L${20+w} -54Q18 -20 11 30L0 22Z`),H,1.3);raya(`M-3 14Q-6 -30 ${-2+w} -66M6 10Q8 -34 ${10+w} -74`,luzp(H,.4),3)},
 mosqueta(){const P=piel('mosqueta'),H=pelo('mosqueta');for(const s of[-1,1])f(el(s*35,2,8,12),P,.6);cab(0,2,35,52,.66,P,1.4);f(D('M-36 12Q-46 -46 -26 -60Q0 -76 28 -60Q46 -46 36 12Q24 34 0 38Q-24 34 -36 12Z'),H,1.2);raya('M-22 -46Q-30 -12 -12 20M-6 -56Q-10 -10 -2 28M12 -54Q18 -14 8 26M26 -42Q30 -12 18 16',luzp(H,.3),2.8)},
 heladera(){const P=piel('heladera'),H=pelo('heladera'),O=osc(P,.34);for(const s of[-1,1])f(el(s*44,-2,8,11),P,.7);f(D('M-40 -46Q0 -54 40 -46Q45 -10 48 20Q48 50 32 56Q0 62 -32 56Q-48 50 -48 20Q-45 -10 -40 -46Z'),P,1.6);f(D('M-43 6L-45 -66Q0 -76 45 -66L43 6Q20 14 0 12Q-20 14 -43 6Z'),H,1.2);raya('M-36 -58Q0 -66 36 -58M-34 -34Q0 -40 34 -34',luzp(H,.28),3.2);raya('M-28 28Q0 34 28 28M-26 41Q0 47 26 41',O,3)},
 cascote(){const P=piel('cascote'),H=pelo('cascote');[[-30,-44,15],[-12,-56,17],[10,-58,17],[30,-45,15]].forEach(q=>f(el(...q),H,.7));for(const s of[-1,1])f(el(s*45,5,11,11),P,.8);cab(0,3,44,48,1.08,P,1.5);f(el(0,2,43,30),H,.9);[[-30,12,14],[-12,24,15],[10,25,15],[29,13,14]].forEach(q=>f(el(...q),H,.5));f(D('M-46 -14Q-48 -42 -38 -46Q0 -56 38 -46Q48 -42 46 -14Q0 0 -46 -14Z'),'#f6f1e6',1);raya('M-45 -32Q0 -18 45 -36M-45 -20Q0 -36 45 -22','#c9c2b0',2.6);f(D('M36 -26L62 -34L55 -22L64 -12L38 -18Z'),'#f6f1e6',.5)},
 nene(){const P=piel('nene'),H=pelo('nene');for(const s of[-1,1])f(el(s*37,5,8,12),P,.6);cab(0,3,36,48,.8,P,1.4);f(D('M-38 14Q-52 -34 -36 -56Q-14 -80 18 -70Q50 -62 44 -20Q46 2 38 14Q30 30 18 24Q8 36 -4 26Q-18 34 -26 24Q-36 24 -38 14Z'),H,1.3);raya('M-24 -40Q-34 -10 -26 14M-6 -56Q-12 -14 -4 18M14 -56Q24 -18 16 16',luzp(H,.38),3)},
 tio(){const P=piel('tio'),H=pelo('tio'),O=osc(P,.34);for(const s of[-1,1])f(el(s*43,4,10,14),P,.7);cab(0,2,42,50,1.05,P,1.6);X.fillStyle='#fff6';X.fill(el(-10,-36,14,6,-.3));f(D('M-43 -20Q-50 20 -34 26Q0 36 34 26Q50 20 43 -20Q34 -2 0 0Q-34 -2 -43 -20Z'),H,1);raya('M38 -24Q18 -52 -28 -44M40 -30Q14 -62 -32 -38',H,3.4);raya('M-22 42Q0 48 22 42',O,3)},
 celador(){const P=piel('celador'),H=pelo('celador');for(const s of[-1,1])f(el(s*36,2,8,14),P,.6);cab(0,4,36,56,.96,P,1.4);f(D('M-37 14Q-44 -52 -26 -62Q0 -74 28 -62Q44 -50 37 14Q20 22 0 20Q-20 22 -37 14Z'),H,1.1);raya('M12 -58Q-8 -36 -14 6M20 -52Q28 -28 24 6',luzp(H,.26),2.8);raya('M-38 2Q0 66 38 2','#17131a',2.4)},
 cirujano(){const P=piel('cirujano'),H=pelo('cirujano');for(const s of[-1,1])f(el(s*38,4,8,13),P,.6);cab(0,2,37,52,.88,P,1.4);f(D('M-38 -4Q-40 20 -28 24Q0 32 28 24Q40 20 38 -4Z'),H,.8);f(D('M-39 0Q-50 -44 -34 -62Q0 -80 34 -62Q50 -44 39 0Q0 14 -39 0Z'),'#2f9e94',1.3);raya('M-40 -8Q0 6 40 -8','#1c6f68',4);f(D('M-3 0L-15 26L-5 22L0 4L8 26L17 20L5 0Z'),'#2f9e94',.5);for(const s of[-1,1])raya(`M${s*40} 6Q${s*30} 30 ${s*24} 40`,'#d7f1ee',2.6)}});
// torso: hombro, cintura y ruedo. b: panza
const torso=(s,w,r,b=0)=>L=>`M-${14+s*.05} ${-L}Q-${s*1.06} ${-L-3} -${s*1.26} ${-L+20}Q-${mix(s,w,.6)+b*.6} ${-L*.45} -${w+b} -${b?18:7}Q-${r+b*.6} 10 -${r} 15Q0 ${23+b*.4} ${r} 15Q${r+b*.6} 10 ${w+b} -${b?18:7}Q${mix(s,w,.6)+b*.6} ${-L*.45} ${s*1.26} ${-L+20}Q${s*1.06} ${-L-3} ${14+s*.05} ${-L}Z`;
const buzo=L=>{X.fillStyle='#ff9fb2';X.fill(D(`M-70 ${-L-14}H70V${-L+8}Q40 ${-L+26} 0 ${-L+30}Q-40 ${-L+26} -70 ${-L+8}Z`));X.fill(D(`M-6 ${-L+24}L-22 ${-L+66}L-9 ${-L+68}L1 ${-L+34}L10 ${-L+70}L23 ${-L+66}L8 ${-L+24}Z`));X.fillStyle='#d8637c';X.fill(el(1,-L+29,8,7))};
ALT('siestero',{n:'El Siestero',num:'10',h:106,c:16,L:82,s:40,w:[12,9],z:[11,8],ms:1.15,pie:1.15,med:.74,cab:.88,cy:-42,bot:'#7a4fc0',tor:torso(40,33,36),f:'Parece dormido. Está esperando que te muevas vos.',fe:'Bosteza. Lo despertaron para esto.'});
ALT('contador',{n:'El Contador',num:'10',h:104,c:12,L:74,s:32,w:[9,6.5],z:[8.5,6.5],ms:1.05,pie:1.1,med:.48,cab:.88,cy:-44,bot:'#23222b',tor:torso(32,27,30),f:'Ya calculó para dónde vas. Tiene el recibo.',fe:'Se acomoda los anteojos. Las cuentas cerraron.'});
ALT('trompo',{n:'El Trompo',num:'11',h:62,c:15,L:58,s:35,w:[9,7],z:[9,7],ms:1.1,pie:1.25,med:.6,cab:.96,cy:-30,bot:'#4f9fff',tor:torso(35,32,38),f:'Gira, gira y el que se marea sos vos.',fe:'Da vueltas hasta perder la tribuna de vista.'});
ALT('mosqueta',{n:'El Mosqueta',num:'11',h:102,c:14,L:78,s:38,w:[10,7],z:[10,7],ms:1.2,pie:1.1,med:.62,cab:.88,cy:-42,bot:'#d8202f',tor:torso(38,29,32),f:'¿Dónde está la pelota? Acá no. Acá tampoco.',fe:'Muestra las manos vacías. Nada por aquí.'});
ALT('heladera',{n:'La Heladera',num:'9',h:92,c:34,L:120,s:72,w:[21,15],z:[21,16],ms:1.7,pie:1.4,med:.66,cab:.86,cy:-34,bot:'#e8edf5',tor:torso(74,66,66),f:'Dos metros por uno. Al vestuario entra de costado.',fe:'Levanta los brazos y tapa el sol.'});
ALT('cascote',{n:'El Cascote',num:'9',h:74,c:28,L:92,s:72,w:[20,14],z:[22,16],ms:1.7,pie:1.35,med:.7,cab:.92,cy:-28,bot:'#23222b',tor:torso(74,48,50),f:'Cabecea ladrillos para entrar en calor.',fe:'Se golpea la cabeza. La cabeza gana.'});
ALT('nene',{n:'El Nene Bien',num:'7',h:98,c:14,L:76,s:39,w:[10,8],z:[10,7.5],ms:1.1,pie:1.1,med:.5,cab:.9,cy:-40,bot:'#ffffff',det:buzo,tor:torso(39,32,35),f:'La pelota es del papá. El arco también.',fe:'Aplaude con dos dedos, como en el tenis.'});
ALT('tio',{n:'El Tío',num:'7',h:80,c:21,L:90,s:46,w:[13,9],z:[13,10],ms:1.3,pie:1.2,med:.42,cab:.92,cy:-32,bot:'#8a4a26',tor:torso(48,46,48,22),f:'Cuarenta y ocho años, dos asados encima y la pica igual.',fe:'Se palmea la panza. Combustible.'});
ALT('celador',{n:'El Celador',num:'5',h:116,c:16,L:88,s:45,w:[12,9],z:[12,9],ms:1.25,pie:1.15,med:.5,cab:.84,cy:-48,bot:'#23222b',tor:torso(46,34,37),f:'Te toma lista. Vos figurás ausente.',fe:'Te anota. Una amonestación más.'});
ALT('cirujano',{n:'El Cirujano',num:'5',h:104,c:17,L:86,s:46,w:[13,9],z:[13,10],ms:1.25,pie:1.1,med:.52,cab:.86,cy:-42,bot:'#2f9e94',tor:torso(47,35,38),f:'Corte limpio, abajo y al palo. Pulso de fierro.',fe:'Pide pinza. Terminó la operación.'});
// brazo medido desde el hombro: codo hacia afuera y abajo, mano desde el centro y abajo
const bz=(id,i,cx,cy,mx,my,p='abre',a)=>{const q=PJ[id],s=i?1:-1,y=-(q.h+q.L)+16;return{c:[s*(q.s+cx),y+cy],m:[s*mx,y+my],p,a:a==null?undefined:i?a:PI-a,v:i?-1:1}};
const po=(id,sep,b,e,ex={},lev=[0,0])=>{const q=PJ[id],K=q.h*.55,P=i=>{const s=i?1:-1;return{k:[s*sep*.84,-K-lev[i]*.8],...pie(s*sep,-11-lev[i],s,-lev[i]*.012)}};return{h:[0,-q.h],p:[P(0),P(1)],b,e,c:{},...ex}};
Object.assign(POSE,{
 siestero(m){const i='siestero',b=Math.sin(T*1.1)*2;if(m=='parado')return po(i,26,[bz(i,0,18,38,44,92+b),bz(i,1,18,38,44,92+b)],'foco',{h:[0,-102],a:.05,c:{a:.2,x:4,y:4+b}});
  const u=Math.sin(T*1.6)*.5+.5;return po(i,28,[bz(i,0,26,-34-u*10,34,-86-u*14,'puno',-PI/2),bz(i,1,30,8,10,-22,'abre',-2.2)],'festejo',{L:1+u*.04,ult:1,c:{a:-.1-u*.06,y:2}})},
 contador(m){const i='contador',b=Math.sin(T*1.6)*1.2;if(m=='parado')return po(i,17,[bz(i,0,24,36,8,42+b,'puno',.1),bz(i,1,22,30,-10,34+b,'dedo',PI)],'foco',{c:{y:b*.5}});
  return po(i,18,[bz(i,0,22,36,22,68,'puno',.4),bz(i,1,30,4,30,-38+Math.sin(T*5)*2,'dedo',-2.3)],'festejo',{ult:1,c:{a:.05,y:b*.5}})},
 trompo(m){const i='trompo',b=Math.sin(T*4)*2;if(m=='parado')return po(i,24,[bz(i,0,22,24,56,44+b),bz(i,1,22,24,56,44-b)],'foco',{h:[b*2,-60-Math.abs(b)],a:b*.02,c:{a:-b*.03}},[Math.max(0,b)*4,Math.max(0,-b)*4]);
  const w=T*9,s=Math.cos(w),d=Math.abs(Math.sin(w*.5));return po(i,16,[bz(i,0,28,0,84*Math.max(.45,Math.abs(s)),-14+s*16),bz(i,1,28,0,84*Math.max(.45,Math.abs(s)),-14-s*16)],'festejo',{h:[s*8,-64-d*8],sx:.72+.28*Math.abs(s),a:s*.12,c:{a:s*.18,sx:.8+.2*Math.abs(s)}},[s>0?26:0,s>0?0:26])},
 mosqueta(m){const i='mosqueta',s=Math.sin(T*3.4),b=Math.sin(T*2)*1.4;if(m=='parado')return po(i,22,[bz(i,0,24,36,14+s*16,52-s*5,'puno',.1),bz(i,1,24,36,14-s*16,52+s*5,'puno',PI-.1)],'foco',{a:.04,c:{a:-.1+s*.04,y:b}});
  return po(i,25,[bz(i,0,30,22,76,-14+b,'abre',-1),bz(i,1,30,22,76,-14-b,'abre',-1)],'festejo',{h:[0,-98],L:.98,c:{a:.14+s*.05}})},
 heladera(m){const i='heladera',b=Math.sin(T*1.5)*1.6;if(m=='parado')return po(i,46,[bz(i,0,34,46,96,106+b,'puno',1.7),bz(i,1,34,46,96,106+b,'puno',1.7)],'foco',{c:{y:b}});
  const j=Math.abs(Math.sin(T*3.4));return po(i,50,[bz(i,0,42,-28,96,-92-j*14,'puno',-1.5),bz(i,1,42,-28,96,-92-j*14,'puno',-1.5)],'festejo',{h:[0,-92-j*14],c:{y:-j*3}},[j*14,j*14])},
 cascote(m){const i='cascote',b=Math.sin(T*2.3)*2;if(m=='parado')return po(i,44,[bz(i,0,38,34,92,86+b,'puno',1.9),bz(i,1,38,34,92,86-b,'puno',1.9)],'foco',{a:.03,c:{a:-.08,y:b+3}});
  const u=T*2.6%1,z=Math.exp(-u*5);return po(i,46,[bz(i,0,44,22,88,-24,'puno',-1.7),bz(i,1,44,-14,mix(82,48,z),mix(-76,-48,z),'puno',PI)],'festejo',{h:[0,-74+z*4],c:{a:-.16*z,x:-6*z,y:z*3}})},
 nene(m){const i='nene',b=Math.sin(T*1.5)*1.4;if(m=='parado')return po(i,20,[bz(i,0,30,28,36,56,'puno',.4),bz(i,1,18,38,48,88+b,'abre',1.4)],'foco',{h:[6,-98],a:-.07,c:{a:.12,y:b*.6-2}});
  const q=Math.abs(Math.sin(T*6))*14;return po(i,21,[bz(i,0,24,34,4+q*.3,20,'abre',-.5),bz(i,1,28,20,2+q,8,'dedo',PI-.6)],'festejo',{a:-.04,ult:1,c:{a:-.12,y:-3}})},
 tio(m){const i='tio',b=Math.sin(T*1.8)*1.8;if(m=='parado')return po(i,32,[bz(i,0,38,30,56,62,'puno',.5),bz(i,1,30,36,34,72+b,'abre',2.7)],'foco',{h:[0,-80+b*.5],a:-.03,c:{a:.08,y:b}});
  const q=Math.abs(Math.sin(T*7));return po(i,36,[bz(i,0,34,-22,64,-70+q*8,'puno',-1.5),bz(i,1,42,28,28+q*20,66,'abre',PI-.1)],'festejo',{h:[0,-78],a:.04,ult:1,c:{a:-.08+q*.05}})},
 celador(m){const i='celador',b=Math.sin(T*1.4)*1.2;if(m=='parado')return po(i,22,[bz(i,0,24,38,-14,58,'puno',.1),bz(i,1,24,40,-16,48+b,'puno',PI-.1)],'foco',{c:{a:.03,y:6+b}});
  const q=Math.sin(T*6)*9;return po(i,23,[bz(i,0,22,38,26,72,'puno',.4),bz(i,1,34,-4,58+q,-56,'dedo',-1.57+q*.02)],'festejo',{ult:1,c:{a:.08,y:5}})},
 cirujano(m){const i='cirujano',b=Math.sin(T*1.6)*1.3;if(m=='parado')return po(i,26,[bz(i,0,34,34,72,-22+b,'abre',-1.5),bz(i,1,34,34,72,-22+b,'abre',-1.5)],'foco',{h:[0,-103],c:{y:b*.6}});
  const q=Math.sin(T*3)*3;return po(i,28,[bz(i,0,24,36,48,86,'abre',1.4),bz(i,1,36,22,96,14+q,'abre',-.15)],'festejo',{a:-.03,c:{a:.12,y:b}})}});
// las cinco maneras de patear, con tres personajes cada una. Cada club tiene uno de cada fila
const CINCO={zurdo:['frio','siestero','contador'],pibe:['humo','trompo','mosqueta'],tanque:['topadora','heladera','cascote'],loco:['sobrador','nene','tio'],capitan:['verdugo','celador','cirujano']},ROL={};
for(const r in CINCO)for(const i of CINCO[r])ROL[i]=r;
const RIV=Object.keys(ROL),rol=i=>ROL[i]||i;
// 243 equipos posibles: el salto de 100 deja distintos a los 64 clubes
const plantel=c=>{let n=(c*100+37)%243;return Object.values(CINCO).map(g=>{const i=g[n%3];n=Math.floor(n/3);return i})};
const tono=(id,k)=>k&&k.id!=null&&ROL[id]?(k.id*5+RIV.indexOf(id)+(k.id>>2))%3:0;
const espejo=v=>[-v[0],v[1],-v[2],v[3],-v[4],-v[5],...v.slice(10,14),...v.slice(6,10),...v.slice(17,20),...v.slice(14,17),v[20]];

// ---------- arquero y árbitro de la cancha, con el mismo dibujo que los pateadores
PJ.arquero={P:'#d59a70',h:100,c:19,L:80,s:44,w:[12,9],z:[13,10],ms:1.75,pie:1.2,med:.55,cab:.88,cy:-38,bot:'#23222b',larga:1,guante:'#f2f5fa',
 tor:L=>`M-15 ${-L}Q-48 ${-L-4} -56 ${-L+20}Q-46 -36 -36 -6Q-38 10 -36 15Q0 23 36 15Q38 10 36 -6Q46 -36 56 ${-L+20}Q48 ${-L-4} 15 ${-L}Z`};
PJ.arbitro={P:'#e0b08e',h:112,c:13,L:76,s:31,w:[9,6.5],z:[8.5,6.5],ms:1.15,pie:1.05,med:.52,cab:.86,cy:-44,bot:'#15161c',
 tor:L=>`M-11 ${-L}Q-34 ${-L} -40 ${-L+18}Q-33 -36 -28 -4Q-30 10 -30 14Q0 21 30 14Q30 10 28 -4Q33 -36 40 ${-L+18}Q34 ${-L} 11 ${-L}Z`,
 det:L=>{X.fillStyle='#3a3d4c';X.fillRect(9,-L+24,17,19);X.fillStyle='#d8202f';X.fillRect(12,-L+17,8,12);X.fillStyle='#ffc928';X.fill(el(-17,-L+30,5))}};
const KARQ=kit('#ef7d1e','#23346b','#23346b','#ef7d1e','#23346b',0,'#fff'),KREF=kit('#23252f','#f4f4f4','#23252f','#23252f','#f4f4f4',0,'#fff');
CAB.arquero=e=>{const P='#d59a70',H='#2b1b16',v=e=='vuelo',g=e=='gol',r=e=='festejo',q=Math.sin(T*(v?18:3))*(v?4:1);
 for(const s of[-1,1])f(D(`M${s*24} -24Q${s*48} -10 ${s*46+q*.3} 18Q${s*44+q} 36 ${s*52+q} 48Q${s*38+q} 56 ${s*28} 42Z`),H,1);
 for(const s of[-1,1])f(el(s*39,4,8,12),P,.6);cab(0,3,38,52,.92,P,1.5);
 gestos(v?1.35:g?.8:1.12,v?.6:.85,r?1:v?1:.7,r?1:-.3);
 for(const s of[-1,1]){if(r)raya(`M${s*6} -5Q${s*16} -16 ${s*26} -5`,'#2a1512',4);else ojo(s*16,-5,11.5);raya(`M${s*8} 9q${s*9} 5 ${s*17} 0`,'#94603f',2.2);const y=v?-26:-21;f(D(`M${s*2} ${g?y-6:y+5}Q${s*16} ${y-7} ${s*34} ${g?y+5:y-1}L${s*34} ${g?y+12:y+6}Q${s*17} ${y+2} ${s*3} ${g?y+2:y+13}Z`),H,.4)}
 if(v||r)boca(0,28,v?15:19);else raya(g?'M-13 44Q0 34 13 44':'M-11 38Q0 36 11 38','#6b2a22',3.6);
 f(D('M0 19Q-15 12 -27 22Q-37 33 -36 45Q-25 33 -11 33Q-3 33 0 28Q3 33 11 33Q25 33 36 45Q37 33 27 22Q15 12 0 19Z'),H,.8);nariz(0,9,14,25,'#e3ae86');
 f(D('M-41 -17Q-46 -62 0 -64Q46 -62 41 -17Q0 -30 -41 -17Z'),'#23346b',1.2);raya('M0 -62Q-3 -46 0 -36M-20 -58Q-28 -46 -27 -30M20 -58Q28 -46 27 -30','#182450',2.4);f(D('M-41 -24Q0 -46 41 -24Q50 -16 46 -10Q0 -31 -46 -10Q-50 -16 -41 -24Z'),'#ef7d1e',.8)};
CAB.arbitro=e=>{const P='#e0b08e',H='#3a2a22',pi=e=='pita',no=e=='no'||e=='cruza';
 for(const s of[-1,1])f(el(s*31,3,9,14),P,.6);cab(0,0,30,53,.7,P,1.4);if(pi)for(const s of[-1,1])f(el(s*18,24,12,11),'#e8a88a',.5);
 f(D('M-32 -10Q-33 -56 0 -58Q33 -57 32 -10Q24 -38 -10 -40Q-26 -34 -32 -10Z'),H,1);raya('M-18 -46q18-11 36-3','#6d5244',3);
 gestos(e=='reloj'?.75:1.2,e=='reloj'?.9:.55,.8,-.2);for(const s of[-1,1]){ojo(s*12.5,-6,10.4);raya(`M${s*5} ${no?-20:-26}Q${s*14} ${no?-29:-32} ${s*24} ${no?-27:-19}`,H,4.6);raya(`M${s*6} 7q${s*7} 4 ${s*14} 0`,'#b07a5c',2)}
 if(no)boca(0,27,12);else if(!pi)raya('M-10 33q5-5 10 0q5 5 10 0','#7a3b2e',3.4);nariz(0,9,8.6,24,'#eec0a0');
 if(pi){f(D('M-6 30h20v11h-11q-5 8-11 0Z'),'#ffc928',.5);X.fillStyle='#6b4a10';X.fillRect(5,30,6,3)}
 for(let i=0;i<2;i++){const u=(T*.55+i*.5)%1;X.globalAlpha=1-u;f(D(`M${i?35:-37} ${-26+u*34}q6 9 0 13q-7-3 0-13Z`),'#bfe9ff',.2);X.globalAlpha=1}};

function remera(Q,kk,t){const[mx,my]=Q.b[1].m,a=t*12,w=Math.cos(a),s=w<0?-1:1,o=Math.sin(a*1.4)*9;X.save();X.translate(mx-2,my-22);X.rotate(Math.sin(a)*.2-.62*s);X.scale(s*(.6+.4*Math.abs(w)),.92);const cm=D(`M0 -7Q22 ${-28+o} 40 ${-22-o*.4}L52 ${-42+o}L66 ${-32+o}L58 ${-14}Q78 ${-16-o} 96 ${-10+o}Q92 14 98 ${34+o}Q74 ${40-o} 56 ${28+o*.5}L62 ${46-o}L46 ${50-o}L38 24Q20 ${20+o*.5} 0 7Z`);X.fillStyle=kk.a;X.fill(cm);dentro(cm,()=>{X.fillStyle=kk.b;if(kk.p==1)for(let i=0;i<6;i++)X.fillRect(-4,-44+i*18,110,8);else if(kk.p==6)X.fillRect(46,-60,22,130);else if(kk.p==4)X.fillRect(-4,-60,110,64);else X.fillRect(86,-60,20,130)});volumen(cm,1.1);X.restore()}
const Lp=(a,b,q)=>a.map((v,i)=>mix(v,b[i],q)),tri=(a,b,c,r,d)=>d>0?Lp(a,c,d):Lp(a,b,r);
// e: altura de las manos sobre los pies; q: cuánto se estiró en el vuelo; s: lado
function cuerpoArquero(e,q,s,cara){const r=cl((e-107)/178,0,1),d=cl((107-e)/67,0,1),b=(1-r)*(1-d)*Math.sin(T*6)*2.4,hy=-82-22*r+36*d+b,
 B=i=>{const o=i?1:-1;return{m:tri([o*92,-e],[o*20,-e],[o*21,-e],r,d),c:tri([o*70,-88+b],[o*46,-222],[o*62,-74],r,d),a:mix(mix(o<0?-2.05:-1.1,-PI/2+o*.12,r),PI/2,d),p:'abre',v:o}},
 P=i=>{const o=i?1:-1,g=[o*mix(46,54,d),-44+b*.5],j=[o*38,-12],tr=o==s;return{k:Lp(g,tr?[s*34,-58]:[-s*13,-50],q),f:Lp(j,tr?[s*2,-26]:[-s*17,-3],q),d:o,a:q*(tr?1.1:.9)}};
 return{k:KARQ,h:[0,hy],a:0,L:1+r*.05,p:[P(0),P(1)],b:[B(0),B(1)],e:cara,c:{y:-r*2,a:q*s*-.32+(1-q)*Math.sin(T*3)*.03}}}
const GR={
 espera:[[-54,-128],[-12,-112],.35,[54,-128],[12,-110],2.8,'puno','puno'],
 pita:[[-72,-158],[-104,-146],2.95,[78,-150],[36,-187],-2.75,'dedo','puno'],
 reloj:[[-76,-142],[2,-164],-.1,[54,-126],[40,-92],1.7,'puno','abre'],
 gol:[[-52,-128],[-38,-94],1.5,[74,-168],[106,-164],-.08,'abre','dedo'],
 no:[[-66,-146],[-88,-112],2.3,[66,-146],[88,-112],.8,'abre','abre'],
 cruza:[[-62,-134],[22,-120],.1,[62,-134],[-22,-130],3.05,'abre','abre']};
function cuerpoArbitro(a,b,q){const A=GR[a],B=GR[b],n=q>.5?B:A,sw=Math.sin(T*2.2)*1.3,g=q>.5?b:a,V=i=>Lp(A[i],B[i],q);
 return{k:KREF,h:[sw,-112],a:sw*.012,p:[{k:[-17,-60],f:[-21,-10],d:-1},{k:[17,-60],f:[23,-10],d:1}],b:[{c:V(0),m:V(1),a:mix(A[2],B[2],q),p:n[6],v:n[6]=='dedo'?-1:1},{c:V(3),m:V(4),a:mix(A[5],B[5],q),p:n[7],v:-1}],ult:g=='pita'?1:undefined,e:g,c:g=='reloj'?{a:-.1,y:3}:{a:sw*.02}}}
function cuerpoPatada(id,tt){const p=PJ[id],z=p.zurdo?-1:1,v0=pose(Math.min(tt,1.7)),v=z<0?espejo(v0):v0,J=huesos(v),q={};for(const n in J)if(Array.isArray(J[n])&&!/up|d$/.test(n))q[n]=pr(J[n]);
 const l=p.h/88*1.04,b=(p.L+p.z[0]*3)/95,mid=[(q.hL.x+q.hR.x)/2,(q.hL.y+q.hR.y)/2],hip=[mid[0]*l,mid[1]*l],P=n=>[hip[0]+(q[n].x-mid[0])*l,hip[1]+(q[n].y-mid[1])*l],sm=[(q.sL.x+q.sR.x)/2,(q.sL.y+q.sR.y)/2],dx=sm[0]-mid[0],dy=sm[1]-mid[1],an=Math.atan2(dx,-dy),Lf=cl(Math.hypot(dx,dy)/50,.76,.94),sx=cl(Math.abs(q.sR.x-q.sL.x)/34,.78,1.04);
 const br=(n,s)=>{const g=gir(s*p.s*sx,-p.L*Lf+18,an),o=[hip[0]+g[0],hip[1]+g[1]],s0=q['s'+n],f_=w=>[o[0]+(q[w].x-s0.x)*b,o[1]+(q[w].y-s0.y)*b];return{c:f_('b'+n),m:f_('m'+n)}},J0=pose(.88),ref=pr(huesos(J0).tR);
 return{Q:{h:hip,a:an,L:Lf,sx,esp:1,p:['L','R'].map(n=>({k:P('k'+n),f:P('a'+n),t:P('t'+n)})),b:[br('L',-1),br('R',1)],dl:q.kL.z>q.kR.z?[0,1]:[1,0],c:{a:0}},dx:z*((v0[0]-J0[0])-ref.x)*l,dy:-(v0[1]-J0[1])*Math.sin(PIT)*1.5*l}}
// el amague del Pibe: primero a un lado, después al otro. Cuenta el segundo
const lomo=(t,a,b)=>t<a||t>b?0:Math.sin((t-a)/(b-a)*PI),quiebre=(s,t)=>s*(lomo(t,.22,.52)-lomo(t,.02,.24));
function perfil(id,s){const P=PJ[id].P;f(el(s*31,2,15,33),P,.8);X.fillStyle='#fffaf0';X.fill(el(s*35,-7,7,9));X.fillStyle='#2a1512';X.fill(el(s*39,-6,4,6));raya(`M${s*26} -24L${s*44} -21`,'#3a231c',5);f(D(`M${s*41} -4Q${s*66} 12 ${s*60} 19Q${s*48} 22 ${s*41} 17Z`),P,.6);raya(`M${s*32} 30h${s*10}`,'#5c1f1c',3.4)}
const EP={tanque:.4,pibe:.47,capitan:.41,zurdo:.41,loco:.43,frio:.41,humo:.45,topadora:.41,sobrador:.44,verdugo:.41,siestero:.43,contador:.43,trompo:.48,mosqueta:.44,heladera:.38,cascote:.42,nene:.44,tio:.44,celador:.4,cirujano:.42},EG=.3,ER=.37;
const en=(c,x,y,a,e,g)=>{X=c;c.save();c.translate(x,y);c.rotate(a);c.scale(e,e);g();c.restore()};
// cada figura se dibuja una vez por cuadro de animación y se guarda; en vivo costaría diez veces más
let F=1.5;const OR={},RE=[],spr=(n,w,h,ox,oy,e,g)=>OR[n]||(OR[n]=(()=>{const c=hoja(Math.ceil(w*F),Math.ceil(h*F)),x=c.getContext('2d'),a=X;X=x;x.setTransform(F*e,0,0,F*e,ox*F,oy*F);g();X=a;return{c,w,h,ox,oy}})()),pega=(c,s,x,y,a=0)=>{c.save();c.translate(x,y);a&&c.rotate(a);c.drawImage(s.c,-s.ox,-s.oy,s.c.width/F,s.c.height/F);c.restore()};
const fase=(t,per,n)=>Math.floor((t/per%1+1)%1*n)/n*per;
function sprPat(id,n,ph,k){const tt=n/36;return spr(`p|${id}|${k.id}|${n}_${ph.toFixed(2)}`,190,170,95,150,EP[id],()=>{T=n?tt:ph;const o=cuerpoPatada(id,tt);o.Q.k=k;if(!n)o.Q.L*=1+Math.sin(ph*3)*.012;muneco(id,o.Q)})}
function sprArq(e,q,s,cara,ph){return spr(`a${e}_${q}_${q?s:1}_${cara}_${ph.toFixed(2)}`,130,160,65,62,EG,()=>{T=ph;X.translate(0,e);muneco('arquero',cuerpoArquero(e,q,s,cara))})}
function sprRef(a,b,n,ph){return spr(`r${a}${b}${n}_${ph.toFixed(2)}`,130,130,65,118,ER,()=>{T=ph;muneco('arbitro',cuerpoArbitro(a,b,n/6));if((n>3?b:a)=='reloj'&&n>5){f(el(-14,-163,9),'#15161c',.4);X.fillStyle='#ffc928';X.fill(el(-14,-163,6))}})}
const PA=TAU/3,PR=TAU/2.2,PASES=[['espera','pita'],['pita','espera'],['espera','reloj'],['reloj','espera'],['espera','gol'],['gol','pita'],['espera','no'],['no','cruza'],['cruza','no'],['cruza','espera'],['no','espera']];
let cola=[],tk=0;
// ---------- los gestos del arquero, con el mismo cuerpo
function cuerpoGesto(g,t,z){const s=Math.sin(t*7),w=Math.sin(t*3),pi=(x,y,d,a=0)=>({k:[x*.86,y-34],f:[x,y],d,a}),Q={k:KARQ,h:[0,-96],a:0,L:1,p:[pi(-32,-12,-1),pi(32,-12,1)],e:'foco',c:{}},B=(a,b,c,d,e,f,p,r)=>[{c:[a[0],a[1]],m:b,a:c,p:p||'abre',v:-1},{c:[d[0],d[1]],m:e,a:f,p:r||'abre',v:1}];
 if(g=='baile'){const d=Math.abs(Math.cos(t*7));Q.h=[s*16,-88-d*8];Q.a=-s*.18;Q.p=[pi(-34,-12-(s>0?0:16),-1),pi(34,-12-(s>0?16:0),1)];Q.b=B([-72,-150-s*22],[-78,-208-s*34],-1.7,[72,-150+s*22],[78,-208+s*34],-1.4);Q.e='festejo';Q.c={a:s*.22}}
 if(g=='senala'){const o=[{c:[z*88,-172],m:[z*124,-184+w*4],a:z>0?-.1:PI+.1,p:'dedo',v:z},{c:[-z*82,-132],m:[-z*40,-104],a:z>0?.3:PI-.3,p:'puno',v:-z}];Q.b=z>0?[o[1],o[0]]:o;Q.e='festejo';Q.c={a:z*.12}}
 if(g=='aplauso'){const q=Math.abs(Math.sin(t*9))*24;Q.b=B([-74,-128],[-10-q,-152],-.5,[74,-128],[10+q,-152],PI+.5);Q.e='gol';Q.c={a:.1}}
 if(g=='travesano'){const j=Math.max(0,Math.sin(t*5))*78;Q.h=[0,-96-j];Q.p=[pi(-26,-12-j*.9,-1,-j*.006),pi(26,-12-j*.9,1,-j*.006)];Q.b=B([-56,-226-j],[-34,-282-j],-1.6,[56,-226-j],[34,-282-j],-1.5)}
 if(g=='brazos'){Q.h=[0,-94+w*3];Q.b=B([-92,-160],[-136,-182+s*6],-2.6,[92,-160],[136,-182-s*6],-.5);Q.e='vuelo'}
 if(g=='cruzado'){Q.b=B([-70,-132],[22,-138],-.1,[70,-130],[-22,-126],3.3,'puno','puno');Q.o=[0,1];Q.e='gol';Q.c={a:Math.sin(t*4)*.1}}
 if(g=='camina'){const v=Math.sin(t*8),l=z*Math.cos(t*1.7)>=0?1:-1;Q.a=l*.05;Q.p=[pi(-16+v*24,-12-Math.max(0,v)*12,l),pi(16-v*24,-12-Math.max(0,-v)*12,l)];Q.b=B([-68,-134],[-58+v*18,-98],1.5,[68,-134],[58+v*18,-98],1.6)}
 return Q}
const pasea=(g,n,z)=>g=='camina'?Math.sin(n/16*1.7)*z*46:0;
return{ORD,PJ,EG,CINCO,rol,plantel,
 vivo(c,id,modo,k,x,y,e,t){X=c;T=t;const Q=POSE[id](modo);Q.k=k;c.fillStyle='#0a10334d';c.fill(el(x-6,y+3,(PJ[id].s+16)*e,8.5*e));en(c,x,y,0,e,()=>muneco(id,Q))},
 cara(c,id,x,y,e){vr=0;T=1.4;en(c,x,y,0,e,()=>CAB[id]('foco'))},
 escala(z){z=Math.round(z*4)/4;if(z!=F){F=z;for(const n in OR)delete OR[n]}},
 viste(id,k){const q=id+'|'+k.id,i=RE.indexOf(q);if(i>=0)RE.splice(i,1);RE.push(q);if(RE.length>4){const v=RE.shift();for(const n in OR)if(n.startsWith('p|'+v+'|')||n.startsWith('f|'+v+'|'))delete OR[n]}this.calienta(id,k)},
 gesto(c,g,t,z,x,y){const n=Math.floor(t*16)%64,s=spr(`g${g}${n}${z}`,150,170,75,158,EG,()=>{T=n/16;const f=cuerpoGesto(g,n/16,z);muneco('arquero',f)}),px=x+pasea(g,n,z);c.fillStyle='#0a103355';c.fill(el(px,y-2,20,4));pega(c,s,px,y);return px},
 festejo(c,id,t,k,x,y){const n=Math.floor(t*16)%48,e=EP[id],s=spr(`f|${id}|${k.id}|${n}`,220,200,110,170,e,()=>{T=n/16;const Q=POSE[id]('festejo');Q.k=k;muneco(id,Q);if(id=='loco')remera(Q,k,n/16)});c.fillStyle='#0a10334d';c.fill(el(x-3,y+1,(PJ[id].s*.95+16)*e,5.4));pega(c,s,x,y)},
 limpia(){for(const n in OR)delete OR[n]},cuantos:()=>Object.keys(OR).length,
 calienta(id,k){clearTimeout(tk);cola=[];const m=g=>cola.push(g);for(let n=1;n<=61;n++)m(()=>sprPat(id,n,0,k));for(let i=0;i<12;i++)m(()=>sprPat(id,0,fase((i+.5)/12*PA,PA,12),k));for(const s of[1,-1])for(let q=1;q<=10;q++)m(()=>AQ(107+178*q/10,q/10,s,'vuelo',0));for(let i=0;i<14;i++)m(()=>AQ(107,0,1,'foco',(i+.5)/14*PA));for(const s of[1,-1])for(const c of['gol','festejo'])m(()=>AQ(285,1,s,c,0));for(const g of['espera','pita'])for(let i=0;i<12;i++)m(()=>sprRef(g,g,6,fase((i+.5)/12*PR,PR,12)));for(const[a,b]of PASES)for(let n=1;n<6;n++)m(()=>sprRef(a,b,n,0));const va=()=>{const t0=performance.now();while(cola.length&&performance.now()-t0<5)cola.shift()();if(cola.length)tk=setTimeout(va,10)};va()},
 pateador(c,id,tt,k,x,y,t,g=0){const n=Math.round(cl(tt,0,1.7)*36),o=cuerpoPatada(id,tt),e=EP[id],z=PJ[id].zurdo?-1:1,u=1-cl(tt/.66,0,1),px=x+o.dx*e-z*(2+u*u*(3-2*u)*(rol(id)=='tanque'?34:12)),py=y+o.dy*e;c.fillStyle='#0a10334d';c.fill(el(px-5,py+1,(PJ[id].s*.95+16)*e,5.4));pega(c,sprPat(id,n,n?0:fase(t,PA,12),k),px+(rol(id)=='tanque'?-g*30*(1-cl(tt/.6,0,1)):rol(id)=='pibe'?quiebre(g,tt)*22:0),py,rol(id)=='tanque'?g*.15*(1-cl(tt/.8,0,1)):rol(id)=='pibe'?quiebre(g,tt)*.26:0)},
 pista(c,id,s,k,x,y,t,q,quieto){const e=EP[id],p=PJ[id],o=cuerpoPatada(id,0),z=p.zurdo?-1:1,n=quieto?3:Math.floor(t*12)%24,px=x+o.dx*e-z*(2+(rol(id)=='tanque'?34:12)),py=y+o.dy*e;
  if(rol(id)=='pibe')return this.pateador(c,id,0,k,x,y,quieto?1:t);
  if(rol(id)=='tanque')return this.pateador(c,id,0,k,x,y,quieto?1:t,s*q);
  c.fillStyle='#0a10334d';c.fill(el(px-5,py+1,(p.s*.95+16)*e,5.4));pega(c,spr(`p|${id}|${k.id}|P${s}_${n}`,190,190,95,170,e,()=>{T=n/12;const w=cuerpoPatada(id,0),Q=w.Q,A=Math.sin(n/24*TAU);Q.k=k;
   if(rol(id)=='zurdo'){Q.mira=s;Q.a+=s*.1;Q.c={a:s*.16,x:s*9,y:A*1.4}}
   if(rol(id)=='loco'){Q.cara=1;Q.e=s?'festejo':'serio';Q.c=s?{a:Math.sin(n/24*TAU*2)*.16,y:-Math.abs(Math.sin(n/24*TAU*3))*9}:{a:0,y:0};if(s)Q.L*=1+Math.sin(n/24*TAU*6)*.02}
   if(rol(id)=='capitan'){const h=-p.h-p.L;Q.b[1]={c:[p.s+34,h-6],m:[p.s+20,h-76+A*5],a:-PI/2,p:'dedo',v:-1};Q.c={a:.04+A*.05}}
   muneco(id,Q)}),px,py);
  if(rol(id)=='zurdo'){const hy=py-(p.h+p.L+50)*e;c.lineCap='round';for(let i=0;i<5;i++){const u=(quieto?.5:t*1.3%1),a=Math.max(0,1-Math.abs((i+.5)/5-u)*1.5);c.globalAlpha=q*(.3+.7*a);const X0=px+s*(24+i*13),Y0=hy-6-i*8;for(const[k_,w_]of[['#10163a',6],['#fff',3]]){c.strokeStyle=k_;c.lineWidth=w_;c.beginPath();c.moveTo(X0,Y0);c.lineTo(X0+s*7,Y0-4.4);c.stroke()}}c.globalAlpha=1}
  if(rol(id)=='loco'&&s){c.font='22px Lobster,Georgia,cursive';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';for(let i=0;i<3;i++){const u=quieto?.3+i*.2:(t*.9+i/3)%1,X0=px+[34,-36,44][i],Y0=py-(p.h+p.L+30)*e-u*24;c.globalAlpha=q*Math.sin(u*PI);c.lineWidth=5;c.strokeStyle='#10163a';c.strokeText('ja',X0,Y0);c.fillStyle='#fff';c.fillText('ja',X0,Y0)}c.globalAlpha=1}},
 arquero(c,x,y,a,ext,q,s,cara,t){pega(c,AQ(ext,q,s,cara,t),x,y,a)},
 arbitro(c,x,y,a,b,q,t){c.fillStyle='#0a10334d';c.fill(el(x-4,y+1,22,4.4));const n=Math.round(q*6);pega(c,n==6?sprRef(b,b,6,fase(t,PR,12)):n?sprRef(a,b,n,0):sprRef(a,a,6,fase(t,PR,12)),x,y)}};
function AQ(e,q,s,cara,t){q=Math.round(q*10)/10;return sprArq(q?107+178*q:Math.round((e-107)/12)*12+107,q,s,cara,q?0:fase(t,PA,14))}
})();

const PE=(()=>{const mix=(a,b,t)=>a+(b-a)*t,PI=Math.PI,NO='#0f1638';let X,S=1,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- dibujo: sombra plana a la izquierda y filo de luz a la derecha
const D=s=>new Path2D(s),corr=(p,x,y)=>{const q=new Path2D();q.rect(-900,-900,1800,1800);q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return q};
function f(p,col,sh=1,luz=1){X.fillStyle=col;X.fill(p);if(!sh)return;X.save();X.clip(p);X.fillStyle='#101a4461';X.fill(corr(p,5*sh,-2*sh),'evenodd');if(luz){X.fillStyle='#ffe9bd80';X.fill(corr(p,-1.7*sh,.9*sh),'evenodd')}X.restore()}
const dentro=(p,g)=>{X.save();X.clip(p);g();X.restore()};
const el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
function tubo(x0,y0,cx,cy,x2,y2,w0,w2,wm=(w0+w2)/2){const I=[],Q=[],n=16;let a0,a;for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x2,y=u*u*y0+2*u*t*cy+t*t*y2,dx=u*(cx-x0)+t*(x2-cx),dy=u*(cy-y0)+t*(y2-cy);a=Math.atan2(dy,dx);if(!i)a0=a;const w=u*u*w0+2*u*t*wm+t*t*w2;I.push([x+Math.sin(a)*w,y-Math.cos(a)*w]);Q.push([x-Math.sin(a)*w,y+Math.cos(a)*w])}
 const p=new Path2D();I.forEach(q=>p.lineTo(...q));p.arc(x2,y2,w2,a-PI/2,a+PI/2);Q.reverse().forEach(q=>p.lineTo(...q));p.arc(x0,y0,w0,a0+PI/2,a0+PI*1.5);p.closePath();return p}
const raya=(d,col,w)=>{X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.stroke(D(d))};
const pon=(p,x,y,a,s,v=1)=>{const q=new Path2D(),m=new DOMMatrix().translate(x,y).rotate(a*180/PI).scale(s,s*v);q.addPath(p,m);return q};
function mano(x,y,a,s,pose,piel,v=1){const h=(p,k=.5)=>f(pon(p,x,y,a,s,v),piel,k*s);
 if(pose=='puno'){h(tubo(2,-3,8,-12,15,-8,3.6,3.4));const p=D('M-2-8Q8-12 17-8Q20 0 17 8Q8 12-2 8Z');h(p,.8);for(const i of[-3.6,.6,4.8]){const q=new Path2D();q.moveTo(10,i);q.lineTo(17,i);X.strokeStyle='#5c2c2266';X.lineWidth=1.1*s;X.stroke(pon(q,x,y,a,s,v))}return}
 if(pose=='dedo'){h(tubo(10,-5,20,-6,31,-7,3.4,2.7));h(tubo(4,-5,5,-14,13,-13,3.4,3));h(D('M-3-7Q6-10 14-7Q17 0 14 8Q6 11-3 7Z'),.8);return}
 for(let i=0;i<4;i++)h(tubo(9,-6+i*4,18,-8+i*5.4,[23,27,26,21][i],-10+i*6.6,3.4,2.7),.4);h(tubo(2,-5,4,-14,11,-18,3.6,2.9),.4);h(el(6,0,9.5,8.4),.7)}

// ---------- caras
const GES={habla:{ce:0,an:0,oj:1,pu:1,bo:.5,cu:.35},enojo:{ce:-3,an:.55,oj:.72,pu:.8,bo:.75,cu:-.7},susto:{ce:7,an:-.38,oj:1.3,pu:.45,bo:.9,cu:-.25},risa:{ce:4,an:-.12,oj:0,pu:1,bo:1,cu:1}};
let G,gn,T,k; // gesto, nombre del gesto, tiempo y grado (0 a 1)
const m=(a,b)=>mix(a,b,k);
const habla=()=>gn=='habla'?.25+Math.abs(Math.sin(T*9)*Math.cos(T*3.1))*.9:.88+Math.sin(T*7)*.12;
function ojo(x,y,r,iris='#3c2416'){const o=G.oj;if(o<.05){raya(`M${x-r} ${y+r*.3}Q${x} ${y-r*.9} ${x+r} ${y+r*.3}`,'#2a1512',r*.34);return}
 const b=(T%3.4)<.11?.08:1,ry=r*1.08*(o>1?mix(1,o,m(.6,1)):o)*b,rx=r*(o>1?mix(1,1.12,k):1),p=el(x,y,rx,ry);X.fillStyle='#fffaf0';X.fill(p);dentro(p,()=>{X.fillStyle='#101a4430';X.fillRect(x-20,y-ry,40,ry*.45);const mx=Math.sin(T*.9)*r*.22;X.fillStyle=iris;X.fill(el(x+mx,y+r*.08,r*.56*G.pu));X.fillStyle='#120a08';X.fill(el(x+mx,y+r*.08,r*.32*G.pu));X.fillStyle='#fff';X.fill(el(x+mx+r*.2,y-r*.18,r*.16))})}
const ceja=(x,y,s,l,w,col)=>{const a=G.an*m(.8,1.25),c=G.ce*m(.7,1.3);raya(`M${x-s*l} ${y-c+a*l*.9}Q${x} ${y-c-w*1.1} ${x+s*l} ${y-c-a*l*.7}`,col,w)};
function boca(x,y,w,labio){const o=habla()*G.bo*w*m(.8,1.2),c=G.cu*w*.42,W=w*(gn=='susto'?.62:gn=='risa'?1.18:1),p=D(`M${x-W} ${y-c}Q${x} ${y+c*.75-(gn=='enojo'?w*.35:0)} ${x+W} ${y-c}Q${x+W*.78} ${y+o*1.35} ${x} ${y+o*1.35+Math.max(0,c*.5)}Q${x-W*.78} ${y+o*1.35} ${x-W} ${y-c}Z`);
 X.fillStyle='#4a0d1a';X.fill(p);dentro(p,()=>{X.fillStyle='#fff8ea';X.fillRect(x-W,y-w-2,W*2,w+2+Math.max(1.5,o*.16)+c*.3);X.fillStyle='#d5525e';X.fill(el(x+W*.1,y+o*1.5,W*.6,o*.55))});if(labio){X.strokeStyle=labio;X.lineWidth=w*.2;X.lineJoin='round';X.stroke(p)}}
const gotas=(x,y,r)=>{if(gn!='susto')return;for(let i=0;i<4;i++){const u=(T*.8+i*.27)%1,s=i%2?1:-1;X.globalAlpha=1-u;f(D(`M${x+s*(r+u*13)} ${y-14-i*4+u*24}q4 6 0 9q-5-2 0-9Z`),'#bfe9ff',.2);X.globalAlpha=1}};
const cachete=(x,y,a,b)=>{X.fillStyle='#e0564a3d';X.fill(el(x,y,a,b))};

// ---------- brazos según el gesto
function brazo(s,x,y,L,w0,w1,col,ms,piel,ca,o={}){let hx,hy,cx,cy,a,p='abre';const q=Math.sin(T*6+s)*.05;
 if(gn=='habla'){if(s<0){hx=-.86;hy=.12+q*2;cx=-.62;cy=.78;a=-2.35}else{hx=.6;hy=-.34+q*2;cx=.98;cy=.5;a=-1.35;p='dedo'}}
 if(gn=='enojo'){p='puno';if(s<0){hx=-.62;hy=.72+q;cx=-1;cy=.2;a=1.1}else{hx=.72;hy=-.62+Math.sin(T*13)*.09;cx=1.12;cy=.34;a=-1.5}}
 if(gn=='risa'){hx=s*.98;hy=-.5+Math.sin(T*8)*.08;cx=s*.86;cy=.42;a=s<0?-2.2:-.94}
 let Hx=x+hx*L,Hy=y+hy*L,Cx=x+cx*L,Cy=y+cy*L;
 if(gn=='susto'){Hx=ca.x+s*(ca.w+9*ms);Hy=ca.y+ca.h*.62+Math.sin(T*22)*.8;Cx=Math.max(Math.abs(x+s*L*.34),Math.abs(Hx)+8)*s;Cy=Math.max(y+L*.5,Hy+L*.45);a=s<0?-1.72:-1.42}
 if(o.p&&gn=='habla'&&s==o.s){p=o.p;}
 if(gn=='susto'){const wm=(w0+w1)/2;f(tubo(x,y,(x+Cx)/2,(y+Cy)/2,Cx,Cy,w0,wm),col);f(tubo(Cx,Cy,(Hx+Cx)/2,(Hy+Cy)/2,Hx,Hy,wm,w1),col)}else f(tubo(x,y,Cx,Cy,Hx,Hy,w0,w1),col);const v=(s<0)==(p!='dedo')?-1:1;
 if(o.puno){f(el(Hx,Hy,w1*1.08,w1*1.08),o.puno,.4)}
 mano(Hx+Math.cos(a)*w1*.6,Hy+Math.sin(a)*w1*.6,a,ms,p,piel,gn=='susto'?s:v);return[Hx,Hy,a]}
const zapato=(x,y,s,l,h,col)=>f(D(`M${x-s*l*.42} ${y}L${x-s*l*.42} ${y-h}Q${x+s*l*.1} ${y-h*1.25} ${x+s*l*.36} ${y-h*.72}Q${x+s*l*.72} ${y-h*.6} ${x+s*l*.7} ${y}Z`),col,.6);

// ---------- El Chiqui: una cabeza enorme sobre un traje
function chiqui(){const P='#dda074',TR='#27407f',le=m(96,30),hw=m(41,70),th=m(116,112),b=Math.sin(T*2.2)*1.2,hs=m(1.02,2.12),sy=-le-th+16,cy=-le-th-m(30,38)*hs*.86+b*1.4,cx=Math.sin(T*1.7)*m(1,3);
 for(const s of[-1,1]){f(tubo(s*m(16,30),-le-6,s*m(18,32),-le*.5,s*m(19,33),-8,m(16,24),m(12,17)),TR);zapato(s*m(20,35),0,s,m(28,34),m(11,13),'#1a1420')}
 const to=D(`M${-hw*.5} ${sy-14}Q${-hw*1.05} ${sy-8} ${-hw*1.06} ${sy+24}Q${-hw*m(1,1.22)} ${-le-32} ${-hw*m(.95,1.02)} ${-le+6}Q0 ${-le+m(10,20)} ${hw*m(.95,1.02)} ${-le+6}Q${hw*m(1,1.22)} ${-le-32} ${hw*1.06} ${sy+24}Q${hw*1.05} ${sy-8} ${hw*.5} ${sy-14}Z`);
 f(to,TR,1.4);dentro(to,()=>{const v=m(13,19);X.fillStyle='#fbf7ef';X.fill(D(`M${-v} ${sy-20}L${v} ${sy-20}L2 ${-le-18}Z`));for(const s of[-1,1])f(D(`M${s*v*.7} ${sy-20}L${s*v*2} ${sy-14}L${s*v*2.15} ${sy+22}L${s*v*1.5} ${sy+27}L${s*v*1.75} ${sy+36}L0 ${-le-10}Z`),s<0?'#1f3570':'#304c92',.5);raya(`M0 ${-le-10}L2 ${-le+30}`,'#16285a',1.6);X.fillStyle='#16285a';X.fill(el(6,-le-6,2.6));});
 const tl=m(56,104);f(D(`M-5 ${sy-8}L6 ${sy-8}L${m(8,13)} ${sy+tl}L1 ${sy+tl+12}L${-m(7,12)} ${sy+tl}Z`),'#d8202f',.6);f(D(`M-8 ${sy-16}L9 ${sy-16}L6 ${sy-4}L-5 ${sy-4}Z`),'#ef3a45',.4);
 if(k<.7)f(tubo(cx*.5,sy-6,cx*.5,sy-14,cx,sy-24,m(15,22),m(14,22)),P,.8);
 const h=c=>D(c.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g,(_,a,d)=>`${a*hs+cx} ${d*hs+cy} `)),ca={x:cx,y:cy,w:28*hs,h:30*hs};
 for(const s of[-1,1])f(el(cx+s*27*hs,cy+3*hs,6*hs,9*hs),P,.7);
 const j=m(0,5);f(h(`M-26,-8 C-28,-38 28,-38 26,-8 C${27+j},8 ${25+j},${26+j} 14,${31+j*.6} Q0,${36+j*.6} -14,${31+j*.6} C${-25-j},${26+j} ${-27-j},8 -26,-8Z`),P,hs*.95);
 raya(`M${cx-13*hs} ${cy+(28+j*.5)*hs}Q${cx} ${cy+(34+j*.4)*hs} ${cx+13*hs} ${cy+(28+j*.5)*hs}`,'#a35f4480',1.5*hs);cachete(cx-17*hs,cy+10*hs,7*hs,5*hs);cachete(cx+17*hs,cy+10*hs,7*hs,5*hs);
 f(h(`M-27,2 C-34,-42 -8,-45 6,-43 C30,-43 34,-18 27,2 Q25,-12 19,-18 Q4,-23 -13,-17 Q-24,-12 -27,2Z`),'#241a22',hs*.8);raya(`M${cx-14*hs} ${cy-24*hs}Q${cx-4*hs} ${cy-36*hs} ${cx+12*hs} ${cy-36*hs}M${cx-7*hs} ${cy-23*hs}Q${cx+3*hs} ${cy-31*hs} ${cx+19*hs} ${cy-29*hs}`,'#6a5560',1.5*hs);
 for(const s of[-1,1]){ojo(cx+s*10*hs,cy-4*hs,5.6*hs);ceja(cx+s*10.5*hs,cy-13*hs,s,6.6*hs,m(2.7,3.4)*hs,'#241a22')}
 boca(cx,cy+18*hs,m(9,13)*hs);f(D(`M${cx-3*hs} ${cy-2*hs}Q${cx-8*hs} ${cy+9*hs} ${cx-4*hs} ${cy+11*hs}Q${cx+2*hs} ${cy+13*hs} ${cx+7*hs} ${cy+9.5*hs}Q${cx+7*hs} ${cy+5*hs} ${cx+3*hs} ${cy-2*hs}Z`),'#e8ae82',.5*hs,1);gotas(cx,cy-10*hs,26*hs);
 brazosChiqui(sy,hw,ca)}

// ---------- El DT: todo cuello y nariz
function dt(){const P='#c58c62',A='#17418f',Z='#ffc928',le=m(112,124),hw=m(33,25),th=m(98,92),b=Math.sin(T*1.5)*1.3,sy=-le-th+10,cu=m(12,52),inc=m(2,14),cx=inc+Math.sin(T*1.1)*2,cy=sy-cu-m(27,40)+b,W=m(21,19),H=m(29,41);
 for(const s of[-1,1]){const bot=s>0;f(tubo(s*m(14,11),-le-4,s*m(20,24),-le*.5,s*m(17,17),-9,m(14,11),m(10,7.5)),A);raya(`M${s*m(25,20)} ${-le+4}Q${s*m(31,33)} ${-le*.5} ${s*m(25,23)} -18`,Z,2.4);if(bot){f(tubo(s*m(18,19),-m(34,46),s*m(18,18),-24,s*m(17,17),-9,m(12.5,10.5),m(11,9)),'#e02436',.7);raya(`M${s*17-m(10,8)} -30h${m(20,16)}M${s*17-m(10,8)} -22h${m(20,16)}`,'#fff',2.6)}zapato(s*m(18,18),0,s,m(27,38),10,'#f3f0ea')}
 const to=D(`M${-hw*.45} ${sy-10}Q${-hw*1.2} ${sy-6} ${-hw*1.15} ${sy+18}L${-hw*.98} ${-le+8}Q0 ${-le+14} ${hw*.98} ${-le+8}L${hw*1.15} ${sy+18}Q${hw*1.2} ${sy-6} ${hw*.45} ${sy-10}Z`);
 f(to,A,1.1);dentro(to,()=>{X.fillStyle=Z;X.fillRect(-90,sy+26,180,m(20,17));raya(`M0 ${sy-10}V${-le+12}`,'#dfe4f2',2);X.fillStyle='#101a4461';X.fillRect(-90,-le+2,180,20)});
 f(tubo(0,sy-2,inc*.1,sy-cu*.5,cx-1,cy+H*.6,m(10,8),m(9.5,7.5)),P,.8);if(k>.2)f(el(cx*.55+m(3,5),sy-cu*.55,m(2,4.4),m(3,5.4)),P,.5);
 f(D(`M${-hw*.52} ${sy-12}Q0 ${sy-2} ${hw*.52} ${sy-12}L${hw*.6} ${sy-1}Q0 ${sy+10} ${-hw*.6} ${sy-1}Z`),Z,.5);
 raya(`M-9 ${sy-4}Q-4 ${sy+28} 2 ${sy+36}Q8 ${sy+24} 10 ${sy-4}`,'#e02436',1.8);f(el(2,sy+41,6,5),'#d7dbe6',.4);
 // pelo largo atrás, cara angosta
 f(D(`M${cx-W-3} ${cy-8}Q${cx-W-12} ${cy+H*.7} ${cx-W+1} ${cy+H*.95}L${cx+W-1} ${cy+H*.95}Q${cx+W+12} ${cy+H*.7} ${cx+W+3} ${cy-8}Z`),'#b9bdc9',.8);
 for(const s of[-1,1])f(el(cx+s*(W+1),cy+2,m(4,5.4),m(7,10)),P,.5);const ca={x:cx,y:cy,w:W+4,h:H};
 f(D(`M${cx-W} ${cy-10}C${cx-W} ${cy-H*1.15} ${cx+W} ${cy-H*1.15} ${cx+W} ${cy-10}L${cx+W*.86} ${cy+H*.5}Q${cx+W*.5} ${cy+H*1.06} ${cx} ${cy+H*1.06}Q${cx-W*.5} ${cy+H*1.06} ${cx-W*.86} ${cy+H*.5}Z`),P,1);
 // piluso de la cábala
 for(const s of[-1,1]){ojo(cx+s*W*.46,cy-5,m(4.8,6));raya(`M${cx+s*W*.46-5} ${cy+3.6}q5 3 10 0`,'#8a553a',1.3);ceja(cx+s*W*.48,cy-m(12,14),s,m(6.4,8),m(2.8,4.4),'#d9dce5')}
 raya(`M${cx-W*.72} ${cy+H*.3}q-3 6 0 12M${cx+W*.72} ${cy+H*.3}q3 6 0 12`,'#8a553a88',1.6);
 boca(cx,cy+H*.66,m(6,7.5));
 f(D(`M${cx} ${cy+H*.42}Q${cx-m(12,20)} ${cy+H*.36} ${cx-m(14,24)} ${cy+H*m(.66,.86)}Q${cx-6} ${cy+H*.62} ${cx} ${cy+H*.56}Q${cx+6} ${cy+H*.62} ${cx+m(14,24)} ${cy+H*m(.66,.86)}Q${cx+m(12,20)} ${cy+H*.36} ${cx} ${cy+H*.42}Z`),'#d9dce5',.6);
 f(D(`M${cx-3} ${cy-6}Q${cx-m(7,12)} ${cy+m(9,20)} ${cx-m(4,8)} ${cy+m(12,25)}Q${cx+2} ${cy+m(15,31)} ${cx+m(8,14)} ${cy+m(10,23)}Q${cx+m(8,14)} ${cy+m(4,12)} ${cx+4} ${cy-6}Z`),'#d69a70',m(.5,.9));
 const gy=cy-H*.56;f(D(`M${cx-W-5} ${gy}C${cx-W-4} ${gy-36} ${cx+W+4} ${gy-36} ${cx+W+5} ${gy}Z`),'#d8202f',.9);f(D(`M${cx-4} ${gy-32}h8l2 30h-12Z`),'#ff5a4c',.3);f(D(`M${cx-W-13} ${gy+4}Q${cx} ${gy-10} ${cx+W+13} ${gy+4}Q${cx} ${gy+9} ${cx-W-13} ${gy+4}Z`),'#b31826',.5);f(D(`M${cx-9} ${gy-19}h18v12l-9 6l-9-6Z`),'#ffc928',.4);
 raya(`M${-hw-4} ${sy+4}Q${-hw-14} ${-le+20} 2 ${-le+34}Q${hw+26} ${-le+44} ${hw+12} ${-le-30}Q${hw+4} ${sy+40} ${hw} ${sy+4}`,'#8f1f2c',9);raya(`M${-hw-4} ${sy+4}Q${-hw-14} ${-le+20} 2 ${-le+34}Q${hw+26} ${-le+44} ${hw+12} ${-le-30}Q${hw+4} ${sy+40} ${hw} ${sy+4}`,'#d9a441',5);gotas(cx,cy-12,W+4);
 for(const s of[-1,1]){const h=brazo(s,s*hw*1.02,sy+7,m(76,92),m(10.5,8.5),m(8,6.5),A,m(1,1.22),P,ca,{puno:Z});if(s<0){X.save();X.globalAlpha=1;f(el(h[0]-Math.cos(h[2])*3,h[1]-Math.sin(h[2])*3,m(9,8),3.4,h[2]+PI/2),'#e02436',.2);X.restore()}}}

// ---------- La presidenta: hombreras, pelo y anteojos
function presi(){const P='#e3ae88',B='#f4ead6',V='#7a2450',le=m(108,74),hw=m(36,88),wa=m(24,19),th=m(94,98),b=Math.sin(T*1.9)*1.1,sy=-le-th+8,hs=m(1,1.12),cx=Math.sin(T*1.3)*2,cy=sy-m(40,38)*hs+b,ph=m(1.05,1.95),pc='#e9b84a';
 for(const s of[-1,1]){f(tubo(s*m(11,12),-le+10,s*m(12,13),-le*.45,s*m(12,13),-12,m(9.5,9),m(5.5,4.6)),P,.7);const x=s*m(12,13);f(D(`M${x-7} -16Q${x} -9 ${x+7} -16L${x+s*17} -3Q${x+s*18} 0 ${x+s*8} 0L${x} -5L${x-s*5} 0L${x-s*7} 0Z`),V,.4)}
 f(D(`M${-wa-3} ${-le-34}Q${-m(35,40)} ${-le} ${-m(24,22)} ${-le+m(48,30)}L${m(24,22)} ${-le+m(48,30)}Q${m(35,40)} ${-le} ${wa+3} ${-le-34}Z`),V,1.1);
 const to=D(`M-11 ${sy-6}Q${-hw*.7} ${sy-m(8,17)} ${-hw*1.06} ${sy-m(2,8)}Q${-hw*1.2} ${sy+12} ${-hw*.86} ${sy+m(26,30)}Q${-wa*1.5} ${sy+44} ${-wa} ${-le-40}L${-wa-m(9,15)} ${-le-m(12,18)}Q0 ${-le-m(4,8)} ${wa+m(9,15)} ${-le-m(12,18)}L${wa} ${-le-40}Q${wa*1.5} ${sy+44} ${hw*.86} ${sy+m(26,30)}Q${hw*1.2} ${sy+12} ${hw*1.06} ${sy-m(2,8)}Q${hw*.7} ${sy-m(8,17)} 11 ${sy-6}Z`);
 f(to,B,1.4);dentro(to,()=>{X.fillStyle=P;X.fill(D(`M-12 ${sy-20}L12 ${sy-20}L0 ${sy+36}Z`));for(const s of[-1,1])f(D(`M${s*10} ${sy-18}L${s*m(22,34)} ${sy-6}L${s*m(20,30)} ${sy+18}L0 ${sy+48}Z`),s<0?'#d9cbb0':'#fff6e4',.5);raya(`M0 ${sy+48}V${-le}`,'#b9a888',1.6)});for(const y of[56,68])f(el(6,sy+y,3,3),'#ffc928',.2);f(el(-m(24,42),sy+20,m(4.5,7)),'#17418f',.3);X.fillStyle='#ffc928';X.fill(el(-m(24,42),sy+20,m(2,3.4)));
 // pelo atrás
 const w=26*hs*ph,ht=34*hs*ph;f(D(`M${cx-w*.9} ${cy+m(24,26)}C${cx-w*1.5} ${cy-6} ${cx-w*1.15} ${cy-ht*1.15} ${cx} ${cy-ht*1.2}C${cx+w*1.15} ${cy-ht*1.15} ${cx+w*1.5} ${cy-6} ${cx+w*.9} ${cy+m(24,26)}Q${cx} ${cy+m(34,38)} ${cx-w*.9} ${cy+m(24,26)}Z`),pc,1.5);
 f(tubo(0,sy-2,0,sy-10,cx,cy+18,7.5,7),P,.7);for(let i=-3;i<4;i++)f(el(i*4.6,sy-3+(9-i*i)*.9,m(2.8,4)),'#fffaf2',.25);
 f(D(`M${cx-19*hs} ${cy-10}C${cx-19*hs} ${cy-32*hs} ${cx+19*hs} ${cy-32*hs} ${cx+19*hs} ${cy-10}C${cx+19*hs} ${cy+8*hs} ${cx+9*hs} ${cy+27*hs} ${cx} ${cy+27*hs}C${cx-9*hs} ${cy+27*hs} ${cx-19*hs} ${cy+8*hs} ${cx-19*hs} ${cy-10}Z`),P,.9);const ca={x:cx,y:cy,w:22*hs,h:26*hs};
 cachete(cx-11*hs,cy+8*hs,5*hs,3.4*hs);cachete(cx+11*hs,cy+8*hs,5*hs,3.4*hs);
 f(D(`M${cx-21*hs} ${cy+m(4,8)}C${cx-w*.95} ${cy-ht*.7} ${cx-6} ${cy-ht*1.02} ${cx+4} ${cy-ht*.98}C${cx+w*.9} ${cy-ht*.95} ${cx+w*.8} ${cy-4} ${cx+21*hs} ${cy+m(4,8)}Q${cx+18*hs} ${cy-15*hs} ${cx+4*hs} ${cy-20*hs}Q${cx-13*hs} ${cy-18*hs} ${cx-21*hs} ${cy+m(4,8)}Z`),'#f2c75c',1.1);raya(`M${cx-w*.45} ${cy-ht*.5}Q${cx-w*.1} ${cy-ht*.92} ${cx+w*.3} ${cy-ht*.8}M${cx-w*.2} ${cy-ht*.5}Q${cx+w*.1} ${cy-ht*.75} ${cx+w*.5} ${cy-ht*.58}`,'#fff0b5',m(2,4));
 // anteojos: bajan con el susto y dejan ver los ojos
 const r=m(7.4,13.5),ab=gn=='susto'?m(9,13):0,gy=cy-3;if(ab)for(const s of[-1,1])ojo(cx+s*8*hs,gy-3,m(5,6.5),'#2f6b4f');for(const s of[-1,1]){const p=D(`M${cx+s*2} ${gy-r*.7+ab}Q${cx+s*r} ${gy-r*1.1+ab} ${cx+s*r*1.85} ${gy-r*.85+ab}Q${cx+s*r*1.95} ${gy+r*.95+ab} ${cx+s*r} ${gy+r*.95+ab}Q${cx+s*3} ${gy+r*.8+ab} ${cx+s*2} ${gy-r*.7+ab}Z`);f(p,'#2b1530',0);dentro(p,()=>{X.fillStyle='#ffffff38';X.fill(D(`M${cx+s*r-r*.2} ${gy-r*2+ab}h${r*.5}l${-r} ${r*4}h${-r*.5}Z`));X.fillStyle='#d9508a40';X.fillRect(cx-60,gy+r*.2+ab,120,30)});ceja(cx+s*8.5*hs,gy-r-m(1.5,2.5),s,m(5.4,8),m(1.8,2.6),'#a8741f')}raya(`M${cx-3} ${gy-r*.4+ab}h6`,'#2b1530',2.4);
 boca(cx,cy+m(15,17.5)*hs,m(6.2,8.6),'#d01e4e');raya(`M${cx-1.6} ${cy+7*hs+ab*.4}q2 3 4 0`,'#b57352',1.6);for(const s of[-1,1])f(el(cx+s*21*hs,cy+m(13,17),m(3.4,7),m(3.4,7)),'#ffc928',.4);gotas(cx,cy-20,w);
 for(const s of[-1,1]){const h=brazo(s,s*hw*.9,sy+8,m(72,80),m(10,14),m(7,7),B,m(.92,1.1),P,ca,{puno:'#ffc928'});if(s<0&&gn!='susto'){const p=pon(D('M4-16h10v30h-10Z'),h[0],h[1],h[2],m(1,1.35));f(p,'#1b1c2b',.3);const q=pon(D('M12.6-14h1.8v26h-1.8Z'),h[0],h[1],h[2],m(1,1.35));X.fillStyle='#8fd6ff';X.fill(q)}}}

// ---------- El hincha: pura panza
function hincha(){const P='#c98a60',A='#17418f',Z='#ffc928',le=m(88,40),hw=m(40,62),pa=m(43,92),th=m(108,122),b=Math.abs(Math.sin(T*(gn=='risa'?5:1.8)))*-m(1,3),sy=-le-th+12+b,hs=m(1,1.42),cx=Math.sin(T*1.6)*2,cy=sy-m(33,25)*hs+b,re=Math.sin(T*(gn=='risa'?10:3.6))*m(.4,2.2);
 for(const s of[-1,1]){f(tubo(s*m(17,26),-le+12,s*m(18,28),-le*.5,s*m(18,28),-10,m(10,10),m(7,7)),P,.7);f(tubo(s*m(17,30),-le-4,s*m(18,31),-le+8,s*m(18,31),-le+m(26,10),m(17,26),m(16,20)),'#2c4a86',.9);f(tubo(s*m(18,28),-20,s*m(18,28),-14,s*m(18,28),-9,7.6,7.6),'#fff',.4);zapato(s*m(19,30),0,s,m(27,33),11,'#e8e3da')}
 // panza al aire por debajo de la camiseta
 const pz=D(`M${-pa*.9} ${-le-34}C${-pa*1.16} ${-le+m(6,16)+re} ${-pa*.5} ${-le+m(8,24)+re} 0 ${-le+m(8,24)+re}C${pa*.5} ${-le+m(8,24)+re} ${pa*1.16} ${-le+m(6,16)+re} ${pa*.9} ${-le-34}Z`);f(pz,P,1.5);if(k>.3)raya(`M-2 ${-le+re+m(0,7)}q3 5 6 0`,'#7c4630',m(1.5,3));
 const su=m(2,18),to=D(`M${-hw*.45} ${sy-10}Q${-hw*1.08} ${sy-4} ${-hw*1.08} ${sy+22}Q${-pa*1.12} ${-le-56} ${-pa*1.03} ${-le-su}Q0 ${-le-su+m(9,20)+re*.6} ${pa*1.03} ${-le-su}Q${pa*1.12} ${-le-56} ${hw*1.08} ${sy+22}Q${hw*1.08} ${sy-4} ${hw*.45} ${sy-10}Z`);
 f(to,A,1.5);dentro(to,()=>{X.fillStyle=Z;X.fill(D(`M-130 ${sy+40}Q0 ${sy+m(48,58)} 130 ${sy+40}V${sy+m(62,72)}Q0 ${sy+m(70,92)} -130 ${sy+m(62,72)}Z`));X.fillStyle='#101a4461';X.fill(D(`M-130 ${sy-20}H${-pa*.62}Q${-pa*1.02} ${sy+60} ${-pa*.66} ${-le+30}H-130Z`));raya(`M${pa*.5} ${-le-su-6}q9-12 6-26M${-pa*.4} ${-le-su}q-8-10-5-24`,'#0e2a63',2.4)});
 f(tubo(0,sy,0,sy-6,cx,cy+18,m(13,20),m(13,20)),P,.7);
 const ca={x:cx,y:cy,w:25*hs,h:27*hs};for(const s of[-1,1])f(el(cx+s*23*hs,cy+2,5*hs,7*hs),P,.6);
 f(D(`M${cx-23*hs} ${cy-10}C${cx-23*hs} ${cy-34*hs} ${cx+23*hs} ${cy-34*hs} ${cx+23*hs} ${cy-10}C${cx+m(24,29)*hs} ${cy+12*hs} ${cx+m(15,22)*hs} ${cy+29*hs} ${cx} ${cy+29*hs}C${cx-m(15,22)*hs} ${cy+29*hs} ${cx-m(24,29)*hs} ${cy+12*hs} ${cx-23*hs} ${cy-10}Z`),P,1);
 // barba
 f(D(`M${cx-24*hs} ${cy}Q${cx-m(27,33)*hs} ${cy+m(30,38)*hs} ${cx} ${cy+m(33,46)*hs}Q${cx+m(27,33)*hs} ${cy+m(30,38)*hs} ${cx+24*hs} ${cy}Q${cx+18*hs} ${cy+9*hs} ${cx+9*hs} ${cy+8.5*hs}Q${cx} ${cy+6*hs} ${cx-9*hs} ${cy+8.5*hs}Q${cx-18*hs} ${cy+9*hs} ${cx-24*hs} ${cy}Z`),'#3a211a',1.1);
 boca(cx,cy+17*hs,m(8.5,12)*hs);if(gn=='risa'){X.fillStyle='#4a0d1a';X.fillRect(cx+2*hs,cy+15*hs,4*hs,5.4*hs)}
 for(const s of[-1,1]){ojo(cx+s*9*hs,cy-6*hs,5*hs);ceja(cx+s*9.5*hs,cy-13*hs,s,6*hs,3.4*hs,'#3a211a')}
 f(el(cx+1,cy+3*hs,m(5,7.6)*hs,m(4.4,6.4)*hs),'#dd8d68',.6*hs);cachete(cx-15*hs,cy+3*hs,5*hs,3.4*hs);cachete(cx+15*hs,cy+3*hs,5*hs,3.4*hs);
 // piluso
 const gy=cy-15*hs,al=m(20,18)*hs;f(D(`M${cx-20*hs} ${gy}L${cx-16*hs} ${gy-al}Q${cx} ${gy-al*1.35} ${cx+16*hs} ${gy-al}L${cx+20*hs} ${gy}Z`),A,.9);f(D(`M${cx-19*hs} ${gy-5*hs}Q${cx} ${gy} ${cx+19*hs} ${gy-5*hs}L${cx+18*hs} ${gy-11*hs}Q${cx} ${gy-6*hs} ${cx-18*hs} ${gy-11*hs}Z`),Z,.4);f(D(`M${cx-20*hs} ${gy-3*hs}Q${cx} ${gy+3*hs} ${cx+20*hs} ${gy-3*hs}L${cx+30*hs} ${gy+5*hs}Q${cx} ${gy+12*hs} ${cx-30*hs} ${gy+5*hs}Z`),A,.7);gotas(cx,cy-8*hs,25*hs);
 // bufanda
 const by=sy-1;f(D(`M${-hw*.62} ${by-9}Q0 ${by+m(9,16)} ${hw*.62} ${by-9}L${hw*.68} ${by+5}Q0 ${by+m(24,34)} ${-hw*.68} ${by+5}Z`),Z,.6);const fl=D(`M${-hw*.5} ${by+4}L${-hw*.5+m(14,20)} ${by+9}L${-hw*.46+m(12,18)} ${by+m(56,72)}L${-hw*.6} ${by+m(54,70)}Z`);f(fl,Z,.6);dentro(fl,()=>{X.fillStyle=A;for(let i=0;i<3;i++)X.fillRect(-120,by+22+i*18,240,8)});
 for(const s of[-1,1]){const lx=s*hw*.98;brazo(s,lx,sy+12,m(72,80),m(11,15),m(8,10),P,m(1,1.2),P,ca);const q=gn=='susto'?[s*.36,.32]:gn=='risa'?[s*.36,.13]:s<0?(gn=='enojo'?[-.3,.2]:[-.26,.3]):[.36,.17];f(tubo(lx-s*2,sy+11,lx+q[0]*m(36,40),sy+12+q[1]*m(36,40),lx+q[0]*m(72,84),sy+12+q[1]*m(72,84)*1.5,m(14,19),m(14,18)),A,.8);}}

function pie(x,y,a){X.fillStyle='#0a103a59';X.fill(el(x,y,a,a*.13))}

// ---------- ayudas para el elenco de famosos
const br=(x,y,cx,cy,hx,hy,w0,w1,col,ms,a,pose,piel,v=1,puno)=>{f(tubo(x,y,cx,cy,hx,hy,w0,w1),col);if(puno)f(el(hx,hy,w1*1.1),puno,.4);if(pose)mano(hx+Math.cos(a)*w1*.6,hy+Math.sin(a)*w1*.6,a,ms,pose,piel,v)};
const parp=(x,y,r,q,piel)=>dentro(el(x,y,r*1.1,r*1.2),()=>{X.fillStyle=piel;X.fillRect(x-r*2,y-r*2,r*4,r*(.85+q*1.9));X.fillStyle='#5c2c22';X.fillRect(x-r*2,y+r*(q*1.9-1.15),r*4,r*.2)});
const cab=(cx,cy,w,h,j,col,sh=1)=>f(D(`M${cx-w} ${cy-h*.2}C${cx-w} ${cy-h*1.2} ${cx+w} ${cy-h*1.2} ${cx+w} ${cy-h*.2}C${cx+w*1.03} ${cy+h*.4} ${cx+w*j} ${cy+h} ${cx} ${cy+h}C${cx-w*j} ${cy+h} ${cx-w*1.03} ${cy+h*.4} ${cx-w} ${cy-h*.2}Z`),col,sh);
const nariz=(cx,cy,w,h,col)=>f(D(`M${cx-w*.35} ${cy-h*.6}Q${cx-w*.9} ${cy+h*.2} ${cx-w} ${cy+h*.35}Q${cx-w*.7} ${cy+h*.72} ${cx} ${cy+h*.6}Q${cx+w*.9} ${cy+h*.7} ${cx+w} ${cy+h*.3}Q${cx+w*.7} ${cy} ${cx+w*.35} ${cy-h*.6}Z`),col,.6);
const tubi=(s,x,X2,l,w,col)=>f(tubo(s*x,-l,s*X2,-l*.5,s*X2,-8,w,w*.72),col);

function roman(){const P='#d6a17a',N='#1c2338',b=Math.sin(T*1)*1.2,le=78,sy=-172+b,cx=-6,cy=-222+b*1.5,E='#201615';
 for(const s of[-1,1]){tubi(s,20,22,le,20,'#2b2f3d');zapato(s*24,0,s,32,11,'#e9e6df')}
 const to=D(`M-22 ${sy-6}Q-52 ${sy+2} -50 ${sy+30}Q-58 ${-le-14} -46 ${-le+12}Q0 ${-le+24} 46 ${-le+12}Q58 ${-le-14} 50 ${sy+30}Q52 ${sy+2} 22 ${sy-6}Z`);f(to,N,1.3);dentro(to,()=>{raya(`M0 ${sy}V${-le+20}`,'#0e1322',2);X.fillStyle='#ffc928';X.fillRect(-70,sy+44,140,5)});
 f(tubo(-2,sy+2,-3,sy-8,cx,cy+26,17,17),P,.7);f(D(`M-24 ${sy-7}L-4 ${sy+16}L18 ${sy-7}L26 ${sy+4}L-4 ${sy+28}L-32 ${sy+4}Z`),'#2a3350',.6);
 for(const s of[-1,1])f(el(cx+s*32,cy+4,8,12),P,.6);cab(cx,cy,31,42,.72,P,1.3);
 X.save();X.clip(D(`M${cx-31} ${cy+8}Q${cx} ${cy+2} ${cx+31} ${cy+8}V${cy+50}H${cx-31}Z`));X.globalAlpha=.3;cab(cx,cy,31,42,.72,'#33211c',0);X.restore();
 f(D(`M${cx-33} ${cy-6}Q${cx-38} ${cy-50} ${cx} ${cy-49}Q${cx+38} ${cy-50} ${cx+33} ${cy-6}Q${cx+30} ${cy-22} ${cx+22} ${cy-27}Q${cx+2} ${cy-22} ${cx-22} ${cy-28}Q${cx-30} ${cy-22} ${cx-33} ${cy-6}Z`),E,1);
 for(const s of[-1,1]){ojo(cx+s*13,cy-4,8.5);parp(cx+s*13,cy-4,8.5,.52+Math.sin(T*.7)*.08,'#b67c57');raya(`M${cx+s*13-8} ${cy+7}q8 5 16 0`,'#8d5a40',2);raya(`M${cx+s*4} ${cy-17}Q${cx+s*13} ${cy-23} ${cx+s*24} ${cy-14}`,E,4.6)}
 nariz(cx,cy+6,8,17,'#d79d74');raya(`M${cx-9} ${cy+25}Q${cx+2} ${cy+28} ${cx+12} ${cy+22}`,'#6b2a22',2.6);
 // termo bajo el brazo y mate gigante
 f(D('M42-168h20v66h-20Z'),'#1c8a4a',.7);f(D('M45-182h14v15h-14Z'),'#d7dbe6',.5);br(46,sy+16,74,-116,34,-108,14,11,N,1.1,Math.PI,'puno',P,-1);
 const mx=-34+Math.sin(T*.8)*1.5,my=-126+Math.sin(T*.8)*4;raya(`M${mx+4} ${my-24}L${cx-6} ${cy+28}`,'#dfe4f2',4.5);f(D(`M${mx-27} ${my-22}Q${mx-38} ${my+30} ${mx} ${my+32}Q${mx+38} ${my+30} ${mx+27} ${my-22}Z`),'#8a4a26',1.2);f(el(mx,my-22,27,7),'#d7dbe6',.4);f(el(mx,my-23,22,4.6),'#6f9a3c',0);br(-46,sy+16,-78,-120,mx-22,my+12,14,11,N,1.15,.1,'puno',P);
 for(let i=0;i<3;i++){const u=(T*.35+i/3)%1;X.globalAlpha=(1-u)*.5;raya(`M${mx-12+i*8} ${my-32-u*30}q5-6 0-12q-5-6 0-12`,'#fff',2.6);X.globalAlpha=1}}

function brujita(){const P='#d59f78',N='#3b4256',b=Math.sin(T*1.6)*1.1,le=116,sy=-206+b,cy=-276+b*1.4,g=Math.sin(T*.9)>.72?1:0,cx=g*5;
 for(const s of[-1,1]){tubi(s,14,18,le,15,'#2e3446');zapato(s*17,-2,s,26,10,'#1a1420')}
 const to=D(`M-14 ${sy-6}Q-52 ${sy} -52 ${sy+22}L-34 ${-le+20}Q0 ${-le+28} 34 ${-le+20}L52 ${sy+22}Q52 ${sy} 14 ${sy-6}Z`);
 f(D(`M${cx+10} ${cy+14}Q${cx+26} ${cy+30} ${cx+20+g*7} ${cy+38}L${cx+4} ${cy+26}Z`),'#2a1d1a',.5);f(tubo(0,sy+4,0,sy-14,cx*.6,cy+16,12,12),P,.8);f(to,N,1.3);dentro(to,()=>raya(`M0 ${sy+60}V${-le+30}`,'#252b3c',2.4));f(D(`M-17 ${sy-8}Q0 ${sy-1} 17 ${sy-8}L20 ${sy+2}Q0 ${sy+9} -20 ${sy+2}Z`),'#fbf7ef',.4);
 for(const s of[-1,1])f(el(cx+s*25,cy+2,6,10),P,.6);cab(cx,cy,25,33,.72,P,1.2);X.fillStyle='#ffffffb0';X.fill(el(cx+9,cy-19,8,4.5,.5));X.fill(el(cx+18,cy-9,2,3.4,.2));raya(`M${cx-9} ${cy+19}q9 4 18 0M${cx-7} ${cy+25}q7 3 14 0`,'#a0684a',1.8);
 if(g){X.fillStyle='#fffaf0';X.fill(el(cx+24.5,cy-3,2.6,4));X.fillStyle='#1c1210';X.fill(el(cx+25.6,cy-3,1.3,2.2))}
 // manos atrás y papel pegado
 for(const s of[-1,1])br(s*46,sy+16,s*66,-150,s*7,-128,12,9,N,1,s>0?Math.PI*.96:.1,'puno',P,s,'#fbf7ef');
 X.save();X.translate(0,sy+36);X.rotate(-.07+Math.sin(T*2)*.02);f(D('M-33-13h66v27h-66Z'),'#fff8dc',.4);X.fillStyle='#d8202f';X.font='14px Anton,Impact,sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillText('SUSPENDIDO',0,1);X.fillStyle='#9fc8e8aa';X.fillRect(-9,-18,18,8);X.restore()}

function dibu(){const P='#dca178',V='#19b26b',Q=Math.sin(T*4.2),b=-Math.abs(Q)*3,le=46,sy=-188+b,cx=Q*4,cy=-226+b,E='#3a241b';
 for(const s of[-1,1]){tubi(s,20+Q*2*s,24,le+8,18,V);f(tubo(s*24,-24,s*24,-18,s*24,-9,11,11),'#0d6b40',.5);zapato(s*26,0,s,34,12,'#ffc928')}
 const to=D(`M-22 ${sy-4}Q-88 ${sy-10} -86 ${sy+26}Q${-70+Q*3} -110 ${-32+Q*7} ${-le+2}Q${Q*7} ${-le+12} ${32+Q*7} ${-le+2}Q${70+Q*3} -110 86 ${sy+26}Q88 ${sy-10} 22 ${sy-4}Z`);f(to,V,1.7);dentro(to,()=>{X.fillStyle='#0d6b40';X.fill(D(`M-90 ${sy+44}L0 ${sy+80}L90 ${sy+44}V${sy+58}L0 ${sy+96}L-90 ${sy+58}Z`));X.fillStyle='#fff';X.font='30px Anton,Impact,sans-serif';X.textAlign='center';X.fillText('23',0,sy+62)});
 f(tubo(0,sy+2,0,sy-6,cx,cy+18,19,18),P,.7);for(const s of[-1,1])f(el(cx+s*26,cy+3,6,9),P,.6);cab(cx,cy,26,35,.86,P,1.2);
 X.save();X.clip(D(`M${cx-26} ${cy+6}Q${cx} ${cy+2} ${cx+26} ${cy+6}V${cy+40}H${cx-26}Z`));X.globalAlpha=.24;cab(cx,cy,26,35,.86,'#33211c',0);X.restore();
 f(D(`M${cx-27} ${cy-6}Q${cx-29} ${cy-41} ${cx} ${cy-41}Q${cx+29} ${cy-41} ${cx+27} ${cy-6}L${cx+23} ${cy-19}Q${cx} ${cy-26} ${cx-23} ${cy-19}Z`),E,.9);raya(`M${cx+17} ${cy-32}l7 12`,P,2.2);
 for(const s of[-1,1]){ojo(cx+s*10,cy-5,6.6);raya(s<0?`M${cx-19} ${cy-12}L${cx-4} ${cy-14}`:`M${cx+4} ${cy-17}Q${cx+12} ${cy-25} ${cx+20} ${cy-18}`,E,4.4)}nariz(cx,cy+4,6,13,'#e8b088');
 const p=D(`M${cx-15} ${cy+15}Q${cx} ${cy+20} ${cx+17} ${cy+11}Q${cx+13} ${cy+30} ${cx} ${cy+29}Q${cx-11} ${cy+28} ${cx-15} ${cy+15}Z`);X.fillStyle='#fff8ea';X.fill(p);raya(`M${cx-12} ${cy+21}Q${cx+1} ${cy+25} ${cx+15} ${cy+18}M${cx-6} ${cy+17}v10M${cx+1} ${cy+18}v11M${cx+8} ${cy+16}v11`,'#b9a99a',1.2);X.strokeStyle='#5a1d1a';X.lineWidth=1.8;X.stroke(p);
 for(const s of[-1,1]){const hx=s*(96+Q*9*s),hy=-44-Math.max(0,Q*s)*44;f(tubo(s*76,sy+20,s*122,-120,hx,hy,20,13),V,1.1);const G2='#f4f4f4',a=Math.PI/2-s*.25;f(pon(D('M-7-15h11v30h-11Z'),hx,hy,a,1),'#1b1c2b',.5);for(let i=0;i<4;i++)f(pon(tubo(18,-14+i*9,30,-16+i*10,[42,46,45,38][i],-18+i*11,7,6),hx,hy,a,1),G2,.6);f(pon(tubo(8,-14*s,10,-26*s,20,-31*s,7,6),hx,hy,a,1),G2,.6);f(pon(el(14,0,18,19),hx,hy,a,1),G2,.9);f(pon(el(15,0,9,10),hx,hy,a,1),'#19b26b',.4)}}

function pulga(){const P='#e0aa84',R='#7d4526',b=Math.sin(T*1.8)*.9,le=36,sy=-92+b,cx=Math.sin(T*.8)*1.5,cy=-132+b*1.5,E='#4a2b1c';
 for(const s of[-1,1]){f(tubo(s*15,-le,s*17,-20,s*17,-6,10,7),P,.7);f(tubo(s*14,-le-4,s*15,-le+4,s*16,-le+12,16,15),'#e9dcc0',.7);f(D(`M${s*17-11} 0q-2-7 6-8h${10}q9 1 8 8Z`),P,.5);f(D(`M${s*17-14} 4v-4h32v4Z`),'#2f8fd0',.2);raya(`M${s*17-4} -8l${5} 7l6-7`,'#2f8fd0',2.4)}
 const to=D(`M-14 ${sy-4}Q-36 ${sy} -36 ${sy+20}L-31 ${-le+2}Q0 ${-le+9} 31 ${-le+2}L36 ${sy+20}Q36 ${sy} 14 ${sy-4}Z`);f(to,'#fbfaf6',1.1);dentro(to,()=>{for(const x of[-28,-6,16]){X.fillStyle='#8cc8ec';X.fillRect(x,-130,12,120)}X.fillStyle='#101a4461';X.fillRect(-60,-130,30,120);X.fillStyle='#101a4430';X.fillRect(-60,sy-4,120,9)});
 for(const s of[-1,1])f(el(cx+s*33,cy+2,7,10),P,.6);cab(cx,cy,32,40,.8,P,1.2);
 f(D(`M${cx-33} ${cy-8}Q${cx-40} ${cy+46} ${cx} ${cy+56}Q${cx+40} ${cy+46} ${cx+33} ${cy-8}Q${cx+27} ${cy+10} ${cx+14} ${cy+11}Q${cx} ${cy+5} ${cx-14} ${cy+11}Q${cx-27} ${cy+10} ${cx-33} ${cy-8}Z`),R,1.3);
 f(D(`M${cx-34} ${cy-4}Q${cx-42} ${cy-40} ${cx-20} ${cy-46}Q${cx-6} ${cy-58} ${cx+12} ${cy-49}Q${cx+42} ${cy-48} ${cx+34} ${cy-4}L${cx+28} ${cy-20}Q${cx+14} ${cy-30} ${cx+2} ${cy-22}Q${cx-10} ${cy-30} ${cx-18} ${cy-20}Q${cx-27} ${cy-22} ${cx-34} ${cy-4}Z`),E,1);raya(`M${cx-18} ${cy-32}Q${cx-4} ${cy-46} ${cx+14} ${cy-40}`,'#7a4c33',2.6);
 for(const s of[-1,1]){ojo(cx+s*12,cy-5,6.4,'#4a2c18');parp(cx+s*12,cy-5,6.4,.28,'#cf9672');raya(`M${cx+s*5} ${cy-15}L${cx+s*20} ${cy-13}`,E,3.6)}nariz(cx,cy+4,6.4,13,'#ecb892');raya(`M${cx-8} ${cy+23}Q${cx} ${cy+26} ${cx+9} ${cy+22}`,'#4a1a16',2.8);
 br(-33,sy+15,-56,-52,-46,-34,9.5,7.5,P,.85,1.5,'puno',P);f(tubo(-31,sy+13,-38,sy+22,-42,sy+31,12,12.5),'#8cc8ec',.7);
 const q=Math.sin(T*2)*2;raya(`M50 -20L62 ${-150+q}M56 ${-150+q}h13M56 ${-150+q}v-20M69 ${-150+q}v-20`,'#aeb4c4',4);f(tubo(44,-166+q,62,-150+q,82,-168+q,9,9),'#a83c22',.8);raya(`M52 ${-160+q}l5 5M66 ${-160+q}l5 4`,'#6d1f12',2);br(33,sy+15,62,-58,53,-58,9.5,7.5,P,.85,-1.3,'puno',P,-1);f(tubo(31,sy+13,39,sy+20,44,sy+28,12,12.5),'#8cc8ec',.7)}

function gringo(){const P='#d6a27c',N='#1f3263',u=T*3,b=Math.sin(u*2)*1,E='#2b1d19',cx=4,cy=-226+b,sy=-184+b;
 const rue=(x)=>{X.strokeStyle='#15182a';X.lineWidth=6;X.beginPath();X.arc(x,-25,22,0,7);X.stroke();X.strokeStyle='#c9cede';X.lineWidth=1.4;for(let i=0;i<4;i++){const a=u+i*Math.PI/4;X.beginPath();X.moveTo(x+Math.cos(a)*20,-25+Math.sin(a)*20);X.lineTo(x-Math.cos(a)*20,-25-Math.sin(a)*20);X.stroke()}};
 rue(-46);rue(50);raya('M-46-25L-22-70L34-70L4-26ZM-22-70L4-26M34-70L50-25M34-70L38-88M26-90h26','#e02436',5.5);raya('M-34-76h24','#15182a',8);
 const pd=s=>{const a=u+(s>0?0:Math.PI),fx=4+Math.cos(a)*12,fy=-20+Math.sin(a)*11;f(tubo(s*13,-102,s*46,-104+Math.sin(a)*8,s*40+fx*.3,-68+Math.sin(a)*9,15,12),N);f(tubo(s*40+fx*.3,-68+Math.sin(a)*9,s*30,-44,fx+s*12,fy-6,12,8.5),N);zapato(fx+s*12,fy+4,s,26,10,'#f3f0ea')};pd(-1);pd(1);
 const to=D(`M-15 ${sy-5}Q-41 ${sy} -40 ${sy+20}L-29 -92Q0 -84 29 -92L40 ${sy+20}Q41 ${sy} 15 ${sy-5}Z`);f(to,N,1.2);dentro(to,()=>{raya(`M0 ${sy}V-84`,'#dfe4f2',2);X.fillStyle='#8cc8ec';X.fillRect(-60,sy+28,120,9)});f(tubo(0,sy+2,1,sy-8,cx,cy+18,12,12),P,.7);f(D(`M-17 ${sy-7}Q0 ${sy+2} 17 ${sy-7}L20 ${sy+3}Q0 ${sy+13} -20 ${sy+3}Z`),'#8cc8ec',.5);
 for(const s of[-1,1])f(el(cx+s*25,cy+2,6.4,10.5),P,.6);cab(cx,cy,24,38,.7,P,1.1);X.save();X.clip(D(`M${cx-24} ${cy+8}Q${cx} ${cy+4} ${cx+24} ${cy+8}V${cy+44}H${cx-24}Z`));X.globalAlpha=.26;cab(cx,cy,24,38,.7,'#33211c',0);X.restore();
 f(D(`M${cx-26} ${cy-6}Q${cx-29} ${cy-44} ${cx} ${cy-43}Q${cx+29} ${cy-44} ${cx+26} ${cy-6}Q${cx+22} ${cy-28} ${cx+10} ${cy-31}Q${cx} ${cy-26} ${cx-10} ${cy-31}Q${cx-22} ${cy-28} ${cx-26} ${cy-6}Z`),E,.9);
 raya(`M${cx-12} ${cy-22}q12-4 24 0M${cx-9} ${cy-27}q9-3 18 0`,'#a56c4c',1.7);for(const s of[-1,1]){ojo(cx+s*10,cy-4,7.4,'#4d6b3a');raya(`M${cx+s*10-7} ${cy+6}q7 5 14 0`,'#8a5a4a',2.4);raya(`M${cx+s*3} ${cy-18}Q${cx+s*10} ${cy-16} ${cx+s*20} ${cy-9}`,E,4)}nariz(cx,cy+6,6.4,16,'#e4b08a');raya(`M${cx-8} ${cy+27}Q${cx} ${cy+22} ${cx+8} ${cy+27}`,'#6b2a22',2.6);
 br(-36,sy+16,-66,-118,24,-92,11,8.5,N,.95,.1,'puno',P);br(36,sy+16,72,-126,50,-92,11,8.5,N,.95,2.6,'puno',P,-1)}

function canchero(){const P='#b97c54',b=Math.sin(T*3)*1,sy=-66+b,cy=-90+b,q=Math.sin(T*3)*5;
 f(D('M-74 3Q-66-7-40-6L64-7Q86-4 82 5Q0 12-74 3Z'),'#4f9a4a',.6);X.save();X.translate(-44,-1);X.rotate(-.5);X.fillStyle='#e9edf5dd';X.fillRect(-13,-4,26,8);X.rotate(1.2);X.fillRect(-13,-4,26,8);X.restore();
 raya(`M${34+q} -6L${50+q*.4} -152`,'#c79a4b',5);raya(`M${12+q} -7h46M${14+q} -7v9M${25+q} -7v9M${36+q} -7v9M${47+q} -7v9M${57+q} -7v9`,'#7d8598',4.4);
 for(const s of[-1,1]){tubi(s,9,11,30,10,'#3d5c94');zapato(s*13,0,s,20,9,'#4a2c1a')}const to=D(`M-9 ${sy-2}Q-25 ${sy} -24 ${sy+14}L-21 -22Q0-17 21-22L24 ${sy+14}Q25 ${sy} 9 ${sy-2}Z`);f(to,'#e8d9b8',.8);f(D(`M-14 ${sy+14}h28v${40}h-28Z`),'#3d5c94',.6);raya(`M-12 ${sy+15}L-15 ${sy}M12 ${sy+15}L15 ${sy}`,'#3d5c94',4);
 for(const s of[-1,1])f(el(s*20,cy+1,5,6),P,.4);cab(0,cy,19,21,.9,P,.9);f(D(`M-14 ${cy+7}Q0 ${cy+1} 14 ${cy+7}Q8 ${cy+15} 0 ${cy+11}Q-8 ${cy+15} -14 ${cy+7}Z`),'#d9dce5',.4);for(const s of[-1,1])ojo(s*7,cy-4,4.4);nariz(0,cy+2,5.4,9,'#cf8c64');
 f(D(`M-15 ${cy-10}Q-13 ${cy-31} 0 ${cy-31}Q13 ${cy-31} 15 ${cy-10}Z`),'#e9c56a',.6);f(el(0,cy-10,34,6),'#e9c56a',.5);raya(`M-14 ${cy-14}q14 5 28 0`,'#d8202f',3.6);
 br(20,sy+12,44,sy+14,44+q*.6,sy-6,7,6,'#e8d9b8',.72,-1.5,'puno',P,-1);br(-20,sy+12,-42,sy+22,-36,sy+38,7,6,'#e8d9b8',.72,1.5,'puno',P);X.strokeStyle='#ffc928';X.lineWidth=7;X.beginPath();X.arc(-38,sy+58,10,0,7);X.stroke()}

function elvar(){const b=Math.sin(T*2)*1;f(D('M-82 0V-196H82V0Z'),'#2f3554',1.6);f(D('M-92-196L-78-226H78L92-196Z'),'#ffc928',.8);X.fillStyle='#141b40';X.font='25px Anton,Impact,sans-serif';X.textAlign='center';X.textBaseline='middle';X.font='20px Anton,Impact,sans-serif';X.fillText('VAR: REVISANDO',0,-210);
 const v=D('M-68-182H68V-86H-68Z');X.fillStyle='#ffe2a0';X.fill(v);dentro(v,()=>{for(const s of[-1,1]){const x=s*31+Math.sin(T*1.3+s)*2,y=-136+b*s,P=s<0?'#d9a07a':'#b0744e';f(tubo(x,-84,x,-90,x,-98,30,28),'#1b1c2b',.9);cab(x,y,25,31,.95,P,1);if(s<0)f(D(`M${x-26} ${y-4}Q${x-28} ${y-36} ${x+4} ${y-34}Q${x+30} ${y-32} ${x+26} ${y-4}Q${x+18} ${y-18} ${x-26} ${y-4}Z`),'#8b8f9e',.6);else raya(`M${x-24} ${y-9}q-2 9 1 14M${x+24} ${y-9}q2 9-1 14`,'#3a241b',7);
  const o=T%6<.9&&s>0;for(const e of[-1,1]){ojo(x+e*9-s*2,y-3,6.4);if(o)parp(x+e*9-s*2,y-3,6.4,.8,P)}raya(`M${x-19} ${y-3}a10 10 0 1 0 20 0a10 10 0 1 0-20 0M${x+1} ${y-3}a10 10 0 1 0 20 0a10 10 0 1 0-20 0`,'#1b1c2b',2.2);nariz(x,y+7,5,10,P);raya(`M${x-6} ${y+20}h12`,'#5a1d1a',2.4)}});X.strokeStyle='#141b40';X.lineWidth=6;X.stroke(v);
 f(D('M-44-88h88v62h-88Z'),'#6b4126',.9);const t=D('M-36-80h56v46h-56Z');X.fillStyle='#8fd6c0';X.fill(t);dentro(t,()=>{X.fillStyle='#ffffff66';X.fillRect(-40,-80+(T*30)%52,70,7);X.fillStyle='#2f7d52';X.fillRect(-36,-52,60,20);X.fillStyle='#fff';X.fill(el(-8+Math.sin(T*3)*14,-50,3))});f(el(32,-70,5),'#d7dbe6',.2);f(el(32,-54,5),'#d7dbe6',.2);raya('M-8-88L-26-112M-4-88L14-110','#c9cede',2.6);X.fillStyle='#fdf6e6';X.font='13px Anton,Impact,sans-serif';X.fillText('NO TOCAR',0,-11)}

// ---------- el mapa
const CO=[190,450,710,970,1230,1490,1732],FI=[112,216,320,424,528];
const NODOS=[ // columna, fila, texto, nivel, tipo
 [0,4,'ZONA',0,1],[1,3,'REPECHAJE',0,1],[3,2,'LOS 20',0,1],[5,1,'TÍTULO',0,1],
 [1,4,'Copa de la Semana',1],[0,2,'Supercopa de los que Perdieron la Supercopa',1],[2,4,'Trofeo al Segundo Mejor Tercero',1],[4,1,'Copa contra el Campeón del Mundo',1,2],[2,1,'Recopa del Feriado Puente',1],[5,3,'Copa Después Vemos',1],[4,3,'Triangular de Cuatro',1],
 [6,2,'Copa del Multiverso, vs. Doctor Doom',2,3],[3,0,'Copa Final Definitiva (ida)',2],[0,0,'Preguntar en AFA',2,4],[1,0,'Copa a la Asistencia Perfecta',2],[6,4,'El que pierde, gana',2],[4,0,'Copa Final Definitiva (¿vuelta?)',2],[6,0,'Sede a confirmar',2,4],[1,1,'Copa del Mes Pasado',2],[2,2,'Repechaje del Repechaje',2],[5,4,'Copa por WhatsApp',2],[0,1,'Trofeo sin Nombre',2],[2,0,'Superfinal Provisoria',2],[5,2,'Copa de los Sin Copa',2]];
const FLE=[[0,1,0,1],[1,2,0,1],[2,3,0,1],[0,4,1],[4,6,1],[5,8,1],[8,7,1],[6,10,1],[10,9,1],[9,3,1],[2,5,1],[11,7,2],[9,15,2],[15,20,2],[13,14,2],[14,22,2],[22,12,2],[12,16,2],[16,17,2],[17,11,2],[18,8,2],[19,2,2],[20,9,2],[21,18,2],[21,13,2],[5,21,2],[23,11,2],[7,23,2],[1,19,2]];
const px=i=>[CO[NODOS[i][0]],FI[NODOS[i][1]]];
function copita(x,y,s,c='#ffc928'){X.save();X.translate(x,y);X.scale(s,s);raya('M-9-10q-9 1-6 9q2 5 8 5M9-10q9 1 6 9q-2 5-8 5',c,2.6);f(D('M-10-14h20q0 18-7 22v5h6v5h-18v-5h6v-5q-7-4-7-22Z'),c,.4);X.restore()}
function mascara(x,y,s){X.save();X.translate(x,y);X.scale(s,s);f(D('M-21 20Q-26-24 0-27Q26-24 21 20Z'),'#1f7a45',.8);f(D('M-12-10Q0-18 12-10V6L7 18H-7L-12 6Z'),'#aeb6c6',.6);X.fillStyle='#ffef6a';X.fill(D('M-9-5l7 2v4l-7-2ZM9-5l-7 2v4l7-2Z'));raya('M-5 9h10M-3 6v6M0 6v6M3 6v6','#3a4152',1.5);X.restore()}
function mapa(t){const nv=etapa,an=clampo((t-T1)/.9),vis=n=>n<nv?1:n==nv?an:0;
 X.fillStyle='#10306a';X.fillRect(46,44,1830,556);X.fillStyle='#17478f';X.fillRect(58,56,1806,532);X.fillStyle='#ffffff0d';for(let i=0;i<24;i++)X.fillRect(58+i*78,56,2,532);
 FLE.forEach(([a,b,n,am])=>{const u=vis(n);if(!u)return;const[x1,y1]=px(a),[x2,y2]=px(b);X.globalAlpha=u;const c=am?'#ffc928':'#dfe9ff',w=am?9:3.6,dx=x2-x1,dy=y2-y1;X.strokeStyle=c;X.fillStyle=c;X.lineWidth=w;X.lineJoin='round';X.beginPath();X.moveTo(x1,y1);let A;if(Math.abs(dx)>10&&Math.abs(dy)>10){X.lineTo(x2,y1);X.lineTo(x2,y2);A=[x2,y2-Math.sign(dy)*40,dy>0?Math.PI/2:-Math.PI/2]}else if(Math.abs(dx)>10){X.lineTo(x2,y2);A=[x2-Math.sign(dx)*108,y2,dx>0?0:Math.PI]}else{X.lineTo(x2,y2);A=[x2,y2-Math.sign(dy)*40,dy>0?Math.PI/2:-Math.PI/2]}X.stroke();X.save();X.translate(A[0],A[1]);X.rotate(A[2]);const k=am?1.5:1;X.beginPath();X.moveTo(1,0);X.lineTo(-13*k,-8*k);X.lineTo(-13*k,8*k);X.fill();X.restore();X.globalAlpha=1});
 if(nv==2){X.globalAlpha=an;raya('M100 86H72V36H330V74','#dfe9ff',3.6);X.fillStyle='#dfe9ff';X.fill(D('M330 80l-8-14h16Z'));X.globalAlpha=1}
 NODOS.forEach(([c,r,tx,n,ty],i)=>{const u=vis(n);if(!u)return;const w=208,h=ty==1?74:76,ro=n?((i*37)%9-4)*.011*n:0,sube=n==nv&&n?1+(1-an)*.5:1;X.save();X.translate(CO[c],FI[r]);X.rotate(ro);X.scale(sube,sube);X.globalAlpha=u;X.fillStyle='#0a1a4055';X.fillRect(-w/2+4,-h/2+6,w,h);X.fillStyle=ty==1?'#ffc928':ty==4?'#ffb3a8':'#fdf6e6';X.beginPath();X.roundRect(-w/2,-h/2,w,h,7);X.fill();
  X.fillStyle='#141b40';X.textAlign='center';X.textBaseline='middle';const ic=ty==2||ty==3||!ty,x0=ic?21:0,mw=ic?150:190;if(ty==1){X.font='34px Anton,Impact,sans-serif';X.fillText(tx,0,2)}else{X.font='700 20px Barlow,"Segoe UI",sans-serif';const L=[''];tx.split(' ').forEach(p=>{const q=(L[L.length-1]+' '+p).trim();X.measureText(q).width>mw?L.push(p):L[L.length-1]=q});if(L.length>3){X.font='700 17px Barlow,"Segoe UI",sans-serif'}const al=L.length>3?18:21;L.forEach((q,j)=>X.fillText(q,x0,(j-(L.length-1)/2)*al+1))}
  if(!ty)copita(-80,2,1.05,['#ffc928','#c9cede','#e0915a'][i%3]);if(ty==3)mascara(-80,3,1.05);if(ty==2){copita(-80,-3,1.15);X.fillStyle='#d8202f';X.fill(D('M-82-30l2.4 5h5l-4 3.4l1.6 5l-5-3l-5 3l1.6-5l-4-3.4h5Z'))}X.restore()});X.globalAlpha=1}
function desborde(){const pa=(x,y,a,L)=>{X.save();X.translate(x,y);X.rotate(a);f(D('M-100-32h200v64h-200Z'),'#fdf6e6',.3);X.fillStyle='#9fc8e8';X.fillRect(-22,-42,44,16);X.fillStyle='#141b40';X.font='700 20px Barlow,"Segoe UI",sans-serif';X.textAlign='center';X.textBaseline='middle';L.forEach((q,j)=>X.fillText(q,0,(j-(L.length-1)/2)*22+3));X.restore()};
 raya('M190 566V650H214','#fdf6e6',4);X.fillStyle='#fdf6e6';X.fill(D('M222 650l-15-9v18Z'));pa(322,652,.03,['Copa del Pasillo','(sigue en el baño)']);raya('M1230 566V646H1284','#fdf6e6',4);X.fill(D('M1292 646l-15-9v18Z'));pa(1392,648,-.03,['Copa de la Puerta','(empujar)']);raya('M1836 320H1906','#fdf6e6',4);X.fill(D('M1919 320l-16-9v18Z'));raya('M970 74V14','#fdf6e6',4);X.fill(D('M970 0l-9 16h18Z'))}
const clampo=x=>Math.max(0,Math.min(1,x));
let etapa=2,T1=-9,escena=false;

// el Chiqui con puntero (reemplaza los brazos de la lámina anterior)
function brazosChiqui(sy,hw,ca){const P='#dda074',TR='#27407f',le=30;
 for(const[x,y,a]of[[-40,-le-26,-.3],[-26,-le-30,.15],[34,-le-28,.25]]){X.save();X.translate(x,y);X.rotate(a);f(D('M-9-22h18v26h-18Z'),'#fff8dc',.3);raya('M-5-15h10M-5-9h10','#9aa0b4',1.6);X.restore()}copita(50,-le-34,.9);copita(20,-le-34,.7,'#c9cede');raya(`M-52 ${-le-20}h40M14 ${-le-20}h44`,'#16285a',4);
 br(-hw*.92,sy+12,-128,sy+76,-112,sy+16,20,13,TR,1.25,-2,'abre',P,-1,'#fbf7ef');
 const q=Math.sin(T*1.1)*.16,hx=112+q*10,hy=sy-34-q*20,a=-1.02+q;raya(`M${hx-Math.cos(a)*10} ${hy-14-Math.sin(a)*10}L${hx+Math.cos(a)*118} ${hy-14+Math.sin(a)*118}`,'#e9c56a',5);f(el(hx+Math.cos(a)*120,hy-14+Math.sin(a)*120,5),'#d8202f',.2);br(hw*.92,sy+12,142,sy+52,hx,hy,20,13,TR,1.25,-1.3,'puno',P,1,'#fbf7ef')}

const EL={
 chiqui:['El Chiqui','Señala una copa que inventó hace cinco minutos.',chiqui,'habla'],roman:['Román','Está contento. Tarda un mate entero en decirlo.',roman,'habla'],brujita:['La Brujita','De espaldas. A veces espía.',brujita,'habla'],bombero:['El Bombero','Te salva del descenso y te lo cuenta tres horas.',bombero,'habla'],cabezon:['El Cabezón','No vio el partido, pero opina igual.',cabezon,'enojo'],
 pulga:['La Pulga','Vino por el asado.',pulga,'habla'],tractor:['El Tractor','Central, 43 años. A la mañana es plomero.',tractor,'habla'],norma:['Norma, la del buffet','Vende choris, cobra entradas y lava camisetas.',norma,'risa'],arbitro:['El árbitro','Antes de cobrar, consulta.',arbitro,'susto'],canchero:['El canchero','Pega el pasto con cinta.',canchero,'habla'],
 hincha:['El hincha del bar','No entiende el mapa. Nadie lo entiende.',hincha,'susto'],elvar:['Los del VAR','Miran otro partido.',elvar,'habla'],perro:['El perro','Entra a la cancha en todas las definiciones.',perro,'habla'],cuadros:['Los cuadros del bar','Homenaje al Diego, el Trinche, Garrafa y el Tula.',cuadros,'habla']};
const pone=(id,x,y,e,t)=>{const[,,p,g]=EL[id];X.save();X.translate(x,y);X.scale(e,e);G=GES[g];gn=g;k=1;T=t;const a={elvar:104,pulga:54,canchero:0,brujita:52,bombero:74,cabezon:0,cuadros:0,perro:62,arbitro:46,norma:64,roman:66,gringo:84}[id]??86;if(a)pie(-6,2,a);p();X.restore()};
function cuadroEscena(t){const c=document.getElementById('escena');X=c.getContext('2d');X.setTransform(1,0,0,1,0,0);X.fillStyle='#7c4a34';X.fillRect(0,0,1920,1200);X.fillStyle='#8f5a3e';for(let i=0;i<12;i++)X.fillRect(i*170,0,84,960);X.fillStyle='#5a3324';X.fillRect(0,0,1920,18);X.fillRect(0,872,1920,14);
 X.fillStyle='#5b3222';X.fillRect(0,884,1920,316);X.fillStyle='#6d3f2a';for(let i=0;i<9;i++){X.beginPath();X.moveTo(960+(i-4.5)*190,884);X.lineTo(960+(i-4)*190,884);X.lineTo(960+(i-4)*330,1200);X.lineTo(960+(i-4.5)*330,1200);X.fill()}
 mapa(t);
 // luz cálida de bar, plana
 X.save();X.globalCompositeOperation='screen';X.fillStyle='#ffb05c1c';for(const x of[340,960,1580]){X.beginPath();X.moveTo(x-60,0);X.lineTo(x+60,0);X.lineTo(x+430,1200);X.lineTo(x-430,1200);X.fill()}X.restore();
 // cartel del formato
 f(D('M588 624h236v112h-236Z'),'#1c8a4a',1);X.fillStyle='#fdf6e6';X.textAlign='center';X.textBaseline='middle';X.font='18px Anton,Impact,sans-serif';X.fillText('DÍAS SIN CAMBIAR EL FORMATO',706,650);X.font='58px Anton,Impact,sans-serif';X.fillStyle='#ffc928';X.fillText('0',706,700);
 if(etapa==2){X.globalAlpha=clampo((t-T1)/.9);desborde();X.globalAlpha=1}
 pone('elvar',1778,968,1.38,t);pone('brujita',96,985,1.14,t+1);pone('arbitro',268,1012,.98,t);pone('bombero',1520,1010,1.2,t+.4);pone('tractor',500,1015,1.2,t+.2);pone('cabezon',1262,1035,1.3,t);
 f(D('M744 1092L770 1030H1150L1176 1092Z'),'#c4313f',.8);f(D('M744 1092h432v26h-432Z'),'#8f1f2c',.6);pone('chiqui',952,1070,1.78,t);
 pone('roman',150,1165,1.36,t+.6);pone('norma',384,1172,1.4,t);pone('pulga',1420,1168,1.5,t+.3);pone('hincha',1700,1172,1.22,t+.8);pone('canchero',620,1172,1.35,t);pone('perro',850,1182,1.05,t)}
let act='';
function fichas(t){Object.keys(EL).forEach(id=>{const c=document.getElementById('f-'+id);X=c.getContext('2d');X.setTransform(1,0,0,1,0,0);const i=Object.keys(EL).indexOf(id),[a,b,d]=[['#2c6fb0','#5fb0e4','#7a4426'],['#b98a1e','#e6b83e','#6d4a18'],['#6a4a8f','#8f6cb8','#452c66'],['#a34a2c','#d9793f','#5f2b22'],['#2f7d52','#4fa66c','#226044']][i%5];X.fillStyle=a;X.fillRect(0,0,440,480);X.fillStyle=b;X.beginPath();X.arc(220,240,190,0,7);X.fill();X.fillStyle=d;X.fillRect(0,404,440,76);pone(id,{chiqui:212,pulga:206,canchero:196,cabezon:206,tractor:208,norma:196,perro:262}[id]||220,440,{chiqui:1.22,canchero:2.1,pulga:1.9,elvar:1.55,hincha:1.3,brujita:1.24,bombero:1.3,cabezon:1.4,tractor:1.38,norma:1.55,arbitro:1.34,perro:1.7,cuadros:1.5}[id]||1.4,t+i)})}

// ---------- El Chiqui, rehecho mirando fotos: jopo canoso, costados rapados, cejas bajas, nariz ancha, sin corbata
function chiqui(){const P='#cf9569',TR='#263a68',le=30,hw=70,b=Math.sin(T*2.2)*1.2,sy=-126,cx=Math.sin(T*1.7)*3,cy=-204+b*1.4,O='#2a2426';
 for(const s of[-1,1]){f(tubo(s*30,-le-6,s*32,-15,s*33,-8,24,17),TR);zapato(s*35,0,s,34,13,'#3a2118')}
 const to=D(`M-35 ${sy-14}Q-74 ${sy-8} -74 ${sy+24}Q-86 ${-le-32} -72 ${-le+6}Q0 ${-le+20} 72 ${-le+6}Q86 ${-le-32} 74 ${sy+24}Q74 ${sy-8} 35 ${sy-14}Z`);f(to,TR,1.4);
 dentro(to,()=>{X.fillStyle='#fbf9f4';X.fill(D(`M-34 ${sy-20}L34 ${sy-20}L7 ${-le+22}L-7 ${-le+22}Z`));X.fillStyle=P;X.fill(D(`M-17 ${sy-20}L17 ${sy-20}L0 ${sy+50}Z`));X.fillStyle='#101a4461';X.fill(D(`M-30 ${sy-20}H30L22 ${sy+3}Q0 ${sy+14} -22 ${sy+3}Z`));
  for(const s of[-1,1]){f(D(`M${s*14} ${sy-20}L${s*36} ${sy-14}L${s*25} ${sy+22}L${s*2} ${sy+44}Z`),'#fff',.5);f(D(`M${s*32} ${sy-18}L${s*52} ${sy-8}L${s*50} ${sy+24}L${s*38} ${sy+28}L${s*42} ${sy+38}L${s*7} ${-le+14}Z`),s<0?'#1f3058':'#304678',.5)}raya(`M2 ${sy+52}V${-le+14}`,'#c9ccd8',1.4)});f(el(44,sy+12,4,5),'#d7dbe6',.3);
 for(const s of[-1,1]){f(el(cx+s*55,cy+6,8,15),P,.7);raya(`M${cx+s*56} ${cy}q${s*4} 5 0 11`,'#9a6242',2)}
 const ca=D(`M${cx-51} ${cy-22}C${cx-54} ${cy-74} ${cx+54} ${cy-74} ${cx+51} ${cy-22}C${cx+57} ${cy+12} ${cx+62} ${cy+44} ${cx+42} ${cy+61}Q${cx} ${cy+78} ${cx-42} ${cy+61}C${cx-62} ${cy+44} ${cx-57} ${cy+12} ${cx-51} ${cy-22}Z`);f(ca,P,1.9);
 dentro(ca,()=>{X.fillStyle='#77757d';for(const s of[-1,1])X.fill(D(`M${cx+s*70} ${cy-80}H${cx+s*34}Q${cx+s*45} ${cy-46} ${cx+s*44} ${cy-26}Q${cx+s*47} ${cy-12} ${cx+s*48} ${cy+6}L${cx+s*70} ${cy+6}Z`));
  X.fillStyle='#4a464f26';X.fill(D(`M${cx-64} ${cy+14}Q${cx-40} ${cy+20} ${cx-28} ${cy+27}Q${cx} ${cy+20} ${cx+28} ${cy+27}Q${cx+40} ${cy+20} ${cx+64} ${cy+14}V${cy+82}H${cx-64}Z`))});
 raya(`M${cx-24} ${cy+63}Q${cx} ${cy+71} ${cx+24} ${cy+63}`,'#96603f',2.6);raya(`M${cx-20} ${cy-37}q20-5 40 0`,'#b0764f',2.2);
 // jopo canoso peinado hacia arriba
 f(D(`M${cx-49} ${cy-26}Q${cx-58} ${cy-52} ${cx-51} ${cy-68}L${cx-45} ${cy-65}Q${cx-42} ${cy-84} ${cx-30} ${cy-90}L${cx-26} ${cy-85}Q${cx-15} ${cy-101} ${cx-2} ${cy-103}L${cx+1} ${cy-97}Q${cx+16} ${cy-107} ${cx+31} ${cy-101}L${cx+31} ${cy-94}Q${cx+47} ${cy-96} ${cx+55} ${cy-82}L${cx+50} ${cy-77}Q${cx+61} ${cy-58} ${cx+49} ${cy-26}Q${cx+44} ${cy-46} ${cx+32} ${cy-52}Q${cx+8} ${cy-60} ${cx-22} ${cy-52}Q${cx-42} ${cy-47} ${cx-49} ${cy-26}Z`),'#aeb1ba',1.5);
 raya(`M${cx-36} ${cy-55}Q${cx-34} ${cy-73} ${cx-22} ${cy-80}M${cx-10} ${cy-60}Q${cx-6} ${cy-83} ${cx+10} ${cy-93}M${cx+18} ${cy-60}Q${cx+26} ${cy-78} ${cx+42} ${cy-84}`,'#edeff4',3.4);raya(`M${cx-24} ${cy-57}Q${cx-21} ${cy-77} ${cx-8} ${cy-88}M${cx+4} ${cy-61}Q${cx+10} ${cy-80} ${cx+27} ${cy-91}M${cx+33} ${cy-54}Q${cx+42} ${cy-66} ${cx+49} ${cy-68}`,'#73767f',3);
 // ojos chicos con párpado pesado, cejas oscuras y bajas
 for(const s of[-1,1]){const x=cx+s*21,y=cy-9;ojo(x,y,7.6);parp(x,y,7.6,.36,'#b87d55');raya(`M${x-10} ${y+11}q10 6 20 0`,'#a06a48',2.2);raya(`M${x+s*12} ${y+1}l${s*6} 3`,'#a06a48',1.8);f(D(`M${cx+s*6} ${cy-16}Q${cx+s*9} ${cy-24} ${cx+s*25} ${cy-30}Q${cx+s*37} ${cy-29} ${cx+s*42} ${cy-17}Q${cx+s*30} ${cy-23} ${cx+s*22} ${cy-21}Q${cx+s*12} ${cy-18} ${cx+s*6} ${cy-16}Z`),O,.4);raya(`M${cx+s*21} ${cy+20}Q${cx+s*34} ${cy+27} ${cx+s*32} ${cy+45}`,'#9a6242',2.6)}
 raya(`M${cx-3} ${cy-22}v7M${cx+4} ${cy-22}v7`,'#a56c49',1.8);nariz(cx,cy+7,20,34,'#dba076');raya(`M${cx-11} ${cy+21}q3-4 6 0M${cx+5} ${cy+21}q3-4 6 0`,'#8a5236',2);
 X.save();X.translate(cx+1,cy+41);X.rotate(-.07);boca(0,0,18);raya('M-24 -1Q-20 -4 -17 -4M18 -5Q24 -8 27 -12','#7a3f2c',2.6);X.restore();
 brazosChiqui(sy,hw,0)}

// ---------- El Bombero, guiño a Caruso Lombardi
function bombero(){const P='#dba27b',N='#2b2440',E='#4b2c20',b=Math.sin(T*2.6)*1.6,sy=-182+b,cx=Math.sin(T*2)*3,cy=-232+b,le=70;
 for(const s of[-1,1]){tubi(s,22,26,le,21,'#2f3a52');f(tubo(s*26,-34,s*26,-20,s*26,-9,16,14),'#d8202f',.8);raya(`M${s*26-14} -26h28`,'#ffc928',5);zapato(s*27,0,s,34,12,'#d8202f')}
 const to=D(`M-24 ${sy-5}Q-58 ${sy} -58 ${sy+26}Q-74 ${-le-22} -56 ${-le+10}Q0 ${-le+24} 56 ${-le+10}Q74 ${-le-22} 58 ${sy+26}Q58 ${sy} 24 ${sy-5}Z`);f(to,N,1.4);dentro(to,()=>{X.fillStyle=P;X.fill(D(`M-19 ${sy-12}H19L1 ${sy+44}Z`));raya(`M1 ${sy+44}V${-le+20}`,'#161028',2.4)});for(const s of[-1,1])f(D(`M${s*14} ${sy-12}L${s*32} ${sy-4}L${s*22} ${sy+18}L${s*5} ${sy+24}Z`),'#3a3156',.5);raya(`M-12 ${sy+5}Q0 ${sy+26} 13 ${sy+5}`,'#ffc928',2.8);
 raya(`M-52 ${sy+10}Q-20 ${-le-10} 58 ${-le+2}`,'#8f1f2c',12);raya(`M-52 ${sy+10}Q-20 ${-le-10} 58 ${-le+2}`,'#e0b04c',7);
 // melena con volumen
 f(D(`M${cx-36} ${cy+20}Q${cx-54} ${cy+4} ${cx-46} ${cy-14}Q${cx-56} ${cy-34} ${cx-36} ${cy-44}Q${cx-26} ${cy-62} ${cx-4} ${cy-56}Q${cx+22} ${cy-66} ${cx+36} ${cy-44}Q${cx+55} ${cy-34} ${cx+46} ${cy-12}Q${cx+54} ${cy+6} ${cx+36} ${cy+20}Z`),E,1.2);cab(cx,cy,37,45,.86,P,1.3);
 f(D(`M${cx-38} ${cy-6}Q${cx-42} ${cy-44} ${cx-8} ${cy-47}Q${cx+40} ${cy-50} ${cx+38} ${cy-6}Q${cx+32} ${cy-20} ${cx+24} ${cy-24}Q${cx+14} ${cy-17} ${cx+4} ${cy-25}Q${cx-8} ${cy-15} ${cx-19} ${cy-24}Q${cx-32} ${cy-18} ${cx-38} ${cy-6}Z`),E,.9);
 for(const s of[-1,1]){ojo(cx+s*14,cy-3,7.6,'#4d5b3a');raya(`M${cx+s*14-7} ${cy+7}q7 4 14 0`,'#9a5f42',2);raya(`M${cx+s*5} ${cy-13}L${cx+s*24} ${cy-18}`,E,4.6)}
 f(D(`M${cx-19} ${cy+20}Q${cx} ${cy+11} ${cx+19} ${cy+20}Q${cx+22} ${cy+44} ${cx} ${cy+50}Q${cx-22} ${cy+44} ${cx-19} ${cy+20}Z`),'#8d8580',.8);boca(cx,cy+25,11);nariz(cx,cy+6,11,19,'#e8ae88');
 X.save();X.translate(cx+5,cy-48);X.rotate(.16);f(D('M-31 4C-30-32 30-32 31 4Z'),'#d8202f',.9);f(D('M-4-27h8l3 28h-14Z'),'#ff5a4c',.3);f(D('M-43 7Q0-8 43 7Q0 13-43 7Z'),'#b31826',.5);f(D('M-9-17h18v11l-9 7l-9-7Z'),'#ffc928',.4);X.restore();
 br(-52,sy+16,-92,-116,-60,-92,15,11,N,1.1,.6,'puno',P);const q=Math.sin(T*5)*5;br(52,sy+16,100,sy+44,88+q,sy-26,15,11,N,1.15,-1.4,'dedo',P)}

// ---------- El Cabezón, guiño a Ruggeri en el panel
function cabezon(){const P='#dda37e',C='#d5d7de',b=Math.sin(T*3)*1.5,cx=Math.sin(T*2.4)*4,cy=-190+b,sy=-112;
 const to=D(`M-26 ${sy-6}Q-66 ${sy} -66 ${sy+30}V-40H66V${sy+30}Q66 ${sy} 26 ${sy-6}Z`);f(to,'#4a4f63',1.3);dentro(to,()=>{X.fillStyle='#cfe3f6';X.fill(D(`M-24 ${sy-12}H24L3 -40H-3Z`));X.fillStyle=P;X.fill(D(`M-14 ${sy-12}H14L0 ${sy+20}Z`))});
 for(const s of[-1,1])f(el(cx+s*58,cy+6,9,15),P,.7);cab(cx,cy,56,70,.94,P,1.8);f(D(`M${cx-58} ${cy-8}Q${cx-64} ${cy-78} ${cx-14} ${cy-82}Q${cx+62} ${cy-88} ${cx+58} ${cy-8}Q${cx+52} ${cy-38} ${cx+36} ${cy-46}Q${cx+2} ${cy-38} ${cx-24} ${cy-52}Q${cx-50} ${cy-42} ${cx-58} ${cy-8}Z`),C,1.2);raya(`M${cx-30} ${cy-60}Q${cx} ${cy-74} ${cx+34} ${cy-62}`,'#fff',3);
 for(const s of[-1,1]){ojo(cx+s*21,cy-8,9.6);raya(`M${cx+s*6} ${cy-20}Q${cx+s*18} ${cy-31} ${cx+s*38} ${cy-24}`,'#77757d',6.4);raya(`M${cx+s*24} ${cy+22}q${s*11} 8 ${s*7} 24`,'#a5684a',2.4)}raya(`M${cx-15} ${cy-36}q15-5 30 0`,'#b57a58',2.2);boca(cx,cy+36,22);nariz(cx,cy+6,17,34,'#e9b08c');
 const q=Math.sin(T*8)*5;br(56,sy+22,116,sy+34,100,sy-34+q,17,12,'#4a4f63',1.3,-1.5,'dedo',P);br(-56,sy+22,-108,-70,-76,-50,17,12,'#4a4f63',1.2,.2,'abre',P);
 f(D('M-104 0L-112-46H112L104 0Z'),'#a8202f',1);f(D('M-120-56H120V-42H-120Z'),'#f3f0ea',.6);X.fillStyle='#fff';X.font='20px Anton,Impact,sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillText('TODOS OPINAN',0,-20);raya('M40-56L52-88','#1b1c2b',5);f(el(53,-92,8,10),'#1b1c2b',.4);f(D('M-58-76h20v21h-20Z'),'#ffc928',.5)}

// ---------- El central del ascenso: cuerpo de heladera, cabeza de aceituna
function tractor(){const P='#c58a62',A='#6b3420',Q=Math.sin(T*1.6),b=Q*1.4,sy=-200+b,cx=Q*1.5,cy=-226+b,le=62;
 for(const s of[-1,1]){f(tubo(s*34,-le,s*38,-30,s*36,-10,19,13),P,.8);f(tubo(s*37,s<0?-40:-20,s*37,-16,s*36,-9,15,13),'#f3efe6',.6);f(tubo(s*32,-le-12,s*35,-le+4,s*37,-le+12,30,26),'#2b2a33',.9);zapato(s*38,0,s,38,13,'#15141c')}
 const to=D(`M-20 ${sy}Q-90 ${sy-12} -94 ${sy+34}Q-92 -120 -68 ${-le-2}Q0 ${-le+14} 68 ${-le-2}Q92 -120 94 ${sy+34}Q90 ${sy-12} 20 ${sy}Z`);f(to,'#f3efe6',1.8);dentro(to,()=>{X.fillStyle=A;for(let i=-2;i<3;i++)X.fillRect(i*42-11,-230,22,190);X.fillStyle='#101a4452';X.fill(D(`M-100 -230H-58Q-84 -130 -44 -40H-100Z`));X.fillStyle='#7a5a3a88';X.fill(el(38,-88,20,9,.3))});
 f(tubo(0,sy+6,0,sy-2,cx,cy+14,27,20),P,.8);for(const s of[-1,1])f(el(cx+s*22,cy+3,6,7),P,.5);cab(cx,cy,22,29,1,P,1.1);X.save();X.clip(D(`M${cx-24} ${cy+7}H${cx+24}V${cy+34}H${cx-24}Z`));X.globalAlpha=.35;cab(cx,cy,22,29,1,'#33211c',0);X.restore();
 f(D(`M${cx-20} ${cy-18}Q${cx} ${cy-42} ${cx+20} ${cy-18}Z`),'#241a18',.6);f(D(`M${cx-23} ${cy-22}Q${cx} ${cy-29} ${cx+23} ${cy-20}V${cy-10}Q${cx} ${cy-18} ${cx-23} ${cy-12}Z`),'#fbf7ef',.6);X.fillStyle='#d8202f';X.fill(el(cx+9,cy-19,5,3.6));
 for(const s of[-1,1]){ojo(cx+s*8,cy-3,4.6);raya(`M${cx+s*2} ${cy-8}L${cx+s*15} ${cy-10}`,'#241a18',4)}boca(cx,cy+13,9);X.fillStyle='#4a0d1a';X.fillRect(cx+1,cy+11,4,5);X.save();X.translate(cx,cy+3);X.rotate(.18);nariz(0,0,8,13,'#d89a74');X.restore();
 br(-78,sy+26,-138,-122,-74,-94,27,17,P,1.45,.35,'puno',P);const q=Math.sin(T*2)*4;raya(`M104 ${-60+q}L122 ${-140+q}`,'#9aa1b3',10);f(D(`M108 ${-138+q}Q104 ${-164+q} 120 ${-168+q}L124 ${-152+q}L134 ${-150+q}L140 ${-164+q}Q148 ${-146+q} 132 ${-134+q}Z`),'#9aa1b3',.6);br(78,sy+26,140,-132,106,-82+q,27,17,P,1.45,-1.2,'puno',P,-1);for(const s of[-1,1])f(tubo(s*76,sy+22,s*92,sy+34,s*102,sy+52,29,27),A,.9)}

// ---------- Norma, la del buffet
function norma(){const P='#d9a07a',V='#d9487a',b=Math.sin(T*2.4)*1.4,sy=-146+b,cx=Math.sin(T*1.5)*3,cy=-184+b,R='#b3452a';
 for(const s of[-1,1]){f(tubo(s*17,-46,s*18,-24,s*18,-8,11,8),P,.7);zapato(s*20,0,s,26,10,'#fff')}
 const to=D(`M-18 ${sy-2}Q-48 ${sy+2} -46 ${sy+24}Q-62 -80 -60 -34Q0 -20 60 -34Q62 -80 46 ${sy+24}Q48 ${sy+2} 18 ${sy-2}Z`);f(to,V,1.3);dentro(to,()=>{X.fillStyle='#ffd3e1';for(let i=0;i<16;i++)X.fill(el(-52+(i%5)*26+(i%2)*9,sy+16+(i/5|0)*30,4))});f(D(`M-26 ${sy+34}H26L38 -36Q0 -24 -38 -36Z`),'#fdf6e6',.8);raya(`M-24 ${sy+36}L-15 ${sy+2}M24 ${sy+36}L15 ${sy+2}`,'#fdf6e6',5);f(D('M-20-78h40v24h-40Z'),'#ece2cb',.4);X.fillStyle='#d8202f';X.font='13px Anton,Impact,sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillText('BUFFET',0,-65);
 f(tubo(0,sy+2,0,sy-4,cx,cy+22,13,13),P,.7);f(D(`M${cx-34} ${cy+14}Q${cx-52} ${cy-6} ${cx-40} ${cy-26}Q${cx-44} ${cy-62} ${cx-12} ${cy-66}Q${cx+30} ${cy-78} ${cx+38} ${cy-36}Q${cx+54} ${cy-10} ${cx+34} ${cy+14}Z`),R,1.3);cab(cx,cy,29,36,.84,P,1.1);f(D(`M${cx-30} ${cy-8}Q${cx-30} ${cy-42} ${cx+4} ${cy-42}Q${cx+32} ${cy-40} ${cx+30} ${cy-8}Q${cx+18} ${cy-28} ${cx-6} ${cy-24}Q${cx-22} ${cy-20} ${cx-30} ${cy-8}Z`),R,.8);raya(`M${cx-18} ${cy-52}Q${cx} ${cy-64} ${cx+20} ${cy-52}`,'#dd7350',3);
 for(const s of[-1,1]){ojo(cx+s*11,cy-3,6.8);raya(`M${cx+s*17} ${cy-6}l${s*5} -4`,'#2a1512',2.4);raya(`M${cx+s*4} ${cy-15}Q${cx+s*12} ${cy-22} ${cx+s*20} ${cy-14}`,'#7a2f1e',3);f(el(cx+s*29,cy+13,4.4),'#ffc928',.3);cachete(cx+s*17,cy+9,6,4)}boca(cx,cy+18,9,'#c81f3c');nariz(cx,cy+4,6,12,'#e8b08c');
 br(-42,sy+16,-78,-92,-50,-62,11,8,V,1,.4,'puno',P);const q=Math.sin(T*2.4+.4)*2;br(42,sy+16,82,-110,70,sy+6+q,11,8,V,1,-1.5,'abre',P);f(D(`M34 ${sy-14+q}H122L114 ${sy-5+q}H42Z`),'#aeb4c4',.5);for(const x of[54,80,104]){f(tubo(x-10,sy-18+q,x,sy-21+q,x+10,sy-18+q,6,6),'#e0a552',.5);raya(`M${x-13} ${sy-23+q}q13-5 26 0`,'#a83c22',5)}
 for(let i=0;i<2;i++){const u=(T*.4+i/2)%1;X.globalAlpha=(1-u)*.5;raya(`M${68+i*22} ${sy-32-u*26+q}q5-6 0-12q-5-6 0-12`,'#fff',2.6);X.globalAlpha=1}}

// ---------- El árbitro: consulta todo por teléfono
function arbitro(){const P='#e0b08e',N='#1c1b26',b=Math.sin(T*5)*.8,sy=-206+b,cx=3+Math.sin(T*3)*1.5,cy=-262+b,le=112;
 for(const s of[-1,1]){f(tubo(s*12,-le,s*15,-60,s*14,-8,8,6),P,.6);f(tubo(s*14,-46,s*14,-24,s*14,-9,7.6,7),N,.5);f(tubo(s*11,-le-2,s*13,-le+12,s*14,-le+24,15,14),N,.7);zapato(s*16,0,s,28,9,N)}
 const to=D(`M-12 ${sy-4}Q-32 ${sy} -32 ${sy+16}L-25 ${-le+4}Q0 ${-le+12} 25 ${-le+4}L32 ${sy+16}Q32 ${sy} 12 ${sy-4}Z`);f(to,'#f2dc3a',1);dentro(to,()=>{X.fillStyle=N;X.fillRect(-40,sy-10,80,18);X.fillRect(-20,sy+26,15,18)});X.fillStyle='#d8202f';X.fillRect(-17,sy+20,8,12);
 f(tubo(0,sy,1,sy-14,cx,cy+22,9,9),P,.7);for(const s of[-1,1])f(el(cx+s*20,cy+2,6,9),P,.5);cab(cx,cy,19,34,.7,P,1);f(D(`M${cx-20} ${cy-8}Q${cx-20} ${cy-38} ${cx} ${cy-38}Q${cx+20} ${cy-38} ${cx+20} ${cy-8}Q${cx+12} ${cy-26} ${cx-8} ${cy-26}Z`),'#3a2a22',.7);raya(`M${cx-12} ${cy-28}q12-8 24-2`,'#6d5244',2);
 for(const s of[-1,1]){ojo(cx+s*8,cy-4,6.6);raya(`M${cx+s*3} ${cy-17}Q${cx+s*9} ${cy-20} ${cx+s*15} ${cy-13}`,'#3a2a22',2.8)}nariz(cx,cy+5,5.4,15,'#eec0a0');f(D(`M${cx-6} ${cy+21}h15v7h-8q-4 6 -8 0Z`),'#ffc928',.4);
 for(let i=0;i<3;i++){const u=(T*.7+i*.33)%1;X.globalAlpha=1-u;f(D(`M${cx-24-u*9} ${cy-18+u*24+i*4}q4 6 0 9q-5-2 0-9Z`),'#bfe9ff',.2);X.globalAlpha=1}
 br(-28,sy+13,-66,-150,-24,-134,9,7,N,.9,.3,'puno',P);br(28,sy+13,72,sy+20,cx+30,cy+14,9,7,N,.95,-1.9,'puno',P,-1);f(pon(D('M-6-15h12v30h-12Z'),cx+27,cy+4,.12,1),'#10131f',.4)}

// ---------- El perro que entra a la cancha
function perro(){const C='#c98d4a',q=Math.sin(T*9)*.5,b=Math.abs(Math.sin(T*4))*2;f(tubo(44,-54,66,-72,72+q*10,-92+q*8,7,4),C,.6);for(const x of[-26,-12,24,38])f(tubo(x,-34,x+1,-18,x,-4,8,6),x%4?'#a8713a':C,.5);f(tubo(-26,-50-b,6,-58-b,38,-48-b,21,19),C,1.2);X.fillStyle='#fdf6e6';X.fill(el(6,-36-b,22,7));
 f(tubo(-32,-58-b,-42,-72-b,-46,-80-b,14,14),C,.8);f(el(-50,-88-b,24,21),C,1);f(D(`M-34 ${-104-b}q18 0 14 26q-10 4-17-8Z`),'#7d4f28',.6);f(D(`M-64 ${-104-b}q-14-6-15 12q6 8 13 0Z`),'#7d4f28',.5);f(tubo(-60,-82-b,-70,-80-b,-78,-79-b,12,9),'#fdf6e6',.6);f(el(-86,-84-b,5.6,4.6),'#1b1216',.3);ojo(-56,-94-b,5);raya(`M-62 ${-102-b}l10-2`,'#7d4f28',2.6);f(D(`M-74 ${-70-b}q8 3 12 0v13q-6 6-12 0Z`),'#e76a7a',.4);raya(`M-36 ${-68-b}q-8 7-18 4`,'#d8202f',5);const r=T*2;f(el(-104,-16,16),'#fff',.8);for(let i=0;i<4;i++)X.fill(el(-104,-16,1));X.fillStyle='#1b1c2b';for(let i=0;i<4;i++){const a=r+i*Math.PI/2;X.fill(el(-104+Math.cos(a)*10,-16+Math.sin(a)*10,3.6))}X.fill(el(-104,-16,4.4))}

// ---------- Los cuadros del bar: homenajes
function retrato(x,y,a,n,P,cam,pelo,extra){X.save();X.translate(x,y);X.rotate(a);f(D('M-50-62h100v124h-100Z'),'#c99434',.9);X.fillStyle='#efdcae';X.fillRect(-41,-53,82,88);dentro(D('M-41-53h82v88h-82Z'),()=>{cam();f(tubo(0,24,0,16,0,8,9,9),P,.5);pelo(0);cab(0,-6,18,23,.78,P,.9);for(const s of[-1,1]){X.fillStyle='#fffaf0';X.fill(el(s*7,-8,4,3.4));X.fillStyle='#2a1512';X.fill(el(s*7,-8,2.2));raya(`M${s*3} -14L${s*12} -15`,'#1d1412',2.6)}nariz(0,-2,4,9,P);raya('M-6 8Q0 12 7 7','#6b2a22',2.2);pelo(1);extra&&extra()});X.fillStyle='#4a2f10';X.font='17px Anton,Impact,sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillText(n,0,49);X.restore()}
function cuadros(){const cam=(c,r)=>()=>{f(D('M-38 40Q-36 20-12 18H12Q36 20 38 40Z'),c,.6);if(r){X.fillStyle=r;for(const x of[-26,-5,16])X.fillRect(x,18,10,24)}},rulo=(c,L)=>v=>{X.fillStyle=c;if(!v)L.forEach(q=>f(el(...q),c,.3));else[[-13,-22,8],[-3,-26,9],[9,-24,9],[16,-17,6]].forEach(q=>f(el(...q),c,.3))};
 retrato(-56,-206,-.04,'EL DIEGO','#c98a60',cam('#8cc8ec','#fff'),rulo('#1d1412',[[-20,-14,11],[20,-14,11],[0,-28,15],[-19,0,8],[19,0,8]]),()=>{const g=T%5;if(g<.5){X.fillStyle='#c98a60';X.fill(el(7,-8,5,4.6));raya('M3 -8Q7 -5 11 -8','#2a1512',2.2)}});
 retrato(58,-210,.05,'EL TRINCHE','#d6a27c',cam('#3d5ca8'),rulo('#1b1719',[[-20,-12,12],[20,-12,12],[0,-28,16],[-22,6,11],[22,6,11],[-20,20,9],[20,20,9]]));
 retrato(-58,-70,.05,'GARRAFA','#d9a07a',cam('#fff','#1c8a4a'),()=>{},()=>{raya('M-6 15Q0 18 6 15','#4b342a',4)});
 retrato(56,-72,-.05,'EL TULA','#c58a62',cam('#fff','#8cc8ec'),v=>{if(v){f(D('M-20-15Q-18-36 0-36Q18-36 20-15Z'),'#17418f',.6);f(D('M-24-14Q0-22 24-14Q0-8-24-14Z'),'#17418f',.4);raya('M-8 5Q0 1 8 5','#e3e3e6',4)}},()=>{f(el(24,30,15),'#f3efe6',.6);X.strokeStyle='#17418f';X.lineWidth=4;X.stroke(el(24,30,15))})}


// ---------- escenas (dentro del módulo de personajes)
GES.calla={ce:0,an:0,oj:1,pu:1,bo:.03,cu:.4};
let AM='#ffd21f',AZ='#1d4a9e',KT,CI,CN='';const TT=Math.PI*2,an_='Anton,Impact,sans-serif';
const R=(c,x,y,w,h,r=0)=>{X.fillStyle=c;if(r){X.beginPath();X.roundRect(x,y,w,h,r);X.fill()}else X.fillRect(x,y,w,h)};
const pol=(c,...p)=>{X.fillStyle=c;X.beginPath();for(let i=0;i<p.length;i+=2)X.lineTo(p[i],p[i+1]);X.closePath();X.fill()};
const txt=(s,x,y,z,c,al='center',fo=an_)=>{X.font=`${z}px ${fo}`;X.fillStyle=c;X.textAlign=al;X.textBaseline='middle';X.fillText(s,x,y)};
const en=(x,y,e,g,a=0)=>{X.save();X.translate(x,y);X.rotate(a);X.scale(e,e);g();X.restore()};
const SOM={elvar:104,pulga:54,brujita:52,bombero:74,cabezon:0,perro:62,arbitro:46,norma:64,canchero:0};
function actor(id,x,y,e,t,g){en(x,y,e,()=>{gn=g;G=GES[g];k=1;T=t;const a=SOM[id]??86;if(a)pie(-6,2,a);EL[id][2]()})}
const lona=(w,h,g)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const a=X;X=c.getContext('2d');g(X);X=a;return c};
// ---------- el buffet
let fBuf,fMos;
function pintaBuffet(){
 fBuf=lona(1440,900,()=>{
  R('#e9c98f',0,0,1440,470);for(let i=0;i<18;i++)R('#dfbb7d',i*84,0,42,470);R(AZ,0,372,1440,26);R(AM,0,398,1440,12);
  R('#f3ead6',0,410,1440,220);X.strokeStyle='#cdbf9f';X.lineWidth=2;X.beginPath();for(let x=0;x<=1440;x+=44){X.moveTo(x,410);X.lineTo(x,630)}for(let y=454;y<630;y+=44){X.moveTo(0,y);X.lineTo(1440,y)}X.stroke();for(const[x,y]of[[132,498],[484,542],[1232,454],[1364,586]])R('#c9d9e6',x+1,y+1,42,42);
  // piso en damero
  for(let j=0;j<7;j++){const y=q=>630+270*(q/7)**1.45,a=y(j),b=y(j+1),e=v=>.62+(v-630)/270*.9;for(let i=-12;i<12;i++)pol((i+j)%2?'#b5553a':'#ecd9b4',720+i*110*e(a),a,720+(i+1)*110*e(a),a,720+(i+1)*110*e(b),b,720+i*110*e(b),b)}
  R('#7a4a2c',0,618,1440,14);
  // ventana a la cancha
  R('#6b3f26',44,104,412,274,6);R('#f7b56b',58,118,384,246);R('#f9d08c',58,190,384,60);X.fillStyle='#fff2c0';X.beginPath();X.arc(330,196,30,0,7);X.fill();
  for(let i=0;i<9;i++){const h=20+(i*37%5)*9;R(i%2?'#b9705a':'#a35d58',58+i*43,250-h,42,h)}R(AZ,58,250,384,34);R(AM,58,260,384,12);{X.save();X.beginPath();X.rect(262,250,176,34);X.clip();txt(CN,352,267,17,AZ);X.restore()};R('#4c9a4d',58,284,384,80);R('#5dad57',58,302,384,18);R('#5dad57',58,340,384,24);
  X.strokeStyle='#fff';X.lineWidth=5;X.strokeRect(150,262,120,52);X.strokeStyle='#ffffff70';X.lineWidth=1;X.beginPath();for(let x=-60;x<460;x+=15){X.moveTo(58+x,364);X.lineTo(58+x+90,284);X.moveTo(58+x+90,364);X.lineTo(58+x,284)}X.save();const v=new Path2D();v.rect(58,284,384,80);X.clip(v);X.stroke();X.restore();
  R('#6b3f26',244,118,11,246);R('#6b3f26',58,236,384,9);R('#8b5836',34,374,432,18,4);
  // pizarrón
  R('#6b3f26',520,72,392,226,6);R('#23352f',534,86,364,198);txt('BUFFET DE NORMA',716,112,26,AM);[['Chori','1 vale'],['Chori completo','2 vales'],['Chori sin chori','pan'],['Fiado','mañana']].forEach(([a,b],i)=>{const y=150+i*34;txt(a,556,y,23,'#fdf6e6','left');txt(b,876,y,23,'#ffd98a','right');X.strokeStyle='#fdf6e655';X.lineWidth=2;X.setLineDash([2,6]);X.beginPath();X.moveTo(560+X.measureText(a).width+14,y+7);X.lineTo(790,y+7);X.stroke();X.setLineDash([])});
  // estante con copas y heladera
  R('#7a4a2c',944,302,220,12);for(const[x,s,c]of[[982,1.5,'#ffc928'],[1040,2,'#c9cede'],[1106,1.35,'#e0915a']])en(x,302-17*s,s,()=>copita(0,0,1,c));
  R('#0a103340',1212,214,186,426,10);R('#c4313f',1200,204,186,430,12);R('#e04a55',1200,204,186,54,12);txt('BIEN FRÍA',1293,232,26,'#fff');R('#dff1f6',1216,268,154,330,6);for(let j=0;j<4;j++){R('#8fa9b8',1216,344+j*80,154,6);for(let i=0;i<6;i++)if((i*7+j*3)%8){const c=['#d8202f','#2f7d52','#ffc928'][(i+j)%3];R(c,1223+i*24,304+j*80,17,40,4);R(c,1228+i*24,290+j*80,7,16,2)}}pol('#ffffff55',1230,268,1280,268,1226,598,1216,598,1216,330);R('#fff',1382,360,7,90,3);
  // banderines
  for(let i=0;i<24;i++){const x=i*62,y=24+Math.sin((x%496)/496*Math.PI)*30,y2=24+Math.sin(((x+62)%496||496)/496*Math.PI)*30;pol(i%2?AZ:AM,x+4,y,x+54,y2,x+29,(y+y2)/2+44)}
  X.globalCompositeOperation='screen';pol('#ffb05c2e',58,118,442,118,860,900,300,900);X.globalCompositeOperation='source-over';
  const d=X.createRadialGradient(720,430,330,720,430,900);d.addColorStop(0,'#1a0f2a00');d.addColorStop(1,'#1a0f2a90');X.fillStyle=d;X.fillRect(0,0,1440,900)});
 fMos=lona(1440,900,()=>{R('#0a103355',500,800,560,22,10);R('#8b5232',506,622,540,186);for(let i=0;i<9;i++)R(i%2?AZ:AM,518+i*58,646,52,140,3);R('#101a4438',506,622,120,186);R('#b9764a',484,596,584,34,8);R('#d6945e',484,596,584,10,5);
  // sobre el mostrador
  R('#f3ead6',520,540,96,58,5);R('#d8202f',520,532,96,26,5);txt('RIFA',568,546,18,'#fff');txt('1.º premio:',568,569,14,'#141b40');txt('otra rifa',568,586,14,'#141b40');
  
  // la media de la discordia
  en(962,598,1.3,()=>{f(D('M-34-6Q-38-30-18-32L12-30Q30-46 26-74L50-76Q56-40 36-18Q26-2 6 0L-22 0Q-32 0-34-6Z'),AM,.8);raya('M30 -62L51 -64M28 -50L50 -51',AZ,5);X.fillStyle='#2a1512';X.fill(el(-22,-14,8,7))})})}
function buffet(t,h,con){X.drawImage(fBuf,0,0);en(1130,470,1,()=>{},0);actor('norma',745,800,1.86,t,h('norma'));
 X.globalAlpha=.5;for(let i=0;i<5;i++){const u=(t*.16+i/5)%1;X.fillStyle='#fff4df';X.globalAlpha=(1-u)*.34;X.fill(el(392+Math.sin(u*6+i)*16+u*26,352-u*210,12+u*34,9+u*24))}X.globalAlpha=1;
 X.drawImage(fMos,0,0);
 // la baldosa del hincha
 pol('#0a103350',152,868,390,868,404,884,146,884);pol('#2f8f8a',160,846,382,846,398,874,144,874);pol('#57b8ac',182,850,360,850,372,869,170,869);
 for(const[i,x,y,e]of con||[['hincha',270,862,1.62],['bombero',1190,868,1.86]])actor(i,x,y,e,t+x*.01,h(i));actor('perro',620,884,1.12,t,'calla')}
// ---------- dibujos de las decisiones
const media=(roto)=>{f(D('M-70 34Q-86 8 -58-10L22-26Q48-44 46-118L108-122Q118-40 82 6Q62 34 24 38L-46 44Q-64 46-70 34Z'),AM,1.5);raya('M50-96L107-100M50-72L104-76',AZ,13);if(roto){f(el(-60,14,24,20),'#8a3a1c',.3);for(const[x,y,r]of[[-70,2,9],[-80,14,8.5],[-76,27,7.5]])f(el(x,y,r+3,r),'#dda074',.6);f(el(-56,16,15,13),'#dda074',.7)}};
const CARTA={
 usar:t=>{R('#b98a1e',0,0,560,300);X.fillStyle='#d9a932';X.beginPath();X.arc(280,170,150,0,7);X.fill();en(290,206,1.7,()=>media(1),-.08);for(let i=0;i<4;i++){const u=(t*.35+i/4)%1;X.globalAlpha=Math.sin(u*Math.PI);raya(`M${130+i*42} ${150-u*90}q14-16 0-32q-14-16 0-32`,'#5f8a2f',7)}X.globalAlpha=1;for(let i=0;i<3;i++){const x=170+i*90+Math.sin(t*3+i*2)*34,y=70+Math.cos(t*4+i)*26;X.fillStyle='#ffffffaa';X.fill(el(x-5,y-5,6,3,.6));X.fill(el(x+5,y-5,6,3,-.6));X.fillStyle='#1b1216';X.fill(el(x,y,5,4))}},
 lavar:t=>{R('#5fb0e4',0,0,560,300);R('#7cc3ee',0,0,560,120);X.fillStyle='#fff';for(const[x,y]of[[90,70],[450,100]]){X.fill(el(x,y,46,18));X.fill(el(x+20,y-14,28,18))}raya('M-10 54Q280 84 570 54','#fff',5);const q=Math.sin(t*1.7)*.07;en(300,66,1.42,()=>{X.translate(-76,122);media(0);f(D('M54-134h12v30h-12ZM90-136h12v30h-12Z'),'#d8202f',.4)},q);for(const[x,c]of[[70,'#fdf6e6'],[420,AZ]])en(x,64,1,()=>{f(D('M0 0H92L84 90H8Z'),c,1);f(D('M10-10h10v24h-10ZM70-10h10v24h-10Z'),'#d8202f',.4)},-q);for(let i=0;i<7;i++){const u=(t*.22+i/7)%1;X.strokeStyle='#ffffffcc';X.lineWidth=3;X.stroke(el(60+i*76+Math.sin(u*7+i)*14,310-u*260,9+i%3*5))}},
 saludar:t=>{R('#141b4a',0,0,560,300);for(let i=0;i<7;i++){R('#232c68',i*84,60+(i*53%4)*18,80,240);for(let j=0;j<4;j++)R((i+j)%3?'#38427f':'#ffd98a',i*84+14+j%2*34,92+(i*53%4)*18+(j>1)*36,18,20)}gentio(t,196,9,.62,KT,0,560);gentio(t+3,244,7,.8,KT,0,560);for(const[x,s]of[[110,1],[420,-1]]){const w=Math.sin(t*3+x)*10;raya(`M${x} 250L${x+s*18} 60`,'#d9cdb4',6);pol(AZ,x+s*18,62,x+s*148,62+w,x+s*142,96+w,x+s*15,92);pol(AM,x+s*15,92,x+s*142,96+w,x+s*138,128-w,x+s*12,124)}},
 dormir:t=>{R('#2b3568',0,0,560,300);R('#ffd98a',356,34,150,120,5);R('#141b4a',364,42,134,104);X.save();X.beginPath();X.rect(364,42,134,104);X.clip();for(let i=0;i<5;i++)persona([0,11,3,6,1][i],378+i*27,192,.4,t,KT,'fiesta');X.restore();R('#8b5836',428,42,6,104);R('#7a4a2c',40,120,26,170,8);R('#fdf6e6',60,214,440,50,12);R('#7a4a2c',490,170,22,120,8);const b=Math.sin(t*2)*4;pol('#c4313f',170,262,176,190-b,260,158-b,380,170-b,486,206,492,268);X.fillStyle='#dda074';X.beginPath();X.arc(142,200,32,0,7);X.fill();en(140,186,1,()=>f(D('M-62-20Q0-44 58-18Q66 6 54 22Q0 10-56 24Q-68 4-62-20Z'),'#fffaf0',1.2),-.1);for(let i=0;i<3;i++){const u=(t*.4+i/3)%1;X.globalAlpha=Math.sin(u*Math.PI);txt('Z',200+u*70,140-u*100,24+u*26,'#fdf6e6')}X.globalAlpha=1}};
const carta=(c,id,t)=>{X=c;X.setTransform(1.4,0,0,1.4,-112,0);CARTA[id](t)};
let fDec;
function decision(t,id,h){fDec=fDec||lona(1440,900,g=>{g.filter='blur(7px)';g.drawImage(fBuf,-10,-10,1460,920);g.filter='none';R('#10163ac4',0,0,1440,900)});X.drawImage(fDec,0,0);
 if(id=='media'){X.fillStyle='#ffc92822';X.beginPath();X.arc(236,560,230,0,7);X.fill();AC.solo(X,'loco',t,236,846,1.12)}else{X.fillStyle='#ffc92822';X.beginPath();X.arc(236,560,230,0,7);X.fill();actor('hincha',236,846,1.36,t,'risa')}}
// ---------- riego de cortesía
let fSec,fMoj;
const estadio=(c,p)=>{const q=CAN.armar(c,p),m=u=>lona(1440,900,g=>{g.drawImage(q.fondo,0,0);q.grupos[u].forEach(i=>g.drawImage(i,0,0));g.drawImage(q.frente,0,0);g.drawImage(q.luz,0,0)});return[m(0),m(1)]};
function agua(t,u){const S=[[64,640,1],[392,590,-1],[752,520,1],[1400,600,-1]];for(const[x,y]of S){R('#2a3048',x-5,y-26,10,28,3);R('#d8202f',x-11,y-34,22,10,4)}if(u<=0)return;X.lineCap='round';for(const[i,[x,y,s]]of S.entries()){const g=Math.sin(t*1.6+i*1.3);for(let j=0;j<44;j++){const q=(t*.9+j/44+i*.13)%1;if(q>u*1.4)continue;const l=(170+(j%4)*46)*(j%2?1:-1)*(.7+.3*g*s),h=170+(j%3)*46,px=x+l*q,py=y-34-h*4*q*(1-q)+q*60,dx=l*.03,dy=(-h*4*(1-2*q)+60)*.03;X.strokeStyle=j%3?'#d9f3ffdd':'#8fd0f2dd';X.lineWidth=2.4+q*2.4;X.beginPath();X.moveTo(px,py);X.lineTo(px+dx,py+dy);X.stroke()}}}
function riego(t,h,paso,tp){if(!fSec){fSec=propio()[0];fMoj=estadio(CI,'barro')[0]}const on=paso>=3?clampo(paso>3?1:tp/1.2):0;X.drawImage(fSec,0,0);const mo=paso>3?1:paso==3?clampo((tp-.8)/1.6):0;if(mo){X.globalAlpha=mo;X.drawImage(fMoj,0,0);X.globalAlpha=1}
 // un sol que no deja dudas
 en(716,82,.86,()=>{X.strokeStyle='#ffd21f';X.lineWidth=9;X.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TT+t*.2;X.beginPath();X.moveTo(Math.cos(a)*66,Math.sin(a)*66);X.lineTo(Math.cos(a)*(86+i%2*12),Math.sin(a)*(86+i%2*12));X.stroke()}X.fillStyle='#ffe27a';X.beginPath();X.arc(0,0,54,0,7);X.fill()});
 agua(t,on);actor('canchero',226,836,2.1,t,h('canchero'));actor('arbitro',1262,846,1.6,t+.4,h('arbitro'));actor('bombero',940,858,1.8,t+.3,h('bombero'));actor('chiqui',560,850,1.8,t,h('chiqui'));
 if(on){X.strokeStyle='#d9f3ff88';X.lineWidth=3;for(let i=0;i<46;i++){const q=(t*1.5+i*.137)%1,x=(i*173)%1480;X.beginPath();X.moveTo(x,q*940-40);X.lineTo(x-6,q*940-8);X.stroke()}}}
// ---------- Barracas
let fBar;const RJ='#d6162a';
function sillon(x,y,e){en(x,y,e,()=>{pie(0,2,88);f(D('M-62-30Q-70-128 0-130Q70-128 62-30Z'),'#b3142a',1.4);for(const[a,b]of[[-28,-96],[0,-104],[28,-96],[-14,-74],[14,-74]]){X.fillStyle='#7d0d1d';X.fill(el(a,b,3.4))}f(D('M-58-46H58V-14H-58Z'),'#e0364a',1);for(const s of[-1,1])f(D(`M${s*84}-6V-58Q${s*84}-76 ${s*68}-76Q${s*50}-76 ${s*50}-58V-6Z`),'#c21c33',1);for(const s of[-1,1])f(D(`M${s*74-6}-8h12v10h-12Z`),'#d9a441',.4)})}
function pintaBarracas(){const[a,b]=estadio(3,'buena');fBar=[a,b].map(q=>lona(1440,900,g=>{g.drawImage(q,0,0);
  // cartel
  for(const x of[330,1096]){R('#3a3550',x,150,16,190);R('#5b5478',x+10,150,6,190)}R('#0a103355',302,52,850,150,14);R('#8f1f2c',294,42,850,150,14);R('#fdf6e6',306,54,826,126,8);txt('ESTADIO EL CHIQUI',719,121,92,RJ);
  // alfombra
  pol('#7d0d1d',868,420,1010,420,1010,900,560,900);pol('#d6162a',880,420,998,420,984,900,592,900);pol('#ec4354',890,420,908,420,650,900,616,900);X.strokeStyle='#ffc928';X.lineWidth=5;X.beginPath();X.moveTo(878,420);X.lineTo(586,900);X.moveTo(1000,420);X.lineTo(988,900);X.stroke();
  // banco local
  sillon(1070,622,1.05);sillon(1236,622,1.05);en(1152,560,1,()=>{R('#d9a441',-3,-120,6,180);pol('#ffe9a8',-32,-108,32,-108,20,-154,-20,-154)});
  // banco visitante
  pol('#6b4a2e',22,694,212,694,212,701,22,701);en(116,692,1.35,()=>{f(D('M-56-52H56V0H-56Z'),'#c9843c',1);R('#8b5423',-56,-36,112,6);R('#8b5423',-56,-18,112,6);txt('GASEOSA',0,-44,12,'#fdf6e6')});en(116,560,1,()=>{R('#caa36c',-72,-26,144,50);R('#a37f4b',-72,-26,144,6);txt('VISITANTE',0,3,26,'#141b40')},-.05);R('#8b5836',112,582,8,40);
  // termómetro
  en(1396,300,1,()=>{R('#fdf6e6',-26,-78,52,180,12);R('#d7dbe6',-7,-62,14,120,7);R(RJ,-5,-56,10,120,5);X.fillStyle=RJ;X.beginPath();X.arc(0,66,15,0,7);X.fill();txt('38°',0,92,17,'#141b40')});
 }))}
function bufanda(x,y,e){en(x,y,e,()=>{for(const s of[-1,1]){const c=s*31+Math.sin(T*1.3+s)*2;const p=D(`M${c-27}-110Q${c}-98 ${c+27}-110L${c+29}-96Q${c}-82 ${c-29}-96Z`);f(p,RJ,.5);dentro(p,()=>{X.fillStyle='#fff';for(let i=-2;i<3;i++)X.fillRect(c+i*13-3,-118,6,40)})}})}
function barracas(t,h,z,gano){if(!fBar)pintaBarracas();const e=mix(1,2.05,z),fx=mix(720,735,z),fy=mix(450,385,z);X.save();X.translate(720,450);X.scale(e,e);X.translate(-fx,-fy);X.drawImage(fBar[gano?0:Math.floor(t*2.4)%2],0,0);
 actor('elvar',1290,858,1.35,t,h('elvar'));bufanda(1290,858,1.35);actor('arbitro',1010,848,1.5,t+.4,h('arbitro'));actor('bombero',366,858,1.66,t+.3,h('bombero'));actor('chiqui',690,800,1.76,t,h('chiqui'));X.restore()}

// ---------- los finales (dentro del módulo de personajes)
const KB=()=>KT,KD=()=>KT,GU={},guarda=(n,g)=>GU[n]||(GU[n]=lona(1440,900,g));
const poner=c=>X.drawImage(c,0,0),cir=(c,x,y,r)=>{X.fillStyle=c;X.beginPath();X.arc(x,y,r,0,7);X.fill()};
const grad=(x0,y0,x1,y1,...c)=>{const d=X.createLinearGradient(x0,y0,x1,y1);c.forEach((q,i)=>d.addColorStop(i/(c.length-1),q));return d};
const jug=(id,t,x,y,e,m='festejo')=>AC.suelto(X,id,t,x,y,e,m);
const papeles=(t,k,n=60)=>{for(let i=0;i<n;i++){const q=((i*.317)%1+t*(.06+i%5*.012))%1,x=(i*149.7)%1440+Math.sin(t*1.4+i)*16;en(x,q*940-20,1,()=>R(i%3?i%2?k.a:k.b:'#fff',-7,-3,14,6),t*2+i)}};

const banderon=(x,y,w,h,k,t,s=1)=>{const o=Math.sin(t*2.6+x)*9;raya(`M${x} ${y+h*3.4}L${x} ${y-8}`,'#d9cdb4',7);const b=(c,a,z)=>pol(c,x,y+h*a,x+s*w*.5,y+h*a+o*.6,x+s*w,y+h*a-o,x+s*w,y+h*z-o,x+s*w*.5,y+h*z+o*.6,x,y+h*z);b(k.a,0,1);b(k.b,.33,.67)};
function camiseta(x,y,e,k){en(x,y,e,()=>{const p=D('M-20-50L-52-36L-64 2L-42 10L-38-4V52H38V-4L42 10L64 2L52-36L20-50Q0-36-20-50Z');f(p,k.a,1.2);dentro(p,()=>{X.fillStyle=k.b;if(k.p==6)X.fillRect(-40,-10,80,24);else if(k.p==1)for(let i=-3;i<4;i++)X.fillRect(i*20-5,-52,10,110);else if(k.p==4)X.fillRect(0,-52,70,110);else if(k.p==3)pol(k.b,-38,-50,-16,-50,38,40,38,52,16,52,-38,-28);else if(k.p==9)pol(k.b,-38,-50,0,12,38,-50,38,-28,0,34,-38,-28);else{X.fillRect(-70,-2,30,14);X.fillRect(40,-2,30,14);X.fillRect(-40,44,80,10)}});raya('M-20-50Q0-34 20-50',k.b,5);raya('M0-46V-66q0-8 9-8',"#c9cede",3.4)})}
const banco=(x,y,w,c='#8b5232')=>{R('#0a103340',x-8,y+54,w+16,16,8);R(c,x,y,w,18,5);R('#ffffff2a',x,y,w,5,4);for(const q of[x+24,x+w-44])R('#5b3322',q,y+18,20,46)};

// ---------- 1. afuera en la zona: el micro
function noche(ascenso){return guarda('noche'+ascenso,()=>{X.fillStyle=ascenso?grad(0,0,0,560,'#1a1f5c','#4a3b86','#b0607a'):grad(0,0,0,560,'#0b1030','#1c2450','#38426e');X.fillRect(0,0,1440,900);for(let i=0;i<60;i++)R('#ffffff88',(i*211)%1440,(i*67)%230,2.4,2.4);if(ascenso){cir('#ffe9b0',1180,120,46);cir('#4a3b8600',1180,120,1)}
  for(let i=0;i<20;i++){const w=60+i*31%50,h=70+i*53%120;R(ascenso?'#2c2a63':'#141a42',i*76-10,470-h,w,h+40);for(let j=0;j<4;j++)if((i+j*3)%4)R(ascenso?'#ffcf7a':'#56608f',i*76+4+j%2*24,484-h+(j>1)*32,12,15)}
  R('#2e3354',0,500,1440,400);R('#3a4068',0,500,1440,22);R('#262b4a',0,716,1440,184);for(let i=-1;i<8;i++)pol('#e9c84a',i*220+40,792,i*220+150,792,i*220+138,804,i*220+24,804);R('#d9cdb4',94,170,12,346);raya('M98 176Q170 140 228 172','#d9cdb4',9);R('#ffe9a8',206,170,50,14,6)})}
function micro(x,y,k,t,ids,modo){en(x,y,1,()=>{pie(0,8,520);R(k.a,-500,-330,1000,292,34);X.save();X.beginPath();X.roundRect(-500,-330,1000,292,34);X.clip();R(k.b,-500,-128,1000,40);R('#101a4438',-500,-330,60,300);R('#ffffff30',-500,-330,1000,12);X.restore();
  // ventanillas con los cinco adentro
  ids.forEach((id,i)=>{const w=-470+i*160;R('#1b2146',w-6,-300,152,146,12);X.save();X.beginPath();X.roundRect(w,-294,140,134,8);X.clip();R(modo=='festejo'?'#ffdf94':'#5a679c',w,-294,140,134);jug(id,t,w+70,{pibe:-46,tanque:-22,capitan:-16,zurdo:-16,loco:-14}[id]+(modo=='festejo'?Math.sin(t*7+i)*6:14),.98,modo);X.fillStyle='#ffffff22';pol('#ffffff24',w+96,-294,w+128,-294,w+74,-160,w+42,-160);X.restore()});
  R('#1b2146',340,-300,140,170,16);R('#9fc4dc',348,-292,124,154,10);R(k.b,300,-300,26,262);R('#1b2146',306,-294,14,250,4);R('#ffe9a8',480,-104,22,30,6);R('#aeb4c4',-506,-52,1012,16,6);
  {X.save();X.beginPath();X.rect(-440,-128,720,40);X.clip();txt(CN,-80,-107,30,k.a);X.restore()};for(const q of[-310,290]){cir('#15182a',q,-20,56);cir('#c9cede',q,-20,28);cir('#5a6478',q,-20,10)}})}
function zona(t,a){poner(noche(a));if(a){// el micro no arranca: lo empujan
  const s=Math.sin(t*3)*4;micro(730+s,700,KD(),t,['zurdo','pibe','tanque','loco','capitan'],'festejo');banderon(350+s,250,170,96,KD(),t);banderon(960+s,250,170,96,KD(),t);
  for(let i=0;i<6;i++){const u=(t*.3+i/6)%1;X.globalAlpha=Math.sin(u*PI);en(230+i*150,360-u*190,1.4,()=>{X.fillStyle='#ffd21f';X.fill(el(-6,10,8,6,-.3));raya('M1 9V-18L15-23V3','#ffd21f',4);X.fill(el(8,4,8,6,-.3))},Math.sin(t*2+i)*.2);X.globalAlpha=1}
  actor('tractor',200+s,850,1.36,t,'enojo');
  // la parrilla de Norma, al costado de la ruta
  R('#0a103350',930,856,420,20,10);R('#3a3f55',960,742,250,58,8);for(let i=0;i<7;i++)R(i%2?'#ff9a3c':'#e2502a',974+i*32,752,26,18,6);R('#1b1f33',950,732,270,12,4);for(const q of[980,1176])R('#3a3f55',q,800,14,64);for(let i=0;i<6;i++)en(985+i*40,724,1,()=>f(tubo(-15,0,0,-6,15,0,8,8),'#a83c22',.5));actor('norma',1296,872,1.62,t+.5,'habla')}
 else{micro(560,700,KB(),t,['zurdo','pibe','tanque','loco','capitan'],'parado');X.strokeStyle='#bcd3f066';X.lineWidth=3;X.beginPath();for(let i=0;i<120;i++){const q=(t*1.3+i*.137)%1,x=(i*131)%1500;X.moveTo(x,q*960-50);X.lineTo(x-9,q*960-14)}X.stroke();
  // el panel, en la tele de una vidriera
  R('#0a103366',1000,470,420,400,20);R('#6b4126',990,452,420,404,20);R('#141b40',1010,472,380,344,12);X.save();X.beginPath();X.roundRect(1010,472,380,344,12);X.clip();R('#8a2436',1010,472,380,344);cir('#a8354a',1200,640,170);actor('cabezon',1196,820,1.18,t,'enojo');R('#ffc928',1010,772,380,44);txt('MINUTO DE SILENCIO (EN VIVO)',1200,795,24,'#141b40');X.restore();R('#3a2214',1140,828,120,12,5)}}

// ---------- 2. afuera en el repechaje: la última luz
function grande(){return guarda('grande',()=>{const k=KB();X.fillStyle=grad(0,0,0,640,'#6d4530','#8b5a3d');X.fillRect(0,0,1440,900);R(k.a,0,60,1440,56);R(k.b,0,116,1440,12);for(let i=0;i<8;i++){const x=12+i*180;R('#4a2a1c',x,150,164,480,8);R('#a06a45',x+8,158,148,464,5);R('#7d4e33',x+8,158,148,56,5);R('#5b3726',x+8,214,148,8);R('#5b3726',x+8,560,148,62);camiseta(x+82,316,1.02,k);R('#f3ead6',x+52,172,60,28,4);txt(['9','11','5','10','7','1','2','6'][i],x+82,187,22,k.a);en(x+50,556,1,()=>zapato(0,0,1,30,12,'#1b1c2b'));en(x+92,556,1,()=>zapato(0,0,1,30,12,'#1b1c2b'))}
  X.fillStyle=grad(0,640,0,900,'#2f4a86','#1c2f60');X.fillRect(0,640,1440,260);R(k.b,0,640,1440,8);pol('#ffffff12',300,648,560,648,360,900,60,900);banco(60,668,360);banco(1020,668,360);for(let i=0;i<5;i++)R('#d7dbe6',i*288+84,0,120,22,8)})}
function chico(){return guarda('chico',()=>{const k=KD();R('#cfd8c6',0,0,1440,640);X.strokeStyle='#a9b5a2';X.lineWidth=2.4;X.beginPath();for(let x=0;x<1440;x+=60){X.moveTo(x,170);X.lineTo(x,640)}for(let y=170;y<640;y+=60){X.moveTo(0,y);X.lineTo(1440,y)}X.stroke();R('#e4c98c',0,0,1440,170);R(k.b,0,150,1440,20);for(const[x,y]of[[120,290],[180,290],[660,470],[1020,230],[1260,530],[360,590]]){R('#9a8a6a',x+2,y+2,56,46);pol('#b7a684',x+2,y+2,x+58,y+2,x+30,y+30)}
  R('#8a8f86',0,204,1440,14);R('#8a8f86',980,204,14,150);for(let i=0;i<4;i++){const x=110+i*150;R('#5b4a3a',x-10,262,20,12,4);camiseta(x,350,.94,k)}
  X.fillStyle=grad(0,640,0,900,'#9b7a5c','#6e523d');X.fillRect(0,640,1440,260);X.strokeStyle='#5e4433';X.lineWidth=3;X.beginPath();for(let i=-6;i<16;i++){X.moveTo(720+(i-5)*130,640);X.lineTo(720+(i-5)*250,900)}for(const y of[690,762,842]){X.moveTo(0,y);X.lineTo(1440,y)}X.stroke();banco(60,640,560,'#a9774c');
  R('#fdf6e6',1206,300,216,96,6);txt('AGUA CALIENTE:',1314,332,26,'#b3142a');txt('PRÓXIMAMENTE',1314,368,26,'#141b40');cir('#5a4a3a',1346,88,56);cir('#fdf6e6',1346,88,48);raya('M1346 88V54M1346 88L1318 96','#141b40',6)})}
function repechaje(t,a,tp){if(!a){poner(grande());R('#070a22e6',0,0,1440,900);const ap=[0,4,1,3];for(let i=0;i<5;i++){const j=ap.indexOf(i);if(j>=0&&tp>1.6+j*1.1)continue;const x=i*288+144,p=new Path2D(`M${x-56} 0H${x+56}L${x+190} 900H${x-190}Z`);X.save();X.clip(p);poner(grande());R('#070a2259',0,0,1440,900);X.restore();pol('#ffe9b024',x-56,0,x+56,0,x+190,900,x-190,900);R('#fff6d6',x-60,0,120,22,8)}jug('capitan',t,720,856,1.72,'parado')}
 else{poner(chico());const q=Math.sin(t*1.3)*.12;const x=760+Math.sin(q)*200,p=new Path2D(`M${x-30} 150L${x+30} 150L${x+420+q*300} 900L${x-420+q*300} 900Z`);X.save();const o=new Path2D();o.rect(0,0,1440,900);o.addPath(p);X.clip(o,'evenodd');R('#0b0f2ed9',0,0,1440,900);X.restore();X.save();X.clip(p);R('#ffb65222',0,0,1440,900);X.restore();raya(`M760 0L${x} 120`,'#1b1c2b',5);cir('#fff3c4',x,140,20);
  for(let i=0;i<3;i++){const u=(t*.7+i/3)%1;X.fillStyle='#8fc8e8';X.fill(el(986,360+u*u*430,4,8))}X.fillStyle='#8fc8e855';X.fill(el(986,806,60,10));actor('tractor',740,862,1.9,t,tp<4?'habla':'calla');en(420,862,1.2,()=>{f(D('M-70-56H70V0H-70Z'),'#d8202f',1.2);f(D('M-76-70H76V-52H-76Z'),'#b3142a',.8);raya('M-30-70V-92H30V-70','#c9cede',8);f(D('M-12-60h24v16h-24Z'),'#ffc928',.4)})}}

// ---------- 3. salvados
function calle(){return guarda('calle',()=>{X.fillStyle=grad(0,0,0,520,'#4a3f8f','#c9668a','#ffb870');X.fillRect(0,0,1440,900);const K=KD();for(let i=0;i<9;i++){const x=i*168-20,h=230+i*71%120,c=['#e2a06f','#d9c79f','#b9695a','#8fb0b8','#e6b95c'][i%5];R(c,x,560-h,164,h+60);R('#101a4430',x,560-h,34,h+60);R('#5b3322',x-6,552-h,176,14,3);for(let j=0;j<4;j++){const X0=x+44+j%2*62,Y=592-h+(j>1)*98;R('#5b3322',X0-4,Y-4,48,62);R('#ffe29a',X0,Y,40,54);if((i+j)%3==0){cir('#c98d62',X0+20,Y+30,11);R(K.a,X0+6,Y+40,28,14,4)}if((i+j)%2){R(K.b,X0-6,Y+58,52,20);R(K.a,X0-6,Y+64,52,8)}}}
  R('#5a5a78',0,610,1440,290);R('#6d6d8c',0,610,1440,18);
  for(let r=0;r<3;r++){X.strokeStyle='#2a2550';X.lineWidth=3;X.beginPath();X.moveTo(-10,60+r*64);X.quadraticCurveTo(720,230+r*64,1450,60+r*64);X.stroke();for(let i=0;i<22;i++){const u=i/21,x=u*1440,y=(1-u)**2*(60+r*64)+2*u*(1-u)*(230+r*64)+u*u*(60+r*64);if(r==1)pol(i%2?K.a:K.b,x-24,y,x+24,y,x,y+42);else{cir('#ffe9a855',x,y+9,17);cir('#fff3c4',x,y+9,7)}}}})}
function salvado(t,a,tp){if(a){poner(calle());gentio(t,545,21,.84,KD());banderon(150,330,240,120,KD(),t);banderon(1330,330,240,120,KD(),t+1,-1);gentio(t+2,636,15,1.2,KD());
  en(720,300,1,()=>{R('#0a103340',-344,-46,696,104,8);R('#fdf6e6',-350,-54,700,104,8);{X.font='62px '+an_;const s=CN+' ES DE PRIMERA',w=X.measureText(s).width;txt(s,0,2,Math.min(62,62*650/w),'#141b40')}},Math.sin(t*1.2)*.012);
  jug('zurdo',t,150,850,1.2);jug('tanque',t,360,872,1.2);jug('loco',t,1080,866,1.2);jug('capitan',t,1300,866,1.2);
  // el hincha y la foto, recién destapada
  actor('hincha',720,872,1.42,t,'risa');const u=clampo((tp-.8)/.8);en(720,790,1.12,()=>{f(D('M-132-86H132V86H-132Z'),'#c99434',1.3);X.fillStyle='#7fbf6a';X.fillRect(-116,-70,232,140);X.fillStyle='#9fd0ea';X.fillRect(-116,-70,232,60);for(let i=0;i<5;i++){R(i%2?AZ:AM,-98+i*41,-12,32,52,7);cir(['#e8b48c','#c98d62','#a56a44'][i%3],-82+i*41,-24,13)}R('#fdf6e6',-60,50,120,16,3);txt('EL EQUIPO',0,59,14,'#141b40');if(u<1){X.globalAlpha=1-u;en(u*150,-u*170,1,()=>{f(D('M-140-94H140L128 84L60 70L0 92L-64 72L-134 88Z'),'#fff',1.4)},u*.9);X.globalAlpha=1}});papeles(t,KD())}
 else{const g=propio();poner(g[0]);en(720,120,1,()=>{R('#0a103355',-404,-52,820,118,10);R(KB().b,-410,-60,820,118,10);R(KB().a,-398,-48,796,94,6);txt('SEGUIMOS DONDE ESTÁBAMOS',0,1,62,KB().b)},Math.sin(t)*.008);
  jug('zurdo',t,190,800,1.3,'parado');jug('pibe',t,400,850,1.45,'parado');jug('capitan',t,1250,800,1.3,'parado');jug('loco',t,1075,856,1.3,'parado');actor('bombero',735,866,1.72,t,tp<3.4?'habla':'calla');
  // la copa tapada con una sábana: nadie sabe si corresponde
  en(900,866,1.2,()=>{pie(0,2,70);f(D('M-50-70H50V0H-50Z'),'#6b4126',1);f(D('M-44-168Q-40-196-16-186Q0-214 18-186Q42-194 46-168Q58-110 70-62Q40-74 18-58Q-6-72-28-56Q-48-70-70-60Q-56-116-44-168Z'),'#fdf6e6',1.6);raya('M-20-176Q-26-120-34-72M22-178Q22-124 34-76','#c9bfae',3);txt('¿?',0,-28,30,'#ffc928')})}}

// ---------- 4. finalistas
function finalista(t,a,tp){if(a){poner(chico());R('#fff0b81c',0,0,1440,900);
  // la canilla con su placa
  en(1060,470,1.5,()=>{R('#8a8f86',-9,-190,18,76);f(D('M-96 60H96L74 150H-74Z'),'#f3f0ea',1.6);f(D('M-108 44H108V64H-108Z'),'#fffaf0',.8);f(tubo(0,-126,0,-40,0,-20,14,14),'#b9c0cf',1);f(tubo(0,-70,46,-84,50,-22,12,11),'#c9cfdc',1);f(D('M-34-142H34V-126H-34Z'),'#d8202f',.8);for(let i=0;i<2;i++){const u=(t*.8+i/2)%1;X.fillStyle='#7cc3ee';X.fill(el(50,-6+u*u*56,4,8))}});
  en(1060,206,1,()=>{f(D('M-170-52H170V52H-170Z'),'#d9a441',1.4);f(D('M-156-40H156V40H-156Z'),'#f0c869',.6);txt('CANILLA',0,-17,25,'#4a2f10');txt('EL BOMBERO',0,17,37,'#4a2f10');for(const x of[-146,146])for(const y of[-30,30])cir('#8a6420',x,y,4)});
  jug('pibe',t,150,872,1.4,'festejo');jug('tanque',t,392,860,1.3,'parado');actor('bombero',690,872,1.68,t,tp<4?'habla':'calla');
  // una lágrima de orgullo
  const u=(t*.45)%1;X.globalAlpha=1-u;en(702,494+u*62,1.5,()=>f(D('M0-9q7 10 0 15q-7-5 0-15Z'),'#8fd8ff',.3));X.globalAlpha=1}
 else{poner(guarda('sala',()=>{R('#7c4a34',0,0,1440,900);for(let i=0;i<10;i++)R('#8f5a3e',i*150,0,74,660);R('#5a3324',0,648,1440,16);R('#5b3222',0,664,1440,236);for(let i=0;i<9;i++)pol('#6d3f2a',720+(i-4.5)*150,664,720+(i-4)*150,664,720+(i-4)*260,900,720+(i-4.5)*260,900);
   X.save();X.translate(52,-44);X.scale(.8,.8);R('#6b3f26',70,80,600,330,8);R('#23352f',86,96,568,298);txt('LA CUENTA',370,136,34,'#ffd98a');txt('2.º puesto = vale por 2',370,204,44,'#fdf6e6');txt('2 dividido 2 = 1',370,268,44,'#fdf6e6');txt('Entonces, 1.º',370,336,50,'#ffc928');raya('M250 366Q370 374 492 364','#ffc928',5);X.restore()}));
  // podio con el segundo más alto que el primero
  en(1010,840,1,()=>{R('#0a103355',-330,-6,680,26,12);const c=(x,h,n,co)=>{R(co,x,-h,200,h+6,6);R('#ffffff40',x,-h,200,12,6);R('#101a4438',x,-h,34,h+6);txt(n,x+104,-h/2+6,h>120?96:62,'#fff')};c(-112,150,'1','#c98f1e');c(92,86,'3','#a0603a');c(-316,270,'2','#8f9ab5');for(let i=0;i<7;i++)R('#6b4126',-310+i*28,-288,24,18,2)});
  jug('zurdo',t,796,560,.98,'parado');jug('loco',t,1000,692,1,'parado');jug('tanque',t,1206,756,.96,'parado');actor('chiqui',372,870,1.45,t,tp<4.4?'habla':'calla')}}

// ---------- 5. campeón
function brujaFrente(o){const P='#d59f78',N='#3b4256',b=Math.sin(T*3)*1.4,le=116,sy=-206+b,cy=-276+b*1.4,cx=Math.sin(T*1.3)*2;pie(-2,2,56);for(const s of[-1,1]){tubi(s,14,18,le,15,'#2e3446');zapato(s*17,0,s,30,11,'#1a1420')}
 const to=D(`M-14 ${sy-6}Q-52 ${sy} -52 ${sy+22}L-34 ${-le+20}Q0 ${-le+28} 34 ${-le+20}L52 ${sy+22}Q52 ${sy} 14 ${sy-6}Z`);f(to,N,1.3);dentro(to,()=>{X.fillStyle='#fbf7ef';X.fill(D(`M-17 ${sy-12}H17L2 ${-le+4}H-2Z`));for(const s of[-1,1])f(D(`M${s*13} ${sy-12}L${s*31} ${sy-2}L${s*24} ${sy+24}L${s*2} ${-le+10}Z`),'#4a5269',.5)});f(tubo(0,sy+2,0,sy-20,cx,cy+22,12,12),P,.8);
 for(const s of[-1,1])f(el(cx+s*25,cy+2,6,10),P,.6);cab(cx,cy,25,33,.72,P,1.2);X.fillStyle='#ffffffb0';X.fill(el(cx+9,cy-22,8,4.5,.5));
 f(D(`M${cx-24} ${cy+4}Q${cx-22} ${cy+30} ${cx} ${cy+52}Q${cx+22} ${cy+30} ${cx+24} ${cy+4}Q${cx+15} ${cy+13} ${cx} ${cy+11}Q${cx-15} ${cy+13} ${cx-24} ${cy+4}Z`),'#2a1d1a',.9);for(const s of[-1,1]){ojo(cx+s*10,cy-5,6.2);raya(`M${cx+s*4} ${cy-15}Q${cx+s*11} ${cy-20} ${cx+s*19} ${cy-13}`,'#2a1d1a',3.6)}boca(cx,cy+20,8.5);nariz(cx,cy+3,6,14,'#e0ac86');
 if(o){const q=Math.sin(T*2.6)*9;raya(`M${50+q} ${sy+14}L${70+q*2.4} -22`,'#c79a4b',6);f(D(`M${52+q*2.4}-26H${90+q*2.4}L${100+q*2.6} 4H${44+q*2.6}Z`),'#e9c56a',.8);br(46,sy+16,84,-150,56+q*1.4,-128,12,9,N,1,-2.2,'puno',P,-1,'#fbf7ef');br(-46,sy+16,-70,-140,46+q*1.2,-150,12,9,N,1,-.2,'puno',P,1,'#fbf7ef')}
 else{const q=Math.abs(Math.sin(T*7))*15;for(const s of[-1,1])br(s*46,sy+16,s*72,sy+74,s*(13+q),sy+44,12,9,N,1.1,s>0?-2:-1.14,'abre',P,s,'#fbf7ef')}}
function copon(x,y,e,k){en(x,y,e,()=>{pie(0,2,46);f(D('M-34-18H34V0H-34Z'),'#5b3322',.8);f(D('M-9-60H9V-18H-9Z'),'#e0a92e',.6);raya('M-40-150q-40 2-26 40q8 22 34 24M40-150q40 2 26 40q-8 22-34 24','#ffc928',9);f(D('M-46-166H46Q46-84 0-58Q-46-84-46-166Z'),'#ffc928',1.6);f(el(0,-166,46,8),'#ffe38a',.4);raya(`M-22-60L-34-14`,k.a,7);raya(`M22-60L34-14`,k.b,7)})}
const placa=(x,y,club)=>en(x,y,1,()=>{f(D('M-172-196H172V196H-172Z'),'#7a4a24',1.6);f(D('M-154-178H154V178H-154Z'),'#e9bd58',1);txt(club,0,-146,Math.min(32,520/club.length),'#4a2f10');txt('CAMPEÓN DEL SÚPER TORNEO',0,-114,20,'#4a2f10');raya('M-120-94H120','#8a6420',3);['El Zurdo, El Pibe','El Tanque, El Loco','El Capitán','El Bombero','Norma','el perro'].forEach((q,i)=>txt(q,0,-66+i*34,25,'#4a2f10','center','Barlow,"Segoe UI",sans-serif'));txt('y Pibe',0,150,44,'#8f1424','center','Lobster,cursive')});
function campeon(t,a,tp){if(a){const g=propio();poner(g[0]);R('#ffd98a2b',0,0,1440,900);
  // papelitos en el piso: es la mañana siguiente
  for(let i=0;i<130;i++){const y=380+(i*83%500),x=(i*197)%1440;en(x,y,.5+(y-380)/420,()=>R([KT.a,KT.b,'#fff'][i%3],-7,-3,14,6),i)}
  copon(610,846,1.35,KD());actor('norma',330,868,1.72,t,tp<4.4?'habla':'calla');en(850,868,1.62,()=>{gn='calla';G=GES.calla;k=1;T=t;brujaFrente(1)});actor('perro',540,886,1.05,t,'calla');placa(1220,560,CN)}
 else{const g=propio();poner(g[Math.floor(t*3)%2]);
  for(let i=0;i<4;i++){const u=(t*.45+i/4)%1,x=[230,560,880,1210][i],y=130+i%2*50;X.globalAlpha=1-u;for(let j=0;j<14;j++){const h=j/14*TT,r=20+u*110;raya(`M${x+Math.cos(h)*r*.7} ${y+Math.sin(h)*r*.7}L${x+Math.cos(h)*r} ${y+Math.sin(h)*r+u*u*30}`,['#ffd21f','#fff','#8cc8ec','#ff7a5c'][i],4)}X.globalAlpha=1}
  jug('zurdo',t,120,760,1.12);jug('loco',t,880,756,1.12);jug('capitan',t,400,744,1.12);jug('tanque',t,560,790,1.2);jug('pibe',t,740,862,1.36);copon(566,868,1.3,KB());actor('bombero',236,874,1.4,t,'risa');en(990,872,1.66,()=>{const s=tp<1.1;gn=s?'calla':tp<4?'habla':'risa';G=GES[gn];k=1;T=t;if(s){pie(-2,2,52);brujita()}else brujaFrente(0)});placa(1250,600,CN);papeles(t,KB(),80)}}

// ---------- 6. campeón por mensaje
function celu(x,y,e,a,tp){en(x,y,e,()=>{f(D('M-150-300Q-150-326-124-326H124Q150-326 150-300V300Q150 326 124 326H-124Q-150 326-150 300Z'),'#15182a',1.6);const p=new Path2D();p.roundRect(-136,-306,272,612,16);X.save();X.clip(p);R('#e8dfcf',-136,-306,272,612);R('#1f6b57',-136,-306,272,82);cir('#dda074',-100,-262,24);en(-100,-242,.21,()=>{});X.fillStyle='#aeb1ba';X.beginPath();X.arc(-100,-270,22,PI,0);X.fill();txt('Chiqui (nuevo 3)',-66,-274,23,'#fff','left');txt(tp>1&&tp<2.8?'escribiendo...':'en línea',-66,-246,17,'#c9efe2','left','Barlow,"Segoe UI",sans-serif');
  const bu=(y,s,h)=>{X.fillStyle='#fff';X.beginPath();X.roundRect(-120,y,232,h,14);X.fill();pol('#fff',-120,y+8,-132,y+4,-108,y+24);s.forEach((q,i)=>txt(q,-104,y+28+i*32,27,'#141b40','left','Barlow,"Segoe UI",sans-serif'));txt(h>90?'10:42':'10:41',98,y+h-13,14,'#6b7090','right','Barlow,"Segoe UI",sans-serif')};
  txt('HOY',0,-196,16,'#5a6478');if(tp>.7)bu(-172,['Hola, son','campeones'],98);if(tp>2.8)bu(-58,['Dsp vemos','la copa'],96);if(tp>4.2)en(-40,140,2.6,()=>copita(0,0,1));if(tp>1&&tp<2.8)for(let i=0;i<3;i++)cir('#8a90a8',-104+i*18,-44+Math.sin(t0*8+i)*4,6);R('#fff',-122,248,244,44,22);txt('¿Qué copa?',-100,271,20,'#8a90a8','left','Barlow,"Segoe UI",sans-serif');X.restore()},a)}
let t0=0;
function secreto(t,a,tp){t0=t;if(a){poner(fBuf);actor('norma',520,800,1.86,t,tp<4.6?'habla':'risa');poner(fMos);actor('hincha',190,866,1.44,t,tp>3?'risa':'calla');actor('perro',420,886,1.1,t,'calla');actor('bombero',840,872,1.62,t,tp>3?'risa':'calla');celu(1190,440,1.2,.05+Math.sin(t)*.01,tp)}
 else{poner(guarda('pieza',()=>{X.fillStyle=grad(0,0,1440,0,'#2a3468','#3c4a86');X.fillRect(0,0,1440,900);R('#f7d9a0',90,120,330,400,8);R('#9fd0ea',106,136,298,368);cir('#fff3c4',330,220,40);R('#5b3322',248,120,14,400);R('#5b3322',90,310,330,12);pol('#ffe9b01f',106,136,404,136,900,900,200,900);camiseta(1230,300,1.7,KB());R('#c9cede',1090,150,280,8,4);R('#8b5232',0,700,1440,200);R('#c4313f',0,740,1440,160);pol('#e0505c',0,740,1440,740,1440,764,0,790)}));
  // tu mano: es la única vez que se te ve algo
  const P='#c98d62';en(720,470,1,()=>{f(tubo(250,520,190,330,120,250,120,96),P,3);f(tubo(60,300,150,220,160,60,70,40),P,2.4)});celu(720,430,1.26,-.04+Math.sin(t)*.008,tp);en(720,470,1,()=>{for(let i=0;i<4;i++)f(tubo(-250,120+i*66,-216,96+i*66,-166,104+i*66,30,25),P,1.5);f(tubo(236,236,220,120,140,96,44,30),P,2);f(D('M112 84Q132 66 158 80Q160 104 136 108Q114 104 112 84Z'),'#f0c6a2',.6)})}}

// ---------- el cierre, siempre igual
function cierre(t,a,tp){poner(guarda('cierre',()=>{R('#7c4a34',0,0,1440,900);for(let i=0;i<10;i++)R('#8f5a3e',i*150,0,74,660);R('#5a3324',0,648,1440,16);R('#5b3222',0,664,1440,236);for(let i=0;i<9;i++)pol('#6d3f2a',720+(i-4.5)*150,664,720+(i-4)*150,664,720+(i-4)*260,900,720+(i-4.5)*260,900);R('#10306a',330,70,1050,480);R('#17478f',342,82,1026,456);for(let i=0;i<14;i++)R('#ffffff0d',342+i*74,82,2,456);
  R('#0a103340',56,96,226,190,6);R('#1c8a4a',50,88,226,190,6);txt('DÍAS SIN CAMBIAR',163,120,25,'#fdf6e6');txt('EL FORMATO',163,150,25,'#fdf6e6')}));txt('0',163,220,92,'#ffc928');
 const u=clampo((tp-1.6)/1.2);if(u&&u<1){X.strokeStyle='#ffc928';X.lineWidth=9;X.setLineDash([150*u,400]);X.strokeRect(956,190,250,96);X.setLineDash([])}if(u==1){R('#ffc928',956,190,250,96,8);txt('ZONA',1066,240,44,'#141b40');txt('(NUEVA)',1150,266,17,'#141b40')}
 X.globalAlpha=.16;for(const[x,y,w]of[[430,180,180],[430,360,220],[1130,400,190]])R('#fff',x,y,w,60,8);X.globalAlpha=1;for(const[x,y]of[[1190,830],[1290,860],[1130,870]])en(x,y,1.3,()=>f(D('M-26-6Q-20-30 2-26Q26-30 28-6Q20 10-4 6Q-24 12-26-6Z'),'#fdf6e6',.8));
 actor('chiqui',720,872,1.86,t,tp<4.4?'habla':'calla')}

// ---------- la tarjeta para compartir
function tarjeta(g,o){X=g;X.setTransform(1,0,0,1,0,0);X.fillStyle='#141b40';X.fillRect(0,0,1200,1200);R(o.k.a,0,0,1200,18);R(o.k.b,0,18,1200,10);
 txt('Desde los doce pasos',60,82,44,'#fdf6e6','left','Lobster,cursive');txt(o.club,1140,82,40,'#fdf6e6','right');X.font='100px Lobster,cursive';let z=100;const w=X.measureText(o.n).width;if(w>1080)z=100*1080/w;txt(o.n,60,188,z,'#ffc928','left','Lobster,cursive');txt(o.s,60,274,32,'#fdf6e6','left','700 32px Barlow'.slice(9)+',"Segoe UI",sans-serif');
 // el mapa, con el recorrido de esta partida
 const v=FLE.slice(0,4).map(q=>q[3]);FLE.slice(0,3).forEach((q,i)=>q[3]=i<o.et?1:undefined);if(FLE[3])FLE[3][3]=v[3];const e0=etapa,T9=T1;etapa=2;T1=-9;en(0,300,.625,()=>{X.beginPath();X.rect(0,20,1920,600);X.clip();mapa(9)});etapa=e0;T1=T9;FLE.slice(0,4).forEach((q,i)=>q[3]=v[i]);
 const[mx,my]=px(o.et),fx=mx*.625,fy=300+my*.625;if(o.gana){copita(fx+84,fy-22,1.9)}else{cir('#d8202f',fx+74,fy-22,21);raya(`M${fx+66} ${fy-30}l16 16M${fx+82} ${fy-30}l-16 16`,'#fff',5)}
 // penales de la historia
 txt('Penales convertidos',60,738,30,'#fdf6e6','left');txt(`${o.g} de ${o.p}`,60,806,76,'#ffc928','left');txt('Atajados',420,738,30,'#fdf6e6','left');txt(o.a+'',420,806,76,'#ffc928','left');
 if(o.b){en(70,856,1,()=>{R('#ffc928',0,0,410,62,10);txt('LE GANÉ A BARRACAS',205,33,36,'#141b40')},-.02)}
 txt('¿Y vos hasta dónde llegás?',60,1118,40,'#fdf6e6','left','Lobster,cursive');
 AC.club(o.k);X=g;cir('#26306b',900,1010,250);X.save();X.beginPath();X.rect(560,640,640,532);X.clip();jug('pibe',.4,690,1168,1.2,o.et>1?'festejo':'parado');jug('tanque',.4,1100,1168,1.16,o.et>1?'festejo':'parado');actor('chiqui',892,1172,1.42,.6,'habla');X.restore();R(o.k.b,0,1172,1200,10);R(o.k.a,0,1182,1200,18)}

// ---------- la gente: 18 hinchas distintos, cada uno con su cara, su ropa y su manera de moverse
// p piel, h pelo, c color de pelo, w ancho, a alto, r ropa, m qué hace, n pantalón, x detalles de la cara
const PIE4=['#e8b48c','#c98d62','#a56a44','#f0c6a2','#8a5636'];
const GEN=[
 {p:0,h:'corto',c:'#2a1a14',w:1,a:1,r:'club',m:'salta',n:'#2a3560',x:'barba'},
 {p:3,h:'largo',c:'#8a4f24',w:.84,a:.95,r:'club',m:'aplaude',n:'#3c5a8c',x:'pintada'},
 {p:1,h:'pelado',c:'#3a2a20',w:1.3,a:1.02,r:'club',m:'revolea',n:'#4a4038',x:'barba'},
 {p:2,h:'rulos',c:'#17120f',w:.92,a:1.04,r:'buzo',m:'baila',n:'#22284a',x:''},
 {p:3,h:'canoso',c:'#d6d8de',w:1.12,a:.94,r:'campera',m:'grita',n:'#5a5148',x:'bigote'},
 {p:0,h:'nena',c:'#5a3018',w:.72,a:.68,r:'club',m:'salta',n:'#c4466a',x:'pintada'},
 {p:1,h:'piluso',c:'#241a1e',w:1.06,a:1,r:'club',m:'bombo',n:'#30384f',x:''},
 {p:4,h:'corto',c:'#120d0c',w:.98,a:1.08,r:'blanca',m:'filma',n:'#2b4a78',x:''},
 {p:0,h:'rodete',c:'#c9c2bd',w:1.08,a:.88,r:'saco',m:'aplaude',n:'#6a4a62',x:'lentes'},
 {p:2,h:'vincha',c:'#1c1412',w:.95,a:1.05,r:'club',m:'grita',n:'#44506e',x:'barba'},
 {p:3,h:'gorra',c:'#6b3d1e',w:.78,a:.74,r:'buzo',m:'baila',n:'#3a4a3a',x:'pecas'},
 {p:1,h:'largo',c:'#1d1512',w:.86,a:.98,r:'blanca',m:'salta',n:'#28304e',x:''},
 {p:0,h:'entradas',c:'#7a4a28',w:1.18,a:1.03,r:'club',m:'nene',n:'#4b5674',x:'barba'},
 {p:2,h:'rodete',c:'#2a1814',w:.88,a:.96,r:'club',m:'revolea',n:'#53324a',x:'aros'},
 {p:3,h:'piluso',c:'#e0c078',w:1,a:.98,r:'campera',m:'abraza',n:'#3e4660',x:'pecas'},
 {p:4,h:'rulos',c:'#0f0b0a',w:.9,a:.92,r:'club',m:'baila',n:'#7a3a3a',x:'aros'},
 {p:1,h:'canoso',c:'#eceef2',w:1.02,a:.9,r:'saco',m:'radio',n:'#4a4a54',x:'lentes'},
 {p:0,h:'gorra',c:'#33211a',w:1.04,a:1.06,r:'club',m:'abraza',n:'#28324f',x:'bigote'}];
GES.grito={ce:4,an:-.12,oj:1,pu:1,bo:1.35,cu:.15};GES.pestana={...GES.calla,oj:0};
let HG={},nHG=0;
const guardaG=(n,w,h,g)=>HG[n]||(nHG++>420&&(HG={},nHG=1),HG[n]=lona(w,h,g));
// el diseño del club sobre un rectángulo ya recortado
function trama(q,x,y,w,h){R(q.a,x,y,w,h);if(q.p==1)for(let i=0;i<4;i++)R(q.b,x+w*(i*2+1)/9,y,w/9,h);else if(q.p==2)for(let i=0;i<3;i++)R(q.b,x,y+h*(i*2+1)/7,w,h/7);else if(q.p==4)R(q.b,x+w/2,y,w/2,h);else if(q.p==3)pol(q.b,x,y,x+w*.3,y,x+w,y+h*.75,x+w,y+h,x+w*.72,y+h,x,y+h*.28);else if(q.p==9)pol(q.b,x,y+h*.08,x+w/2,y+h*.5,x+w,y+h*.08,x+w,y+h*.34,x+w/2,y+h*.78,x,y+h*.34);else if(q.p==6)R(q.b,x,y+h*.34,w,h*.26);else{R(q.b,x,y+h*.88,w,h*.12)}}
const ropaDe=(d,q)=>({club:q.a,blanca:'#f4efe4',buzo:q.b,campera:'#46507c',saco:'#8a5a4c'})[d.r];
function torsoG(i,q){const d=GEN[i];return guardaG('t'+i+'_'+q.a+q.b+q.p,210,240,()=>{X.translate(105,206);X.scale(1.75,1.75);const w=27*d.w,c=ropaDe(d,q),pz=d.w>1.1?8:0;
 f(tubo(0,-82,0,-92,0,-104,11,10),PIE4[d.p],.6);
 const to=D(`M${-w*.5} -92Q${-w*1.12} -89 ${-w*1.16} -70Q${-w*1.1-pz} -34 ${-w*.92-pz*.6} 6Q0 12 ${w*.92+pz*.6} 6Q${w*1.1+pz} -34 ${w*1.16} -70Q${w*1.12} -89 ${w*.5} -92Q0 -80 ${-w*.5} -92Z`);
 f(to,c,1.1);dentro(to,()=>{if(d.r=='club')trama(q,-w*1.4,-94,w*2.8,104);
  if(d.r=='blanca'){R(q.a,-w*1.4,-62,w*2.8,9);R(q.b,-w*1.4,-51,w*2.8,9)}
  if(d.r=='campera'||d.r=='saco'){pol(d.r=='saco'?'#f3e6d2':q.a,-9,-96,9,-96,5,12,-5,12);raya('M-9 -92L-5 10M9 -92L5 10','#101a4466',1.6)}
  if(d.r=='buzo'){f(D(`M${-w*.5} -22H${w*.5}L${w*.62} -2H${-w*.62}Z`),q.b,.5);raya('M-6 -86V-66M6 -86V-68','#fdf6e6',1.8)}
  X.fillStyle='#101a4440';X.fill(corr(to,6,-2),'evenodd');X.fillStyle='#ffe9bd70';X.fill(corr(to,-1.8,1),'evenodd');raya(`M${-w*.7} -14q${w*.4} 7 ${w*.9} 1`,'#101a442e',2.4)});
 raya(`M${-w*.42} -91Q0 -78 ${w*.42} -91`,d.r=='club'?q.b:'#101a4440',3);
 // bufanda en uno de cada tres
 if(i%3==1||d.r=='campera'){for(const s of[-1,1]){const p=D(`M${s*4} -86L${s*15} -84L${s*17} ${-34-(s>0?9:0)}H${s*7}Z`);f(p,q.a,.4);dentro(p,()=>{for(let j=0;j<5;j++)R(q.b,-30,-80+j*13,60,6)})}f(D('M-15 -95Q0 -83 15 -95L16 -84Q0 -72 -16 -84Z'),q.a,.5)}})}
function cabezaG(i,q,ex){const d=GEN[i];return guardaG('c'+i+'_'+q.a+q.b+ex,190,210,()=>{X.translate(95,112);X.scale(2,2);const P=PIE4[d.p],C=d.c,nena=d.h=='nena',W=24,H=29;gn=ex=='risa'?'risa':'x';G=GES[ex];k=1;T=1;
 const h=d.h;
 // pelo de atrás
 if(h=='largo'||h=='vincha')f(D('M-27 -8C-33 -44 33 -44 27 -8Q35 22 27 41Q10 34 0 34Q-10 34 -27 41Q-35 22 -27 -8Z'),C,.8);
 if(nena)for(const s of[-1,1]){f(el(s*34,2,9,15,-s*.35),C,.6);f(el(s*28,-9,4.5,4.5),q.a,.3)}
 if(h=='rodete')f(el(0,-38,12,11),C,.7);
 if(h=='rulos')for(const[x,y,r]of[[-25,-6,12],[25,-6,12],[-22,-24,14],[22,-24,14],[0,-36,16],[-12,-33,13],[12,-33,13]])f(el(x,y,r),C,.6);
 for(const s of[-1,1])f(el(s*25,2,5,7.4),P,.5);if(d.x=='aros')for(const s of[-1,1]){X.strokeStyle='#ffc928';X.lineWidth=1.8;X.stroke(el(s*26,12,3.6))}
 cab(0,0,W,H,.62,P,.9);cachete(-14,9,6,4);cachete(14,9,6,4);
 if(d.x=='barba'){const b=D('M-24 2Q-22 27 0 33Q22 27 24 2Q18 12 9 11Q0 8 -9 11Q-18 12 -24 2Z');f(b,C,.5)}
 if(d.x=='pintada')for(const s of[-1,1]){R(q.a,s*15-5,6,10,4,1);R(q.b,s*15-5,10,10,4,1)}
 if(d.x=='pecas')for(const[x,y]of[[-15,6],[-11,9],[-17,10],[15,6],[11,9],[17,10]])cir('#a8623c88',x,y,1.1);
 for(const s of[-1,1]){ojo(s*9.5,-5,5.4);ceja(s*10,-14,s,6,2.6,h=='canoso'||C=='#c9c2bd'?'#9a9ca6':C)}
 boca(0,16,ex=='calla'||ex=='pestana'?7:8.6);nariz(0,4,4.6+d.w*1.2,9,mzP(P));
 if(d.x=='bigote')f(D('M0 9Q-8 7 -13 15Q-6 14 0 13Q6 14 13 15Q8 7 0 9Z'),h=='canoso'?'#e8eaf0':C,.4);
 if(d.x=='lentes'){X.strokeStyle='#22284a';X.lineWidth=1.8;for(const s of[-1,1])X.stroke(el(s*9.5,-5,8,7.4));raya('M-2 -6H2','#22284a',1.8)}
 // pelo de adelante, gorros
 if(h=='corto')f(D('M-26 -4C-30 -40 -8 -42 2 -41C28 -42 31 -18 25 -3Q23 -14 17 -19Q2 -16 -8 -23Q-20 -20 -26 -4Z'),C,.7);
 if(h=='largo'||h=='vincha')f(D('M-26 0C-30 -42 30 -42 26 0Q22 -20 2 -26Q-18 -20 -26 0Z'),C,.7);if(h=='vincha'){f(D('M-25 -20Q0 -30 25 -20L25 -12Q0 -22 -25 -12Z'),q.a,.4);raya('M-24 -16Q0 -26 24 -16',q.b,2.4)}
 if(nena||h=='rodete')f(D('M-26 -3C-29 -40 29 -40 26 -3Q20 -22 -2 -24Q-20 -20 -26 -3Z'),C,.7);
 if(h=='rulos')for(const[x,y,r]of[[-15,-27,8],[-5,-30,9],[7,-30,9],[17,-25,8]])f(el(x,y,r),C,.5);
 if(h=='canoso')f(D('M-26 0C-29 -36 -14 -40 0 -39C16 -40 29 -34 26 0Q24 -16 14 -22Q0 -27 -14 -22Q-24 -16 -26 0Z'),C,.6);
 if(h=='entradas'){f(D('M-26 0Q-30 -30 -14 -37Q-8 -28 0 -30Q8 -28 14 -37Q30 -30 26 0Q23 -14 16 -22Q8 -27 0 -23Q-8 -27 -16 -22Q-23 -14 -26 0Z'),C,.6)}
 if(h=='pelado'){X.fillStyle='#ffffff66';X.fill(el(8,-24,8,4,.4))}
 if(h=='piluso'){f(D('M-25 -13C-26 -45 26 -45 25 -13Z'),q.a,.8);f(D('M-25 -23Q0 -29 25 -23V-14Q0 -20 -25 -14Z'),q.b,.3);f(D('M-34 -8Q0 -24 34 -8Q30 -16 25 -17Q0 -24 -25 -17Q-30 -16 -34 -8Z'),q.a,.5)}
 if(h=='gorra'){f(D('M-26 -11C-27 -44 27 -44 26 -11Q0 -20 -26 -11Z'),q.b,.8);f(D('M-22 -16Q0 -25 22 -16Q30 -9 31 -5Q0 -16 -31 -5Q-30 -9 -22 -16Z'),q.a,.5);f(el(0,-39,3,2.2),q.a,.2)}})}
const mzP=c=>({'#e8b48c':'#f0c29c','#c98d62':'#d69c72','#a56a44':'#b57a52','#f0c6a2':'#f8d3b2','#8a5636':'#9a6644'})[c];
// brazo de dos huesos: hombro, codo y mano
function brazoG(s,x,y,hx,hy,col,piel,larga,man,g=1){const L=37;let dx=hx-x,dy=hy-y,n=Math.hypot(dx,dy)||1;if(n>L*1.96){hx=x+dx/n*L*1.96;hy=y+dy/n*L*1.96;dx=hx-x;dy=hy-y;n=L*1.96}
 const h=Math.sqrt(Math.max(0,L*L-n*n/4)),cx=x+dx/2+s*Math.abs(dy/n)*h*(dy<0?1:1),cy=y+dy/2+Math.abs(dx/n)*h,a=Math.atan2(hy-cy,hx-cx);X.lineCap='round';X.lineJoin='round';
 const l=(c,w,o,...p)=>{X.strokeStyle=c;X.lineWidth=w;X.beginPath();for(let i=0;i<p.length;i+=2)X.lineTo(p[i]+o,p[i+1]);X.stroke()};
 l(piel,10*g,0,cx,cy,hx,hy);l('#101a4433',4,-3,cx,cy,hx,hy);if(larga){l(col,14*g,0,x,y,cx,cy,mix(cx,hx,.82),mix(cy,hy,.82));l('#101a4438',5,-4,x,y,cx,cy,mix(cx,hx,.8),mix(cy,hy,.8))}else{const u=.86;l(piel,11*g,0,mix(x,cx,.5),mix(y,cy,.5),cx,cy);l(col,16*g,0,x,y,mix(x,cx,u*.8),mix(y,cy,u*.8));l('#101a4438',5,-4.5,x,y,mix(x,cx,u*.8),mix(y,cy,u*.8))}
 if(man=='puno')cir(piel,hx+Math.cos(a)*3,hy+Math.sin(a)*3,7.6);else if(man!='no'){const mx=hx+Math.cos(a)*3,my=hy+Math.sin(a)*3;for(let i=0;i<4;i++){const b=a+(i-1.5)*.32;l(piel,4.2,0,mx,my,mx+Math.cos(b)*14,my+Math.sin(b)*14)}l(piel,4.4,0,mx,my,mx+Math.cos(a-s*1.25)*11,my+Math.sin(a-s*1.25)*11);cir(piel,mx,my,6.8)}return a}
// una persona entera, parada en (x,y). modo: undefined su manera de siempre, 'fiesta', 'nervios' o 'sufre'
function persona(i,x,y,e,t,q,modo,fl=1,sent){i%=GEN.length;const d=GEN[i],P=PIE4[d.p],w=27*d.w;t=quieto?i*1.7:t*(1+((i*37)%9-4)*.022)+i*1.913;let m=d.m,j=0,ag=0,la=0,ex,I=[-40,-120],V=[40,-120],mi,mv,gi=0,ab=0;
 if(modo=='sufre')m='sufre';else if(modo=='nervios')m=['une','muerde','grita','brazos','filma','aplaude'][i%6];else if(modo=='fiesta'&&!['revolea','bombo','nene','abraza'].includes(m))m=i%3?'salta':'revolea';
 const S=Math.sin,cp=S(t*1.7),ri=t*(d.a<.8?6.4:5.2);
 if(m=='salta'){const u=(ri/Math.PI)%1;j=4*u*(1-u)*30;ag=u<.12||u>.9?7:0;la=S(ri*.5)*.07;I=[-44+S(t*7)*9,-262+j*.15];V=[44+S(t*7+1)*9,-262+j*.15];ex=i%2?'risa':'grito'}
 if(m=='aplaude'){const u=Math.abs(S(t*6.5));j=Math.abs(S(t*3.25))*5;la=S(t*3.25)*.06;I=[-5-u*24,-196-u*4];V=[5+u*24,-196-u*4];ex=S(t*1.1)>-.2?'risa':'calla'}
 if(m=='revolea'){j=Math.abs(S(t*4.6))*12;la=S(t*4.6)*.08;const a=t*9;V=[34+Math.cos(a)*15,-258+S(a)*7];I=[-38,-206+S(t*4.6)*12];mv='puno';mi='puno';ex='grito'}
 if(m=='baila'){la=S(t*4)*.13;gi=S(t*4)*8;ag=Math.abs(S(t*4))*5;I=[-54,-196-S(t*4)*44];V=[54,-196+S(t*4)*44];ex=S(t*.9)>0?'risa':'grito'}
 if(m=='grita'){const u=Math.max(0,S(t*2.6));la=S(t*1.3)*.04;ag=2+u*3;I=[-17,-206-u*3];V=[17,-206-u*3];ex=u>.15?'grito':'calla'}
 if(m=='filma'){la=S(t*.9)*.05;V=[50+cp*3,-226];I=[-50,-196+S(t*4)*16];mi=mv='puno';ex=S(t*.8)>.3?'risa':'calla'}
 if(m=='bombo'){const u=(t*2.1)%1;j=(1-u)*4;la=S(t*3.3)*.05;V=[mix(24,62,Math.min(1,u*1.6)),mix(-128,-176,Math.min(1,u*1.6))];I=[-40,-120];mv=mi='puno';ex='grito'}
 if(m=='abraza'){la=S(t*2.6+i*0)*.12;j=Math.abs(S(t*2.6))*7;I=[-66,-172];V=[66,-172];ex=S(t*1.3)>-.4?'grito':'risa'}
 if(m=='nene'){la=S(t*2.4)*.05;j=Math.abs(S(t*2.4))*5;I=[-23,-190];V=[23,-190];mi=mv='puno';ex='risa'}
 if(m=='radio'){la=-.05+cp*.02;V=[24,-212];I=[-34,-118+S(t*3)*4];mv='puno';ex=S(t*1.2)>.55?'grito':'calla'}
 if(m=='sufre'){la=S(t*.8)*.03;ag=5;I=[-19,-236];V=[19,-236];ex=i%3?'susto':'pestana';mi=mv='abre'}
 if(m=='une'){la=S(t*1.4)*.03;ag=S(t*9)*.8;I=[-4,-184];V=[4,-184];mi=mv='puno';ex=S(t*.7)>0?'calla':'pestana'}
 if(m=='muerde'){la=S(t*1.1)*.04;I=[-8,-202];V=[30,-150];mi='puno';mv='puno';ex='calla'}
 if(m=='brazos'){la=S(t*1.6)*.05;I=[-62,-158+S(t*3.2)*8];V=[62,-158-S(t*3.2)*8];ex='grito'}
 if(ex=='calla'&&(t%3.3)<.13)ex='pestana';
 X.save();X.translate(x,y);X.fillStyle='#0a10334a';X.beginPath();X.ellipse(0,2,(34-j*.3)*e*d.w,6*e,0,0,7);X.fill();X.scale(e*d.a*fl,e*d.a);
 // piernas
 X.lineCap='round';X.lineJoin='round';if(!sent)for(const s of[-1,1]){const px=s*(13+w*.12),fy=-j*(s>0?1:.86)-(m=='baila'?Math.max(0,S(t*4)*s)*12:0),kx=s*(16+ag*1.3+j*.22)+gi*.5,ky=mix(-92+ag-j,fy,.5);for(const[c,g,o]of[[d.n,19,0],['#101a4440',6,-5.5]]){X.strokeStyle=c;X.lineWidth=g;X.beginPath();X.moveTo(s*w*.42+gi+o,-90+ag-j);X.quadraticCurveTo(kx+o,ky,px+o,fy-9);X.stroke()}X.fillStyle=i%2?'#f3f0ea':'#1f2442';X.beginPath();X.ellipse(px+s*5,fy-4,14,6.6,s*(j>6?.35:0),0,7);X.fill()}
 X.translate(gi,ag-j);X.rotate(la);const c=ropaDe(d,q),L=d.r=='buzo'||d.r=='campera'||d.r=='saco',at=m=='nene'||m=='sufre';
 const sh=w*1.02,yh=-164,mueve=([a,b])=>[a-gi*.3,b];I=mueve(I);V=mueve(V);
 if(m=='nene')persona(5,0,-186,.86,t*.9,q,modo=='sufre'?'nervios':'aupa',1,1);
 X.drawImage(torsoG(i,q),-60,-92-117.7,120,137.1);
 const cab_=()=>{X.save();X.translate(0,-184);X.rotate(-la*.6+S(t*2.1)*.04+(ex=='grito'?-.03:0));X.drawImage(cabezaG(i,q,ex),-47.5,-84,95,105);X.restore()};
 const bra=()=>{brazoG(-1,-sh,yh,I[0],I[1],c,P,L,mi);brazoG(1,sh,yh,V[0],V[1],c,P,L,mv)};
 const adel=['grita','sufre','une','muerde','radio','aplaude','filma'].includes(m);if(adel){cab_();bra()}else{bra();cab_()}
 if(m=='revolea'){const a=t*9,n=6,p=[],r=[];for(let z=0;z<=n;z++){const u=z/n,b=a-u*1.5,R0=10+u*58;p.push([V[0]+Math.cos(b)*R0,V[1]-6+S(b)*R0*.42-u*8]);}for(const[g,o,cc]of[[17,0,q.a],[6,0,q.b]]){X.strokeStyle=cc;X.lineWidth=g;X.beginPath();p.forEach((z,y)=>X.lineTo(z[0],z[1]+o));X.stroke()}}
 if(m=='filma'){const u=V[0]+gi*.3;R('#15182a',u-13,-266,26,42,4);R('#9fd8ff',u-10.5,-262,21,32,2);R('#fff6',u-10.5,-262,8,32,2)}
 if(m=='radio'){R('#2a2f3e',17,-232,13,24,3);R('#c9cede',19,-229,9,8,1);raya('M28 -232l9 -20','#c9cede',1.6)}
 if(m=='bombo'){f(el(0,-112,37,36),q.a,1);f(el(0,-112,29,28),'#f6eedb',.8);X.strokeStyle=q.b;X.lineWidth=4;X.stroke(el(0,-112,33,32));raya(`M${V[0]} ${V[1]}L${V[0]-16} ${V[1]+15}`,'#8a5a34',4);cir('#fdf6e6',V[0]-18,V[1]+17,8)}
 X.restore()}
// una fila que cruza la escena. y es la altura de las caras, como antes
function gentio(t,y,n,e,q,salta,W=1440,modo){const s=e*.74,o=(y*7|0)%18;for(const par of[0,1])for(let i=par;i<n;i+=2){const z=(i*7+o)%18;persona(z,(i+.5)*W/n+((i*37)%11-5)*W/n*.035,y+158*s+(par?7:-7)*e+((i*13)%5-2)*2,s,t,q,modo,(i*5+o)%3==1&&GEN[z].r!='club'?-1:1)}}
// los dirigentes, de espaldas y mirando al Chiqui. Uno solo no levanta la mano
const TRJ=['#2c3a6b','#4a4f5e','#6b3a3f','#38495a','#5a4a3a','#253056','#51455f'];
function dirigente(i,x,y,e,t,al,mira,solo){t=quieto?i:t+i*2.3;const P=PIE4[(i*3+1)%5],c=TRJ[i%7],hr=i%5,C=['#241a1e','#cfd2da','#4b2a18','#17120f','#8a5a34'][(i*2)%5],b=Math.sin(t*1.6)*1.6,in_=Math.sin(t*.7)*.025;en(x,y+(solo?16:0),e,()=>{
 if(!solo&&al>0){const s=i%3==1?-1:1,te=Math.sin(t*(2.2+i%3*.5))*5*al,yy=mix(60,-122-i%4*12,al),hx=s*(66+te);f(tubo(s*56,34,s*(84-al*8),mix(70,-34,al),hx,yy,19,12),c,1);f(tubo(hx-s*.6,yy-2,hx,yy-6,hx,yy-10,12.6,12),'#fbf7ef',.4);f(tubo(hx,yy-10,hx,yy-14,hx,yy-18,9,9),P,.4);mano(hx,yy-24,-PI/2+te*.02,1.25,'abre',P,s)}
 const to=D('M-76 190V44Q-74 12 -34 2Q0 -8 34 2Q74 12 76 44V190Z');f(to,c,1.6);dentro(to,()=>{raya('M0 10V190','#101a4455',2.4);raya('M-52 60Q-48 110 -52 180M52 60Q48 110 52 180','#101a442e',3)});f(D('M-22 4Q0 -9 22 4L18 13Q0 3 -18 13Z'),'#fbf7ef',.4);
 X.translate(mira*7,b);X.rotate(in_+mira*.05+(solo?Math.sin(t*3)*.05:0));f(tubo(0,2,0,-8,0,-22,14,14),P,.7);
 if(mira){f(D(`M${mira*30} -52q${mira*13} 8 ${mira*5} 13l${-mira*8} 3Z`),P,.3)}
 for(const s of[-1,1])if(s!=mira)f(el(s*33,-42,6.5,10),P,.6);cab(0,-46,32,37,.7,P,1.2);
 if(hr==1){f(D('M-33 -44Q-32 -20 -20 -14Q0 -8 20 -14Q32 -20 33 -44Q26 -34 0 -33Q-26 -34 -33 -44Z'),C,.7);X.fillStyle='#ffffff55';X.fill(el(9,-72,10,5,.4))}
 else if(hr==3){f(D('M-34 -46C-36 -96 36 -96 34 -46Q38 -4 26 14Q0 22 -26 14Q-38 -4 -34 -46Z'),C,1);raya('M-10 -80Q-16 -30 -12 8M10 -80Q16 -30 12 8','#ffffff26',3)}
 else{f(D('M-33 -40C-38 -98 38 -98 33 -40Q30 -22 18 -18Q0 -12 -18 -18Q-30 -22 -33 -40Z'),C,1);raya('M0 -84Q-12 -76 -10 -64',"#ffffff33",2.6);if(hr==4)raya('M-14 -60q14 8 28 0M-16 -46q16 8 32 0','#101a4440',2)}
 if(solo)for(let z=0;z<3;z++){const u=(t*.8+z*.33)%1,s=z%2?1:-1;X.globalAlpha=1-u;f(D(`M${s*(38+u*16)} ${-70+u*26}q5 7 0 11q-6-3 0-11Z`),'#bfe9ff',.2);X.globalAlpha=1}})}
function asamblea(t,tp,p){const al=i=>p==0?clampo((tp-1.1-(i*37%11)*.09)/.3):p==1?1:1-clampo((tp-(i%5)*.12)/.35),su=u=>u*u*(3-2*u),x0=i=>40+i*136;for(let i=0;i<11;i++)dirigente(i+3,x0(i),838,.82,t,su(al(i)),p==1?Math.sign(5.2-i):0);for(let i=0;i<9;i++){const x=72+i*162;dirigente(i,x,936,1.22,t,su(al(i+5)),p==1&&i!=4?Math.sign(4-i):0,i==4)}}
const KIT_=i=>CAN.CLUB[i].k;

// ---------- lo que suma el juego: vestir la historia con cualquier club, más lugares, tarjetas y objetos
const HA={chiqui:332,bombero:306,arbitro:304,canchero:140,norma:265,hincha:300,elvar:262,tractor:275,cabezon:300,roman:300,pulga:210,brujita:345,perro:125,zurdo:330,pibe:285,tanque:290,loco:315,capitan:310};
function viste(k,ci,cn){if(CI===ci)return;KT=k;CI=ci;CN=cn.toUpperCase();AM=k.a;AZ=k.b;for(const n in GU)delete GU[n];fSec=fMoj=fDec=null;AC.club(k);pintaBuffet()}
const propio=()=>GU.propio||(GU.propio=estadio(CI,'buena'));
const camino=(et,g)=>{const v=FLE.slice(0,3).map(q=>q[3]);FLE.slice(0,3).forEach((q,i)=>q[3]=i<et?1:undefined);g();FLE.slice(0,3).forEach((q,i)=>q[3]=v[i])};
const paredes=()=>{R('#7c4a34',0,0,1440,900);for(let i=0;i<12;i++)R('#8f5a3e',i*128,0,63,720);R('#5a3324',0,0,1440,14);R('#5a3324',0,654,1440,11);R('#5b3222',0,663,1440,237);for(let i=0;i<9;i++)pol('#6d3f2a',720+(i-4.5)*142,663,720+(i-4)*142,663,720+(i-4)*248,900,720+(i-4.5)*248,900)};
// el mapa del torneo en la pared: ev es cuánto creció, et hasta dónde llegaste
function sala(et,ev,limpia){poner(guarda('sala_'+et+ev+(limpia||0),()=>{paredes();const e0=etapa,t0=T1;etapa=ev;T1=-9;en(0,0,.75,()=>camino(et,()=>{mapa(9);if(ev==2&&!limpia)desborde()}));etapa=e0;T1=t0;
 const[x,y]=px(et);X.strokeStyle='#e02436';X.lineWidth=7;X.beginPath();X.ellipse(x*.75,y*.75,92,40,-.04,0,7);X.stroke();
 if(!limpia){en(530,468,.75,()=>{f(D('M0 0h236v112h-236Z'),'#1c8a4a',1);txt('DÍAS SIN CAMBIAR EL FORMATO',118,26,18,'#fdf6e6');txt('0',118,74,58,'#ffc928')})}}))}
function prensa(){poner(guarda('prensa',()=>{R('#1b2350',0,0,1440,900);R(KT.a,120,60,1200,520);for(let j=0;j<4;j++)for(let i=0;i<8;i++)if((i+j)%2)R(KT.b,120+i*150,60+j*130,150,130);R('#10163a55',120,60,1200,520);R('#fdf6e6',470,84,500,64,8);txt('SALA DE PRENSA',720,117,36,'#141b40');R('#2c3568',0,640,1440,260);R('#232b58',0,640,1440,14);for(const x of[170,1270])R('#0f1534',x-6,120,12,540);for(const x of[170,1270]){R('#dfe5f5',x-60,84,120,52,8);X.fillStyle='#fff6d61c';pol('#fff6d614',x-50,136,x+50,136,x+(x<700?520:-520)+160,900,x+(x<700?520:-520)-200,900)}}))}
function mesa(){R('#0a103355',250,846,940,30,14);R('#6b4126',270,690,900,170,8);R('#8b5a36',250,672,940,26,8);[KT.a,'#fff',KT.b,'#ffc928','#d8202f'].forEach((c,i)=>en(430+i*74,674,1,()=>{raya('M0 0V-52','#30323e',7);f(D('M-13-78h26v30h-26Z'),c,.8);f(el(0,-88,12,14),'#3a3c4a',.6)},(i-2)*.05))}
function palco(){poner(guarda('palco',()=>{R('#3a2230',0,0,1440,900);X.drawImage(propio()[1],0,60,1440,900,140,70,1160,560);R('#ffffff14',140,70,1160,560);pol('#ffffff1c',420,70,560,70,380,630,240,630);for(const x of[130,520,910,1296])R('#5b3322',x,60,16,580);R('#5b3322',130,56,1182,16);R('#5b3322',130,622,1182,18);for(const s of[0,1]){const x=s?1300:0;R('#8f1424',x,0,140,700);for(let i=0;i<4;i++)R('#6d0d1a',x+i*36+8,0,12,700)}R('#4a2c3a',0,690,1440,210);R('#5e394b',0,690,1440,12)}))}
function cabina(){poner(guarda('var',()=>{R('#232a52',0,0,1440,900);for(let i=0;i<13;i++)R('#2b3363',i*116,0,58,660);R('#171d3e',0,650,1440,250);for(let i=0;i<4;i++)R('#1e2550',0,700+i*54,1440,20);R('#fdf6e6',86,120,270,150,8);txt('SILENCIO',221,170,44,'#b3142a');txt('ESTAMOS MIRANDO',221,220,27,'#141b40');X.globalCompositeOperation='screen';const d=X.createRadialGradient(720,480,40,720,480,620);d.addColorStop(0,'#5fd0c066');d.addColorStop(1,'#5fd0c000');X.fillStyle=d;X.fillRect(0,0,1440,900);X.globalCompositeOperation='source-over'}))}
const CUERPO=['zurdo','pibe','tanque','loco','capitan'];
// un cuadro cualquiera de la historia. s: {bg, ac:[[quién,x,y,tamaño]], pr, et, ev}
function escenaH(c,s,t,tp,paso,h){X=c;c.setTransform(1,0,0,1,0,0);const b=s.bg;
 if(b=='buffet')return buffet(t,h,s.con);if(b=='riego')return riego(t,h,paso,tp);if(b=='barracas'||b=='gano')return barracas(t,h,b=='barracas'&&!paso?1-clampo((tp-3)/1):0,b=='gano');if(b=='final')return FINES[s.id](t,s.asc,tp);
 if(b=='sala')sala(s.et||0,s.ev||0);else if(b=='prensa')prensa();else if(b=='palco')palco();else if(b=='var')cabina();else if(b=='gala')gala(t,s.riv);else if(b=='vest')poner(s.asc?chico():grande());else if(b=='calle'){poner(calle());gentio(t,540,19,.84,KT);gentio(t+4,592,13,1.12,KT)}else if(b=='noche')poner(noche(1));else if(b=='estadio'||b=='cinco')poner(propio()[b=='cinco'?Math.floor(t*2)%2:0]);
 if(b=='cinco')AC.fila(X,t,[],'',0);if(s.pr)PROP[s.pr]?.(t,tp,paso,0);
 for(const[id,x,y,e]of s.ac||[])CUERPO.includes(id)?jug(id,t,x,y,e,s.fe?'festejo':'parado'):actor(id,x,y,e,t+x*.01,h(id));
 if(b=='prensa')mesa();if(s.pr)PROP[s.pr]?.(t,tp,paso,1)}
// el estadio de la final: mitad y mitad, de noche, con la copa en el medio
function gala(t,riv){const g=GU['gala'+riv]||(GU['gala'+riv]=estadio(CI,{p:'buena',e:2,dos:riv}));poner(g[quieto?0:Math.floor(t*2.6)%2]);const Q=KIT_(riv);X.save();X.globalCompositeOperation='screen';for(let i=0;i<4;i++){const x=[90,450,990,1350][i],a=Math.sin(t*.6+i*1.7)*330;pol('#ffe9b81c',x-14,0,x+14,0,x+a+130,900,x+a-130,900)}X.restore();for(let i=0;i<14;i++){const x=(i+.5)*103;persona((i*7+3)%18,x,520+(i%2)*10,.62,t,x<720?KT:Q,'fiesta')}papeles(t,KT,36);papeles(t+5,Q,36);const d=X.createRadialGradient(720,560,30,720,560,330);d.addColorStop(0,'#fff3c466');d.addColorStop(1,'#fff3c400');X.fillStyle=d;X.fillRect(390,230,660,660)}
const PROP={
 drones(t,tp,p,fr){if(fr)return;const s='GRACIAS CHIQUI',cae=[0,11,12,13];[...s].forEach((c,i)=>{const j=cae.indexOf(i),u=j<0?0:Math.max(0,(p>1?9:p==1?tp-j*.5:0));const y=230+Math.sin(t*2+i)*7+u*u*420;if(y>960)return;const x=250+i*72;X.globalCompositeOperation='screen';cir('#7fd4ff2e',x,y,46);X.globalCompositeOperation='source-over';txt(c,x,y,76,'#d9f3ff')})},
 bolilleros(t,tp,p,fr){if(!fr)return;[[330,700,1.5],[560,740,1.05],[720,770,.7]].forEach(([x,y,e],i)=>en(x,y,e,()=>{f(D('M-50 78L-26 20H26L50 78Z'),'#6b4126',1);X.fillStyle='#dff1f6aa';X.fill(el(0,-20,66));for(let j=0;j<8;j++){const a=j*.8+t*(2+i);f(el(Math.cos(a)*36,-20+Math.sin(a*1.3)*34,13),j%2?KT.a:'#fdf6e6',.5)}X.strokeStyle='#c9cede';X.lineWidth=5;X.stroke(el(0,-20,66))}))},
 copa(t,tp,p,fr){if(fr&&p)copon(980,870,1.05,KT)},
 copafinal(t,tp,p,fr){if(fr)en(1080,872,1,()=>{f(D('M-86-118H86L74 0H-74Z'),'#8f1424',1.4);f(D('M-96-132H96V-114H-96Z'),'#c9303f',.6);copon(0,-130,1.55,{a:'#fff',b:'#8cc8ec'});for(let i=0;i<3;i++){const u=(t*.7+i/3)%1,x=[-46,30,8][i],y=[-330,-300,-372][i];X.globalAlpha=Math.sin(u*PI);raya(`M${x-9} ${y}h18M${x} ${y-9}v18`,'#fffbe0',3)}X.globalAlpha=1})},
 libro(t,tp,p,fr){if(fr)en(960,560,1,()=>{f(D('M-210-140H-6V150H-210ZM6-140H210V150H6Z'),'#fdf6e6',2);txt('PÁGINA 1',-108,-96,22,'#8c93a8');txt('PÁGINA 2',108,-96,22,'#8c93a8');txt('Consultar.',-108,10,40,'#141b40');txt('Ver página 1.',108,10,34,'#141b40')},-.03)},
 votan(t,tp,p,fr){if(fr)asamblea(t,tp,p)},
 adelantado(t,tp,p,fr){if(fr)copon(1130,866,1.1,{a:'#d8202f',b:'#fff'})},
 cartel(t,tp,p,fr){},
 foto(t,tp,p,fr){if(fr)en(480,790,1.05,()=>{f(D('M-132-86H132V86H-132Z'),'#c99434',1.3);R('#9fd0ea',-116,-70,232,140);f(D('M-140-94H140L128 84L60 70L0 92L-64 72L-134 88Z'),'#fff',1.4)},Math.sin(t)*.01)}};
// ---------- tarjetas de decisión que faltaban. Se ve de x 80 a 480, y 0 a 300
const noc=()=>{R('#141b4a',0,0,560,300);for(let i=0;i<9;i++)R('#1d265c',i*66,90+i*53%50,60,240)},verde=()=>{R('#8ccbef',0,0,560,120);R('#4f9f4f',0,120,560,200);R('#5fb05a',0,170,560,50)};
const pelo=(x,y,r,c,n)=>{cir('#0a103340',x+6,y+r*.98,r*.7);f(el(x,y,r),c,2);if(n){cir('#fdf6e6',x,y,r*.55);txt(n,x,y+3,r*.8,'#141b40')}};
Object.assign(CARTA,{
 picante:t=>{R('#8a2436',0,0,560,300);cir('#a8354a',280,160,150);for(let i=0;i<5;i++)en(140+i*70,290,1,()=>{raya('M0 0V-80','#30323e',10);f(D('M-19-124h38v46h-38Z'),['#ffc928','#fff','#4f6fd8','#fff','#ffc928'][i],1);f(el(0,-138,17,20),'#3a3c4a',.8)},(i-2)*.07);en(280,96,1.5+Math.sin(t*7)*.05,()=>{f(D('M0-56Q38-14 26 14Q16 36 0 36Q-18 36-26 12Q-30-8-12-22Q-12-8-4-6Q-10-34 0-56Z'),'#ff7a1a',1);f(D('M2-14Q18 6 10 22Q0 32-10 22Q-14 6 2-14Z'),'#ffd21f',.4)})},
 calma:t=>{R('#5fb0a8',0,0,560,300);cir('#7cc6bc',280,150,150);en(280,206,1.6,()=>{f(D('M-60-50H46Q46 22 12 30H-28Q-60 20-60-50Z'),'#fdf6e6',1.5);raya('M48-34q34 0 26 26q-8 18-36 16','#fdf6e6',9);f(el(-7,-50,53,10),'#b98a3a',.5);f(D('M-70 34H60Q40 48-6 48Q-50 48-70 34Z'),'#e8dcc0',.8)});for(let i=0;i<3;i++){X.globalAlpha=.6;raya(`M${244+i*30} 100q${12*Math.sin(t*2+i)}-18 0-36`,'#fff',7)}X.globalAlpha=1},
 bol1:t=>{R('#0c1138',0,0,560,300);CARTA_gente(t,1);pelo(280,190,74,'#e02436','1')},
 bol2:t=>{verde();for(const[x,y,a]of[[150,220,60],[420,250,70],[300,150,40]]){X.fillStyle='#8a653a';X.fill(el(x,y,a,a*.24))}pelo(280,180,74,'#2f7ad0','2')},
 cinta:t=>{verde();X.fillStyle='#c39a5e';X.fill(el(290,220,190,60));en(250,214,1,()=>{R('#c9cede',-120,-16,260,32);R('#aeb4c4',-120,-16,260,6);R('#c9cede',-20,-60,34,130)},-.14);en(420,150,1.5,()=>{f(el(0,0,40),'#c9cede',1.2);f(el(0,0,18),'#8a6a42',.6)})},
 manguera:t=>{verde();X.fillStyle='#6b4a2e';X.fill(el(250,248,200,44));X.fillStyle='#8fb6cc';X.fill(el(240,246,150,28));raya('M480 60Q380 40 400 130Q420 190 330 150','#1c8a4a',18);raya('M336 154L306 138','#ffc928',20);for(let i=0;i<16;i++){const u=(t*1.4+i/16)%1;X.fillStyle='#d9f3ff';X.fill(el(300-u*120,136+u*u*120+(i%4-1.5)*u*26,5,7))}},
 adoptar:t=>{R('#e9c98f',0,0,560,300);R('#c98a52',0,230,560,80);actor('perro',330,276,1.75,t,'calla');en(420,80,1.4+Math.sin(t*5)*.07,()=>f(D('M0 24Q-34-2-22-20Q-8-32 0-12Q8-32 22-20Q34-2 0 24Z'),'#e02436',.8))},
 devolver:t=>{R('#6a4a8f',0,0,560,300);R('#4c9a4d',0,236,560,80);actor('perro',330+Math.sin(t*2)*8,280,1.4,t,'calla');for(const x of[130,440])banderon(x,90,x<200?90:-90,60,{a:'#d8202f',b:'#fff'},t)},
 mate:t=>{R('#1c2338',0,0,560,300);cir('#2f3a5e',280,150,150);en(230,214,1.7,()=>{f(D('M-34-44Q-50 20 0 34Q50 20 34-44Z'),'#8a4a22',1.4);f(el(0,-44,34,9),'#5f8a2f',.4);raya('M8-44L34-98l14-4','#c9cede',7)});en(408,130,1,()=>{f(el(0,0,56),'#fdf6e6',1.5);const a=t*1.6;raya('M0 0V-38','#141b40',7);raya(`M0 0L${Math.sin(a)*30} ${-Math.cos(a)*30}`,'#d8202f',5)})},
 moneda:t=>{R('#2f7d52',0,0,560,300);cir('#3a9462',280,150,150);const q=Math.abs(Math.cos(t*4));en(280,140-Math.abs(Math.sin(t*2))*34,1,()=>{X.scale(1,.2+.8*q);f(el(0,0,78),'#e0a92e',2);f(el(0,0,60),'#ffc928',.6);txt('?',0,6,84,'#8a6420')})},
 oscuras:t=>{noc();R('#0a0f30',0,210,560,90);en(280,240,1.5,()=>{f(D('M-16-60H16V20H-16Z'),'#fdf6e6',1);const q=Math.sin(t*9)*2;X.globalCompositeOperation='screen';cir('#ffc92830',0,-90,90);X.globalCompositeOperation='source-over';f(D(`M0-122Q${20+q}-92 12-76Q0-64-12-76Q${-18+q}-94 0-122Z`),'#ffc928',.4)})},
 esperar:t=>{R('#0c1138',0,0,560,300);CARTA_gente(t,2);for(const x of[150,410]){R('#3b416f',x-4,60,8,150);R('#11163f',x-52,30,104,38,5);for(let i=0;i<8;i++)cir('#fffbe0',x-38+i%4*25,40+(i>3)*18,8);pol('#ffe9b826',x-50,68,x+50,68,x+130,300,x-130,300)}},
 primero:t=>{verde();pelo(280,170,96,'#ffc928','1')},segundo:t=>{verde();pelo(280,170,96,'#9fb2e8','2')}});
function CARTA_gente(t,v){const y=v==2?178:104;gentio(t,y,9,.62,KT,0,560);gentio(t+3,y+62,7,.86,KT,0,560)}
const QUIEN={media:'loco',conferencia:'cabezon',bolillas:'norma',canchero:'canchero',banderazo:'hincha',perro:'perro',mate:'roman',luz:'bombero',orden:'roman'};
function decide(c,id,t){X=c;c.setTransform(1,0,0,1,0,0);fDec=fDec||lona(1440,900,g=>{g.filter='blur(7px)';g.drawImage(fBuf,-10,-10,1460,920);g.filter='none';R('#10163ac4',0,0,1440,900)});X.drawImage(fDec,0,0);cir('#ffc92822',236,560,230);const q=QUIEN[id];q=='loco'?AC.solo(X,'loco',t,236,846,1.12):actor(q,236,846,{canchero:2.4,perro:2,cabezon:1.3}[q]||1.36,t,'calla')}
// tarjeta de una tanda o de una carrera
function tarjeta2(g,o){X=g;X.setTransform(1,0,0,1,0,0);R('#141b40',0,0,1200,1200);R(o.k.a,0,0,1200,18);R(o.k.b,0,18,1200,10);
 txt('Desde los doce pasos',60,82,44,'#fdf6e6','left','Lobster,cursive');txt(o.arriba,1140,82,34,'#fdf6e6','right');X.font='100px Lobster,cursive';const w=X.measureText(o.n).width;txt(o.n,60,190,w>1080?100*1080/w:100,'#ffc928','left','Lobster,cursive');txt(o.s,60,276,32,'#fdf6e6','left','Barlow,"Segoe UI",sans-serif',1080);
 if(o.tanda){o.tanda.forEach(([n,l],j)=>{const y=400+j*116;txt(n,60,y,46,'#fdf6e6','left',an_,480);const e=Math.min(64,560/Math.max(5,l.length));l.forEach((v,i)=>{cir(v?'#3ce07a':'#ff4655',590+i*e,y,e*.36);if(!v)raya(`M${590+i*e-9} ${y-9}l18 18m0-18l-18 18`,'#fff',5)})})}
 o.filas.forEach(([l,v],i)=>{const x=60+(i%2)*(o.tanda?290:340),y=(o.tanda?680:380)+(i>>1)*150;txt(l,x,y,28,'#fdf6e6','left','Barlow,"Segoe UI",sans-serif');txt(v+'',x,y+62,70,'#ffc928','left',undefined,310)});
 txt('¿Y vos hasta dónde llegás?',60,1118,40,'#fdf6e6','left','Lobster,cursive');AC.club(o.k);X=g;cir('#26306b',900,1010,250);X.save();X.beginPath();X.rect(560,560,640,612);X.clip();jug('zurdo',.4,700,1168,1.2,o.gana?'festejo':'parado');jug('loco',.4,1100,1168,1.16,o.gana?'festejo':'parado');actor('chiqui',892,1172,1.42,.6,'habla');X.restore();R(o.k.b,0,1172,1200,10);R(o.k.a,0,1182,1200,18)}
const FINES={zona,repechaje,salvado,finalista,campeon,secreto,cierre};
return{hinchas(c,t,L){X=c;for(const[i,x,y,e,q,m,s]of L)persona(i,x,y,e,t,q,m,1,s)},copa(c,x,y,e,q){X=c;copon(x,y,e,q)},viste,escena:escenaH,decide,carta,sala:(c,et,ev)=>{X=c;c.setTransform(1,0,0,1,0,0);sala(et,ev,1)},tarjeta,tarjeta2,HA}
})();

// ---------- Camisetas, estadios y ambientes de los 64 clubes ----------
const h6=c=>c.length==4?'#'+[...c.slice(1)].map(q=>q+q).join(''):c,lum=c=>{const n=parseInt(h6(c).slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
// número legible sobre cualquier diseño
const KIT=T.map((t,i)=>{const[a,b,s,m]=[t.a,t.b,t.s,t.m].map(h6),mitad=t.p==1||t.p==4?(lum(a)+lum(b))/2:lum(a);return{a,b,s,m,v:m==b?a:b,p:t.p,c:mitad>.56||b=='#ffffff'&&t.p==1?'#17171c':'#ffffff',id:i}});
// apodo o barrio para los trapos, y en qué tamaño de cancha juega: 0 ascenso, 1 barrio, 2 grande
const LUG=[['LA PATERNAL','EL BICHO',1],['TUCUMÁN','EL DECANO',1],['BANFIELD','EL TALADRO',1],['BARRACAS','EL GUAPO',1],['ALBERDI','EL PIRATA',2],
['LA BOCA','XENEIZES',2],['SANTIAGO','FERROVIARIOS',2],['VARELA','EL HALCÓN',1],['MADRYN','AURINEGROS',0],['RIESTRA','EL MALEVO',0],
['LA PLATA','PINCHAS',2],['EL BOSQUE','EL LOBO',1],['MENDOZA','GIMNASIA',1],['GODOY CRUZ','EL TOMBA',1],['PARQUE PATRICIOS','EL GLOBO',2],
['AVELLANEDA','EL ROJO',2],['MENDOZA','LA LEPRA',1],['ALTA CÓRDOBA','LA GLORIA',1],['LANÚS','GRANATES',2],['ROSARIO','LA LEPRA',2],
['VICENTE LÓPEZ','CALAMARES',1],['AVELLANEDA','LA ACADEMIA',2],['NÚÑEZ','MILLONARIOS',2],['ARROYITO','CANALLAS',2],['BOEDO','EL CICLÓN',2],
['JUNÍN','EL VERDE',1],['CÓRDOBA','LA T',2],['VICTORIA','EL MATADOR',1],['SANTA FE','TATENGUES',2],['LINIERS','EL FORTÍN',2],
['MAR DEL PLATA','EL TIBURÓN',1],['FLORESTA','EL ALBO',1],['ALMAGRO','TRICOLORES',1],['CASANOVA','LA FRAGATA',1],['SARANDÍ','EL VIADUCTO',1],
['VILLA CRESPO','BOHEMIOS',1],['RAFAELA','LA CREMA',1],['CHACARITA','FUNEBREROS',1],['SANTA FE','SABALEROS',2],['NÚÑEZ','EL DRAGÓN',0],
['MORÓN','EL GALLO',1],['RÍO CUARTO','EL LEÓN',1],['CABALLITO','VERDOLAGAS',1],['JUJUY','EL LOBO',1],['LOMAS','MILRAYITAS',1],
['QUILMES','CERVECEROS',1],['NUEVA ITALIA','ACADEMIA',0],['LA CIUDADELA','EL SANTO',1],['SAN JUAN','VERDINEGROS',1],['TEMPERLEY','GASOLEROS',1],
['MERLO','ARGENTINO',0],['QUILMES','EL MATE',0],['BERAZATEGUI','NARANJAS',0],['ADROGUÉ','TRICOLORES',0],['AGRONOMÍA','CARTEROS',0],
['MASCHWITZ','ARMENIO',0],['LAFERRERE','EL VERDE',0],['MERLO','EL CHARRO',0],['DOCK SUD','EL DOCKE',0],['JÁUREGUI','CANARIOS',0],
['MATADEROS','CHICAGO',0],['SAN MIGUEL','EL VERDE',0],['ESCALADA','TALLERES',0],['CAMPANA','VIOLETAS',0]];
const AMB=['ola','pulso','bombo','silbido','apuro','empujon'],FIJO={'Boca Juniors':'ola','Rosario Central':'pulso','Chacarita':'bombo','Banfield':'silbido','Nueva Chicago':'apuro','Dock Sud':'empujon','Barracas Central':'apuro'};
CAN.registra(Object.fromEntries(T.map((t,i)=>[i,{n:t.n,e:LUG[i][2],k:KIT[i],t:LUG[i].slice(0,2),h:FIJO[t.n]||AMB[(i*5+2)%6]}])));
const CL=CAN.CLUB,BAR=id('Barracas Central');
const HOST={empujon:['Te empujan a gritos','La flecha pega un volantazo cada tanto. Justo antes se pone naranja.'],apuro:['Te apuran','Tenés cuatro segundos para patear.'],silbido:['La silbatina crece','La flecha arranca lenta y acelera cada segundo. No dudes.'],bombo:['El bombo manda','La flecha avanza a golpes. Agarrale el ritmo.'],ola:['La tribuna late','La flecha se acelera cuando la tribuna salta. Pateá cuando toma aire.'],pulso:['Te tiembla el pulso','La flecha avanza temblando, pero va adonde la ves.']};
const PAS={buena:['Pasto impecable','La pelota sale como siempre.'],seca:['Cancha pelada','La pelota sube más rápido. Soltá antes el clic.'],barro:['Cancha embarrada','La pelota sube menos y tarda más en llegar.'],pozo:['Pozo en el punto penal','La pelota se desvía hacia el lado del pozo.']};
// en pantalla táctil las explicaciones hablan de toques
const TACTIL=matchMedia('(pointer:coarse)').matches,tq=s=>TACTIL&&s?s.replace(/hacé clic en/g,'tocá').replace(/dos clics/g,'dos toques').replace(/\bclic\b/g,'toque'):s;
for(const k in PAS)PAS[k][1]=tq(PAS[k][1]);
const FILA=AC.FILA,NOM=i=>AN.PJ[i].n;
// tus cinco son solo tuyos: el otro lado patea con el plantel de su club
const equipoDe=l=>l?AN.plantel(S.match.b):FILA,estilo=i=>EST[AN.rol(i)];

// ---------- Sonido: todo generado, sin grabaciones ----------
// La tribuna se arma persona por persona: cada una tiene su tono, su garganta y su demora, y pasa por las vocales de lo que grita.
let ac,sal,tri,mur,sil,aire,uB=-1,uAv=false,uL=0;
const SON={};
const guarda=(n,L,R,nivel)=>{let s=0;for(let i=0;i<L.length;i++)s+=L[i]*L[i]+R[i]*R[i];const k=nivel/Math.sqrt(s/L.length/2);for(let i=0;i<L.length;i++){L[i]=Math.tanh(L[i]*k*.8)/.8;R[i]=Math.tanh(R[i]*k*.8)/.8}const b=new AudioBuffer({length:L.length,numberOfChannels:2,sampleRate:HZ});b.copyToChannel(L,0);b.copyToChannel(R,1);SON[n]=b};
const EQF=[130,330,640,980,1470,2160,3060,4650],EQ={rugido:[1.1,-8.6,-1.2,0,3,8,-3.5,6.3],charla:[-11.3,-14.3,2,-2.8,.6,-2.6,.5,-16.6]};
async function ecualiza(n){const b=SON[n],ch=n=='charla',N=b.length,o=new OfflineAudioContext(2,ch?N*2:N,HZ),s=o.createBufferSource();s.buffer=b;s.loop=ch;let q=s;EQ[n].forEach((g,i)=>{const f=o.createBiquadFilter();f.type=i?i==7?'highshelf':'peaking':'lowshelf';f.frequency.value=i==7?4000:i?EQF[i]:190;f.Q.value=1.5;f.gain.value=g;q.connect(f);q=f});
 if(ch){const k=o.createConvolver(),M=HZ*.9|0,r=o.createBuffer(2,M,HZ),d=o.createGain();for(let c=0;c<2;c++){const a=r.getChannelData(c);for(let i=0;i<M;i++)a[i]=azar(-1,1)*Math.exp(-i/M*5.5)}k.buffer=r;d.gain.value=.35;q.connect(d).connect(o.destination);q.connect(k).connect(o.destination)}else q.connect(o.destination);
 s.start();const r=await o.startRendering();guarda(n,r.getChannelData(0).slice(-N),r.getChannelData(1).slice(-N),ch?.2:.26)}
// las gargantas se calculan aparte, en otro hilo: en el celular la portada no se traba mientras tanto
function prepararAparte(){let w,listo=0;const solo=()=>{if(!listo){listo=1;w&&w.terminate();preparar({guarda,ecualiza,camas})}};
 try{w=new Worker(new URL('./hilo-gargantas.js',import.meta.url),{type:'module'});let fila=Promise.resolve();w.onerror=solo;
  w.onmessage=({data:m})=>{listo=listo||.5;fila=fila.then(async()=>{if(m.fin){listo=1;w.terminate();return camas()}guarda(m.n,m.L,m.R,m.g);if(EQ[m.n])await ecualiza(m.n)}).catch(()=>{})}
 }catch{solo()}}
function camas(){if(!ac||mur.src||!SON.palmas)return;const c=(b,v,r)=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=r;s.connect(v);s.start(0,Math.random()*4);v.src=s};c(SON.charla,mur,1);c(SON.charla,mur,.96);c(SON.silba,sil,1);c(SON.silba,sil,.91)}
function wake(){try{if(!ac){ac=new AudioContext();sal=ac.createGain();tri=ac.createGain();const c=ac.createDynamicsCompressor(),k=ac.createConvolver(),h=ac.createGain(),N=ac.sampleRate*1.5|0,b=ac.createBuffer(2,N,ac.sampleRate);c.threshold.value=-7;c.knee.value=6;c.ratio.value=9;c.attack.value=.003;c.release.value=.18;
  for(let q=0;q<2;q++){const a=b.getChannelData(q);let y=0;for(let i=0;i<N;i++){y+=(azar(-1,1)-y)*.35;a[i]=y*Math.exp(-i/N*6)*(i<ac.sampleRate*.012?0:1)}}k.buffer=b;h.gain.value=.55;tri.connect(sal);tri.connect(k).connect(h).connect(sal);{const f=ac.createGain();f.gain.value=.7;sal.connect(c).connect(f).connect(ac.destination)}
  mur=ac.createGain();sil=ac.createGain();mur.gain.value=sil.gain.value=0;mur.connect(tri);aire=ac.createGain();aire.gain.value=0;{const f=ac.createBiquadFilter(),s=ac.createBufferSource(),z=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),a=z.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=azar(-1,1);f.type='lowpass';f.frequency.value=420;s.buffer=z;s.loop=true;s.connect(f).connect(aire).connect(sal);s.start()}sil.connect(tri);camas()}
  if(ac.state!='running')ac.resume();sal.gain.value=S.mute?0:1}catch{}}
const hay=()=>ac&&!S.mute;
// toca una masa de gente: tres capas corridas para que parezca una tribuna entera
function grita(n,g,w=0,lejos=0){if(!hay()||!SON[n])return;const t=ac.currentTime+w,v=ac.createGain();v.gain.value=g;let s=v;if(lejos){const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=1900;v.connect(l);s=l}s.connect(tri);for(const[r,d,q]of[[1,0,.75],[.93,.05,.6],[1.075,.085,.5]]){const b=ac.createBufferSource(),u=ac.createGain();u.gain.value=q;b.buffer=SON[n];b.playbackRate.value=r*azar(.99,1.01);b.connect(u).connect(v);b.start(t+d)}}
function noise(d,f,g,up=.01,w=0){if(!hay())return;const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;const s=ac.createBufferSource(),l=ac.createBiquadFilter(),v=ac.createGain(),t=ac.currentTime+w;s.buffer=b;l.type='bandpass';l.frequency.value=f;v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(g,t+up);v.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(l).connect(v).connect(sal);s.start(t)}
function tone(f,e,d,g,ty='sine',w=0){if(!hay())return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+w;o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(e,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(sal);o.start(t);o.stop(t+d)}
// silbato con bolita: dos tonos que baten y tiemblan
function silbato(){if(!hay())return;for(const[w,d]of[[0,.13],[.19,.42]]){const t=ac.currentTime+w,v=ac.createGain(),l=ac.createOscillator(),p=ac.createGain();v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.12,t+.015);v.gain.setValueAtTime(.12,t+d-.05);v.gain.linearRampToValueAtTime(.001,t+d);l.frequency.value=34;p.gain.value=.05;l.connect(p).connect(v.gain);l.start(t);l.stop(t+d);v.connect(tri);for(const f of[3820,3985]){const o=ac.createOscillator();o.frequency.value=f;o.connect(v);o.start(t);o.stop(t+d)}}noise(.55,3900,.07,.02)}
// caño de metal: golpe seco y armónicos torcidos que quedan sonando
function clank(){if(!hay())return;noise(.025,4200,1.6,.001);tone(190,70,.12,.6);for(const[f,g,d]of[[438,.42,1.9],[1047,.6,1.6],[1093,.34,1.5],[2016,.5,1.15],[3190,.36,.8],[4610,.24,.5],[6080,.14,.3]])tone(f,f*.998,d,g)}
const golLocal=()=>{grita('rugido',1.8);grita('gol',.7,.04);grita('gol',.4,.5);grita('palmas',.6,1.6);[.3,.65,1,1.35,1.7,2.05,2.4].forEach(w=>tone(105,48,.24,.45,'sine',w))};
const golVisita=()=>{grita('rugido',.13,.06,1);grita('gol',.12,.03);presion()<2&&grita('uh',.12,.3,1)};
const uhhh=(g=1,w=0)=>{grita('uh',1.15*g,w);grita('rugido',.22*g,w,1)},bieeen=(g=1)=>{grita('rugido',1.9*g,.12);grita('bien',.75*g,.1);grita('palmas',.75*g,1.3)};
setTimeout(prepararAparte,50);
function sonar(){
 if(!hay()||!capa)return;const m=S.match,h=hostil(),t=ac.currentTime,juega=ph=='aim'||ph=='run'||ph=='wait',tam=m.sin?.05:m.mitad?.55:m.final?1.28:[.7,.88,1.05][capa.e],feliz=ph=='res'?joy:0,sub=m.k>=serie()*2;
 // la tribuna le silba al visitante desde que acomoda la pelota hasta que patea
 const chifla=juega&&(visita(lado())||m.final)&&!m.sin&&!m.calmo&&m.perro!==m.k,pz=chifla?presion():0;
 mur.gain.setTargetAtTime(tam*(ph=='res'?(shot.o=='post'&&pt<.4?.06:feliz>0?.5:visita(shot.l)&&shot.o=='goal'?.03:.16):h=='ola'?.2+ola()*.3:h=='empujon'&&aviso()?.5:ph=='fly'?.14:chifla?.18+.05*pz:sub?.2+.1*Math.abs(Math.sin(clock*2.2)):.3),t,.13);
 sil.gain.setTargetAtTime(!chifla?(ph=='fly'&&visita(lado())&&aprieta()?.1*tam:0):h=='silbido'?.2+Math.min(arrow.t,6)*.06+.045*pz:tam*((ph=='run'?.36:.26)+.085*pz),t,chifla?.2:.12);
 // con la presión alta se escucha el corazón del que patea
 if(pz>1&&tira()&&!m.final&&clock>uL){uL=clock+(pz>2?.62:.86);tone(74,44,.13,.85);tone(64,40,.15,.6,'sine',.17)}
 const av=aviso()&&juega;if(av&&!uAv)grita('eh',.9*tam);uAv=av;
 const p=h=='bombo'?.5:.27,b=Math.floor(clock/p);if(b!=uB){uB=b;if(m.sin)return;if(h=='bombo'){if(ph!='res')tone(105,48,.24,.6),noise(.05,900,.15)}else if(juega){if([1,0,1,1,0,1,1,0][b%8])tone(105,50,.18,.22*tam)}}
}


// ---------- Cancha ----------
const CX=361,G={l:203,r:520,top:110,line:220},SPOT={x:361,y:374},HOME={x:361,y:188},Y0=-84,HH=600,XL=-119,VW=960,TAU=Math.PI*2;
const cv=$('c'),X=cv.getContext('2d');let sc=1,vx=XL,vw=VW,vy=Y0,vh=HH,cal=1,rect,capa=null,fondoM=null;
// celular acostado: se recorta cielo y pasto de más, así la cancha llena la pantalla y todo se ve más grande
const bajo=()=>innerHeight<=500&&innerWidth>innerHeight;
function size(){const w=innerWidth||1280,h=innerHeight||800,d=Math.min(devicePixelRatio||1,2),z=bajo();vh=z?clamp(VW*h/w,440,HH):HH;vy=z?428+(vh-440)*.55-vh:Y0;const k=Math.min(w/480,h/vh);vw=clamp(w/k,480,960);vx=clamp(CX-vw/2,XL,841-vw);const cw=vw*k,ch=vh*k;cv.style.cssText=`width:${cw}px;height:${ch}px;left:${(w-cw)/2}px;top:${(h-ch)/2}px`;sc=Math.min(TACTIL?1.7:2.2,k*d)*cal;cv.width=vw*sc;cv.height=vh*sc;rect={l:(w-cw)/2,t:(h-ch)/2,k};if(ph=='menu')telon();if(modo=='ele'){fila0();marcas()}girar()}
const view=()=>X.setTransform(sc,0,0,sc,-vx*sc,-vy*sc),hoja=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const pone=(c,dy=0,x0=XL,x1=XL+VW)=>{const q=c.width/VW;if(x0==XL&&x1==XL+VW)X.drawImage(c,XL,Y0+dy,VW,HH);else X.drawImage(c,(x0-XL)*q,0,(x1-x0)*q,c.height,x0,Y0+dy,x1-x0,HH)};
let papel=[],destellos=[],joy=0,feliz=-1;
function escenario(m){
 const local=m.home==1?m.b:m.a;AN.escala(clamp(sc,1,2));capa=CAN.armar(local,{p:m.pasto||'buena',e:m.e??(m.home==2?2:undefined),dos:m.home==2?m.b:null,z:clamp(sc,1,2)});
 const ks=m.home==2?[KIT[m.a],KIT[m.b]]:[KIT[local]];papel=Array.from({length:300},(_,i)=>{const k=ks[i%ks.length];return[Math.random(),Math.random(),Math.random(),i%5?(i%2?k.a:k.b):'#fff']});fElec=null;destellos=[];primeraFila(m)}
// RED es la sala online: solo existe en la copia que la incluye (j_sala.js). m.red marca una tanda contra otra persona
let RED=null;const parte=()=>S.match.final||S.match.red,humano=()=>S.match.dos||S.match.red;
const lado=()=>S.match.k%2==(S.match.rev?1:0)?0:1,mine=()=>lado()==0,tira=()=>mine()||!!S.match.dos,ataja=()=>!mine()||!!S.match.dos;
const serie=()=>S.match.n||5,lv=()=>{const b=S.match.lv||0;return b<2&&S.match.home<2&&visita(0)&&aprieta()&&chica()?b+1:b},muerte=()=>S.match.k>=serie()*2;
const enCasa=()=>S.match.giro&&muerte()&&S.match.home<2?1-S.match.home:S.match.home,visita=i=>parte()?true:enCasa()<2&&enCasa()!=i;
// la final: tribuna partida, cada hinchada le aprieta al rival y la presión se lleva por equipo
const rivalDe=()=>lado()?S.match.a:S.match.b;
const hostil=()=>{const m=S.match;if(!m||m.sin||m.calmo||m.perro===m.k)return'';if(m.final)return ph=='entra'?'':CL[rivalDe()].h;if(m.red)return presDe(lado())>0?CL[rivalDe()].h:'';return m.fuerte||visita(lado())?CL[m.home==1?m.b:m.a].h:''};
// la presión: 0 a 3, siempre sobre el visitante. Sube si erra, si convierte el local o si el penal define
const define=()=>{const m=S.match,l=lado();return[true,false].some(v=>{m.r[l].push(v);const w=winner();m.r[l].pop();return w>=0})};
const aprieta=()=>{const m=S.match;return!!m&&!m.sin&&!m.calmo&&m.perro!==m.k&&(parte()||enCasa()<2)},presDe=i=>Math.max(0,clamp((S.match.red&&muerte()?Math.max(1,S.match.pf[i]):S.match.pf[i])+(i==lado()&&ph!='res'&&define()?1:0),S.match.red?0:1,3)-cap(i)),presion=()=>!aprieta()?0:parte()?presDe(lado()):Math.max(0,clamp((S.match.pr||0)+(ph!='res'&&define()?1:0),0,3)-cap(lado()));
const local=()=>enCasa()==1?S.match.b:S.match.a,chica=()=>capa.e==0||capa.e==1&&catOf(local(),CATS0)>0,barrio=t=>CL[t].e==0||CL[t].e==1&&catOf(t,CATS0)>0;
const sufre=()=>visita(lado())?presion():0,FZA=[1,1.3,1.6,1.9];
const fza=()=>{const m=S.match;return(m.fuerte?1.3:1)*(m.mitad?.5:1)*(m.arr&&m.k<4?.5:1)*(visita(lado())&&aprieta()?(parte()?[1,1.1,1.25,1.5]:FZA)[presion()]:1)};
// en una cancha grande, con la presión al máximo, se juntan dos ambientes
const DOS={ola:'pulso',pulso:'ola',bombo:'pulso',silbido:'ola',apuro:'ola',empujon:'pulso'},hostil2=()=>{const h=hostil();return h&&capa.e==2&&sufre()==3?DOS[h]:''},amb=k=>hostil()==k||hostil2()==k;
// líos del ascenso: uno por penal como mucho, siempre avisado
const EVE={pelota:['Cayó otra pelota','Esperá que la saquen: la flecha arranca de golpe'],riego:['Se prendieron los regadores','Este penal va con barro: la pelota sube menos'],escondida:['Escondieron la pelota','Cuando aparezca, tenés tres segundos'],radio:['Te gritan de atrás del arco','La flecha pega un salto. Antes se pone naranja']};
const lio=()=>S.match.ev||'',demora=()=>({pelota:1.6,escondida:1.1})[lio()]||0,cesped=()=>lio()=='riego'?'barro':S.match.pasto;
// ---------- el estilo de cada pateador: algo a favor y algo en contra
const EST={zurdo:{vel:.75,vue:1.02,corre:1.25,mas:'Flecha lenta',men:'Pelota lenta',tip:'Corre despacio y la flecha va lenta. La pelota también.'},
 pibe:{vel:1.3,corre:.8,cree:.1,mas:'Amague creíble',men:'Flecha rápida',tip:'El arquero le cree más el amague. Corre apurado y la flecha va rápida.'},
 tanque:{vue:.92,sube:1.5,mas:'Pelota rápida',men:'Se le va alta',tip:'Sale fortísima y sube enseguida. Soltá antes.'},
 loco:{corre:1.03,loca:.85,mas:'Un clic más',men:'Flecha loca',tip:'Si te arrepentís, hacé un clic más antes de que patee.'},
 capitan:{vel:.92,mas:'Menos presión',men:'Sin sorpresas',tip:'Siente un punto menos de presión y la flecha va apenas más tranquila.'}};
for(const k in EST){EST[k].mas=tq(EST[k].mas);EST[k].tip=tq(EST[k].tip)}
const SENAL={zurdo:'Te espera. Si te tirás antes de tiempo, muchas veces cambia de palo.',pibe:'Es el que más amaga. El marcador rojo puede saltar al otro lado.',tanque:'Le pega muy fuerte. Si dudás, ya entró.',loco:'Cada tanto la pica al medio.',capitan:'No se pone nervioso. Casi nunca la tira afuera.'},SABE=2;
const est=(q,d=1)=>kk&&EST[kk.r][q]||d,cap=i=>kk&&kk.r=='capitan'&&i==lado()&&(tira()||S.match.red)&&['prep','wait','aim','run','fly'].includes(ph)?1:0,corre=()=>TUNE.run*(tira()||S.match.red?est('corre'):1);
// el rival juega: el gesto puede ser verdad o engaño, amaga con el marcador y, si te tirás antes, te ve y cambia
const AMA=[.12,.18,.25,.3,.35],VELOVE=[.3,.4,.5,.58,.65],AMQ=.62;
function planea(){const q=kk.r;kk.s=pick([-1,1]);kk.medio=q=='loco'&&Math.random()<.24;kk.pi={t:q,s:q=='loco'?(Math.random()<.42?1:0):pick([-1,1])}}
function amaga(){kk.am=null;kk.vio=0;if(Math.random()>AMA[lv()]+(kk.r=='pibe'?.18:0))return;const f=Math.random()<AMQ,s=Math.abs(shot.x-CX)<24?pick([-1,1]):-Math.sign(shot.x-CX);kk.am=f?{x:CX+s*rnd(36,96),y:rnd(130,200),f:1}:{x:shot.x,y:shot.y};const g=guia(),d=Math.max(.05,.45-g);kk.am.t=f?-d:0;kk.am.ad=Math.min(.84-g,f?d+rnd(.2,.27):rnd(.1,.22))}
// dónde está el marcador rojo ahora: primero el amague, si hay, y después el remate de verdad
function marca(){if(S.match.red)return RED.marca();if(!shot)return null;if(ph=='fly')return shot;const r=TUNE.run-pt,g=guia(),a=kk.am;return a&&r>g-a.t?(r<g+a.ad?a:null):a||r<g?shot:null}
function teVe(){if(kk.vio||!gk.t)return;const M=marca();kk.vio=1;if(M&&!M.f)return;const d=gk.t.x-CX,s=Math.sign(shot.x-CX);if(Math.random()>VELOVE[lv()]+(kk.r=='zurdo'?.16:0))return;if(Math.abs(d)<34){if(Math.abs(shot.x-CX)>=50)return;shot.x=CX+pick([-1,1])*rnd(70,140)}else if(s==Math.sign(d)||Math.abs(shot.x-CX)<24)shot.x=CX-Math.sign(d)*rnd(60,146);else return;shot.y=rnd(122,212);shot.pica=0;kk.vio=2}
// el carácter del arquero rival
const CAR={estudia:'Si repetís el lado, te espera ahí.',provoca:'Baila en la línea y casi no se come el amague.',adivina:'Se juega antes: el amague lo mata.'},CARS=['estudia','provoca','adivina'];
const caracter=(t,clas)=>{const i=t%3;return BIG.includes(t)||clas?['estudia','provoca']:[CARS[i]]},caracTx=(t,clas)=>{const c=caracter(t,clas);return c.length>1?['Arquero figura','Te espera donde repetís y casi no se come el amague.']:['Arquero '+c[0].replace('estudia','que estudia').replace('provoca','que provoca').replace('adivina','que adivina'),CAR[c[0]]]};
const tiene=k=>!humano()&&caracter(S.match.b,S.match.clas||S.match.final).includes(k),guia=()=>TUNE.lead[lv()]+(S.match.final?-.03:tira()?0:sufre()?sufre()*.015:visita(0)?-.02*presion():0);
const ola=()=>Math.max(0,Math.sin(clock*TAU/2.8)),golpe=()=>(clock/.5)%1,cadaE=()=>1.6/fza(),aviso=()=>!!arrow&&(amb('empujon')&&arrow.t%cadaE()>cadaE()-.5||lio()=='radio'&&tira()&&arrow.t%1.8>1.3);
function ritmo(){const R={ola:()=>1+ola()*.75,bombo:()=>golpe()<.42?1.75:.4,silbido:()=>.7+Math.min(arrow.t,6)*.24,empujon:()=>arrow.t>cadaE()&&arrow.t%cadaE()<.2?2.3:1,apuro:()=>1.2};let q=1;for(const h of[hostil(),hostil2()])if(R[h])q*=Math.max(.35,1+(R[h]()-1)*fza());if(lio()=='pelota')q*=1+.9*Math.max(0,1-arrow.t/1.3);if(tira()&&kk&&kk.r=='loco')q*=1+EST.loco.loca*(.62*Math.sin(arrow.t*3.7+1)+.38*Math.sin(arrow.t*7.9));return Math.min(2.6,q*(1+.07*sufre()))}
function limite(){const m=S.match,h=hostil();if(m.perro===m.k)return 0;let l=h=='apuro'?(muerte()?2.6:4/Math.sqrt(fza())):muerte()?4:0;if(m.final&&tira())l=Math.min(l||5,5);if(tira()&&sufre()==3)l=Math.min(l||4,4);if(lio()=='escondida')l=Math.min(l||3,3);if(m.reloj==1||m.reloj==2&&mine())l=l?Math.min(l,4):4;if(m.red)l=Math.min(l||8,8);return l}
const verX=()=>clamp(arrow.x+(amb('pulso')?(Math.sin(arrow.t*15)+.7*Math.sin(arrow.t*24+1))*(muerte()?17:13)*fza():0),CX-124,CX+124);
const alturaDe=()=>10+Math.max(0,arrow.hold-.04)*TUNE.rise*({seca:1.32,barro:.72}[cesped()]||1)*est('sube');

// ---------- Partido ----------
const HANDS=36;let msg2='',ph='menu',pt=0,clock=0,ball,gk,kk,arrow,shot,ptr={x:CX,y:160,on:false},msg='',msgT=0,net=9,netX=0,netY=0,gesto=['espera','espera',1];
const go=p=>{ph=p;pt=0},say=t=>{msg=t;msgT=0};
const vale=i=>S.match.doble&&i==serie()-1?2:1,goals=i=>(S.match.base?.[i]||0)+S.match.r[i].reduce((s,v,j)=>s+(v?vale(j):0),0);
function winner(){const[a,b]=S.match.r,x=goals(0),y=goals(1),n=serie(),q=l=>{let s=0;for(let j=l;j<n;j++)s+=vale(j);return s};if(a.length<=n&&b.length<=n){if(x>y+q(b.length))return 0;if(y>x+q(a.length))return 1;if(a.length<n||b.length<n)return-1}return a.length==b.length&&x!=y?(x>y?0:1):-1}
function start(o){S.match={r:[[],[]],k:0,us:[[],[]],at:0,...o};if(o.perro)S.match.perro=Math.random()*6|0;escenario(S.match);S.match.pr=o.pr??(capa.e==2?1:0);S.match.lad=0;S.match.ev='';S.match.uev=-9;if(o.final){S.match.pf=[2,2];return entrada()}next()}
// ---------- La final: el corazón que mueve la cámara y la entrada al estadio
const cor={t:0,u:0,p:9,g:0};
function latir(dt){const m=S.match;if(!m||!(m.final||m.red&&presion()>1))return;cor.t+=dt;cor.p+=dt;cor.g=Math.max(0,cor.g-dt*1.6);const n=ph=='entra'?1:m.dos?2:presion(),q=ph=='run'?.5:[1,.98,.82,.62][n];if(cor.t<cor.u||ph=='res'&&pt<1.1)return;cor.u=cor.t+q;cor.p=0;if(hay()){const g=ph=='entra'?.6:.7+.12*n;tone(74,42,.14,g);tone(62,38,.16,g*.72,'sine',.18)}}
// dos golpes por latido, como un corazón de verdad
const pulso=()=>{const g=(t,w)=>t<0?0:Math.min(1,t/.045)*Math.exp(-t/w);return g(cor.p,.1)+.65*g(cor.p-.18,.12)};
const zoomCor=()=>calm?1:1+pulso()*(.009+.006*(ph=='entra'?1:presion()));
function camara(){const m=S.match;if(!m.final||calm)return;const n=ph=='entra'?1:presion(),b=(ph=='run'?1.5:ph=='fly'?1.8:1)*(.35+.33*n)+cor.g*5,t=cor.t,dx=(Math.sin(t*31)+Math.sin(t*47.3+1)*.7)*b*.6,dy=(Math.sin(t*37+2)+Math.sin(t*53.1)*.7)*b*.6;let z=1.016+pulso()*(.009+.006*n),cy=240;
 if(ph=='entra'){const q=clamp((pt-.5)/3.6,0,1),e=q*q*(3-2*q);z*=mix(1.75,1,e);cy=mix(-84,240,e)}
 X.translate(CX+dx,cy+dy);X.scale(z,z);X.translate(-CX,-cy)}
function entrada(){ver('');const m=S.match;ph='entra';pt=0;cor.p=9;cor.g=0;ball=gk=kk=shot=arrow=null;msg=msg2='';joy=0;feliz=-1;ph='entra';$('ges').hidden=true;$('quit').hidden=false;cv.style.cursor='pointer';grita('rugido',1.5,.15);grita('palmas',.6,1.2);grita('rugido',1.2,2.6);for(const w of[.9,1.7,2.4,3.3])noise(.5,240,.5,.004,w),noise(.35,3000,.06,.01,w+.03)}
// banderones gigantes: bajan por la tribuna de cada hinchada
function banderones(q){const m=S.match,an=Math.min(262,vw/2-56),iz=Math.max(vx+14,-104),de=Math.min(vx+vw-14,826);[[m.a,iz,iz+an],[m.b,de-an,de]].forEach(([t,x0,x1],i)=>{const k=KIT[t],n=22,w=(x1-x0)/n,y0=Math.max(-22,vy+6),h=62*q;if(h<2)return;for(let j=0;j<n;j++){const o=calm?0:Math.sin(clock*2.6+j*.42+i*2)*3.4,u=j/n,x=x0+j*w,al=(c,a,b)=>{X.fillStyle=c;X.fillRect(x,y0+o+a*h,w+.6,(b-a)*h)};al(k.a,0,1);if(k.p==1){if((j>>2)%2)al(k.b,0,1)}else if(k.p==2){for(let z=0;z<3;z++)al(k.b,(z*2+1)/7,(z*2+2)/7)}else if(k.p==4){if(u>=.5)al(k.b,0,1)}else if(k.p==3){const c=clamp(u*1.3-.3,0,1),d=clamp(u*1.3,0,1);al(k.b,c,Math.max(c,d))}else if(k.p==6)al(k.b,.33,.67);else if(k.p==9){const c=.5-Math.abs(u-.5);al(k.b,c,Math.min(1,c+.4))}else{al(k.b,0,.16);al(k.b,.84,1)}const s=Math.cos(clock*2.6+j*.42+i*2);if(!calm){X.fillStyle=s>0?`rgba(255,240,205,${s*.16})`:`rgba(12,18,54,${-s*.3})`;X.fillRect(x,y0+o,w+.6,h)}}
  if(q>.9){const s=CL[t].t[0];X.font='30px Anton,Impact,sans-serif';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=6;X.strokeStyle='#10163a';X.strokeText(s,(x0+x1)/2,y0+h/2+1,230);X.fillStyle='#fff';X.fillText(s,(x0+x1)/2,y0+h/2+1,230)}})}
// reflectores que barren la tribuna, sin pasar por el arco
function reflectores(){X.save();X.beginPath();X.rect(XL,Y0,VW,HH);X.rect(G.l-10,G.top-8,G.r-G.l+20,G.line-G.top+10);X.clip('evenodd');X.globalCompositeOperation='screen';[[-60,-1],[210,1],[512,-1],[780,1]].forEach(([x,s],i)=>{const a=calm?0:Math.sin(clock*.7+i*1.6)*190;X.fillStyle='#ffe9b820';X.beginPath();X.moveTo(x-9,Y0+8);X.lineTo(x+9,Y0+8);X.lineTo(x+a+78,260);X.lineTo(x+a-78,260);X.fill()});X.restore()}
// fuegos en el cielo del estadio
function fuegos(t0){for(let i=0;i<7;i++){const u=(t0-i*.42)/1.25;if(u<=0||u>=1)continue;const x=[40,660,250,500,-50,760,361][i],y=-46+(i*17)%26+vy-Y0,k=KIT[i%2?S.match.b:S.match.a],r=12+58*(1-(1-u)**3);X.globalAlpha=1-u*u;X.lineCap='round';X.lineWidth=2.6;for(let j=0;j<18;j++){const a=j/18*TAU;X.strokeStyle=j%3?j%2?'#fff3c4':'#ffc928':lum(k.a)>.25?k.a:k.b;X.beginPath();X.moveTo(x+Math.cos(a)*r*.68,y+Math.sin(a)*r*.68+u*u*20);X.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r+u*u*26);X.stroke()}X.globalAlpha=1}}
const copaX=()=>Math.max(vx+44,84);
function pedestal(){const x=copaX(),y=318;X.save();X.globalCompositeOperation='screen';const d=X.createRadialGradient(x,y-40,4,x,y-40,70);d.addColorStop(0,'#fff0b088');d.addColorStop(1,'#fff0b000');X.fillStyle=d;X.fillRect(x-70,y-110,140,140);X.restore();X.fillStyle='#0a10334d';X.beginPath();X.ellipse(x,y+1,30,5,0,0,7);X.fill();poli('#8f1424',x-21,y-24,x+21,y-24,x+17,y,x-17,y);poli('#c9303f',x-24,y-28,x+24,y-28,x+24,y-23,x-24,y-23);PE.copa(X,x,y-27,.34,{a:'#ffffff',b:'#8cc8ec'})}
// la primera fila, persona por persona
let FILA1=[];
function primeraFila(m){FILA1=[];if(m.sin)return;const e0=capa.e==0?530:XL+14,n=capa.e==0?9:m.mitad?17:34,p=(XL+VW-10-e0)/n;for(let i=0;i<n;i++)FILA1.push([(i*7+(m.a*3+m.b))%18,e0+p*(i+.5)+(i*37%7-3),128+(i%2)*3,.215+(i%3)*.012])}
// en tres tiras que se turnan: cada persona se redibuja 20 veces por segundo y el partido sigue a 60
let TIR3=[],nT=0;const FY=40,FH=92;
function dibFila(m){if(!FILA1.length)return;const casa=enCasa(),H=Math.ceil(FH*sc),W=Math.ceil(VW*sc);if(!TIR3[0]||TIR3[0].width!=W||TIR3.de!=FILA1){TIR3=[0,1,2].map(()=>hoja(W,H,()=>{}));TIR3.de=FILA1;TIR3.v=0}
 nT++;for(const z of TIR3.v?TACTIL?nT%2?[]:[nT/2%3]:[nT%3]:[0,1,2]){const g=TIR3[z].getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(sc,0,0,sc,-XL*sc,-FY*sc);PE.hinchas(g,calm?1:clock,FILA1.filter((_,i)=>i%3==z).map(([i,x,y,e])=>{const de=casa==2?(x<CX?0:1):casa,mo=ph=='res'?(feliz==de?'fiesta':'sufre'):ph=='entra'?'fiesta':de==lado()?'nervios':undefined;return[i,x,y,e,KIT[de?m.b:m.a],mo,1]}))}TIR3.v=1;for(const c of TIR3)X.drawImage(c,XL,FY,W/sc,H/sc)}
function dibEntrada(m){const by=vy+vh-516;const k=(a,b)=>clamp((pt-a)/b,0,1);fuegos(pt-.7);view();X.fillStyle='#0c1236';X.globalAlpha=1-k(0,.7);X.fillRect(XL,Y0,VW,HH);X.globalAlpha=1;X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';const a=k(1.5,.35)*(1-k(5.9,.4)),z=1+.35*(1-k(1.5,.35));if(a>0){X.globalAlpha=a;const T1=(s,y,t,f,c)=>{X.font=t+'px '+f;const w=X.measureText(s).width;if(w>vw-40)X.font=t*(vw-40)/w+'px '+f;X.lineWidth=t*.2;X.strokeStyle='#141b40';X.strokeText(s,CX,y);X.fillStyle=c;X.fillText(s,CX,y)};X.fillStyle='#10163acc';X.beginPath();X.roundRect(CX-Math.min(300,vw/2-12),318+by,Math.min(600,vw-24),150+(pt>2.6?26:0),14);X.fill();T1('La final',368+by,74*z,'Lobster,Georgia,cursive','#ffc928');T1(`${T[m.a].n} contra ${T[m.b].n}`,434+by,34,'Anton,Impact,sans-serif','#fff');X.globalAlpha=1}
 if(pt>2.6){X.globalAlpha=.85;X.font='700 14px Barlow,"Segoe UI",sans-serif';X.fillStyle='#fff';X.fillText(TACTIL?'Tocá para empezar':'Clic para empezar',CX,476+by);X.globalAlpha=1}}
function resume(){if(S.match.final&&!S.match.pf)S.match.pf=[2,2];escenario(S.match);const w=winner();w<0?next():finish(w)}
function next(){save();ver('');const m=S.match,l=lado();if(m.us[l].length>4)m.us[l]=[];m.ev='';if(m.k==serie()*2&&m.giro){say('Cambio de local');m.pr=1}if(m.red&&!tira())return RED.espera();tira()?libres().length==1?pon(libres()[0],1):elegir():pon(pick(libres()))}
function pon(quien,solo){
 const m=S.match,l=lado();m.us[l].push(quien);ver('');ph='prep';$('quit').hidden=false;
 ball={x:SPOT.x,y:SPOT.y,q:8,a:.4,g:SPOT.y+7};gk={h:{...HOME},t:null,v:ataja()||m.red?TUNE.mySpeed:TUNE.gkSpeed[lv()],ge:null,gt:0,wait:rnd(.6,1.1),fall:0,drop:0};
 kk={id:quien,r:AN.rol(quien),k:KIT[l?m.b:m.a],d:rnd(1.5,2.2)};shot=null;S.nerv=[];AN.viste(quien,kk.k);
 if(tira()&&visita(l)&&aprieta()&&chica()&&m.k-m.uev>2&&Math.random()<.34+.16*presion()){m.ev=pick(Object.keys(EVE).filter(e=>e!=m.uk&&!(e=='riego'&&m.pasto=='barro')));m.uk=m.ev;m.uev=m.k}
 if(m.red)kk.d=1e9;else if(!tira()){kk.d-=sufre()*.2;planea();S.lib=S.lib||{};S.lib[quien]=(S.lib[quien]||0)+1}if(tira()&&tiene('estudia')&&m.lad)gk.h.x+=m.lad*15;if(tiene('provoca'))gk.v*=1.06;
 arrow={x:CX+rnd(-110,110),d:pick([-1,1]),intent:null,final:null,down:0,hold:0,t:0,n:0};m.pz=pick([-1,1]);joy=0;feliz=-1;
 say(m.perro===m.k?'Entró el perro':m.k==serie()*2?(m.giro?'Cambio de local':'Muerte súbita'):!tira()?'Va '+NOM(quien):m.dos?`${T[l?m.b:m.a].n}: ${NOM(quien)}`:solo?'Le toca a'+NOM(quien).replace(/^El/,'l').replace(/^La/,' la'):'');msg2='';if(tira()&&m.perro!==m.k){S.tip=S.tip||{};if((S.tip[quien]||0)<2){S.tip[quien]=(S.tip[quien]||0)+1;msg2=estilo(quien).tip}}if(m.ev){say(EVE[m.ev][0]);msg2=EVE[m.ev][1];m.ev=='riego'?noise(2.2,3800,.16,.3):grita('eh',.8)}silbato();go(tira()?'aim':'wait');if(m.red&&tira())RED.manda('pon',{r:kk.r});
 $('ges').hidden=!ataja();cv.style.cursor=ataja()&&!m.dos?'none':'default'}
const aimX=a=>CX+(a-CX)*2.05;
function gesture(g,z){gk.ge=g;gk.gt=0;gk.z=z||pick([-1,1])}
function taunt(g){if(!ataja()||gk.t||gk.ge||kk.no||!['wait','run','aim'].includes(ph))return;gesture(g);if(S.match.red)RED.manda('gesto',{g,z:gk.z});if(!S.nerv.includes(g))S.nerv.push(g);tone(500,700,.06,.06,'square')}
function patea(){
 if(ph=='aim'&&pt>.25+demora()){arrow.intent=verX();arrow.x=arrow.x>CX?CX-rnd(40,115):CX+rnd(40,115);arrow.d=pick([-1,1]);tone(600,800,.05,.1,'square');go('run');if(S.match.red)RED.manda('amague',{x:arrow.intent})}
 else if(ph=='run'&&arrow.final===null){arrow.final=verX();arrow.down=1;arrow.t2=pt;tone(800,1000,.05,.1,'square');if(S.match.red)RED.manda('final',{x:arrow.final})}
 // el Loco puede arrepentirse una vez
 else if(otra()&&!arrow.down&&pt-arrow.t2>.13){arrow.antes=arrow.final;arrow.final=verX();arrow.hold=0;arrow.down=1;arrow.re=1;tone(1000,700,.07,.12,'square');if(S.match.red)RED.manda('final',{x:arrow.final})}}
const otra=()=>ph=='run'&&kk.r=='loco'&&arrow.final!==null&&!arrow.re;
function vuela(x,y){if(['wait','run','fly'].includes(ph)&&!gk.t&&!gk.ge&&!kk.no){gk.t={x:clamp(x,G.l+8,G.r-8),y:clamp(y,G.top+8,G.line-6)};if(S.match.red)RED.manda('vuela',gk.t)}}
const press=(x,y)=>ph=='entra'?pt>.6&&next():tira()?patea():x!==undefined&&vuela(x,y),release=()=>{arrow&&(arrow.down=0)};
function kick(){tone(165,52,.16,2.2);tone(320,120,.06,.8);noise(.05,1500,1.3,.002);if(tira()){const f=arrow.final===null?arrow.intent:arrow.final;shot={x:aimX(f),y:G.line-(arrow.final===null?22:alturaDe())};if(!gk.t){gk.re=TUNE.react[lv()]+rnd(0,.1);const q=Math.abs(shot.x-CX)<24?0:Math.sign(shot.x-CX);if(tiene('estudia')&&S.match.lad&&q)gk.re*=q==S.match.lad?.45:1.2;if(tiene('provoca'))gk.re+=.02;if(tiene('adivina'))gk.re*=.8}}
 if(cesped()=='pozo'&&tira())shot.x+=S.match.pz*30;shot.v=TUNE.flight*(cesped()=='barro'?1.14:1)*(shot.pica?1.2:est('vue'));go('fly');if(S.match.red&&tira()){RED.manda('tiro',{x:shot.x,y:shot.y});shot.v+=RED.extra()}}
function rivalPlan(){const s=kk.s,m=S.match;shot=kk.medio?{x:CX+rnd(-16,16),y:rnd(124,166),pica:1}:{x:CX+s*rnd(46,146),y:rnd(122,212)};
 if(Math.random()<(kk.r=='capitan'?.5:1)*(.07+S.nerv.length*.05+(m.final?.05:sufre()?.03+.035*sufre():hostil()?.05:0)+(m.pasto&&m.pasto!='buena'?.03:0)))shot=pick([{x:shot.x,y:rnd(76,100)},{x:CX+s*rnd(172,195),y:shot.y},{x:s<0?G.l:G.r,y:shot.y}]);amaga()}
function tilt(){if(!gk.t)return 0;const dx=gk.t.x-HOME.x;return Math.abs(dx)<20?0:clamp(dx/70,-1,1)*(gk.t.y<165?1.05:1.5)}
function reach(){const a=tilt(),ax=gk.h.x,ay=gk.h.y,dx=-Math.sin(a)*HANDS,dy=Math.cos(a)*HANDS,t=clamp(((shot.x-ax)*dx+(shot.y-ay)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(ax+dx*t-shot.x,ay+dy*t-shot.y)}
function land(){
 const{x,y}=shot,m=S.match,l=lado();let o;
 if((Math.abs(x-G.l)<7||Math.abs(x-G.r)<7)&&y>G.top-5||Math.abs(y-G.top)<6&&x>G.l&&x<G.r)o='post';else if(x<G.l||x>G.r||y<G.top)o='out';else o=reach()<15?'save':'goal';if(m.red)o=RED.juzga(o);
 shot.o=o;shot.l=l;shot.mia=tira();const cerca=o=='out'&&(y>G.top-38&&x>G.l-42&&x<G.r+42),ens=o!='goal'&&m.ens===l;
 if(ens)m.ens=-1;else{m.r[l].push(o=='goal');m.k++;if(l==0&&!m.dos)m.lad=Math.abs(x-CX)<24?0:Math.sign(x-CX);if(parte()){const mi=m.red?0:1;m.pf[l]=clamp(m.pf[l]+(o=='goal'?-1:1),mi,3);m.pf[1-l]=clamp(m.pf[1-l]+(o=='goal'?1:-1),mi,3)}else if(enCasa()<2&&!m.sin&&!m.calmo)m.pr=clamp((m.pr||0)+((o=='goal')==(l==enCasa())?1:-1),0,3)}if(o=='save'&&l==1&&!ens)m.at++;save();
 const s=x<CX?-1:1;if(o=='goal'){ball.vx=(CX-x)*.12;ball.vy=30;net=0;netX=x;netY=Math.min(178,y);noise(.3,2600,.16)}
 else if(o=='save'){tone(120,60,.1,.5);noise(.09,500,.5);const mid=Math.abs(x-CX)<26;gk.hold=mid;ball.vx=mid?0:s*rnd(60,130);ball.vy=mid?0:-rnd(40,110)}
 else if(o=='post'){clank();ball.vx=-s*rnd(40,140);ball.vy=-30}else{ball.vx=(x-CX)*.9;ball.vy=(y-SPOT.y)*.7}
 feliz=(o=='goal')==(l==0)?0:1;const gente=enCasa();joy=m.sin?0:gente==2?1:gente==feliz?1:-1;
 // festeja o sufre la tribuna: local que ataja, «bieeen»; pelota que pasa cerca, «uhhh»
 if(!m.sin){if(o=='goal')joy>0?golLocal():golVisita();else if(o=='post')uhhh(1,.38);else if(o=='save'){const suyo=gente==1-l;if(suyo||gente==2)bieeen(suyo?1:.75);if(!suyo)uhhh(gente==2?.55:1,.03)}else if(cerca)uhhh();else if(joy>0)grita('eh',.9),grita('palmas',.5,.3);else uhhh(.45)}
 say(ens?'¡Era un ensayo!':{goal:'¡Gol!',save:'¡Atajó!',post:'¡Al palo!',out:cerca?'¡Afuera!':'¡A la tribuna!'}[o]);msg2=o=='goal'&&!shot.mia?(kk.vio==2?'Te vio salir y cambió':kk.am&&kk.am.f&&gk.t&&(gk.t.x-CX)*(kk.am.x-CX)>0&&(gk.t.x-CX)*(x-CX)<=0?'Te amagó':''):'';if(m.final)cor.g=o=='goal'||o=='post'?1:.55;$('ges').hidden=true;go('res')}
function moverFlecha(dt){if(ph=='aim'&&pt<demora())return;const r0=arrow.t%1.8;arrow.t+=dt;if(lio()=='radio'&&arrow.t%1.8<r0){arrow.x+=arrow.d*rnd(55,85);arrow.d*=-1;grita('eh',.5)}if(amb('empujon')&&Math.floor(arrow.t/cadaE())>arrow.n){arrow.n++;arrow.d*=-1}arrow.x+=arrow.d*TUNE.arrow[lv()]*est('vel')*ritmo()*(muerte()&&visita(lado())?1.12:1)*dt;if(arrow.x>CX+120){arrow.x=CX+120;arrow.d=-1}if(arrow.x<CX-120){arrow.x=CX-120;arrow.d=1}}
const GEST=['baile','senala','aplauso','travesano','brazos','cruzado','camina'];
function step(dt){
 clock+=dt;pt+=dt;net+=dt;msgT+=dt;latir(dt);if(ph=='entra'){if(hay()){mur.gain.setTargetAtTime(.5,ac.currentTime,.4)}if(!calm&&Math.random()<dt*30)destellos.push([rnd(XL,XL+VW),rnd(-60,92),.16]);for(const d of destellos)d[2]-=dt;destellos=destellos.filter(d=>d[2]>0);return pt>6.4&&next()}const l=lv(),tr=ph=='res'?false:tira();
 if(gk.ge){gk.gt+=dt;if(gk.gt>(tr&&!humano()?1.9:.8)&&ph!='res'){gk.ge=null;gk.wait=rnd(.4,1.1)}}
 if(ph=='aim'){moverFlecha(dt);if(!humano()&&!gk.ge&&(gk.wait-=dt)<0){let g;do g=pick(GEST);while(g==gk.last);gk.last=g;gesture(g)}if(limite()&&pt-demora()>limite())patea()}
 if(ph=='wait'&&pt>kk.d){rivalPlan();go('run')}
 if(ph=='run'){if(!tr&&!S.match.red)teVe();
  if(tr){if(!humano()&&gk.ge&&pt>.12)gk.ge=null;if(arrow.final===null)moverFlecha(dt);else{if(otra())moverFlecha(dt);if(arrow.down)arrow.hold+=dt}
   if(!humano()&&!gk.t&&!gk.read&&pt>corre()-.1){gk.read=1;if(Math.random()<Math.min(.82,(tiene('adivina')?.76:TUNE.commit[l]*(tiene('provoca')?.4:1))+est('cree',0)))gk.t={x:clamp(aimX(arrow.re?arrow.antes:arrow.intent)+rnd(-14,14),G.l+8,G.r-8),y:rnd(140,206)}}}
  if(S.match.red&&!tr)RED.remata();else if(pt>=corre())kick()}
 if(ph=='fly'){if(tr&&!humano()&&!gk.t&&pt>gk.re)gk.t={x:clamp(shot.x+rnd(-9,9),G.l+8,G.r-8),y:clamp(shot.y+rnd(-9,9),G.top+8,G.line-6)};
  const q=Math.min(1,pt/shot.v),e=1-(1-q)**1.2;ball.x=mix(SPOT.x,shot.x,e);ball.y=mix(SPOT.y,shot.y,e)-Math.sin(e*Math.PI)*(shot.pica?46:10);ball.q=mix(8,6,e);ball.g=mix(SPOT.y+7,G.line+3,e);ball.a+=dt*14}
 if(tr&&tiene('provoca')&&!gk.t&&!gk.ge&&(ph=='aim'||ph=='run'))gk.h.x=HOME.x+(tiene('estudia')?(S.match.lad||0)*12:0)+Math.sin(clock*3.4)*17;
 if(gk.t){const dx=gk.t.x-gk.h.x,dy=gk.t.y-gk.h.y,d=Math.hypot(dx,dy);if(d>1&&!gk.fall){const q=Math.min(d,gk.v*dt);gk.h.x+=dx/d*q;gk.h.y+=dy/d*q}else{gk.fall+=dt;if(ph=='res'||gk.fall>.7)gk.drop+=dt;const g=G.line-4-Math.cos(tilt())*44;if(gk.drop&&gk.h.y<g)gk.h.y=Math.min(g,gk.h.y+(gk.drop+.05)*620*dt)}}
 if(ph=='fly'&&pt>=shot.v&&(!S.match.red||RED.llego()))land();
 else if(ph=='res'){if(gk.hold){ball.x=gk.h.x;ball.y=gk.h.y+3;ball.g=0}
  else if(shot.o=='out'){ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.vy+=160*dt;ball.q=Math.max(3,ball.q-dt*4);ball.g=0;if(pt>.55)ball.y=-300}
  else{ball.vy+=430*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;const f=shot.o=='goal'?G.line-14:G.line+26;ball.g=f+6;if(ball.y>f){ball.y=f;ball.vy*=-.45;ball.vx*=.8}}
  if(pt>2.3){const w=winner();return w<0?next():finish(w)}}
 {const g=ph=='aim'||ph=='wait'?(pt<.75?'pita':limite()&&pt>1?'reloj':'espera'):ph=='res'&&pt>.15?(shot.o=='goal'?'gol':pt<1.5?(Math.floor(pt/.3)%2?'cruza':'no'):'espera'):'espera';if(g!=gesto[1])gesto=[gesto[2]>.5?gesto[1]:gesto[0],g,0];gesto[2]=Math.min(1,gesto[2]+dt*4.5)}
 for(const d of destellos)d[2]-=dt;destellos=destellos.filter(d=>d[2]>0);if(!calm&&!S.match.sin&&capa.e&&(ph=='fly'||ph=='res'&&pt<.5)&&Math.random()<dt*(S.match.final?40:capa.e==2?16:7))destellos.push([rnd(XL,XL+VW),rnd(capa.e==2?-60:10,92),.16]);
 sonar()}

// ---------- Dibujo del partido ----------
const osc=CAN.osc,mz=CAN.mz;
const poli=(c,...p)=>{X.fillStyle=c;X.beginPath();for(let i=0;i<p.length;i+=2)X.lineTo(p[i],p[i+1]);X.fill()};
function red(){const a=Math.max(0,1-net*1.5),b=(x,y)=>{const d=Math.hypot(x-netX,y-netY);return d<46?-(1-d/46)*11*a:0};X.strokeStyle='#ffffff70';X.lineWidth=.9;X.beginPath();for(let x=G.l+8;x<G.r;x+=11)for(let y=G.top+4;y<=G.line-12;y+=8)y==G.top+4?X.moveTo(x,y+b(x,y)):X.lineTo(x,y+b(x,y));for(let y=G.top+4;y<G.line-10;y+=9)for(let x=G.l+8;x<=G.r-6;x+=11)x==G.l+8?X.moveTo(x,y+b(x,y)):X.lineTo(x,y+b(x,y));X.stroke();X.fillStyle='#0a103326';X.fillRect(G.l,G.top,G.r-G.l,G.line-G.top-10)}
function palos(){X.lineCap='round';X.lineJoin='round';for(const[c,w,o]of[['#8f98b8',7,0],['#ffffff',5,-.8]]){X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.moveTo(G.l+o,G.line);X.lineTo(G.l+o,G.top+o);X.lineTo(G.r+o,G.top+o);X.lineTo(G.r+o,G.line);X.stroke()}}
function flamea(x,y,k,f){const w=30,h=19,n=8;X.strokeStyle='#d9cdb4';X.lineWidth=1.4;X.save();X.translate(x,y);X.rotate(Math.sin(clock*2.2+f)*.22);X.beginPath();X.moveTo(0,14);X.lineTo(0,-24);X.stroke();for(let i=0;i<n;i++){const o=Math.sin(clock*6+f+i*.8)*i*.42,px=i*w/n,al=(c,y0,h0)=>{X.fillStyle=c;X.fillRect(px,-24+o+y0*h,w/n+.5,h0*h)};if(k.p==1)al((i>>1)%2?k.b:k.a,0,1);else if(k.p==6){al(k.a,0,1);al(k.b,.33,.34)}else if(k.p==4)al(i<4?k.a:k.b,0,1);else{al(k.a,0,1);al(k.b,0,.24);al(k.b,.76,.24)}if(Math.cos(clock*6+f+i*.8)<0){X.fillStyle='#101a4438';X.fillRect(px,-24+o,w/n+.5,h)}}X.restore()}
const TIR=[[[590,22,92],[700,-2,92],[800,-10,92]],[[-90,2,94],[34,2,94],[186,2,94],[300,2,94],[420,2,94],[540,2,94],[610,2,94],[752,2,94]],[[-96,-70,-26],[40,-70,-26],[220,-70,-26],[440,-70,-26],[660,-70,-26],[-70,-14,36],[90,-14,36],[340,-14,36],[590,-14,36],[790,-14,36],[-20,50,96],[140,50,96],[230,50,96],[400,50,96],[600,50,96],[780,50,96]]];
const PAR=[[[570,70],[740,44],[690,82]],[[70,46],[210,30],[330,62],[500,28],[660,72],[800,40]],[[20,-46],[270,-44],[500,-48],[700,-42],[-40,8],[140,12],[420,6],[650,10],[120,70],[350,74],[560,68],[680,76]]];
function tirantes(e,m){TIR[e].forEach(([x,y0,y1],i)=>{const k=capa.KX(x),o=calm?0:Math.sin(clock*1.7+i*1.3)*5*(m>0?1.5:1),w=e==2?6:7;for(let j=0;j<2;j++){const px=x+j*w;X.fillStyle=osc(j?k.b:k.a,e==2?.2:.05);X.beginPath();X.moveTo(px,y0);X.quadraticCurveTo(px+o,(y0+y1)/2,px+o*.3,y1);X.lineTo(px+w+o*.3,y1);X.quadraticCurveTo(px+w+o,(y0+y1)/2,px+w,y0);X.fill()}})}
function paraguas(e,m){PAR[e].forEach(([x,y],i)=>{const k=capa.KX(x),[c1,c2]=lum(k.a)>lum(k.b)?[k.a,k.b]:[k.b,k.a],r=e==2&&y<0?11:14,b=calm||m<0?0:Math.abs(Math.sin(clock*4+i))*4,g=calm?0:clock*1.5+i;X.save();X.translate(x,y-b);X.strokeStyle='#d9cdb4';X.lineWidth=1.2;X.beginPath();X.moveTo(0,0);X.lineTo(0,r+3);X.stroke();X.beginPath();X.ellipse(0,0,r,r*.62,0,Math.PI,TAU);X.clip();X.fillStyle=osc(c1,e==2?.1:0);X.fillRect(-r,-r,r*2,r);X.fillStyle=osc(c2,e==2?.1:0);for(let j=0;j<4;j++){const a=(g+j*Math.PI/2)%TAU,c=a/TAU*4*r-2*r;X.beginPath();X.moveTo(0,-r*.64);X.lineTo(c,2);X.lineTo(c+r*.5,2);X.fill()}X.restore()})}
function perro(x,y,s=1){const c='#b9824e';X.save();X.translate(x,y);X.scale(s,Math.abs(s));X.fillStyle='#0a103340';X.beginPath();X.ellipse(0,1,22,3.6,0,0,7);X.fill();X.lineCap='round';X.strokeStyle=c;X.lineWidth=3.4;X.beginPath();X.moveTo(-15,-13);X.quadraticCurveTo(-24,-17,-24+(calm?0:Math.sin(clock*11)*3.5),-25);X.stroke();X.lineWidth=3.8;[-12,-8,8,12].forEach((d,i)=>{const q=Math.abs(s)>1&&!calm?Math.sin(clock*16+i*1.6)*4:0;X.beginPath();X.moveTo(d,-9);X.lineTo(d+q,-1);X.stroke()});X.fillStyle=c;X.beginPath();X.roundRect(-17,-18,33,11,5.5);X.fill();X.fillStyle='#f0dfc4';X.beginPath();X.ellipse(4,-9,9,3,0,0,7);X.fill();X.fillStyle=c;X.beginPath();X.ellipse(18,-22,7.4,6.4,0,0,7);X.fill();X.beginPath();X.roundRect(20,-22,10,6,3);X.fill();X.fillStyle='#8a5a34';X.beginPath();X.ellipse(13.5,-22,3,6,.25,0,7);X.fill();X.fillStyle='#17120f';X.beginPath();X.arc(20,-23.5,1.1,0,7);X.arc(30,-20.5,1.6,0,7);X.fill();X.restore()}
function flecha(x,c,a=1){X.globalAlpha=a;X.fillStyle='#0a103366';X.beginPath();X.ellipse(x,335,13,3,0,0,7);X.fill();const p=new Path2D(`M${x} 296l11.5 14l-6.9 -1.6l-1.2 23.6h-6.8l-1.2 -23.6l-6.9 1.6Z`);X.lineJoin='round';X.strokeStyle='#0c1236aa';X.lineWidth=5;X.stroke(p);X.strokeStyle='#fff';X.lineWidth=2.4;X.stroke(p);X.fillStyle=c;X.fill(p);X.globalAlpha=1}
function altura(x,h){X.fillStyle='#0c1236dd';X.beginPath();X.roundRect(x-1.5,295,11,40,5);X.fill();X.fillStyle='#ff465566';X.fillRect(x+.5,297,7,8);X.fillStyle=h>.78?'#ff4655':'#ffc928';X.fillRect(x+.5,333-36*h,7,36*h)}
function mark(x,y,c,d){const p=calm?0:Math.sin(clock*9)*.9;X.lineCap='round';for(const[k,w]of[['#0c1236aa',5.4],[c,3]]){X.strokeStyle=k;X.lineWidth=w;for(let i=0;i<4;i++){const a=i*Math.PI/2+.32;X.beginPath();X.arc(x,y,d+4.5+p,a,a+Math.PI/2-.64);X.stroke()}}X.fillStyle=c;X.globalAlpha=.28;X.beginPath();X.arc(x,y,d+3,0,7);X.fill();X.globalAlpha=1;X.fillStyle='#fff';X.beginPath();X.arc(x,y,2,0,7);X.fill()}
function bola(){const m=S.match,q=ball.q;if(ball.g){X.fillStyle='#0a103366';X.beginPath();X.ellipse(ball.x-3,ball.g,q*1.35,q*.42,0,0,7);X.fill()}const lx=m.pasto=='pozo'&&(ph=='aim'||ph=='run'||ph=='wait')?m.pz*3:0;
 if(m.pelota){X.save();X.translate(ball.x,ball.y);X.rotate(ball.a);['#ff4f8b','#fff','#4f9fff','#fff','#ffc928','#fff'].forEach((c,i)=>{X.fillStyle=c;X.beginPath();X.moveTo(0,0);X.arc(0,0,q*1.1,i*TAU/6,(i+1)*TAU/6);X.fill()});X.restore();return}CAN.pelota(X,ball.x+lx,ball.y+(lx?1.6:0),q,ball.a,CAN.EA)}
// hinchas colgados del alambrado: aparecen con la presión, nunca detrás del arco
const COLG=[[-62,.2],[8,.9],[60,.5],[140,.1],[582,.7],[640,.3],[702,.95],[765,.55],[172,.4],[555,.8],[-20,.65],[808,.35]];
function colgado(x,y,k,f,s=1){const b=calm?0:Math.sin(clock*7+f*9)*2.2,a=calm?0:Math.sin(clock*9+f*7);X.save();X.translate(x,y+b);X.scale(s,s);X.lineCap='round';X.strokeStyle='#c98f63';X.lineWidth=3.6;X.beginPath();X.moveTo(-6,-15);X.lineTo(-12,-29-a*3);X.moveTo(6,-15);X.lineTo(12,-29+a*3);X.stroke();X.fillStyle=k.a;X.beginPath();X.roundRect(-8,-18,16,19,4);X.fill();X.fillStyle=k.b;X.fillRect(-8,-11,16,4);X.fillStyle='#22284a';X.fillRect(-7,0,6,10);X.fillRect(1,0,6,10);X.fillStyle='#c98f63';X.beginPath();X.arc(0,-25,6.6,0,7);X.fill();X.fillStyle=f>.5?'#2a1a12':'#6b4423';X.beginPath();X.arc(0,-26.5,6.6,Math.PI,TAU);X.fill();X.fillStyle='#4a1210';X.beginPath();X.ellipse(0,-22.6,2.4,1.4+Math.abs(a)*1.5,0,0,7);X.fill();X.restore()}
function alambrado(p,C){const n=ph=='res'&&joy<0?0:p*4;for(let i=0;i<n;i++){const[x,f]=COLG[i];colgado(x,112,C.KX(x),f)}}
function dibLio(e,C){
 if(e=='pelota'&&pt<2.3&&ph=='aim'){const q=pt/2.1,x=mix(vx-20,vx+vw+20,q),y=330-Math.abs(Math.sin(q*13))*26*(1-q);X.fillStyle='#0a103340';X.beginPath();X.ellipse(x,339,10,3,0,0,7);X.fill();CAN.pelota(X,x,y,9,q*22,CAN.EA)}
 if(e=='escondida'&&ph=='aim'){const q=clamp(pt/demora(),0,1);if(q<1){X.strokeStyle='#ffffffb0';X.lineWidth=2;X.setLineDash([4,4]);X.beginPath();X.arc(SPOT.x,SPOT.y,10,0,7);X.stroke();X.setLineDash([]);if(q>.45){const z=(q-.45)/.55;CAN.pelota(X,mix(vx-10,SPOT.x,z),mix(290,SPOT.y,z)-Math.sin(z*Math.PI)*70,8,z*14,CAN.EA)}}}
 if(e=='riego')for(const[x,d]of[[52,1],[668,-1],[-60,1],[780,-1]]){X.fillStyle='#39415f';X.fillRect(x-2,322,4,9);for(let i=0;i<26;i++){const q=(i/26+clock*.9)%1,a=Math.sin(clock*1.6+x)*.35,l=62+i%5*9,px=x+d*q*l*Math.cos(a),py=322-Math.sin(q*Math.PI)*34+q*16+Math.sin(a)*q*22;X.fillStyle=i%3?'#bfe4ffcc':'#ffffffd0';X.beginPath();X.arc(px,py,1.5+q*1.3,0,7);X.fill()}}
 if(e=='radio'){const k=C.KX(0),g=aviso();colgado(164,206,k,.3,1.5);X.fillStyle='#ffc928';X.beginPath();X.moveTo(170,166);X.lineTo(190,157);X.lineTo(190,179);X.lineTo(170,172);X.fill();if(g&&!calm){X.strokeStyle='#ff9a2e';X.lineWidth=2.6;for(let i=0;i<2;i++){X.beginPath();X.arc(186,168,10+i*6+clock*30%6,-.55,.55);X.stroke()}}}}
function lluvia(m,C,n){X.save();X.beginPath();X.rect(XL,Y0,VW,HH);X.rect(G.l-6,G.top-6,G.r-G.l+12,G.line-G.top+6);X.clip('evenodd');for(let i=0;i<n;i++){const[a,b,c,q]=papel[i%300],y=Y0+((b+clock*(.16+c*.12))%1)*560,x=XL+((a+Math.sin(clock+b*9)*.012)%1)*VW;X.save();X.translate(x,y);X.rotate(clock*3+a*9);X.fillStyle=q;X.fillRect(-3,-1.6,6,3.2);X.restore()}X.restore()}
function draw(){
 const m=S.match,C=capa,h=hostil(),late=h=='ola'?ola():0,l=ph=='res'?shot.l:lado(),casa=enCasa();X.setTransform(1,0,0,1,0,0);view();camara();const sh=calm?0:late*Math.sin(clock*24)*1.2;pone(C.fondo,sh);
 const animo=i=>ph=='entra'?1:ph=='res'?(feliz==i?1:-1):i==l?.35:ph=='aim'||ph=='run'||ph=='wait'?.6:.2,mitades=casa==2?[[XL,CX,0],[CX,XL+VW,1]]:[[XL,XL+VW,casa]];
 if(!m.sin)for(const[x0,x1,i]of mitades){const fi=animo(i);for(let g=0;g<(m.mitad?1:3);g++){const f=h=='ola'?late:h=='bombo'?(golpe()<.42?1:0):h=='empujon'?(aviso()?1:.1):h=='silbido'?Math.abs(Math.sin(clock*5+g*2.1))*Math.min(1,arrow.t/4):Math.max(0,Math.sin(clock*4+g*2.1)),am=calm||fi<0?0:(h=='ola'?9:h=='bombo'||h=='empujon'?7:5)*Math.max(.3,fi)*(1.2+.35*(ph=='res'||ph=='entra'?0:presion()));pone(C.grupos[fi>=1||f>.35&&fi>.3?1:0][g],-Math.abs(f*am)+sh,x0,x1)}}
 const fi=casa==2?1:animo(casa);if(!m.sin){tirantes(C.e,fi);paraguas(C.e,fi);if(fi>-1)C.ban.forEach(([x,y],i)=>flamea(x,y,C.KX(x),i*1.9));if(m.final)banderones(ph=='entra'?clamp((pt-1.2)/1.1,0,1):ph=='res'?1:clamp(1-(pt-.9)/.7,0,1)*(ph=='aim'||ph=='wait'));dibFila(m)}pone(C.frente);pone(C.luz);if(m.final)reflectores();
 for(const[x,y,t]of destellos){const r=9*t/.16;poli('#fffdf0',x-r,y,x-1.2,y-1.2,x,y-r,x+1.2,y-1.2,x+r,y,x+1.2,y+1.2,x,y+r,x-1.2,y+1.2)}
 if(m.final)pedestal();if(ph=='entra'){red();palos();lluvia(m,C,90);return dibEntrada(m)}if(m.final&&ph=='res'&&shot.o=='goal')fuegos(pt);
 if(C.e==0)perro(96,196);
 if(m.pasto=='pozo'){const x=SPOT.x+m.pz*11;X.fillStyle='#8a653a';X.beginPath();X.ellipse(x,SPOT.y+8,17,6.4,0,0,7);X.fill();X.fillStyle='#3a2616';X.beginPath();X.ellipse(x+m.pz,SPOT.y+8.6,12.5,4.4,0,0,7);X.fill()}
 if(!m.sin&&aprieta()&&!m.final&&chica())alambrado(presion(),C);
 red();const atras=ph=='res'&&(shot.o=='goal'||shot.o=='out');if(atras)bola();palos();
 {const dx=gk.h.x-HOME.x,s=gk.t&&gk.t.x<HOME.x?-1:1,a=tilt();
  if(gk.ge&&!gk.t){const f=AN.gesto(X,gk.ge,gk.gt,gk.z,CX,G.line+3)}
  else{const q=a?clamp(Math.hypot(dx,gk.h.y-HOME.y)/70,0,1):0,u=a?clamp(gk.drop*4.5,0,1):0,e=a?mix(107,285,q):clamp((G.line-gk.h.y)/AN.EG,40,285),an=a*q+Math.sign(a)*(1.5-Math.abs(a))*u*q,y=mix(gk.h.y,Math.max(gk.h.y,207),u*q),x=gk.h.x+(gk.t||calm?0:Math.sin(clock*2.6)*2.4),bx=x-Math.sin(an)*36;X.fillStyle='#0a103355';X.beginPath();X.ellipse(bx,221,mix(20,34,Math.abs(Math.sin(an))),4,0,0,7);X.fill();AN.arquero(X,x,y,an,e,q,s,ph=='res'?(shot.o=='goal'?'gol':'festejo'):gk.t?'vuelo':'foco',calm?1:clock)}}
 const rx=Math.min(632,vx+vw-30);AN.arbitro(X,rx,300,gesto[0],gesto[1],gesto[2]*gesto[2]*(3-2*gesto[2]),calm?1:clock);
 if(!calm&&!m.sin)lluvia(m,C,ph=='res'&&joy>0?m.final?300:200:m.final?110:C.e==2?40:14);
 if(m.perro===m.k&&ph!='res'||m.perro===m.k-1&&ph=='res'){const t=(clock*.16)%1;perro(mix(vx-40,vx+vw+40,t),272,1.5)}
 if(lio()&&ph!='res')dibLio(lio(),C);
 if(!atras&&!(lio()=='escondida'&&ph=='aim'&&pt<demora()))bola();
 const tr=ph=='res'?(shot.l==0||m.dos):tira();
 if(kk.no);else if(ph=='res'&&shot.o=='goal'&&pt>.5)AN.festejo(X,kk.id,calm?.2:clock,kk.k,SPOT.x-34,SPOT.y+22);else if(ph=='wait'&&kk.pi)AN.pista(X,kk.id,kk.pi.s,kk.k,SPOT.x,SPOT.y+6,clock,Math.min(1,pt*3),calm);else AN.pateador(X,kk.id,ph=='aim'||ph=='wait'?0:ph=='run'?pt/corre()*TUNE.run:TUNE.run+(ph=='fly'?pt:shot.v+pt),kk.k,SPOT.x,SPOT.y+6,calm?1:clock,ph=='run'&&kk.pi?kk.pi.s:0);
 if(tr&&(ph=='aim'||ph=='run'||ph=='fly')){if(arrow.intent!==null&&arrow.final===null)flecha(arrow.intent,'#ffffff',.4);const r=clamp((ritmo()-1)/.75,0,1);if((ph!='aim'||pt>=demora())&&(ph!='fly'||arrow.final!==null))flecha(arrow.final===null?verX():arrow.final,aviso()?'#ff9a2e':r<.5?mz('#b7ee3a','#ffc928',r*2):mz('#ffc928','#ff5a46',r*2-1));if(otra()&&!arrow.down)flecha(verX(),'#7be04a',.62);if(arrow.final!==null&&ph=='run')altura(arrow.final+16,clamp(alturaDe()/140,0,1))}
 if(limite()&&ph=='aim'&&pt>=demora()){const q=1-clamp((pt-demora())/limite(),0,1);X.fillStyle='#0c1236dd';X.beginPath();X.roundRect(CX-62,262,124,11,5.5);X.fill();X.fillStyle=q<.35?'#ff4655':'#ffc928';X.beginPath();X.roundRect(CX-60,264,120*q,7,3.5);X.fill()}
 if(h=='bombo'&&ph!='res'){const q=golpe()<.42?1:0,k=C.KX(0);X.save();X.translate(vx+vw-34,150);X.scale(1+q*.1,1+q*.1);X.fillStyle=k.a;X.beginPath();X.arc(0,0,26,0,7);X.fill();X.fillStyle='#f6eedb';X.beginPath();X.arc(0,0,20,0,7);X.fill();X.strokeStyle=k.b;X.lineWidth=3;X.stroke();X.restore()}
 if(!tr&&ph!='res'){const M=marca();if(M)mark(M.x,M.y,'#ff4655',9);if(gk.t)mark(gk.t.x,gk.t.y,'#3ce07a',11);else if(ptr.on)mark(ptr.x,ptr.y,gk.ge?'#9aa0a6':'#3ce07a',11)}
 if(m.final||m.red&&ph!='res'&&presion()>1){view();if(!calm){const q=pulso()*(.1+.09*presion()),d=X.createRadialGradient(CX,240,250,CX,240,560);d.addColorStop(0,'#d8202f00');d.addColorStop(1,'#d8202f');X.globalAlpha=q;X.fillStyle=d;X.fillRect(XL,Y0,VW,HH);X.globalAlpha=1}}
 hud(m,l)}
function hud(m,l){
 const hs=bajo()?clamp(1/rect.k,1,1.35):1,R=vw/hs,g=X,x=10,y=8,n=serie(),pa=Math.min(16,96/n),cols=['#fff'];g.save();g.translate(vx,vy);g.scale(hs,hs);g.textBaseline='middle';g.fillStyle='#10163af0';g.beginPath();g.roundRect(x,y,286,56,9);g.fill();g.fillStyle='#ffc92830';g.beginPath();g.roundRect(x+3,y+3+l*26,280,24,6);g.fill();
 [m.a,m.b].forEach((t,i)=>{const k=KIT[t],q=y+15+i*26,a=m.r[i],st=Math.max(0,a.length-n);g.save();g.beginPath();g.roundRect(x+9,q-8,12,16,3);g.clip();g.fillStyle=k.a;g.fillRect(x+9,q-8,6,16);g.fillStyle=k.b;g.fillRect(x+15,q-8,6,16);g.restore();g.textAlign='left';g.font='700 16px Barlow,"Segoe UI",sans-serif';g.fillStyle='#fff';g.fillText(T[t].n,x+27,q+1,122);
  for(let j=0;j<n;j++){const v=a[j+st],cx=x+162+j*pa;g.beginPath();g.arc(cx,q,pa*.35,0,7);g.fillStyle=v===undefined?'#4a5590':v?'#3ce07a':'#ff4655';g.fill();if(m.doble&&j==n-1&&!st){g.strokeStyle='#ffc928';g.lineWidth=1.6;g.stroke()}}
  g.textAlign='center';g.font='20px Anton,Impact,sans-serif';g.fillStyle='#ffc928';g.fillText(goals(i),x+268,q+1)});
 // a la derecha, el partido y lo que influye en este penal
 const L=[m.label],h=hostil();if(h)L.push(m.red&&!tira()?'Tu hinchada lo aprieta':HOST[h][0]);if(hostil2()&&ph!='res'&&(!m.red||tira()))L.push(HOST[hostil2()][0]);if(m.ev&&ph!='res'){if(vw>700||msgT>2.6)L.push(EVE[m.ev][0])}else if(m.pasto&&m.pasto!='buena')L.push(PAS[m.pasto][0]);if(m.ens>=0)L.push(`Ensayo para ${T[m.ens?m.b:m.a].n}`);
 let ly=vw<700?y+61:y;g.font='700 14px Barlow,"Segoe UI",sans-serif';L.forEach((s,i)=>{const w=g.measureText(s).width+20;g.fillStyle=i?'#ffc928f2':m.clas?'#e02436f2':'#10163af0';g.beginPath();g.roundRect(R-w-10,ly,w,24,7);g.fill();g.fillStyle=i?'#141b40':'#fff';g.textAlign='center';g.fillText(s,R-10-w/2,ly+13);ly+=27});

 // la presión, siempre del visitante
 if(parte())[m.a,m.b].forEach((t,j)=>{const yy=y+60+j*25,p=presDe(j),bl=p==3&&!calm?.75+.25*Math.sin(clock*10):1;g.fillStyle='#10163af0';g.beginPath();g.roundRect(x,yy,218,23,7);g.fill();g.font='700 13px Barlow,"Segoe UI",sans-serif';g.textAlign='left';g.fillStyle='#fff';g.fillText('Presión, '+T[t].n,x+9,yy+12.5,128);for(let i=0;i<3;i++){g.globalAlpha=i<p?bl:1;g.fillStyle=i<p?['#ffc928','#ff9a2e','#ff4655'][p-1]:'#4a5590';g.beginPath();g.roundRect(x+145+i*23,yy+7,19,9,3);g.fill()}g.globalAlpha=1});
 else if(aprieta()&&!m.dos){const p=presion(),mia=visita(0),yy=y+60,bl=p==3&&!calm?.75+.25*Math.sin(clock*10):1;g.fillStyle='#10163af0';g.beginPath();g.roundRect(x,yy,184,23,7);g.fill();g.font='700 13px Barlow,"Segoe UI",sans-serif';g.textAlign='left';g.fillStyle='#fff';g.fillText(mia?'Presión':'Presión al rival',x+9,yy+12.5);for(let i=0;i<3;i++){g.globalAlpha=i<p?bl:1;g.fillStyle=i<p?(mia?['#ffc928','#ff9a2e','#ff4655'][p-1]:'#3ce07a'):'#4a5590';g.beginPath();g.roundRect(x+109+i*23,yy+7,19,9,3);g.fill()}g.globalAlpha=1}
 g.restore();g.textBaseline='middle';
 if(msg2&&(ph=='aim'||ph=='res')&&msgT<2.6){g.globalAlpha=clamp(msgT*5,0,1)*clamp(2.6-msgT,0,1);g.font='700 17px Barlow,"Segoe UI",sans-serif';g.textAlign='center';g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#141b40';const y2=ph=='res'?122:bajo()?vy+vh-15:96;g.strokeText(msg2,CX,y2);g.fillStyle='#fff';g.fillText(msg2,CX,y2);g.globalAlpha=1}
 if(msg){const big=ph=='res',alto=big?74:msg2?68:86;g.globalAlpha=clamp(msgT*5,0,1)*(big?1:clamp(2.6-msgT,0,1));let z=big?58:38;g.font=z+'px Lobster,Georgia,cursive';const w=g.measureText(msg).width;if(w>vw-40)g.font=z*(vw-40)/w+'px Lobster,Georgia,cursive';g.textAlign='center';g.lineWidth=big?12:9;g.lineJoin='round';g.strokeStyle='#141b40';g.strokeText(msg,CX,alto);g.fillStyle='#ffc928';g.fillText(msg,CX,alto);g.globalAlpha=1}}

// ---------- Pantalla ilustrada: portada, elección, escenas, decisiones y mapa ----------
const E=$('esc').getContext('2d');let modo='',ul=0,ti=0,fElec=null,fPor=null,porDe=-1,nCh=-1,bCh=null,lluv=[];
function ver(m){modo=m;if(m!='ele'&&$('esc').height!=900)$('esc').height=900;$('esc').style.transform='';callar();if(m!='esc'&&aire)aire.gain.setTargetAtTime(0,ac.currentTime,.15);$('tela').hidden=!m;$('caja').className='caja '+(m?'m-'+m:'');$('menu').hidden=true;$('quit').hidden=true;$('ges').hidden=true;$('snd').hidden=m!=''&&m!='ele';ti=performance.now();ul=0;if(m){ph='esc';if(mur){mur.gain.setTargetAtTime(m=='ele'?.22:m=='por'?0:m=='dec'?.05:.015,ac.currentTime,.2);sil.gain.setTargetAtTime(0,ac.currentTime,.1)}cv.style.cursor='default'}}
const pasto3=e=>[['#4f9f4f','#5fb05a'],['#5a9350','#6aa459'],['#2f8353','#3c9560']][e];
const degr=(g,x0,y0,x1,y1,w,h,...c)=>{const d=g.createLinearGradient(x0,y0,x1,y1);c.forEach(([q,k])=>d.addColorStop(q,k));g.fillStyle=d;g.fillRect(0,0,w,h)};
function fondoPortada(){if(porDe==S.me)return;porDe=S.me;const c=CAN.armar(S.me,{p:'buena',z:1.5}),k=KIT[S.me];lluv=Array.from({length:70},(_,i)=>[Math.random(),Math.random(),Math.random(),i%4?(i%2?k.a:k.b):'#ffffff']);
 fPor=hoja(1440,900,g=>{const z=1.42,x=1010-721*z,y=512-456*z,im=q=>g.drawImage(q,x,y,1440*z,900*z);im(c.fondo);c.grupos[1].forEach(im);im(c.frente);const L=683,R=1337,U=278,D=512;g.strokeStyle='#ffffff66';g.lineWidth=1.6;g.beginPath();for(let i=L+22;i<R;i+=23){g.moveTo(i,U+6);g.lineTo(i,D-22)}for(let i=U+18;i<D-20;i+=19){g.moveTo(L+6,i);g.lineTo(R-6,i)}g.stroke();g.lineJoin='round';g.lineCap='round';for(const[q,w]of[['#8f98b8',14],['#ffffff',10]]){g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.moveTo(L,D);g.lineTo(L,U);g.lineTo(R,U);g.lineTo(R,D);g.stroke()}im(c.luz)});if(ph=='menu')telon()}
function telon(){fondoPortada();X.setTransform(1,0,0,1,0,0);const k=Math.max(cv.width/1440,cv.height/900);X.drawImage(fPor,(cv.width-1440*k)/2,(cv.height-900*k)/2,1440*k,900*k)}
function dibPortada(t){const A=E;A.setTransform(1,0,0,1,0,0);A.drawImage(fPor,0,0);degr(A,0,0,760,0,760,900,[0,'#10163af5'],[.62,'#10163ad0'],[1,'#10163a00']);if(!calm)for(const[a,b,c,q]of lluv){const y=((b+t*(.05+c*.05))%1)*940-20,x=((a+Math.sin(t+b*9)*.01)%1)*1440;A.save();A.translate(x,y);A.rotate(t*2.4+a*9);A.fillStyle=q;A.fillRect(-6,-3,12,6);A.restore()}
 AC.suelto(A,'zurdo',t,690,690,1.1,'parado');AC.suelto(A,'capitan',t,1346,682,1.1,'parado');{const n=Math.floor(t*14);bCh=bCh||hoja(760,760,()=>{});if(n!=nCh){nCh=n;const g=bCh.getContext('2d');g.clearRect(0,0,760,760);AC.chiqui(g,n/14,360,740,1.72)}A.drawImage(bCh,646,-2)}
 AC.suelto(A,'tanque',t,768,828,1.14,'parado');AC.suelto(A,'loco',t,1318,842,1.2,'parado');AC.suelto(A,'pibe',t,1176,868,1.24,'parado');A.fillStyle='#0a10334d';A.beginPath();A.ellipse(990,860,34,8,0,0,7);A.fill();AC.pelota(A,994,836,26)}
// elección del pateador
let sobre='',va='',tv=0,q1=0,reE=5,limE=5;const FR={zurdo:'Cero apuro',pibe:'«Dámela a mí»',tanque:'No corre, avanza',loco:'Ni él sabe',capitan:'Mil tandas'};
function elegir(){const m=S.match,l=lado();va=sobre='';tv=q1=0;limE=reE=m.eT||(m.final?4:5);AC.club(KIT[l?m.b:m.a]);
 fElec=fElec||hoja(1440,900,g=>{const im=q=>g.drawImage(q,0,0,1440,900);im(capa.fondo);if(!m.sin)capa.grupos[0].forEach(im);im(capa.frente);const y0=333,V=pasto3(capa.e);[0,44,102,180,288,430].forEach((h,i)=>{g.fillStyle=V[i%2];g.fillRect(0,y0+h,1440,600)});g.strokeStyle='#ffffffd9';g.lineWidth=5;g.beginPath();g.moveTo(0,660);g.lineTo(1440,660);g.stroke();g.beginPath();g.ellipse(720,660,500,118,0,0,7);g.stroke();im(capa.luz);degr(g,0,0,0,290,1440,290,[0,'#10163af5'],[.7,'#10163ad8'],[1,'#10163a00']);const p=g.createLinearGradient(0,770,0,900);p.addColorStop(0,'#10163a00');p.addColorStop(1,'#10163ae0');g.fillStyle=p;g.fillRect(0,770,1440,130)});
 ver('ele');fila0();$('quit').hidden=false;$('tit').textContent=m.dos?`${T[l?m.b:m.a].n}: ¿quién patea?`:'¿Quién patea?';const x=goals(0),y=goals(1);$('sub').textContent=`${T[m.a].n} ${x}, ${T[m.b].n} ${y}. ${muerte()?'Muerte súbita.':`Penal ${m.r[l].length+1} de ${serie()}.`}${m.red?'\nTu rival no ve a quién elegís hasta que entra.':l==0&&!m.dos?`\n${caracTx(m.b,m.clas)[0]}. ${caracTx(m.b,m.clas)[1]}`:''}`;botonera(equipoDe(l));marcas()}
// acomoda la fila al alto que haya: en el celular acostado sube el piso y los cinco se achican lo justo
let eH=900,eZ=1,eL=1;
function fila0(){const c=$('esc');eH=bajo()?Math.round(clamp(1440*innerHeight/innerWidth,470,900)):900;const u=1440/innerWidth,cab=innerHeight<330?66:82;eZ=eH<900?clamp((eH-30-(cab+50)*u)/470,.5,1):1;eL=eH<900?clamp(90*u*4/(AC.XF.capitan-AC.XF.zurdo),eZ,Math.min(1.1,eZ*1.45)):1;if(c.height!=eH)c.height=eH;enBot='';botonera(S.match?equipoDe(lado()):FILA)}
const pieE=()=>eH-58*1440/innerWidth,baseE=()=>eH<900?E.setTransform(eZ,0,0,eZ,720*(1-eZ),pieE()-752*eZ):E.setTransform(1,0,0,1,0,0);
const libres=()=>equipoDe(lado()).filter(i=>!S.match.us[lado()].includes(i));
function toca(i){if(modo!='ele'||va||!libres().includes(i))return;va=i;tv=0;if(sobre!=i)q1=0;$('tit').textContent='Va '+NOM(i);$('sub').textContent=FR[i]||AN.PJ[i].f;tone(500,760,.09,.1,'triangle');AN.viste(i,KIT[lado()?S.match.b:S.match.a]);marcas()}
function marcas(){$('caja').classList.toggle('sale',!!va);const u=S.match.us[lado()];for(const i of equipoDe(lado())){const b=$('j-'+i),h=u.includes(i);b.disabled=h||!!va;b.classList.toggle('ya',h);b.querySelector('small').innerHTML=h?'Ya pateó':`<i>+ ${estilo(i).mas}</i><i>− ${estilo(i).men}</i>`}}
function dibElec(t,dt){latir(dt);if(S.match.final&&!calm)$('esc').style.transform=`scale(${1.012+pulso()*(.007+.006*presion())}) rotate(${Math.sin(cor.t*23)*.05*presion()}deg)`;const s=va||sobre,m=S.match;if(va){tv+=dt;q1=Math.min(1,q1+dt*6);if(tv>1.05)return pon(va)}else{q1=sobre?Math.min(1,q1+dt*7):0;reE-=dt;if(reE<=0)toca(libres()[0])}
 E.setTransform(1,0,0,1,0,0);E.drawImage(fElec,0,eH-900);if(eH<900)degr(E,0,0,0,200,1440,200,[0,'#10163af5'],[.6,'#10163ab8'],[1,'#10163a00']);baseE();if(lado())return filaRival(t,s,m),barraT();AC.fila(E,t,m.us[lado()],s,q1);if(s){const su=q=>q*q*(3-2*q),e=su(q1),w=va?su(Math.min(1,tv/.7)):0;if(q1>.12)AC.solo(E,s,t,mix(AC.XF[s],720,w),AC.PISO+34*e+74*w-(va&&!calm?Math.abs(Math.sin(tv*15))*8:0),1+.07*e+.22*w)}
 barraT()}
function barraT(){$('barra').style.width=va?'0':Math.max(0,reE/limE*100)+'%';$('barra').classList.toggle('poco',reE<1.6)}
let enBot='',XE={},cR=null,nR=-1;
function botonera(eq){if(enBot==eq+'')return;enBot=eq+'';nR=-1;if(eq==FILA)XE=AC.XF;else{const w=eq.map(i=>AN.PJ[i].s+36),z=1330/w.reduce((a,b)=>a+b);let x=55;XE={};eq.forEach((i,n)=>{XE[i]=x+w[n]*z/2;x+=w[n]*z})}
 $('jugs').innerHTML=eq.map((id,i)=>{const b=eq.map(j=>XE[j]),l=i?(b[i-1]+b[i])/2:b[0]-150,r=i<4?(b[i]+b[i+1])/2:b[4]+160;return`<button class="jug" id="j-${id}" style="left:${(720+(l-720)*eL)/14.4}%;width:${(r-l)*eL/14.4}%"><span>${NOM(id)}</span><small></small></button>`}).join('');
 for(const i of eq){const b=$('j-'+i),en=()=>{if(!va&&sobre!=i){sobre=i;q1=0}},sa=()=>{if(sobre==i&&!va)sobre=''};b.onpointerenter=en;b.onfocus=en;b.onpointerleave=sa;b.onblur=sa;b.onclick=()=>toca(i)}}
botonera(FILA);
// de a dos: la fila del segundo jugador, con los de enfrente
function filaRival(t,s,m){const k=KIT[m.b],n=calm?0:Math.floor(t*14),sale=q1>.12?s:'',u=m.us[1],eq=equipoDe(1),cl=n+'|'+sale+'|'+u.length;if(!cR)cR=[0,1].map(()=>hoja(1440,900,()=>{}));
 if(nR!=cl){nR=cl;cR.forEach((h,j)=>{const g=h.getContext('2d');g.clearRect(0,0,1440,900);for(const i of eq)if(i!=sale&&u.includes(i)==!j)AN.vivo(g,i,'parado',k,XE[i],752,1.42,n/14+XE[i]);if(!j){g.save();g.globalCompositeOperation='source-atop';g.fillStyle='#10163ab8';g.fillRect(0,0,1440,900);g.restore()}})}
 cR.forEach(h=>E.drawImage(h,0,0,1440,900));if(sale){const su=q=>q*q*(3-2*q),e=su(q1),w=va?su(Math.min(1,tv/.7)):0;AN.vivo(E,s,'parado',k,mix(XE[s],720,w),752+34*e+74*w-(va&&!calm?Math.abs(Math.sin(tv*15))*8:0),1.42*(1+.07*e+.22*w),t)}}

// ---------- La Historia: escenas, decisiones, comunicados y ocurrencias ----------
// Cada escena: lugar (bg), quién está (ac: nombre, x, y, tamaño) y qué se dice (pa: quién, texto, gesto)
const NOMB={chiqui:'El Chiqui',bombero:'El Bombero',arbitro:'El árbitro',canchero:'El canchero',norma:'Norma',hincha:'El hincha del bar',elvar:'Los del VAR',tractor:'El Tractor',cabezon:'El Cabezón',roman:'Román',pulga:'La Pulga',brujita:'La Brujita',zurdo:'El Zurdo',pibe:'El Pibe',tanque:'El Tanque',loco:'El Loco',capitan:'El Capitán'};
const CHI=['chiqui',870,872,1.86],BOM=['bombero',330,868,1.7],BRU=(x,y=800,e=.9)=>['brujita',x,y,e];
const FIJAS={buffet:[['norma',745,800,1.86],['hincha',270,862,1.62],['bombero',1190,868,1.86]],riego:[['chiqui',560,850,1.8],['canchero',226,836,2.1],['arbitro',1262,846,1.6],['bombero',940,858,1.8]],barracas:[['elvar',1290,858,1.35],['arbitro',1010,848,1.5],['bombero',366,858,1.66],['chiqui',690,800,1.76]]};FIJAS.gano=FIJAS.barracas;
const chi=(...pa)=>({bg:'sala',ev:1,ac:[BOM,CHI],pa}),pre=(...pa)=>({bg:'prensa',ac:[['chiqui',720,800,1.6]],pa});
const ESC={
 intro:(n,a)=>[{bg:'sala',ev:0,lu:'Parodia. Hechos y diálogos inventados.',ac:[['bombero',230,868,1.6],['chiqui',650,872,1.86],['cabezon',1160,872,1.46]],pa:[['chiqui','Escuchamos a todos. Primera va a tener veinte equipos.'],['cabezon','Pará. ¿Eso no es una buena idea?','susto'],['chiqui','Sí. Por eso la mejoramos.'],['chiqui','Sesenta y cuatro equipos. Todos contra algunos. Por penales.'],['bombero','Pibe, ¿vos entendiste?'],['bombero','Perfecto. Encargate.']]}],
 cinco:(n,a)=>[{bg:'vest',ac:[['bombero',720,868,1.8],BRU(1330,790,.95)],lu:`Vestuario de ${n}`,pa:[['bombero',a?'Pibe, acá no hay agua caliente. Pero hay hambre.':'Pibe, a mí me llaman para salvar equipos. Que me llamen de acá es un papelón.'],['bombero','Vení que te presento a los cinco que patean.']]},
  {bg:'estadio',ac:[['zurdo',150,850,1.2],['pibe',345,862,1.4],['tanque',575,858,1.2],['loco',800,858,1.24],['capitan',995,850,1.2],['bombero',1260,872,1.6]],pa:[['bombero','El Zurdo. Un tractor. Pura potencia.'],['zurdo','Yo juego caminando.'],['bombero','El Pibe. La experiencia del plantel.'],['pibe','¡Cumplo dieciocho en marzo!'],['bombero','Y el Capitán, que siempre está de buen humor.'],['capitan','No.'],['bombero','Bueno, ya los conocés. Elegís vos quién patea.']]}],
 viaje:(n,a)=>a?[{bg:'buffet',lu:'El buffet, dos horas antes',pa:[['norma','El micro de ida está pago.'],['bombero','¿Y el de vuelta?'],['norma','Si ganan, los trae la gente.'],['bombero','¿Y si perdemos?'],['norma','Es un barrio lindo para caminar.'],['hincha','Yo voy igual. Me llevo la baldosa, que es cábala.','risa']]}]
  :[{bg:'prensa',lu:'Sala de prensa',ac:[['bombero',560,800,1.5],['cabezon',1230,884,1.34]],pa:[['cabezon','¿No le da vergüenza que este club esté jugando esto?'],['bombero','Muchísima. Por eso mandé al ayudante.'],['cabezon','¿Y qué opina el ayudante?'],['bombero','Está pensando. Yo le enseñé.']]}],
 mama:()=>[{bg:'estadio',lu:'Una hora antes',ac:[['arbitro',760,860,1.76],['bombero',1200,868,1.6],BRU(190,770,.85)],pa:[['arbitro','Sí, mamá. Once metros. No, metros, mamá.'],['arbitro','¿Y si la agarra el arquero, qué cobro?'],['bombero','¿Con quién repasa el reglamento?'],['arbitro','Con la que me lo explicó.','susto']]}],
 adentro:(n,a,s)=>[...(s.rep?[{bg:'noche',lu:'La noche de la salvación',ac:[['bombero',560,868,1.8],['hincha',1080,868,1.5]],pa:[['bombero','Entonces yo le dije al ayudante: atajá para la derecha.','risa'],['bombero','Pero a la derecha mía, no a la de él. Ahí está el secreto.']]},{bg:'noche',lu:'Tres horas después',ac:[['bombero',560,868,1.8],['hincha',1080,868,1.5]],pa:[['bombero','Y ahí me levanto del banco. Ojo, que ya estaba parado.','risa']]}]:[]),{bg:'sala',ev:2,et:2,ac:[BOM,CHI],pa:[['chiqui','Felicitaciones, están entre los veinte.'],['bombero','¿Entonces ya está?','risa'],['chiqui','En principio.'],['chiqui','Falta ver quién es el campeón de los que quedaron.'],['bombero','No se había terminado, Pibe.','susto']]}],
 rep:()=>[{bg:'noche',lu:'Segundos en la zona',ac:[['bombero',360,868,1.7],['chiqui',960,872,1.8]],pa:[['bombero','Bueno, Pibe. Fue un placer. Lo de placer es una manera de decir.'],['chiqui','Los segundos tienen repechaje. Se nos ocurrió recién.'],['bombero','¡Mi hábitat!','risa']]}],
 barfoto:()=>[{bg:'buffet',lu:'El bar, antes del repechaje',pa:[['norma','¿Por qué está tapada la foto del equipo?'],['hincha','Por cábala. La última vez que la miré, erramos.'],['norma','¿Y cuándo fue la última vez?'],['hincha','En 1994. Pero uno nunca sabe.','susto']]}],
 serio:(n,a)=>[a?{bg:'vest',lu:'Antes de salir',ac:[['tractor',720,866,1.9]],pa:[['tractor','Yo mañana a las siete tengo que destapar una cañería.'],['tractor','Ganemos o perdamos.'],['tractor','Así que, ya que estamos, ganemos.']]}:{bg:'vest',lu:'Antes de salir',ac:[['capitan',720,862,1.8]],pa:[['capitan','Yo ya no tengo muchas de estas.'],['capitan','Los pibes todavía no lo saben.'],['capitan','No les digas.']]}],
 previa:()=>[{bg:'sala',ev:2,et:2,ac:[BOM,CHI],pa:[['bombero','Ya estamos en los veinte.'],['chiqui','Sí. Pero para el título son dieciséis.'],['bombero','¿Y los otros cuatro?'],['chiqui','Eso es lo que vamos a averiguar.']]}],
 var:()=>[{bg:'var',lu:'La cabina del VAR',ac:[['elvar',760,858,1.9]],pa:[['elvar','El penal del otro día está bien.'],['elvar','La que no sabemos si está bien es Jimena. Se va a casar con el hermano.'],['elvar','Confirmado el gol. Y que nadie nos cuente el final.','enojo']]}],
 barracas:(n,a,s)=>s.me==BAR?[{bg:'barracas',lu:'Octavos de final',pa:[['chiqui','Quiero aclarar que no tengo ningún favorito.'],['bombero','Estamos parados abajo de un cartel con su nombre.'],['chiqui','Por eso hoy el ensayo es para el rival. Para que después no hablen.'],['arbitro','¿Ustedes están cómodos? ¿Les traigo un almohadón?'],['bombero','Pibe, así no nos va a creer nadie.','susto']]}]
  :[{bg:'barracas',lu:'Octavos de final',pa:[['chiqui','Quiero aclarar que no tengo ningún favorito.'],['bombero','¿Y el sorteo?'],['chiqui','Salió solo.'],['arbitro','Muchachos de Barracas, ¿están cómodos? ¿Les traigo un almohadón?'],['arbitro','Ustedes, documento.','enojo'],['elvar','La bufanda es por el frío.']]}],
 gano:()=>[{bg:'gano',pa:[['chiqui','¿Y eso se puede?','susto'],['arbitro','Déjeme llamar a mi mamá.','susto']]}],
 panel:(n,a)=>[{bg:'prensa',lu:'El panel de la noche',ac:[['cabezon',720,800,1.6]],pa:[['cabezon','¡Lo de este club fue una vergüenza!','enojo'],['cabezon','No vi el partido. Pero me lo imagino.','enojo']]},a?{bg:'buffet',lu:'Al otro día',pa:[['norma','Saliste en la tapa del diario, Pibe.'],['bombero','¡A ver, a ver!','risa'],['norma','Esperá que desenvuelvo el chori.']]}:{bg:'vest',lu:'Al otro día',ac:[['bombero',560,868,1.8],['capitan',1000,860,1.6]],pa:[['bombero','Salió en todos lados. Tapa entera.'],['capitan','¿Y qué dice?'],['bombero','Lo mío, muy bien. Lo del ayudante, regular.']]}],
 pulga:()=>[{bg:'buffet',lu:'Antes de la semifinal',con:[['pulga',300,866,1.8],['bombero',1190,868,1.86]],pa:[['pulga','Permiso. Sentí olor a asado.'],['pulga','¿Queda algo de vacío?'],['norma','Para vos, siempre.','risa'],['bombero','Motivó, eh.','risa']]}],
 mapasolo:(n,a,s)=>[{bg:'palco',lu:'El palco, la noche de la final',ac:[['roman',420,866,1.7],['bombero',980,868,1.7],BRU(1330,800,1)],pa:[['roman','Y ahí viene la parte importante.'],['bombero','Hace seis fechas que viene.','enojo']]},{bg:'sala',ev:2,et:3,lu:'La sala del mapa, de noche',ac:[['chiqui',720,872,1.86]],pa:[['chiqui','Pibe. Vos que estuviste desde el principio.'],['chiqui','¿Esto cómo era?'],['chiqui','Ah, la línea amarilla. Es la única que se entiende.'],['chiqui','Mirá vos. Quedó lindo.','risa']]}],
 tunel:(n,a,s)=>[{bg:'gala',lu:'Minutos antes de la final',riv:supRival(s),pr:'copafinal',ac:[['chiqui',560,872,1.8]],pa:[['chiqui','La final es sagrada.'],['chiqui','Esta noche no cambié nada.','risa']]}],
 // cosas que no cambian nada
 k_minuto:()=>[pre(['chiqui','Un minuto de silencio por el formato anterior.'],['chiqui','Fueron siete formatos. Son siete minutos.'],['chiqui','…','calla'])],
 k_sorteo:()=>[{bg:'sala',ev:1,pr:'bolilleros',ac:[['chiqui',1090,872,1.86]],pa:[['chiqui','Antes de sortear, sorteamos el bolillero.'],['chiqui','Y con este otro sorteamos con cuál se sortea.'],['chiqui','El chiquito es por las dudas.']]}],
 k_nadie:()=>[{bg:'calle',lu:'Festejo en la calle',ac:[BOM,CHI],pa:[['chiqui','Este año no desciende nadie.'],['bombero','¡Vamos todavía!','risa'],['chiqui','Es para el año pasado.']]}],
 k_promo:()=>[{bg:'vest',ac:[['bombero',470,868,1.8],['chiqui',980,872,1.8]],pa:[['chiqui','Vuelve la promoción.'],['bombero','Mi hábitat.','susto'],['bombero','Dejame un minuto, Pibe. Me entró un ascenso en el ojo.']]}],
 k_premio:()=>[{bg:'prensa',pr:'copa',ac:[['chiqui',620,800,1.6]],pa:[['chiqui','El premio a la mejor reunión del año.'],['chiqui','Gana la reunión donde inventamos el premio.','risa']]}],
 k_voto:()=>[{bg:'sala',ev:1,pr:'votan',ac:[['chiqui',720,800,1.7]],pa:[['chiqui','Los que estén a favor, levanten la mano.'],['chiqui','Sesenta y tres. Felicito al que no la levantó, por su valentía.'],['chiqui','Juega a las siete de la mañana.']]}],
 k_copita:()=>[{bg:'sala',ev:1,pr:'copa',ac:[BOM,['chiqui',700,872,1.86]],pa:[['chiqui','Mirá lo que tenía en el bolsillo.'],['chiqui','Es la copa del que ganó la copa.'],['bombero','¿Qué copa?'],['chiqui','No me acuerdo. La guardo.']]}],
 k_libro:()=>[{bg:'sala',ev:1,pr:'libro',ac:[['arbitro',470,860,1.7]],pa:[['arbitro','Llegó el reglamento. Ilustrado.'],['arbitro','Una duda sobre el fuera de juego. Página dos.'],['arbitro','«Ver página uno».'],['arbitro','Mamá, ¿estás ocupada?','susto']]}],
 k_drones:()=>[{bg:'noche',pr:'drones',lu:'Espectáculo de drones',ac:[['bombero',420,870,1.6],['chiqui',980,872,1.8]],pa:[['chiqui','No sé quién lo organizó. Yo me enteré firmando.'],['bombero','Se están cayendo.','susto'],['chiqui','RACIAS CHI. Es más moderno.']]}],
 k_felicita:()=>[chi(['chiqui','¡Felicitaciones por el triunfo!','risa'],['bombero','¿Qué triunfo? Si jugamos mañana.'],['chiqui','Ah. Entonces no digas nada.'])],
 k_radio:(n,a)=>[{bg:'calle',lu:'Con la radio en la oreja',ac:[['hincha',430,868,1.6],['arbitro',980,862,1.6]],pa:[['hincha','¡Gol! ¡Perdieron los otros!','risa'],['arbitro','¡Vamos! Digo, siga, siga.','risa'],['hincha','No. Era una propaganda de colchones.','susto']]}],
 k_tecnico:()=>[{bg:'prensa',lu:'Tres de la tarde',ac:[['bombero',720,800,1.5]],pa:[['bombero','Mi renuncia es indeclinable.','enojo']]},{bg:'vest',lu:'Cinco de la tarde',ac:[['bombero',720,868,1.8]],pa:[['bombero','Dale, Pibe, que arrancamos la práctica.','risa']]}],
 k_mate:()=>[{bg:'vest',ac:[['roman',720,866,1.8],BRU(1290,790,.95)],pa:[['roman','Te voy a contar algo importante.'],['roman','Pero primero caliento el agua.']]}]};
const GUI={'Racing Club':['bombero','Hay siete gatos negros mirando la tanda. Sentados en fila.'],'Independiente':['bombero','Trajeron las copas de paseo. Necesitaron otro micro.'],'Boca Juniors':['canchero','Acá la cancha late. Recién se me corrió el punto del penal. Ya volvió.'],'River Plate':['bombero','Vinieron a pedir que desciendan diez. Les dije que estamos por patear.'],'San Lorenzo':['canchero','Llegaron caminando desde Boedo. Vinieron midiendo el terreno.'],'Rosario Central':['bombero','No digas «diciembre». Hay un señor que se tira de palomita.'],'Gimnasia (LP)':['canchero','Esa aguja que se mueve es un sismógrafo. Gritaron un gol.'],'Dep. Riestra':['bombero','Entró uno famoso de internet, jugó un minuto y se fue saludando.'],'Huracán':['canchero','Vienen en globo. Llegan tarde.'],'Chacarita':['bombero','Nos recibió un cortejo muy elegante. Le compré una rifa.']};
// decisiones: dos opciones, y lo que cambia se dice antes. [tarjeta, título, consecuencia, qué pasó, cambios]
const malo=()=>pick(['seca','barro','pozo']);
const DEC={
 media:{g:['orden'],t:'La media rota',p:'El Loco ganó con una media rota y no se la quiere sacar.',o:[['usar','Que la use','Salen últimos del túnel: pateás segundo.','El Loco sale con la media puesta. Pateás segundo.',{rev:true}],['lavar','Que la lave','Salen a tiempo: pateás primero.','La media queda en la soga. Pateás primero.',{rev:false}]]},
 conferencia:{g:['amb'],t:'Conferencia caliente',p:'Te preguntan qué opinás del rival. Está el Cabezón, con el micrófono más largo.',o:[['picante','Picantear','El ambiente aprieta fuerte a los dos equipos.','Lo dijiste. La tribuna hierve para los dos.',{fuerte:1}],['calma','Bajar un cambio','Ambiente tranquilo para los dos equipos.','«Hay que ir paso a paso.» Se durmió hasta el Cabezón.',{calmo:1}]]},
 bolillas:{g:['amb','pasto'],t:'Bolillas tibias',p:'Las guardaron al lado de la parrilla. Norma las saca con el guante del horno.',o:[['bol1','La bolilla uno','Cancha hostil, pasto impecable.','Tribuna brava y una alfombra de pasto.',{home:1,fuerte:1}],['bol2','La bolilla dos','Cancha tranquila, pasto malo.','Tranquila y fea. La cancha, no Norma.',()=>({calmo:1,pasto:malo()})]]},
 canchero:{g:['pasto'],t:'Al canchero le queda para una sola cosa',p:'Hay un pozo en el punto penal y material para un solo arreglo.',o:[['cinta','La cinta','Tapa el pozo, pero la cancha queda pelada: la pelota sube más rápido.','Quedó tapado. Y pelado.',{pasto:'seca'}],['manguera','La manguera','Queda linda, pero embarrada: la pelota sube menos.','Quedó hermosa. No la pisen.',{pasto:'barro'}]]},
 banderazo:{g:['amb'],h:1,t:'Banderazo en el hotel',p:'Son las tres de la mañana y la hinchada no se va.',o:[['saludar','Salir a saludar','La gente viaja y jugás como local, pero tenés 3 segundos para elegir pateador.','Viaja todo el barrio. Jugás como local, medio dormido.',{home:0,eT:3}],['dormir','Dormir','Jugás de visitante, con los 5 segundos de siempre.','Duermen bien. Jugás de visitante.',{home:1}]]},
 perro:{g:['amb'],h:1,t:'Entró un perro',p:'Se quiere quedar. Nadie se anima a decirle que no.',o:[['adoptar','Adoptarlo','Entra a la cancha una vez y, en ese penal, no hay reloj ni presión.','Ya es del plantel. Va a entrar cuando él quiera.',{perro:1}],['devolver','Devolverlo','Vuelve con la hinchada rival, que arranca más tranquila.','La tribuna rival está enternecida. Dura dos penales por lado.',{arr:1}]]},
 mate:{g:['orden','reloj'],t:'Un mate con Román',p:'Quiere contarte algo. Lleva dos fechas llegando a la parte importante.',o:[['mate','Escucharlo','Elegís quién patea primero, pero llegás tarde y jugás con reloj.','Todavía no llegó a la parte importante. Tenés 4 segundos por penal.',{reloj:1}],['moneda','Cortarle','El orden lo decide una moneda, sin apuro.','La moneda ya está en el aire.',()=>({rev:Math.random()<.5})]]},
 orden:{g:[],t:'¿Quién patea primero?',p:'Román te dejó elegir. Es lo único que dijo corto.',o:[['primero','Nosotros','Pateás primero.','Pateás primero.',{rev:false}],['segundo','Ellos','Pateás segundo.','Pateás segundo.',{rev:true}]]},
 luz:{g:['amb','largo'],t:'Se cortó la luz',p:'Queda medio estadio a oscuras. El electricista también es el wing.',o:[['oscuras','Jugar igual','Sin presión de la tribuna, pero al mejor de tres.','Se juega con velas. Al mejor de tres.',{sin:true,n:3}],['esperar','Esperar','Tribuna llena y tanda completa.','Volvió la luz. Y la tribuna.',{}]]}};
const COM={
 sin:{g:['amb'],t:'Se juega sin público',p:'La gente puede mirar por la medianera.',m:{sin:true}},rev:{g:['orden'],t:'Patea primero el rival',p:'Lo decidió una moneda. La tengo yo.',m:{rev:true}},tres:{g:['largo'],t:'Se define al mejor de tres',p:'Hay que devolver la cancha temprano.',m:{n:3}},
 visita:{g:['amb'],h:[0,2],t:'Toda la tribuna para el rival',p:'Hubo un problemita con las entradas.',m:{home:1}},cancha:{g:['est'],t:'Cambia la cancha',p:'La otra estaba alquilada para un cumpleaños.',m:{e:0}},perfecta:{g:['pasto'],t:'La cancha está perfecta',p:'No la miren mucho.',m:()=>({pasto:malo()})},
 pelota:{g:['pel'],t:'Cada uno trae su pelota',p:'Se pincharon las nuestras. Todas. Al mismo tiempo.',m:{pelota:1}},siete:{g:['largo'],t:'Se define al mejor de siete',p:'A la tele le sobró espacio.',m:{n:7}},locales:{g:['amb'],h:[1],t:'Los dos son locales',p:'Los dos tenían razón.',m:{home:2}},reloj:{g:['reloj'],t:'Se juega con reloj',p:'A las diez hay un casamiento en la cancha.',m:{reloj:1}}};
const REG={sin:['Sin público','No hay ambiente para nadie.'],rev:['Pateás segundo','Arranca el rival.'],tres:['Al mejor de tres','Tres penales por equipo.'],siete:['Al mejor de siete','Siete penales por equipo.'],fuerte:['Ambiente al rojo','La tribuna aprieta más fuerte a los dos equipos.'],calmo:['Ambiente tranquilo','La tribuna no molesta a nadie.'],arr:['La tribuna arranca mansa','Aprieta la mitad en los dos primeros penales de cada uno.'],mitad:['Media tribuna','El ambiente afecta la mitad.'],perro:['Hay un perro suelto','En un penal al azar, entra y no hay reloj ni presión.'],reloj:['Con reloj','Cuatro segundos para patear.'],eT:['Medio dormidos','Tres segundos para elegir pateador.'],final:['Estadio lleno, mitad y mitad','Cada hinchada le aprieta al otro equipo. Nadie juega cómodo.'],finalP:['Presión para los dos','Arranca en 2 para ustedes y para ellos, y no baja de 1, salvo cuando patea tu Capitán.'],finalR:['Corre el reloj','Cinco segundos para patear y cuatro para elegir pateador.'],base:['Faltaban 70 segundos','Arranca 2 a 2 y quedan tres penales por lado.'],doble:['El último vale doble','El quinto penal de cada equipo vale por dos.'],giro:['Cambio de local','En la muerte súbita la tribuna cambia de bando.'],pelota:['Pelota prestada','Se ve distinta. Pesa lo mismo.']};
const OCU={
 setenta:{g:['largo'],e:()=>chi(['chiqui','Encontramos un partido sin terminar. Faltaban setenta segundos.'],['bombero','¿Y qué tiene que ver con nosotros?'],['chiqui','Lo terminan ustedes. Van dos a dos.']),m:{base:[2,2],n:3}},
 doble:{g:['largo'],e:()=>chi(['chiqui','El último penal vale doble.'],['bombero','¿Por qué?'],['chiqui','Así nadie se va antes. Teníamos un problema con el estacionamiento.']),m:{doble:1}},
 noveno:{g:['riv'],e:(o)=>chi(['chiqui','El noveno también clasifica.'],['bombero','¡Pero si había quedado afuera!'],['chiqui','Quedó afuera, sí. Pero quedó afuera muy bien.']),m:{}},
 adelantado:{g:['orden'],e:()=>({bg:'estadio',pr:'adelantado',ac:[BOM,['chiqui',800,872,1.86]],pa:[['chiqui','Le doy la copa al rival ahora. Para ganar tiempo.'],['bombero','¡Pero si no jugamos!','enojo'],['chiqui','Déjelos festejar. Mientras tanto, pateen ustedes primero.']]}),m:{rev:false}},
 madrugada:{g:['amb'],e:()=>({bg:'noche',lu:'Tres de la mañana',ac:[BOM,CHI],pa:[['chiqui','Era el único horario que no estaba tomado.'],['bombero','La hinchada está dormida.'],['chiqui','Mejor. Pateen despacito.']]}),m:{sin:true}},
 documento:{g:['amb'],h:[1],e:()=>chi(['chiqui','Hoy entran los de documento par.'],['bombero','¿Y los impares?'],['chiqui','El partido que viene. Si se acuerdan.']),m:{mitad:1}},
 riego:{g:['pasto'],e:()=>({bg:'riego',lu:'Día de partido',pa:[['chiqui','El partido se suspende por lluvia.'],['bombero','No llueve.'],['arbitro','Mi mamá dice que está lindo para tender.'],['chiqui','Denme un minuto.'],['chiqui','¿Vieron? Estaba anunciado.'],['canchero','Lo había pegado recién.','enojo']]}),m:{pasto:'barro'}},
 giro:{g:['amb'],h:[0,1],e:()=>chi(['chiqui','Si van a muerte súbita, cambian de local.'],['bombero','¿En el medio del partido?','susto'],['chiqui','Lo justo es la mitad para cada uno.']),m:{giro:1}}};
const COSM=Object.keys(ESC).filter(q=>q.startsWith('k_'));
// nada se repite hasta que salió todo, ni al empezar otra Historia
function nuevo(L){S.vis=S.vis||[];let q=L.filter(x=>!S.vis.includes(x));if(!q.length){S.vis=S.vis.filter(x=>!L.includes(x));q=L}const r=pick(q);S.vis.push(r);return r}
const FI2={
 zona:['Afuera en la zona',['El Cabezón pide un minuto de silencio y habla durante todo el minuto.','El Cabezón','¡Silencio, que quiero decir unas palabras sobre el silencio!',80,48],['El micro no arranca, pero cantan igual. Norma ya tenía los choris hechos.','Norma','¡Empujen, que se enfrían!',84,56],'Tres partidos y a casa'],
 repechaje:['Afuera en el repechaje',['Las luces se apagan de a una. Queda la del Capitán.','El Capitán','Dejen. La última la apago yo.',50,43],['El Tractor se va temprano. Mañana es lunes para todos.','El Tractor','Me voy. A las siete tengo la cañería.',52,39],'A un paso de Primera'],
 salvado:['Salvados',['Festejan no haber perdido lo que ya tenían. Nadie sabe si corresponde sacar la copa.','El Bombero','Pibe, ¿esto se festeja?',51,38],['El barrio entero está en la calle. El hincha del bar destapa la foto.','El hincha del bar','¡Ahora sí la puedo destapar!',50,57],'Un lugar entre los veinte'],
 finalista:['Finalistas',['El Chiqui propone que el segundo puesto valga por dos.','El Chiqui','Hice la cuenta. Salieron primeros.',26,46],['Le ponen el nombre del Bombero a la canilla del vestuario. Sigue sin agua caliente.','El Bombero','Pensé que iba a ser una tribuna.',48,41],'Nos faltó un penal'],
 campeon:['¡Campeones!',['La Brujita estuvo de espaldas toda la historia. Ahora se da vuelta y aplaude.','La Brujita','Bien jugado.',69,37],['A la mañana siguiente, la Brujita barre la cancha con Norma.','Norma','Levanten bien, que hoy juegan los chicos.',23,49],'Del Súper Torneo del Chiqui'],
 secreto:['Campeones por mensaje',['Perdiste la final, pero metiste más penales que nadie. Al otro día suena el teléfono.'],['Perdiste la final, pero metiste más penales que nadie. Norma lo lee en voz alta.','Norma','Dice que después vemos la copa.',36,32],'Dsp vemos la copa'],
 cierre:['Días sin cambiar el formato: 0',['El mapa vuelve a estar en blanco.','El Chiqui','Salió tan bien que lo vamos a cambiar.',50,30]]};
FI2.cierre[2]=FI2.cierre[1];

// ---------- Voces y ambiente de las escenas ----------
// frases grabadas con voces de IA (ElevenLabs): cada una es un mp3 de voces/ y voces.js dice cuál. Clave: quien|texto
let bocas=[],vd=0,bl=null,pide=0;
const PISTA={},BAJA={},voz=(q,x)=>(Object.keys(NOMB).find(n=>NOMB[n]==q)||q)+'|'+x;
// baja una grabación una sola vez y la guarda. Con mala señal corta a los 8 segundos y prueba hasta tres veces
// DIAGNÓSTICO (solo para la copia de prueba): cartel con lo que pasa con cada voz
const DG={ult:[],mal:{},n:0,an:null};
const dgCaja=document.body.appendChild(document.createElement('pre'));dgCaja.style.cssText='position:fixed;left:4px;top:4px;z-index:9999;margin:0;padding:4px 6px;background:#000c;color:#7f7;font:11px/1.35 monospace;pointer-events:none;max-width:96vw;white-space:pre-wrap';
function dgFalla(e){const m=typeof e=='number'?'HTTP '+e:e&&e.name=='AbortError'?'tardó más de 8 s':e&&e.name||''+e;DG.mal[m]=(DG.mal[m]||0)+1;return m}
setInterval(()=>{const u=DG.ult[DG.ult.length-1];if(u&&u.suena&&ac){if(!DG.an){DG.an=ac.createAnalyser();DG.an.fftSize=1024}const b=new Uint8Array(1024);DG.an.getByteTimeDomainData(b);for(const x of b)u.vol=Math.max(u.vol,Math.abs(x-128))}
 dgCaja.textContent='PRUEBA DE VOCES 1 | audio: '+(ac?ac.state:'sin iniciar')+' | sonido '+(S.mute?'NO':'sí')+' | bajadas '+DG.n+'/196 (promedio '+Math.round((DG.s||0)/(DG.n||1))+' ms, máximo '+Math.round(DG.x||0)+')'+(Object.keys(DG.mal).length?' | fallas: '+Object.entries(DG.mal).map(([k,n])=>k+' x'+n).join(', '):'')+DG.ult.slice(-5).map(u=>'\n'+u.k.slice(0,34)+' > '+u.e+(u.suena?', nivel '+u.vol:'')).join('')},150);
async function pide1(k,prio){const t0=performance.now(),c=new AbortController(),t=setTimeout(()=>c.abort(),8e3);try{const r=await fetch(new URL(`../voces/${VOCES[k]}.mp3`,import.meta.url),{signal:c.signal,priority:prio});if(!r.ok)throw r.status;const b=await r.arrayBuffer();DG.n++;const ms=performance.now()-t0;DG.s=(DG.s||0)+ms;DG.x=Math.max(DG.x||0,ms);return b}catch(e){dgFalla(e);throw e}finally{clearTimeout(t)}}
function baja(k,prio='high'){const otra=()=>new Promise(f=>setTimeout(f,600)).then(()=>pide1(k,prio));return BAJA[k]=BAJA[k]||pide1(k,prio).catch(otra).catch(otra).catch(e=>{delete BAJA[k];throw e})}
// decodifica una frase y anota cuándo suena, para mover la boca solo ahí
function pista(k){if(!ac||!VOCES[k])return null;return PISTA[k]=PISTA[k]||(async()=>{const u=await ac.decodeAudioData((await baja(k)).slice(0)),d=u.getChannelData(0),w=Math.floor(u.sampleRate*.05),e=[];for(let i=0;i<d.length;i+=w){let m=0;for(let j=i;j<Math.min(i+w,d.length);j+=4)m+=d[j]*d[j];e.push(Math.sqrt(m/w*4)>.02)}return{u,e:e.map((v,i)=>v||e[i-1]&&(e[i+1]||e[i+2]))}})().catch(e=>{DG.mal['al abrir: '+(e&&e.name||e)]=(DG.mal['al abrir: '+(e&&e.name||e)]||0)+1;delete PISTA[k];return null})}
function prepara(L){for(const k in PISTA)delete PISTA[k];if(hay())for(const s of L)pista(voz(s[0],s[1]))}
function traeVoces(L){if(!S.mute)for(const s of L){const k=voz(s[0],s[1]);if(VOCES[k])baja(k).catch(()=>{})}}
// con la portada ya en pantalla trae las de la primera escena: si no, tocando Seguir rápido quedaban mudas
function traePrimera(){const p=S.sup?S.sup.pend:'intro';if(p&&ESC[p])for(const c of ESC[p](T[(S.sup||S).me].n,0,S.sup||{}))traeVoces(c.pa||[])}
// en la Historia baja de fondo todas las voces, de a cuatro, para que lleguen antes que su escena. Si se corta la señal, sigue la próxima vez que se ve el mapa
let bajando=0;
function bajaTodas(){if(!hay()||bajando)return;const L=Object.keys(VOCES).filter(k=>!BAJA[k]);for(let i=0;i<4;i++){bajando++;(async()=>{while(L.length&&hay())await baja(L.shift(),'low')})().catch(()=>{L.length=0}).finally(()=>bajando--)}}
function callar(){pide++;vd=0;bl=null;if(ac)for(const b of bocas){b.v.gain.cancelScheduledValues(ac.currentTime);b.v.gain.setTargetAtTime(0,ac.currentTime,.02);b.s.stop(ac.currentTime+.15)}bocas=[]}
async function habla(q,x){callar();const u={k:voz(q,x),e:'esperando',vol:0,t:performance.now()};DG.ult.push(u);if(!hay()){u.e=ac?'sonido apagado':'audio sin iniciar';return}const yo=pide,p=await pista(u.k),ms=Math.round(performance.now()-u.t);if(!p||yo!=pide||!hay()||!esc){u.e=!p?(VOCES[u.k]?'NO LLEGÓ':'SIN GRABACIÓN'):'llegó tarde ('+ms+' ms)';return}u.e='sonó a los '+ms+' ms';u.suena=1;DG.an=DG.an||ac.createAnalyser();
 const o=ac.createBufferSource(),v=ac.createGain(),e=ac.createGain();o.buffer=p.u;v.gain.value=1.05;e.gain.value=['noche','estadio','barracas','gano','final','gala','calle','riego','palco'].includes(esc.bg)?.22:.09;o.connect(v);v.connect(DG.an);v.connect(sal);v.connect(e).connect(tri);o.start();bocas.push({s:o,v});bl={t:ac.currentTime,e:p.e};vd=tp+p.u.duration}
// cada lugar respira: [aire, gente, cada cuánto pasa algo, qué pasa]
const crujido=()=>{for(let i=0;i<9;i++)noise(.03,azar(2500,5200),azar(.02,.06),.002,azar(0,.8))},vajilla=()=>{const f=azar(2300,3600);tone(f,f*.99,.22,.035);tone(f*1.52,f*1.5,.14,.02);if(Math.random()<.5)tone(f*1.1,f*1.09,.2,.025,'sine',.11)},flash=()=>{noise(.02,3800,.16,.001);noise(.03,2400,.1,.001,.07)},gota=()=>tone(azar(900,1300),azar(1700,2100),.06,.05),grillo=()=>{for(let i=0;i<4;i++)tone(4300,4250,.035,.018,'sine',i*.055)},bocina=()=>{for(const w of[0,.22,.44])tone(415,412,.13,.035,'triangle',w),tone(523,520,.13,.03,'triangle',w)};
const RESPIRA={sala:[.13,.020,3.2,()=>noise(.05,azar(700,1500),.05,.004)],buffet:[.10,.150,1.1,()=>Math.random()<.5?vajilla():crujido()],vest:[.16,.053,2.4,gota],prensa:[.10,.112,.8,flash],estadio:[.13,.225,5,()=>grita('eh',.1,0,1)],noche:[.13,.030,1.1,grillo],calle:[.13,.255,3.4,()=>Math.random()<.5?bocina():grita('palmas',.12)],var:[.23,.020,1.7,()=>tone(pick([880,1175,1320]),880,.07,.03)],barracas:[.13,.255,4,()=>grita('palmas',.12)],gano:[.13,.045,4,gota],palco:[.10,.225,5,()=>grita('eh',.1,0,1)],riego:[.13,.135,.42,()=>noise(.2,5200,.07,.03)],final:[.13,.300,3,()=>grita('palmas',.18)],gala:[.13,.36,2.2,()=>grita(pick(['palmas','eh']),.2)]};
let uA=0;
function ambiente(){if(!hay()||!esc)return;const q=RESPIRA[esc.bg]||[.05,.06,9,()=>{}],t=ac.currentTime;aire.gain.setTargetAtTime(q[0],t,.3);mur.gain.setTargetAtTime(q[1]*(vd&&tp<vd?.7:1),t,.25);if(t>uA){if(uA&&t-uA<2)q[3]();uA=t+q[2]*azar(.6,1.5)}}

// ---------- Reproductor de escenas ----------
let esc=null,cola=[],alFin=null,paso=0,tp=0,zoom=0;
function escenas(L,fin){cola=[...L];alFin=fin;sigueEsc()}
function sigueEsc(){if(!cola.length){esc=null;const f=alFin;alFin=null;return f&&f()}esc=cola.shift();paso=tp=0;ver('esc');prepara(esc.pa||[]);if(cola[0])traeVoces(cola[0].pa||[]);globo()}
function avanzaEsc(){if(!esc)return;if(tp<.18)return;tp=0;if(paso<(esc.pa||[]).length-1){paso++;globo()}else sigueEsc()}
function saltaEsc(){cola=[];sigueEsc()}
const gestoDe=q=>{const s=esc&&esc.pa&&esc.pa[paso];if(!s||s[0]!=q)return'calla';if(bl&&!s[2]&&tp<vd)return bl.e[Math.floor((ac.currentTime-bl.t)/.05)]?'habla':'calla';return tp<(vd||1+s[1].length*.045)||s[2]=='susto'?s[2]||'habla':'calla'};
function globo(){
 const s=esc.pa&&esc.pa[paso],g=$('globo');g.hidden=!s||s[1]=='…';$('lugar').hidden=!esc.lu;$('lugar').textContent=esc.lu||'';$('desc').innerHTML=esc.tx||'';let fx=50;
 if(s){let x=s[3],y=s[4];if(x===undefined){const a=(esc.ac||esc.con||[]).find(q=>q[0]==s[0])||(FIJAS[esc.bg]||[]).find(q=>q[0]==s[0])||['',720,860,1.6];x=a[1]/14.4;y=(a[2]-(PE.HA[s[0]]||300)*a[3])/9-2}if(esc.bg=='barracas'&&!paso){x=50;y=24}
  if(s&&s[1]!='…')habla(s[0],s[1]);else callar();
  fx=x;const l=clamp(x,19,81);$('quien').textContent=NOMB[s[0]]||s[0];$('dice').textContent=s[1];g.style.setProperty('--x',l+'%');g.style.setProperty('--b',Math.min(100-y,82));g.style.setProperty('--p',50+(x-l)*2.4+'%')}
 $('caja').style.setProperty('--foco',clamp((fx-28)/44,0,1));$('seg').textContent=!cola.length&&paso>=(esc.pa||[]).length-1&&esc.ult?esc.ult:'Seguir'}

// ---------- Pantalla de decisión ----------
let dec=null;
function decidir(k,listo){dec={k,listo,el:''};ver('dec');pintaDec()}
function pintaDec(){const q=DEC[dec.k];$('dt').textContent=q.t;$('dp').textContent=dec.el?q.o.find(o=>o[0]==dec.el)[3]:q.p;
 $('cartas').innerHTML=q.o.map(o=>`<button class="carta" data-o="${o[0]}" ${dec.el?'disabled':''} aria-pressed="${o[0]==dec.el}"><canvas width="560" height="420" aria-hidden="true"></canvas><span>${o[1]}</span><small>${o[2]}</small></button>`).join('');$('cartas').classList.toggle('ya',!!dec.el);$('dsig').hidden=!dec.el;
 for(const b of $('cartas').children)b.onclick=()=>{dec.el=b.dataset.o;tone(500,760,.09,.1,'triangle');pintaDec();$('dsig').focus({preventScroll:true})}}
$('dsig').onclick=()=>{const d=dec,o=DEC[d.k].o.find(o=>o[0]==d.el),m=typeof o[4]=='function'?o[4]():o[4];dec=null;d.listo(o[0],m)};

// ---------- Menús ----------
let uid=0;
function shirt(k){const P='M62 8Q80 22 98 4L132 14L164 54L142 78L124 58Q122 100 132 138Q80 118 44 134Q56 90 50 52L22 74L4 44L38 10Z',q='s'+uid++;
  const s=k.p==1?[58,86,112].map(x=>`<rect x="${x}" y="0" width="13" height="150" fill="${k.b}"/>`).join(''):k.p==3?`<path d="M44 0L74 0L140 120L122 146Z" fill="${k.b}"/>`:k.p==4?`<rect x="86" width="90" height="150" fill="${k.b}"/>`:k.p==6?`<rect y="56" x="40" width="96" height="26" fill="${k.b}"/>`:k.p==9?`<path d="M46 14L86 86L126 14L126 40L86 112L46 40Z" fill="${k.b}"/>`:`<path d="M62 8Q80 22 98 4L104 8Q82 32 56 10Z" fill="${k.b}"/>`;
  return`<svg viewBox="0 0 170 146" aria-hidden="true"><clipPath id="${q}"><path d="${P}"/></clipPath><path d="${P}" fill="${k.a}"/><g clip-path="url(#${q})">${s}<path d="M0 0H52L50 52Q56 90 44 146H0Z" fill="#141a48" opacity=".2"/><path d="M128 0H170V80L142 78L124 58Z" fill="#fff" opacity=".12"/><path d="M104 40Q112 90 118 140H132Q122 100 124 58Z" fill="#fff" opacity=".16"/><path d="M44 118Q90 104 134 122V146H40Z" fill="#141a48" opacity=".12"/></g><path d="${P}" fill="none" stroke="#1a1733" stroke-width="2.5" stroke-opacity=".55"/></svg>`}
const FILETE=`<svg viewBox="0 0 420 46" aria-hidden="true"><g fill="none" stroke-linecap="round"><g id="f"><path d="M200 24C160 4 120 44 84 24S30 8 26 24s22 18 26 4" stroke="#7c0f1c" stroke-width="9"/><path d="M200 24C160 4 120 44 84 24S30 8 26 24s22 18 26 4" stroke="#ffc928" stroke-width="5"/><path d="M150 18c-8-16-26-14-26-4M108 32c4 14 24 14 26 2" stroke="#6db6e4" stroke-width="4"/></g><use href="#f" transform="matrix(-1 0 0 1 420 0)"/></g><circle cx="210" cy="24" r="13" fill="#fff" stroke="#7c0f1c" stroke-width="3"/><path d="M210 16l7 5-3 8h-8l-3-8z" fill="#1a1733"/></svg>`;

const catOf=(t,c)=>c.findIndex(x=>x.includes(t)),fecha=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`},larga=()=>new Date().toLocaleDateString('es-AR',{day:'numeric',month:'long',year:'numeric'});
const show=(h,c='')=>{ver('');ph='menu';telon();if(mur){mur.gain.setTargetAtTime(0,ac.currentTime,.2);sil.gain.setTargetAtTime(0,ac.currentTime,.1)}const m=$('menu');m.className=c;m.innerHTML=h;m.hidden=false;m.scrollTop=0;cv.style.cursor='default';uid%=9999};
const on=(i,f)=>{const e=$(i);if(e)e.onclick=f};
const BACK='<button id="b" class="no">Volver</button>';
const vsBox=(a,b)=>`<div class="vs"><div>${shirt(T[a])}${T[a].n}</div><b>vs</b><div>${shirt(T[b])}${T[b].n}</div></div>`;
function menu(donde='raiz'){AC.club(KIT[S.me]);fondoPortada();ver('por');opciones(typeof donde=='string'?donde:'raiz')}
const DEDOS=['dedos','De a dos',TACTIL?'Uno patea, el otro ataja, en el mismo celular':'Uno patea con el mouse, el otro ataja con las flechas'];
function opciones(n){
 const d=desafio(),hecho=S.des&&S.des.d==fecha(),c=S.car,me=T[S.me].n;
 const M={
 raiz:['','',[...(S.match?[['cont','Seguir la tanda',`${T[S.match.a].n} contra ${T[S.match.b].n}, ${goals(0)} a ${goals(1)}`,'gr']]:[]),['historia',S.sup?'Seguir la Historia':'Historia',S.sup?`${T[S.sup.me].n}: ${ronda(S.sup).toLowerCase()}`:'64 equipos pelean por 20 lugares',S.match?'':'gr'],['>desafio','Desafío del día',hecho?'Ya jugaste el de hoy. Mirá cómo te fue':'La misma tanda para todos. Un intento por día'],['>carrera','Carrera',c?`${T[c.me].n}, temporada ${c.year-2026} de 10`:'10 temporadas, con ascensos y descensos'],['>rapida','Tanda rápida','Clásico, amistoso, Copa Argentina o de a dos']]],
 historia:['Historia','El Súper Torneo del Chiqui. Una parodia con hechos y diálogos inventados.',[['hnueva',`Empezar con ${me}`,catOf(S.me,CATS0)?'Es la oportunidad de tu vida':'Tenías el lugar asegurado. Tenías','gr'],['hclub','Elegir otro club','Hay 64, de Primera a la B']]],
 desafio:['Desafío del día',hecho?(S.des.r?`Hoy: ${T[d.a].n} ${S.des.r[0]}, ${T[d.b].n} ${S.des.r[1]}. Mañana hay otro.`:'El intento de hoy quedó sin terminar.'):`${T[d.a].n} contra ${T[d.b].n}, ${d.home?'de visitante':'de local'}. ${d.txt}`,hecho?(S.des.r?[['dtar','Ver la tarjeta','Para compartir el resultado','gr']]:[]):[['djugar','Jugar el de hoy','Tenés un solo intento','gr']]],
 carrera:['Carrera',c?`Tenés una carrera guardada con ${T[c.me].n}.`:'Liga, Copa Argentina, ascensos y descensos durante 10 temporadas.',c?[['cseguir','Seguir la carrera',`Temporada ${c.year-2026} de 10, en ${CAT[c.k]}`,'gr'],['cnueva','Empezar otra','Reemplaza a la que está guardada']]:[['cnueva','Elegir club y empezar','Desde abajo tiene más gracia','gr']]],
 rapida:['Tanda rápida','',[['clasico','Clásico','Contra tu rival de siempre'],['amistoso','Amistoso','Elegís los dos equipos, la cancha y el pasto'],['copa','Copa Argentina',S.cup?`${T[S.cup.me].n}, ${CUP[S.cup.lv].toLowerCase()}`:'Eliminación directa entre 64'],...(RED?[['>amigo','Contra un amigo','Online, o los dos en la misma pantalla']]:[DEDOS])]],
  amigo:['Contra un amigo','Sin cuentas ni registros.',[['crear','Crear una sala','Te da un enlace para mandarle a tu amigo','gr'],['entrar','Entrar con un código','Si tu amigo ya creó la sala'],DEDOS]]}[n];
 $('op').innerHTML=(M[0]?`<div class="cab"><h2>${M[0]}</h2>${M[1]?`<p>${M[1]}</p>`:''}</div>`:'')+M[2].map(([a,t,s,k])=>`<button class="op ${k||''}" data-a="${a}"><span>${t}</span><small>${s}</small></button>`).join('')+(n=='raiz'?'':`<button class="chico" data-a=">${n=='amigo'?'rapida':'raiz'}">Volver</button>`);
 $('cam').textContent=me;$('son2').textContent='Sonido: '+(S.mute?'no':'sí');
}
const ACC={cont:()=>resume(),historia:()=>{if(S.sup)return supView();opciones('historia');traeVoces(ESC.intro()[0].pa)},hnueva:()=>supNuevo(S.me),hclub:()=>teams('Elegí tu club',0,supNuevo),djugar:()=>{const d=desafio();S.des={d:fecha()};start({...d,kind:'desafio',label:'Desafío del día'})},dtar:()=>tarDes(),cseguir:()=>hub(),cnueva:()=>S.car?show(`<h2>¿Empezar de nuevo?</h2><p class="big">Se pierde la carrera con ${T[S.car.me].n}. La vitrina queda.</p><div class="row">${BACK}<button id="n" class="ok">Sí, empezar otra</button></div>`)||(on('b',()=>menu('carrera')),on('n',()=>teams('Elegí tu club',2,newCareer))):teams('Elegí tu club',2,newCareer),clasico,amistoso,copa:()=>S.cup?cupView():(S.match=null,S.cup={me:S.me,lv:0,t:shuffle(T.map((_,i)=>i))},save(),cupView()),dedos,crear:()=>RED.crear(),entrar:()=>RED.pide()};
$('op').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a[0]=='>'){opciones(a.slice(1));$('op').querySelector('button').focus({preventScroll:true})}else ACC[a]()};
$('camb').onclick=()=>teams('¿De quién sos?',catOf(S.me,CATS0),()=>menu());$('how').onclick=help;$('hall').onclick=vitrina;$('son2').onclick=()=>{mudo();$('son2').textContent='Sonido: '+(S.mute?'no':'sí')};
function teams(title,c,f,otro,sale=()=>menu()){
 show(`<h2>${title}</h2><div class="row tabs">${CAT.map((n,i)=>`<button data-c="${i}" aria-pressed="${i==c}">${n}</button>`).join('')}</div><div id="teams">${CATS0[c].filter(i=>i!==otro).map(i=>`<button data-i="${i}">${shirt(T[i])}<span>${T[i].n}</span></button>`).join('')}</div>${BACK}`);
 on('b',sale);document.querySelector('.tabs').onclick=e=>{const b=e.target.closest('button');if(b)teams(title,+b.dataset.c,f,otro,sale)};
 $('teams').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;if(otro===undefined){S.me=i;save()}f(i)}}
const LIB=[0,1,2].flatMap(f=>Object.values(AN.CINCO).map(c=>c[f]));
function help(){show(tq(`<h2>Cómo se juega</h2><div class="card txt"><p><b>Para patear, dos clics.</b> El primero arranca la carrera y muestra adónde «pensás» tirar: es el amague. El segundo, mientras corre, fija la dirección final.</p><p><b>La altura</b> depende de cuánto mantenés apretado el segundo clic. Soltalo rápido o termina en la tribuna.</p><p><b>Para atajar,</b> hacé clic en la parte del arco adonde te querés tirar. El marcador rojo aparece justo antes del remate, pero <b>el rival también juega</b>: a veces amaga y el marcador salta a otro lado. Si te tirás demasiado temprano, te ve y puede cambiar.</p><p><b>Antes de cada penal elegís quién patea.</b> Nadie repite hasta que patearon los cinco, así que importa cuándo usás a cada uno.</p>${FILA.map(i=>`<p><b>${NOM(i)}.</b> ${EST[i].tip}</p>`).join('')}<p><b>La cancha juega.</b> De visitante, cada tribuna molesta de una forma distinta. Arriba a la derecha dice qué te está pasando y cómo está el pasto.</p><p><b>La presión</b> va de 0 a 3 y la sufre el visitante. Sube si errás, si convierte el local o si el penal define la tanda. Baja si convertís o atajás. En 3 hay cuatro segundos para patear. De local, la sufre el rival: erra más y el marcador rojo te avisa antes.</p><p><b>En el ascenso</b> puede pasar cualquier cosa antes de tu penal. Siempre te avisa qué cambia. <b>En las canchas grandes</b> la presión arranca en 1 y, en 3, se juntan dos ambientes.</p><p><b>La final es distinta.</b> Estadio lleno, mitad y mitad. La presión es para los dos equipos, arranca en 2 y no baja de 1, salvo cuando patea tu Capitán. Tenés cinco segundos para patear.</p><p><b>Cada arquero tiene su carácter.</b> El que estudia te espera donde pateaste la última vez. El que provoca casi no se come el amague. El que adivina se lo come casi siempre. Lo ves cuando elegís quién patea.</p><p><b>Picardía:</b> antes de que pateen, cargalos con ${TACTIL?'los botones de la derecha':'1, 2 y 3'}. Se ponen nerviosos, pero mientras lo hacés no te podés tirar.</p></div><div class="card txt"><p class="big">Libreta del arquero</p><p>Los rivales son quince y cada club tiene sus cinco. Los gestos pueden ser verdad o engaño: no te fíes. Lo que sí podés aprender es cómo juega cada uno. Se anota solo cuando te pateó ${SABE} veces.</p><div class="libreta">${LIB.map(i=>{const n=(S.lib||{})[i]||0;return`<div><canvas id="l-${i}" width="168" height="184" aria-hidden="true"></canvas><p><b>${n?NOM(i):'¿?'}</b><br>${n>=SABE?SENAL[AN.rol(i)]:n?AN.PJ[i].f+' Te pateó una sola vez.':'Todavía no te pateó.'}</p></div>`}).join('')}</div></div><div class="card txt"><p><b>Desde los doce pasos</b> es una parodia hecha por hinchas. Los hechos y los diálogos son inventados. No tiene relación con la AFA ni con los clubes.</p><p>Las voces de los personajes son inventadas y están hechas con inteligencia artificial, con <b>ElevenLabs</b> (elevenlabs.io). No imitan a nadie.</p></div>${BACK}`));for(const i of LIB){const c=$('l-'+i),g=c.getContext('2d');AN.cara(g,i,84,108,1);if(!(S.lib||{})[i]){g.globalCompositeOperation='source-in';g.fillStyle='#b9b3a6';g.fillRect(0,0,168,184)}}on('b',()=>menu())}
const FINA={zona:'Afuera en la zona',repechaje:'Afuera en el repechaje',salvado:'Salvados',finalista:'Finalistas',campeon:'Campeones',secreto:'Final secreto'};
function vitrina(){const B=S.barr;show(`<h2>Vitrina</h2>${B?`<div class="card logro"><b>Le gané a Barracas</b><p>${T[B.me].n} ${B.x}, Barracas Central ${B.y}. ${B.f}.</p></div>`:''}<div class="card txt">${S.fame.length?S.fame.slice().reverse().map(f=>`<p>${f}</p>`).join(''):'<p>Todavía no hay copas. La primera se gana desde los doce pasos.</p>'}</div><p class="big">Finales de la Historia</p><div class="row">${Object.keys(FINA).map(k=>{const v=(S.finales||[]).includes(k);return`<span class="tag ${v?'si':'no'}">${v?FINA[k]:'Sin ver'}</span>`}).join('')}</div>${BACK}`);on('b',()=>menu())}

// ---------- Tarjetas para compartir ----------
let tTxt='';
function tarjeta(dib,texto,botones){ver('tar');tTxt=texto;const c=$('tj');dib(c.getContext('2d'));c.hidden=false;$('ti').hidden=true;$('tcop').textContent='Copiar el resultado';try{$('ti').onload=()=>{$('ti').hidden=false;c.hidden=true};$('ti').src=c.toDataURL('image/png')}catch{}
 $('tbot').innerHTML=botones.map(([t],i)=>`<button data-i="${i}" class="${i?'no':'ok'}">${t}</button>`).join('');for(const b of $('tbot').children)b.onclick=()=>botones[+b.dataset.i][1]()}
$('tcop').onclick=async()=>{try{await navigator.clipboard.writeText(tTxt);$('tcop').textContent='Copiado'}catch{$('tcop').textContent='No se pudo copiar'}};
const tira2=m=>m.r.map(l=>l.map(v=>v?'●':'○').join('')).join(' / ');

// ---------- Tanda rápida y desafío ----------
function clasico(){const t=S.me,v=rivals(t),o=v.length?pick(v):pick(CATS0[catOf(t,CATS0)].filter(x=>x!=t));start({a:t,b:o,home:Math.random()<.5?0:1,lv:v.length?3:2,clas:v.length>0,kind:'amistoso',label:v.length?'Clásico':'Amistoso'})}
function amistoso(){teams('Tu equipo',catOf(S.me,CATS0),a=>teams('El rival',catOf(a,CATS0),b=>{let h=1,p='buena';const pinta=()=>{const G=(id,l,s)=>`<div class="row tabs" id="${id}">${l.map(([v,n])=>`<button data-v="${v}" aria-pressed="${v==s}">${n}</button>`).join('')}</div>`;show(`<h2>Amistoso</h2><div class="card">${vsBox(a,b)}</div><p class="big">La cancha</p>${G('gh',[[0,'La tuya'],[1,'La de ellos'],[2,'Neutral']],h)}<p class="big">El pasto</p>${G('gp',[['buena','Impecable'],['seca','Pelado'],['barro','Embarrado'],['pozo','Con un pozo']],p)}<div class="row">${BACK}<button id="n" class="ok">Jugar</button></div>`);on('b',()=>menu('rapida'));$('gh').onclick=e=>{if(e.target.dataset.v){h=+e.target.dataset.v;pinta()}};$('gp').onclick=e=>{if(e.target.dataset.v){p=e.target.dataset.v;pinta()}};on('n',()=>{const cl=rivals(a).includes(b);start({a,b,home:h,pasto:p,lv:clamp([2,1,1][catOf(b,CATS0)]+(cl?1:0),0,4),clas:cl,kind:'amistoso',label:cl?'Clásico':'Amistoso'})})};pinta()},a))}
function dedos(){teams('El primer equipo',catOf(S.me,CATS0),a=>teams('El segundo equipo',catOf(a,CATS0),b=>{show(`<h2>De a dos</h2><div class="card">${vsBox(a,b)}</div><div class="card txt">${TACTIL?'<p><b>El que patea</b> toca el pasto: dos toques, como siempre.</p><p><b>El que ataja</b> toca el arco, adonde se quiere tirar. Con los botones de la derecha carga al otro.</p>':'<p><b>El que patea</b> usa el mouse: dos clics, como siempre.</p><p><b>El que ataja</b> usa las flechas: izquierda o derecha, y arriba si va alta. Con 1, 2 y 3 carga al otro.</p>'}<p>Después de cada penal, cambien de lugar.</p></div><div class="row">${BACK}<button id="n" class="ok">Jugar</button></div>`);on('b',()=>menu('rapida'));on('n',()=>start({a,b,home:2,lv:2,dos:1,clas:rivals(a).includes(b),kind:'amistoso',label:'De a dos'}))},a))}
function desafio(){let s=0;for(const c of fecha())s=(s*31+c.charCodeAt())>>>0;const r=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},e=l=>l[r()*l.length|0];r();const a=r()*64|0;let b=r()*64|0;if(b==a)b=(a+1)%64;const home=r()<.75?1:0,k=e(['','pasto','pasto','tres','siete','reloj','doble']),m=k=='pasto'?{pasto:e(['seca','barro','pozo'])}:k=='tres'?{n:3}:k=='siete'?{n:7}:k=='reloj'?{reloj:1}:k=='doble'?{doble:1}:{};
 return{a,b,home,lv:2,clas:rivals(a).includes(b),...m,txt:m.pasto?PAS[m.pasto][0]+'.':k?REG[k][0]+'.':'Sin comunicados.'}}
function tarDes(){const D=S.des,d=desafio(),[x,y]=D.r;tarjeta(g=>PE.tarjeta2(g,{k:KIT[d.a],arriba:larga(),n:'Desafío del día',s:`${T[d.a].n} contra ${T[d.b].n}. ${d.txt}`,tanda:[[T[d.a].n+' '+x,D.t[0]],[T[d.b].n+' '+y,D.t[1]]],filas:[['Convertidos',`${D.t[0].filter(Boolean).length} de ${D.t[0].length}`],['Atajados',D.at]],gana:x>y}),`Desde los doce pasos, desafío del ${larga()}\n${T[d.a].n} ${x}, ${T[d.b].n} ${y}\n${tira2({r:D.t})}`,[['Volver a la portada',()=>menu()]])}

// ---------- Copa ----------
const power=(t,c)=>[3,1.7,1][catOf(t,c)]*(BIG.includes(t)?1.5:1);
const simWin=(a,b,c)=>Math.random()<power(a,c)/(power(a,c)+power(b,c));
function cupStep(c,cats,mineWon){const n=[];for(let i=0;i<c.t.length;i+=2){const[a,b]=[c.t[i],c.t[i+1]],my=a==c.me||b==c.me;n.push(my&&mineWon!==undefined?(mineWon?c.me:a==c.me?b:a):simWin(a,b,cats)?a:b)}c.t=n;c.lv++}
const cupRival=c=>c.t[c.t.indexOf(c.me)^1];

function cupMatch(c,cats,kind,extra=0){const b=cupRival(c),cl=rivals(c.me).includes(b);start({a:c.me,b,home:2,...(c.lv==5?{final:1,e:2}:{}),lv:clamp(Math.max(c.lv-1,[2,1,0][catOf(b,cats)])+(cl?1:0)+extra,0,4),clas:cl,kind,label:(cl?'Clásico, ':'Copa Argentina, ')+CUP[c.lv].toLowerCase()})}
const pairList=c=>`<div class="pairs">${c.t.reduce((h,x,i)=>i%2?h:h+`<div class="${x==c.me||c.t[i+1]==c.me?'me':''}"><span>${T[x].n}</span>-<span>${T[c.t[i+1]].n}</span></div>`,'')}</div>`;
function cupView(){const c=S.cup;show(`<h2>Copa Argentina</h2><div class="card next"><span class="tag">${CUP[c.lv]}</span>${vsBox(c.me,cupRival(c))}<div class="row">${BACK}<button id="x" class="no">Abandonar</button><button id="n" class="ok">Jugar</button></div></div>${c.t.length>2?pairList(c):''}`);on('b',()=>menu());on('x',()=>{S.cup=S.match=null;save();menu()});on('n',()=>cupMatch(c,CATS0,'copa'))}

// ---------- Carrera: 10 temporadas ----------
const RR=(()=>{const a=[0,1,2,3,4,5,6,7],o=[];for(let d=0;d<7;d++){o.push([0,1,2,3].map(i=>d%2?[a[7-i],a[i]]:[a[i],a[7-i]]));a.splice(1,0,a.pop())}return o})();

function newCareer(t){S.match=null;S.car={me:t,year:2027,cats:CATS0.map(x=>[...x]),titles:0,asc:0,g:0,p:0,at:0};season();save();hub()}
function season(){const c=S.car,k=catOf(c.me,c.cats);let z=shuffle(c.cats[k].filter(x=>x!=c.me)),cl=rivals(c.me).find(x=>z.includes(x));z=z.slice(0,7);if(cl!==undefined&&!z.includes(cl))z[0]=cl;c.k=k;c.zone=shuffle([c.me,...z]).map(t=>({t,g:0,p:0,f:0,c:0}));c.ev=0;c.res=[];c.cup={me:c.me,lv:0,t:shuffle(T.map((_,i)=>i))};c.out=false}
const table=c=>[...c.zone].sort((a,b)=>b.g-a.g||(b.f-b.c)-(a.f-a.c)||b.f-a.f||a.t-b.t),isCup=c=>c.ev%2==1,day=c=>c.ev>>1,fixture=c=>RR[day(c)].map(p=>p.map(i=>c.zone[i]));
function skip(c){while(c.ev<13&&isCup(c)&&c.out){cupStep(c.cup,c.cats);c.res.push('-');c.ev++}}
function hub(){
 const c=S.car;skip(c);save();if(c.ev>=13)return seasonEnd();
 const tb=table(c),cup=isCup(c),pr=cup?null:fixture(c).find(p=>p.some(z=>z.t==c.me)),op=cup?cupRival(c.cup):(pr[0].t==c.me?pr[1].t:pr[0].t),hm=cup?2:pr[0].t==c.me?0:1,cl=rivals(c.me).includes(op);
 // el pasto depende de la fecha y de la categoría: abajo hay más canchas difíciles
 const az=(c.year*7+c.ev*13+op*5)%10,pasto=!cup&&az<c.k*2+1+(hm==1&&barrio(op)?2:0)?['seca','barro','pozo'][(op+c.ev)%3]:'buena',plus=clamp((c.year-2027)/3|0,0,2);
 show(`<h2>${T[c.me].n}, temporada ${c.year-2026} de 10</h2><div class="hub"><div class="card"><p class="big" style="margin-bottom:6px">${CAT[c.k]} ${c.year}, fecha ${Math.min(7,day(c)+1)} de 7</p><table><thead><tr><th></th><th>Equipo</th><th>PJ</th><th>G</th><th>Dif</th><th>Pts</th></tr></thead><tbody>${tb.map((z,i)=>`<tr class="${z.t==c.me?'me ':''}${i<(c.k?2:1)?'up':i>5&&c.k<2?'dn':''}"><td>${i+1}</td><td>${T[z.t].n}</td><td>${z.g+z.p}</td><td>${z.g}</td><td>${z.f-z.c>0?'+':''}${z.f-z.c}</td><td>${z.g*3}</td></tr>`).join('')}</tbody></table><p style="margin-top:8px">${c.k?'Suben los dos primeros.':'El primero es campeón.'}${c.k<2?' Bajan los dos últimos.':''}</p></div><div class="card next"><div class="row"><span class="tag">${cup?'Copa Argentina, '+CUP[c.cup.lv].toLowerCase():'Liga, '+(hm?'de visitante':'de local')}</span>${cl?'<span class="tag hot">Clásico</span>':''}</div>${vsBox(c.me,op)}<p>${[hm==1?HOST[CL[op].h][0]:'',pasto!='buena'?PAS[pasto][0]:'',caracTx(op,cl)[0]].filter(Boolean).join('. ')}.</p><div class="cal" aria-label="Calendario: círculo liga, cuadrado copa">${Array.from({length:13},(_,i)=>{const v=c.res[i];return`<i class="${i%2?'c ':''}${v=='G'?'w':v=='P'?'l':v=='-'?'o':''}${i==c.ev?' n':''}">${v||(i%2?'C':'L')}</i>`}).join('')}</div>${c.out?'<p>Eliminado de la Copa Argentina.</p>':''}<button id="n" class="ok">Jugar</button></div></div>${BACK}`);
 on('b',()=>menu('carrera'));
 on('n',()=>cup?cupMatch(c.cup,c.cats,'carcopa',plus):start({a:c.me,b:op,home:hm,pasto,lv:clamp([2,1,0][c.k]+(BIG.includes(op)?1:0)+(cl?1:0)+plus,0,4),clas:cl,kind:'liga',label:cl?`Clásico, fecha ${day(c)+1}`:`${CAT[c.k]}, fecha ${day(c)+1}`}))}
function leagueDay(c,gf,gc){const L=[];for(const[a,b]of fixture(c)){let x,y;if(a.t==c.me)[x,y]=[gf,gc];else if(b.t==c.me)[x,y]=[gc,gf];else{const w=2+(Math.random()*4|0),l=Math.max(0,w-1-(Math.random()*2|0));[x,y]=simWin(a.t,b.t,c.cats)?[w,l]:[l,w]}a.f+=x;a.c+=y;b.f+=y;b.c+=x;x>y?(a.g++,b.p++):(b.g++,a.p++);L.push([a.t,b.t,x,y])}return L}
function seasonEnd(){
 const c=S.car;while(c.cup.t.length>1)cupStep(c.cup,c.cats);
 const tb=table(c).map(z=>z.t),pos=tb.indexOf(c.me)+1,k=c.k,n=T[c.me].n,cs=c.cats,champ=c.cup.t[0];let p='',big=`Terminaste ${pos}.º`;
 const swap=(i,up,dn)=>{cs[i]=cs[i].filter(x=>!dn.includes(x)).concat(up);cs[i+1]=cs[i+1].filter(x=>!up.includes(x)).concat(dn)},some=(i,no)=>shuffle(cs[i].filter(x=>!no.includes(x)&&(i?1:!BIG.includes(x)))).slice(0,2);
 if(!c.done){c.done={pos,champ};const top=tb.slice(0,2),bot=tb.slice(6);
  if(k==0){swap(0,some(1,[]),bot);swap(1,some(2,[]),some(1,bot))}
  if(k==1){swap(0,top,some(0,[]));swap(1,some(2,[]),bot)}
  if(k==2){const dn=some(1,[]);swap(0,some(1,dn),some(0,[]));swap(1,top,dn.filter(x=>cs[1].includes(x)))}
  if(pos==1){S.fame.push(`${n}, campeón de ${CAT[k]} ${c.year}`);c.titles++}if(k&&pos<3)c.asc=(c.asc||0)+1;save()}
 if(k&&pos<3){big='¡Ascendiste!';p=`${pos}.º en la zona. El año que viene jugás en ${CAT[k-1]}.`}
 else if(k<2&&pos>6){big='Descendiste';p=`${pos}.º en la zona. Toca remarla en ${CAT[k+1]}.`}
 else if(!k&&pos==1){big='¡Campeón argentino!';p='La vuelta olímpica es tuya.'}
 else p=`Seguís en ${CAT[k]}.`;
 const fin=c.year>=2036;
 show(`<h2>${big}</h2><div class="card next"><div class="bar">${shirt(T[c.me])}</div><p class="big">${p}</p><p>Copa Argentina ${c.year}: ${T[champ].n} campeón.</p><p>Títulos en la carrera: ${c.titles}</p><button id="n" class="ok">${fin?'Terminar la carrera':`Temporada ${c.year-2025} de 10`}</button></div>${BACK}`);
 on('b',()=>menu());on('n',()=>{if(fin)return carreraFin();c.year++;c.done=null;season();save();hub()})}
function carreraFin(){const c=S.car,n=T[c.me].n,k=catOf(c.me,c.cats),o={k:KIT[c.me],arriba:'10 temporadas',n,s:`La carrera terminó en ${CAT[k]}`,filas:[['Títulos',c.titles],['Ascensos',c.asc||0],['Convertidos',`${c.g||0} de ${c.p||0}`],['Atajados',c.at||0]],gana:c.titles>0};S.fame.push(`${n}: 10 temporadas, ${c.titles} ${c.titles==1?'título':'títulos'} y ${c.asc||0} ${c.asc==1?'ascenso':'ascensos'}`);S.car=null;save();tarjeta(g=>PE.tarjeta2(g,o),`Desde los doce pasos: 10 temporadas con ${n}\n${c.titles} títulos, ${c.asc||0} ascensos, ${c.g||0} de ${c.p||0} penales convertidos y ${c.at||0} atajados`,[['Volver a la portada',()=>menu()]])}

// ---------- Final de cada tanda ----------
function finish(w){
 if(S.match.red)return RED.fin(w);const m=S.match,win=!w,x=goals(0),y=goals(1),c=S.car,g=m.r[0].filter(Boolean).length,p1=m.r[0].length;S.match=null;let p='',f=()=>menu(),t=m.dos?`Ganó ${T[w?m.b:m.a].n}`:win?'¡Ganaste!':'Perdiste',otra='';
 if(m.kind=='liga'||m.kind=='carcopa'){c.g=(c.g||0)+g;c.p=(c.p||0)+p1;c.at=(c.at||0)+m.at}
 if(m.kind=='liga'){otra=`<div style="width:100%"><p style="margin-bottom:6px">Resultados de la fecha</p>${tanteos(leagueDay(c,x,y),c.me)}</div>`;c.res.push(win?'G':'P');c.ev++;f=hub;p=win?'Tres puntos más.':'Hay que levantar en la próxima.'}
 if(m.kind=='carcopa'||m.kind=='copa'){const k=m.kind=='copa'?S.cup:c.cup,l=k.lv;cupStep(k,m.kind=='copa'?CATS0:c.cats,win);
  if(m.kind=='carcopa'){c.res.push(win?'G':'P');c.ev++;if(!win)c.out=true;f=hub}else f=win&&l<5?cupView:()=>menu();
  if(win&&l==5){t='¡Campeón de la Copa!';p=`${T[m.a].n} levanta la Copa Argentina.`;S.fame.push(`${T[m.a].n}, campeón de la Copa Argentina${m.kind=='carcopa'?' '+c.year:''}`);if(m.kind=='carcopa')c.titles++;else S.cup=null}
  else if(win)p=`Pasás a ${l>2?'la ':''}${CUP[l+1].toLowerCase()}.`;else{p='Quedaste afuera de la Copa Argentina.';if(m.kind=='copa')S.cup=null}}
 if(m.kind=='super'){p=win?pick(['El Bombero dice que lo planeó todo.','El Bombero ya está contando cómo lo hizo.','El Bombero festeja como si hubiera pateado.']):pick(['El Bombero dice que fuiste vos.','El Bombero no estaba mirando.','El Bombero ya avisó que él te había avisado.']);supRes(win,x,y,m,g,p1);f=supView}
 if(m.kind=='desafio'){S.des={d:S.des?.d||fecha(),r:[x,y],t:m.r,at:m.at};f=S.des.d==fecha()?tarDes:()=>menu();p='Mañana hay otro.'}
 if(m.kind=='amistoso'&&!m.dos)p=m.clas?(win?'El clásico es tuyo.':'Se festeja en la otra vereda.'):'';
 save();const fila=(i,n)=>`<div class="pen">${m.r[i].map(v=>`<i class="${v?'s':'n'}"></i>`).join('')}</div>`;
 show(`<h2>${t}</h2><div class="card next">${vsBox(m.a,m.b)}<p class="res">${x} - ${y}</p><div class="dosf">${fila(0)}${fila(1)}</div>${p?`<p class="big">${p}</p>`:''}${otra}<div class="row">${m.kind=='amistoso'?'<button id="r" class="no">Revancha</button>':''}<button id="n" class="ok">${m.kind=='desafio'?'Ver la tarjeta':'Seguir'}</button></div></div>`);
 on('n',f);on('r',()=>start({...m,r:[[],[]],k:0,us:[[],[]],at:0}));$('n').focus({preventScroll:true})}

// ---------- El Súper Torneo ----------
const R4=[[[0,1],[2,3]],[[0,2],[3,1]],[[0,3],[1,2]]],orden=z=>[...z].sort((a,b)=>b.g-a.g||(b.f-b.c)-(a.f-a.c)||b.f-a.f||a.t-b.t);

const tablaZ=(z,me,tit='Equipo')=>{const ya=z.some(e=>e.g+e.p);return`<table><thead><tr><th></th><th>${tit}</th><th>PJ</th><th>G</th><th>P</th><th>Dif</th><th>Pts</th></tr></thead><tbody>${orden(z).map((e,i)=>`<tr class="${e.t==me?'me ':''}${ya?['up','rp'][i]||'':''}"><td>${i+1}</td><td>${T[e.t].n}</td><td>${e.g+e.p}</td><td>${e.g}</td><td>${e.p}</td><td>${e.f-e.c>0?'+':''}${e.f-e.c}</td><td><b>${e.g*3}</b></td></tr>`).join('')}</tbody></table>`};
const tanteos=(L,me)=>`<div class="pairs tant">${L.map(([a,b,u,v])=>`<div class="${a==me||b==me?'me':''}"><span>${T[a].n}</span><b>${u} - ${v}</b><span>${T[b].n}</span></div>`).join('')}</div>`;
const miZona=s=>s.z.find(z=>z.some(e=>e.t==s.me)),LETRA='ABCDEFGHIJKLMNOP';
// el torneo explicado: qué hay que hacer en cada etapa y dónde estás parado
function supComo(s,sigue){const e={zona:0,rep:1,previa:2,copa:3}[s.fase],P=[['La zona','16 zonas de 4 equipos. Jugás 3 partidos y cada triunfo vale 3 puntos. Si empatan en puntos, decide la diferencia de penales.','Primero: tenés lugar en Primera. Segundo: al repechaje. Tercero o cuarto: afuera.'],['El repechaje','Solo para los 16 segundos. Dos partidos: el que pierde queda afuera.','Si ganás los dos, tenés lugar en Primera.'],['La previa','Ya estás entre los 20. La juegan los 4 primeros con peor campaña y los 4 que vienen del repechaje. Los otros 12 pasan directo.','Si ganás, vas por el título. Si perdés, tu lugar en Primera no se toca.'],['El título','Octavos, cuartos, semifinal y final, a un partido. En octavos se cruza Barracas.','El que gana los cuatro es campeón.']];
 show(`<h2>Cómo es el torneo</h2><ol class="pasos">${P.map(([a,b,c],i)=>`<li class="${i==e?'aca':''}"><div><b>${a}</b>${i==e?'<span class="tag hot">Estás acá</span>':''}</div><p>${b}</p><p><strong>${c}</strong></p></li>`).join('')}</ol><button id="n" class="ok">${sigue||'Volver al mapa'}</button>`);on('n',supView)}
function supZonas(s){const i=s.z.indexOf(miZona(s));show(`<h2>Las 16 zonas</h2><p class="big">${s.fase=='zona'?(s.f?`Después de la fecha ${s.f} de 3`:'Todavía no se jugó ninguna fecha'):'Así terminaron'}. Verde: lugar en Primera. Naranja: va al repechaje.</p><div class="zonas">${s.z.map((z,j)=>`<div class="card${j==i?' mia':''}">${tablaZ(z,s.me,'Zona '+LETRA[j])}</div>`).join('')}</div><button id="n" class="ok">Volver al mapa</button>`);on('n',supView)}
// después de cada partido: cómo salieron los demás y qué significa para vos
function supResumen(s){const r=s.res,fin=()=>{s.res=null;save();supView()};
 show(`<h2>${r.t}</h2>${r.z?`<div class="hub"><div class="card">${tablaZ(r.z,s.me,'Zona '+r.l)}</div><div class="card next"><p class="big">${r.p}</p><div style="width:100%"><p style="margin-bottom:6px">Resultados de la fecha</p>${tanteos(r.o,s.me)}</div><button id="n" class="ok">Seguir</button></div></div>`:`<div class="card next" style="width:min(720px,100%)"><p class="big">${r.p}</p>${r.o.length?`<div style="width:100%"><p style="margin-bottom:6px">Resultados</p>${tanteos(r.o,s.me)}</div>`:''}<button id="n" class="ok">Seguir</button></div>`}`);on('n',fin);$('n').focus({preventScroll:true})}
const ronda=s=>s.fase=='zona'?`Zona, fecha ${Math.min(3,s.f+1)} de 3`:s.fase=='rep'?(s.t.length>8?'Repechaje, primera ronda':'Repechaje, por el lugar'):s.fase=='previa'?'Previa por el título':{16:'Octavos de final',8:'Cuartos de final',4:'Semifinal',2:'La final'}[s.t.length];
const supRival=s=>{if(s.fase!='zona')return s.t[s.t.indexOf(s.me)^1];const z=s.z.find(z=>z.some(e=>e.t==s.me)),p=R4[s.f].find(p=>p.some(i=>z[i].t==s.me));return z[p.find(i=>z[i].t!=s.me)].t};
const supBase=t=>({v:2,me:t,n:0,g:0,p:0,a:0,barr:0,rep:0,G:Array(64).fill(0),ev:null,pend:null,fin:null,dir:[]});
function supNuevo(t){S.match=null;let l;do l=shuffle(T.map((_,i)=>i));while(t!=BAR&&(l.indexOf(t)>>2)==(l.indexOf(BAR)>>2));S.sup={...supBase(t),fase:'zona',f:0,z:Array.from({length:16},(_,i)=>l.slice(i*4,i*4+4).map(t=>({t,g:0,p:0,f:0,c:0}))),t:[],pend:'intro'};save();supView()}
const tanteo=()=>{const w=2+(Math.random()*4|0);return[w,Math.max(0,w-1-(Math.random()*2|0))]};
const avanza=(s,l,win,L)=>{const n=[];for(let i=0;i<l.length;i+=2){const a=l[i],b=l[i+1];let g;if(win!==undefined&&(a==s.me||b==s.me)){g=win?s.me:a==s.me?b:a;L&&L.push(a==s.me?[a,b,...s.yo]:[a,b,s.yo[1],s.yo[0]])}else{g=simWin(a,b,CATS0)?a:b;const[u,v]=tanteo();s.G[g]+=u;s.G[g==a?b:a]+=v;L&&L.push(g==a?[a,b,u,v]:[a,b,v,u])}n.push(g)}return n};
// con Barracas no te cruzás antes de octavos
function sinBar(s){const i=s.t.indexOf(s.me)^1;if(s.me!=BAR&&i>=0&&s.t[i]==BAR){const j=s.t.findIndex((x,q)=>q!=i&&x!=s.me);[s.t[i],s.t[j]]=[s.t[j],s.t[i]]}}
function los20(s,rep){const w=s.z.map(z=>orden(z)[0]).sort((a,b)=>b.g-a.g||(b.f-b.c)-(a.f-a.c)||b.f-a.f||a.t-b.t).map(e=>e.t);s.dir=w.slice(0,12);s.t=shuffle([...w.slice(12),...rep]);s.fase='previa';s.pend='adentro';if(!s.t.includes(s.me))aCopa(s,avanza(s,s.t));else sinBar(s)}
function aCopa(s,l){s.fase='copa';s.t=shuffle([...s.dir,...l]);if(!s.t.includes(BAR))s.t[s.t.findIndex(x=>x!=s.me)]=BAR;if(s.me!=BAR){const i=s.t.indexOf(s.me)^1,j=s.t.indexOf(BAR);[s.t[i],s.t[j]]=[s.t[j],s.t[i]]}}
function supRes(win,x,y,m,g,p){
 const s=S.sup,oct=s.fase=='copa'&&s.t.length==16;s.n++;s.g+=g;s.p+=p;s.a+=m.at;s.G[s.me]+=g;s.G[m.b]+=m.r[1].filter(Boolean).length;s.ev=null;s.yo=[x,y];
 const mz=s.fase=='zona'?miZona(s):null,era=s.fase,L=[],etapa=ronda(s);
 if(s.fase=='zona'){for(const z of s.z)for(const[i,j]of R4[s.f]){const a=z[i],b=z[j];let u,v;if(a.t==s.me)[u,v]=[x,y];else if(b.t==s.me)[u,v]=[y,x];else{[u,v]=tanteo();if(!simWin(a.t,b.t,CATS0))[u,v]=[v,u];s.G[a.t]+=u;s.G[b.t]+=v}a.f+=u;a.c+=v;b.f+=v;b.c+=u;u>v?(a.g++,b.p++):(b.g++,a.p++);if(z==mz)L.push([a.t,b.t,u,v])}
  if(++s.f==3){const pos=orden(s.z.find(z=>z.some(e=>e.t==s.me))).findIndex(e=>e.t==s.me),seg=shuffle(s.z.map(z=>orden(z)[1].t));if(pos==0)los20(s,avanza(s,avanza(s,seg)));else if(pos==1){s.fase='rep';s.t=seg;s.pend='rep';s.rep=1;sinBar(s)}else s.fin='zona'}}
 else if(s.fase=='rep'){if(!win)s.fin='repechaje';else{s.t=avanza(s,s.t,true,L);if(s.t.length==4)los20(s,s.t);else sinBar(s)}}
 else if(s.fase=='previa'){if(!win)s.fin='salvado';else aCopa(s,avanza(s,s.t,true,L))}
 else if(!win)s.fin=s.t.length==2?(s.G[s.me]>Math.max(...s.G.filter((_,i)=>i!=s.me))?'secreto':'finalista'):'salvado';
 else if(s.t.length==2)s.fin='campeon';else s.t=avanza(s,s.t,true,L);
 if(oct&&win&&s.me!=BAR){s.pend='gano';s.barr=1;if(!S.barr||x-y>S.barr.x-S.barr.y)S.barr={me:s.me,x,y,f:larga(),e:m.ens==-1}}
 if(mz){const i=orden(mz).findIndex(e=>e.t==s.me),pts=mz.find(e=>e.t==s.me).g*3,u=s.f==3;s.res={t:u?`Terminaste ${i+1}.º en la zona`:`Vas ${i+1}.º con ${pts} ${pts==1?'punto':'puntos'}`,l:LETRA[s.z.indexOf(mz)],z:mz.map(e=>({...e})),o:L,p:!u?`${s.f==1?'Quedan dos fechas':'Queda una fecha'}. El primero consigue lugar en Primera y el segundo va al repechaje.`:i==0?(s.fase=='previa'?'Tenés lugar en Primera. Por campaña, antes de los octavos te toca jugar una previa.':'Tenés lugar en Primera y pasás directo a los octavos de final por el título.'):i==1?'Vas al repechaje: dos partidos, y el que pierde queda afuera.':'Solo siguen los dos primeros. Quedaste afuera.'}}
 else if(win&&!s.fin)s.res={t:etapa+': ganaste',o:L,p:era=='rep'?(s.fase=='rep'?'Te queda un partido más para asegurarte un lugar en Primera.':'Tenés lugar en Primera. Ahora viene la previa por el título.'):era=='previa'?'Entraste a los octavos de final por el título.':{8:'Pasaste a los cuartos de final.',4:'Pasaste a la semifinal.',2:'Estás en la final.'}[s.t.length]}}
const supHome=s=>s.fase=='zona'?[0,1,(s.me+s.z[0][0].t)%2][s.f]:s.fase=='rep'?(s.t.length>8?0:1):s.fase=='previa'?1:{16:s.me==BAR?0:1,8:0,4:1,2:2}[s.t.length];
// arma la previa: escenas propias de la etapa, algo raro y, como mucho, una cosa que cambia el partido
const propias=(s,q)=>[...(s.fase=='zona'?[['cinco','','mama'][s.f],s.f==1&&'viaje']:[]),s.fase=='rep'&&(s.t.length>8?'barfoto':'serio'),s.fase=='previa'&&'previa',q&&{16:'var',8:'panel',4:'pulga',2:'mapasolo'}[q]].filter(Boolean).map(k=>'e:'+k);
function supPrevia(s){
 const q=s.fase=='copa'?s.t.length:0,h=supHome(s),bar=q==16,tags=[],L=propias(s,q);
 // la final no se toca: ni sorteos raros ni comunicados, siempre a estadio lleno
 if(q==2)return{cola:['e:mapasolo','e:tunel'],m:{home:2,e:2,pasto:'buena',final:1},r:[]};
 const guino=!bar&&GUI[T[supRival(s)].n]&&Math.random()<.75;
 if(s.n&&q!=2&&!bar)L.push('e:'+nuevo(COSM));
 const toma=(tipo,O)=>{const v=Object.keys(O).filter(k=>k!='orden'&&(!O[k].h||[].concat(O[k].h).includes(h))&&!O[k].g.some(g=>tags.includes(g))&&!(k=='bolillas'&&s.n<3)&&!(k=='noveno'&&(s.fase=='zona'||q==2))).map(k=>tipo+k);if(!v.length)return;const r=nuevo(v);tags.push(...O[r.slice(2)].g);L.push(r)};
 const D=()=>toma('d:',DEC),C=()=>toma('c:',COM),O=()=>toma('o:',OCU);
 if(!bar&&s.n){if(s.n==1)C();else{const f=shuffle([D,D,C,O]);f[0]();if(q&&q<=8)(f.find(z=>z!=f[0]))()}}
 if(guino)L.push('g:');if(bar)L.push('e:barracas');
 return{cola:L.filter(Boolean),m:{home:h},r:[]}}
function supJugar(){
 const s=S.sup,a=catOf(s.me,CATS0)>0;if(s.fase=='copa'&&s.t.length==2&&!s.ev?.m.final)s.ev=null;s.ev=s.ev||supPrevia(s);save();
 // lo que salió sorteado para esta previa pasa al frente de la bajada de voces
 for(const e of s.ev.cola){const k=e.slice(2);traeVoces(e[0]=='c'?[['chiqui',COM[k].t+'.'],['chiqui',COM[k].p]]:e[0]=='o'?OCU[k].e('').pa:e[0]=='e'?ESC[k](T[s.me].n,a,s).flatMap(c=>c.pa||[]):[])}
 const sigue=()=>{const q=s.ev.cola[0];if(!q)return reglas();const tipo=q[0],k=q.slice(2),listo=m=>{if(m)Object.assign(s.ev.m,m);s.ev.cola.shift();save();sigue()},op=supRival(s);
  const viste=l=>l.map(e=>({...e,asc:a}));
  if(tipo=='e')return escenas(viste(ESC[k](T[s.me].n,a,s)),()=>listo());
  if(tipo=='g'){if(!GUI[T[op].n])return listo();const[w,t]=GUI[T[op].n];return escenas([{bg:w=='canchero'?'estadio':'calle',lu:`${T[op].n}, el rival de hoy`,ac:[w=='canchero'?['canchero',720,850,2.3]:['bombero',720,868,1.8]],pa:[[w,t]]}],()=>listo())}
  if(tipo=='c'){const c=COM[k],m=typeof c.m=='function'?c.m():c.m;return escenas([{...pre(['chiqui',c.t+'.'],['chiqui',c.p]),lu:'Comunicado urgente'}],()=>listo(m))}
  if(tipo=='o'){const o=OCU[k];let nom='';if(k=='noveno'){const f=pick(T.map((_,i)=>i).filter(i=>!s.t.includes(i)&&!s.dir.includes(i)&&i!=BAR&&i!=s.me));if(f!==undefined){s.t[s.t.indexOf(s.me)^1]=f;nom=T[f].n}}return escenas(viste([o.e(nom)]),()=>listo(o.m))}
  decidir(k,(el,m)=>{if(k=='mate'&&el=='mate')s.ev.cola.splice(1,0,'d:orden');listo(m)})};
 sigue()}
function reglas(){
 const s=S.sup,m=s.ev.m,op=supRival(s),q=s.fase=='copa'?s.t.length:0,cla=rivals(s.me).includes(op),R=[],bar=q==16;
 // en el ascenso el pasto malo es más común
 if(!m.pasto&&m.home==1&&barrio(op)){m.pasto=Math.random()<.4?malo():'buena';save()}
 if(bar){Object.assign(m,s.me==BAR?{ens:1}:{ens:1,reloj:2});R.push(['El ensayo',`El primer penal que erra ${T[op].n} se patea de nuevo.`]);if(s.me!=BAR)R.push(['Los apurados son ustedes','Tenés 4 segundos para patear. Ellos no tienen reloj.'],['Juegan muy bien','Su arquero y sus pateadores son de nivel semifinal.'])}
 if(m.final)R.push(REG.final,REG.finalP,HOST[CL[op].h],REG.finalR);else if(m.sin)R.push(REG.sin);else if(m.calmo)R.push(REG.calmo);else{if(m.home==1){if(!(bar&&CL[op].h=='apuro'&&s.me!=BAR))R.push(HOST[CL[op].h]);const g=(m.e??CL[op].e)==2;R.push(g?['Cancha grande','La presión arranca en 1. Si llega a 3, se juntan dos ambientes.']:m.e==0||barrio(op)?['Cancha del ascenso','Te aprietan de cerca. Antes de tu penal puede pasar cualquier cosa.']:['La presión arranca en 0','Sube si errás o si convierten. Baja si metés o atajás.'])}else if(m.home==0)R.push(['Jugás en tu cancha','La presión es para el rival: cuanto más sube, más erra.']);else if(m.home==2)R.push(['Cancha partida','Hay hinchas de los dos y nadie aprieta a nadie.']);for(const k of['fuerte','arr','mitad','giro'])if(m[k])R.push(REG[k])}
 R.push(caracTx(op,cla||m.final));
 if(m.pasto&&m.pasto!='buena')R.push(PAS[m.pasto]);if(m.rev)R.push(REG.rev);else if(m.rev===false)R.push(['Pateás primero','Arrancás vos.']);if(m.base)R.push(REG.base);else if(m.n==3)R.push(REG.tres);else if(m.n==7)R.push(REG.siete);for(const k of['doble','perro','eT','pelota'])if(m[k])R.push(REG[k]);if(m.reloj==1)R.push(REG.reloj);
 const lv=clamp((q?{16:3,8:3,4:3,2:4}[q]:clamp([2,1,0][catOf(op,CATS0)]+(s.fase=='zona'?0:1),0,2))+(cla&&!bar?1:0),0,4);
 show(`<h2>${bar?'Reglas especiales de hoy':ronda(s)}</h2><div class="card next">${vsBox(s.me,op)}<dl>${R.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl><div class="row"><button id="b" class="no">Volver al mapa</button><button id="n" class="ok">A la cancha</button></div></div>`);
 on('b',supView);on('n',()=>start({a:s.me,b:op,lv,clas:cla,kind:'super',label:cla?'Clásico, '+ronda(s).toLowerCase():ronda(s),...m}));$('n').focus({preventScroll:true})}
function supView(){
 const s=S.sup;if(!s)return menu();if(s.res)return supResumen(s);PE.viste(KIT[s.me],s.me,T[s.me].n);const a=catOf(s.me,CATS0)>0;
 if(s.pend){const p=s.pend;return escenas(ESC[p](T[s.me].n,a,s).map(e=>({...e,asc:a})),()=>{s.pend=null;save();if(p=='intro')return supComo(s,'Al mapa');if(p=='gano')return show(`<h2>Le gané a Barracas</h2><div class="card logro"><b>${T[s.me].n} ${S.barr.x}, Barracas ${S.barr.y}</b><p>${S.barr.f}.${S.barr.e?' Y eso que tuvieron ensayo.':''}</p></div><p class="big">Va al estante más alto de la Vitrina.</p><button id="n" class="ok">Seguir</button>`)||on('n',supView);supView()})}
 if(s.fin)return supFin(s,a);
 const op=supRival(s),cla=rivals(s.me).includes(op),z=s.fase=='zona'&&orden(s.z.find(z=>z.some(e=>e.t==s.me))),h=supHome(s);
 // primero las voces de lo que viene seguro, después el resto
 {const q=s.fase=='copa'?s.t.length:0,v=propias(s,q);if(q==16)v.push('e:barracas');if(q==2)v.push('e:tunel');for(const e of v)for(const c of ESC[e.slice(2)](T[s.me].n,a,s))traeVoces(c.pa||[]);if(GUI[T[op].n])traeVoces([GUI[T[op].n]]);bajaTodas()}
 ver('map');$('mt').textContent=ronda(s);
 $('mizq').innerHTML=z?tablaZ(z,s.me,'Zona '+LETRA[s.z.indexOf(miZona(s))])+`<p>Cada triunfo vale 3 puntos. El primero consigue lugar en Primera. El segundo va al repechaje.</p>`:`<div class="pairs${s.t.length<9?' una':''}">${s.t.reduce((h,x,i)=>i%2?h:h+`<div class="${x==s.me||s.t[i+1]==s.me?'me':''}"><span>${T[x].n}</span>-<span>${T[s.t[i+1]].n}</span></div>`,'')}</div><p>${{rep:s.t.length>8?'Tenés que ganar dos partidos para asegurarte un lugar en Primera. Este es el primero.':'Si ganás, tenés lugar en Primera. Si perdés, quedás afuera.',previa:'Ya estás en Primera. Los que ganan van a octavos con los 12 que pasaron directo.',copa:'El que pierde se vuelve a casa, pero con su lugar en Primera.'}[s.fase]}</p>`;
 $('mvs').innerHTML=`<div class="row"><span class="tag">${['De local','De visitante','Cancha neutral'][h]}</span>${cla?'<span class="tag hot">Clásico</span>':''}</div>${vsBox(s.me,op)}`}
$('mj').onclick=()=>supJugar();$('mc').onclick=()=>supComo(S.sup);$('mzs').onclick=()=>supZonas(S.sup);$('mb').onclick=()=>menu();$('mx').onclick=()=>{show(`<h2>¿Abandonar la Historia?</h2><p class="big">Se pierde el Súper Torneo con ${T[S.sup.me].n}.</p><div class="row">${BACK}<button id="n" class="ok">Sí, abandonar</button></div>`);on('b',supView);on('n',()=>{S.sup=S.match=null;save();menu()})};
function supFin(s,a){const f=s.fin,q=FI2[f],d=q[a?2:1],ci=FI2.cierre[1],n=T[s.me].n,B=x=>x[1]?[[x[1],x[2],x[3],x[4]]].map(([w,t,i,j])=>[w,t,undefined,i,j]):null;
 escenas([{bg:'final',id:f,asc:a,tx:`<b>${q[0]}</b> ${d[0]}`,pa:B(d)},{bg:'final',id:'cierre',asc:a,tx:`<b>${FI2.cierre[0]}</b> ${ci[0]}`,pa:B(ci),ult:'Ver tu tarjeta'}],()=>{
  S.finales=S.finales||[];if(!S.finales.includes(f))S.finales.push(f);if(f=='campeon')S.fame.push(`${n}, campeón del Súper Torneo`);if(f=='secreto')S.fame.push(`${n}, campeón del Súper Torneo por mensaje`);
  const o={n:q[0],s:q[3],et:{zona:0,repechaje:1,salvado:2}[f]??3,g:s.g,p:s.p,a:s.a,b:s.barr,gana:f=='campeon'||f=='secreto',k:KIT[s.me],club:n};S.sup=null;save();
  tarjeta(g=>PE.tarjeta(g,o),`Desde los doce pasos, con ${n}: ${o.n.replace(/[¡!]/g,'').toLowerCase()}\n${o.g} de ${o.p} penales convertidos y ${o.a} atajados${o.b?'\nLe gané a Barracas':''}\n¿Y vos hasta dónde llegás?`,[['Volver a la portada',()=>menu()],['Jugar otra vez',()=>menu('historia')]])})}

// ---------- Partidas guardadas de la versión anterior ----------
if(S.finales)S.finales=S.finales.map(x=>x=='repe'?'repechaje':x);
if(S.match)S.match={us:[[],[]],at:0,pasto:'buena',...S.match};
if(S.match?.kind=='super'&&S.sup?.fase=='copa'&&S.sup.t.length==2&&!S.match.final){const{sin,calmo,mitad,arr,giro,...m}=S.match;S.match={...m,home:2,e:2,final:1,pf:[2,2]}}
if(S.sup&&!S.sup.v){const o=S.sup;S.sup={...supBase(o.me),fase:o.fase,f:o.f,z:o.z,t:o.t,dir:o.dir||[],n:o.n||0,fin:o.fin=='repe'?'repechaje':o.fin,pend:o.pend=='intro'?'intro':null}}
if(S.sup?.fase=='copa'&&S.sup.t.length==16&&S.sup.me!=BAR&&supRival(S.sup)!=BAR&&!S.match)aCopa(S.sup,[]);

// ---------- Controles ----------
const at=e=>{ptr.x=(e.clientX-rect.l)/rect.k+vx;ptr.y=(e.clientY-rect.t)/rect.k+vy;ptr.on=e.pointerType!='touch'};
let dedo=null;
addEventListener('pointerdown',e=>{wake();if(ph=='menu'||enGiro()||e.target.closest('button,#sobre'))return;if(modo){if(modo=='esc')avanzaEsc();return}at(e);
 // de a dos en el mismo celular: tocar el arco ataja, tocar el pasto patea
 if(e.pointerType=='touch'&&S.match.dos&&ph!='entra'&&ptr.y<G.line+16)return vuela(ptr.x,ptr.y);
 dedo=e.pointerId;press(ptr.x,ptr.y)});
const suelta=e=>{if(e.type=='pointerup')wake();if(dedo===null||e.pointerId===undefined||e.pointerId===dedo)release()};
addEventListener('pointermove',at);addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);addEventListener('blur',release);
addEventListener('contextmenu',e=>{if(!modo&&ph!='menu')e.preventDefault()});
if(TACTIL)for(const b of $('ges').children)b.textContent=b.textContent.slice(2);
$('ges').onclick=e=>{const b=e.target.closest('button');if(b){b.blur();taunt(b.dataset.g)}};
$('seg').onclick=avanzaEsc;$('sal').onclick=saltaEsc;
const keys=new Set(),toque=new Set();let kt;
addEventListener('keydown',e=>{
 if(ph=='menu')return;wake();if(ph=='entra'){if([' ','Enter'].includes(e.key)&&!e.repeat){e.preventDefault();press()}return}const bt=e.target.tagName=='BUTTON';
 if(modo=='esc'){if(e.key=='Escape')saltaEsc();else if([' ','Enter','ArrowRight'].includes(e.key)&&!bt){e.preventDefault();if(!e.repeat)avanzaEsc()}return}
 if(modo=='ele'){if('12345'.includes(e.key))toca(equipoDe(lado())[e.key-1]);return}
 if(modo)return;
 if(e.key==' '&&!bt){e.preventDefault();if(!e.repeat)press()}
 if('123'.includes(e.key)&&e.key)taunt(['baile','aplauso','brazos'][e.key-1]);
 if(e.key.startsWith('Arrow')){e.preventDefault();keys.add(e.key);toque.add(e.key);clearTimeout(kt);kt=setTimeout(()=>{const q=k=>keys.has(k)||toque.has(k),s=q('ArrowLeft')?-1:q('ArrowRight')?1:0,y=q('ArrowUp')?138:198;toque.clear();if(!modo&&ph!='menu'&&ataja())vuela(CX+s*112,y)},60)}});
addEventListener('keyup',e=>{keys.delete(e.key);if(e.key==' ')release()});
$('quit').onclick=()=>{$('quit').blur();if(S.match?.red)return RED.sale();menu()};
const sl=()=>$('snd').textContent='Sonido: '+(S.mute?'no':'sí'),mudo=()=>{S.mute=!S.mute;wake();if(sal)sal.gain.value=S.mute?0:1;sl();save()};sl();$('snd').onclick=()=>{mudo();$('snd').blur()};
addEventListener('resize',size);
// si te vas a otra aplicación o se apaga la pantalla, se calla la tribuna
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume().catch(()=>{})});

// ---------- Celular: de costado y a pantalla completa ----------
let parado=false,pedido=false;
const enGiro=()=>!$('giro').hidden,puede=()=>!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),llena=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function girar(){$('giro').hidden=!(TACTIL&&!parado&&innerHeight>innerWidth&&innerWidth<600)}
async function completa(){pedido=true;const d=document.documentElement;try{await(d.requestFullscreen?d.requestFullscreen({navigationUI:'hide'}):d.webkitRequestFullscreen())}catch{return}try{await screen.orientation.lock('landscape')}catch{}}
if(TACTIL)$('tar').querySelector('.lado p').textContent='Para compartirla, mantené apretada la imagen y guardala.';
$('gcom').hidden=$('full').hidden=!(TACTIL&&puede());
$('gcom').onclick=async()=>{await completa();setTimeout(()=>{if(enGiro())$('gtx').textContent='Ahora girá el celular. Si no gira, activá el giro automático.'},700)};
$('gno').onclick=()=>{parado=true;girar()};
$('full').onclick=()=>llena()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):completa();
for(const e of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>{$('full').textContent=llena()?'Achicar':'Pantalla completa';size()});
// la primera vez que elegís un modo de juego, el celular pasa a pantalla completa
$('op').addEventListener('click',()=>{if(TACTIL&&!pedido&&puede()&&!llena()&&bajo())completa()},true);

// ---------- Si el aparato no llega, baja la definición de la cancha antes que la velocidad ----------
let nC=0,sC=0,antC=0,finC=false;
function cuida(ms){if(!TACTIL||finC||ms>200)return;sC+=ms;if(++nC<50)return;const m=sC/nC;nC=sC=0;if(antC&&m>antC*.93){finC=true;cal/=.8;size();return}if(m<23||cal<.55){antC=0;return}antC=m;cal*=.8;size()}

// ---------- La sala online ----------
// Cada jugador escribe su propia lista numerada de mensajes en /salas/CODIGO (h: quien la creó, g: el invitado) y escucha la sala entera.
// Con las dos listas se puede rearmar la tanda en cualquier momento: por eso se puede recargar la página o volver después de un corte.
RED=(()=>{
const NUBE='https://desde-los-12-pasos-default-rtdb.firebaseio.com',LET='ABCDEFGHJKLMNPRSTUVWXYZ',LARGO=5,DIA=864e5,SILENCIO=7500,GRACIA=20000,LATIDO=2500,ahora=()=>performance.now();
const css=document.createElement('style');css.textContent=`
.sala{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:18px;align-items:center;text-align:center;width:min(820px,100%);padding:22px}
.sala .eq{display:flex;flex-direction:column;align-items:center;gap:7px;font-weight:700;font-size:19px;line-height:1.1}.sala .eq svg{width:118px;display:block}.sala .eq small{font-size:15px;font-weight:500}
.sala .falta svg{opacity:.28;filter:grayscale(1)}
.sala .med{display:flex;flex-direction:column;align-items:center;gap:10px}.sala .med>b{font:400 44px var(--lo);color:var(--red)}
.cod{font:400 62px/1 var(--an);letter-spacing:.12em;margin-right:-.12em;color:var(--ink);user-select:text;-webkit-user-select:text}
.entra{display:flex;flex-direction:column;align-items:center;gap:14px;width:min(460px,100%)}.entra input{width:100%;border:3px solid var(--ink);border-radius:12px;background:#fff;color:var(--ink);font:400 50px/1.2 var(--an);letter-spacing:.2em;text-align:center;text-transform:uppercase;padding:4px 0 6px .2em;outline:none;user-select:text;-webkit-user-select:text}.entra input:focus{border-color:var(--red)}
#sobre{position:fixed;inset:0;z-index:8;display:flex;align-items:center;justify-content:center;padding:16px;background:#10163a99;overflow:auto}
.esp{width:min(460px,100%);display:flex;flex-direction:column;gap:12px;align-items:center;text-align:center;padding:22px;margin:auto}.esp h3{margin:0;font:400 27px/1.15 var(--an)}.barr{width:100%;height:12px;border-radius:9px;background:#dcd5c4;overflow:hidden}.barr i{display:block;height:100%;background:var(--red)}
.esp .sor{font:400 40px/1.05 var(--lo);color:var(--red)}.esp svg{width:110px}
@media(max-height:500px) and (orientation:landscape){.sala{padding:12px 16px;gap:12px}.sala .eq svg{width:84px}.sala .eq{font-size:16px;gap:5px}.sala .med{gap:7px}.cod{font-size:48px}.entra input{font-size:38px}.entra{gap:9px}.esp{padding:14px 18px;gap:9px}.esp h3{font-size:22px}.esp .sor{font-size:32px}.esp svg{width:78px}}
@media(max-width:620px) and (orientation:portrait){.sala{gap:10px;padding:16px 10px}.sala .eq{font-size:15px}.sala .eq svg{width:70px}.cod{font-size:40px}.sala .med>b{font-size:32px}.sala .med button{padding:8px 12px;font-size:15px}}`;document.head.append(css);
const capaS=document.createElement('div');capaS.id='sobre';capaS.hidden=true;document.body.append(capaS);
const sobre=h=>{capaS.innerHTML=h?`<div class="card esp">${h}</div>`:'';capaS.hidden=!h};

let Q=null,corte=null,modoRed='POST',red_ok=false,lat=.12;
const otro=r=>r=='h'?'g':'h',jugando=()=>!!(S.match&&S.match.red),num=(v,a,b)=>Number.isFinite(+v)?clamp(+v,a,b):0,r1=v=>Math.round(v*10)/10;

// ---------- la conexión: Firebase Realtime Database, sin programas de más
const dire=p=>`${NUBE}/salas/${p}.json`,HORA={'.sv':'timestamp'};
async function escribe(p,v,viva){
 const va=m=>fetch(dire(p)+'?print=silent'+(m=='POST'?'&x-http-method-override=PUT':''),{method:m,body:JSON.stringify(v),keepalive:!!viva});
 let r=await va(modoRed);if(!r.ok&&!red_ok&&modoRed=='POST'){const q=await va('PUT');if(q.ok){modoRed='PUT';r=q}}if(r.ok)red_ok=true;return r.ok}
const lee=async c=>{const r=await fetch(dire(c));if(!r.ok)throw 0;return r.json()};
function abre(){const q=Q;if(!q)return;if(q.es)q.es.close();const e=q.es=new EventSource(dire(q.c)),vale=()=>Q===q&&q.es===e;
 e.addEventListener('put',x=>{if(vale()){const d=JSON.parse(x.data);trata(d.path.split('/').filter(Boolean),d.data);if(q.frio){q.frio=0;rearma()}}});
 e.addEventListener('patch',x=>{if(vale()){const d=JSON.parse(x.data);for(const k in d.data)trata([...d.path.split('/').filter(Boolean),...k.split('/')],d.data[k])}});
 e.onerror=()=>{if(vale()&&e.readyState==2){q.es=null;setTimeout(()=>{if(Q===q&&!q.es)abre()},1500)}}}
function trata(p,d){if(!p.length){if(d)for(const k in d)trata([k],d[k]);return}
 const[x,n]=p;if(x=='h'||x=='g'){if(n!==undefined)llega(x,n,d);else for(const k in d||{})llega(x,k,d[k])}else if(x=='ph'||x=='pg')vivo(x[1],d)}
function vivo(r,t){if(!Q||Q.p[r]===t)return;const antes=Q.p[r];Q.p[r]=t;if(r==Q.r){Q.eco=ahora();if(Q.pin){lat=mix(lat,clamp((Q.eco-Q.pin)/1000,.01,1.5),.35);Q.pin=0}}else if(antes!==undefined||!Q.frio)Q.vio=ahora()}
function llega(r,n,s){const i=+String(n).slice(1);if(!Q||!Number.isInteger(i)||typeof s!='string')return;if(r==Q.r){Q.eco=ahora();Q.ok[i]=1}else if(!Q.frio)Q.vio=ahora();if(Q.m[r][i])return;try{Q.m[r][i]=limpia(JSON.parse(s))}catch{Q.m[r][i]={q:'nada'}}avanza(r)}
// lo que llega de afuera se revisa antes de usarlo
function limpia(d){const o={q:String(d.q),j:num(d.j,0,999)|0,k:num(d.k,0,999)|0};if('c'in d)o.c=num(d.c,0,63)|0;if('s'in d)o.s=d.s?1:0;if('x'in d)o.x=num(d.x,-400,1200);if('y'in d)o.y=num(d.y,-400,900);if('z'in d)o.z=d.z<0?-1:1;if('r'in d)o.r=FILA.includes(d.r)?d.r:FILA[0];if('g'in d)o.g=GEST.includes(d.g)?d.g:GEST[0];if('o'in d)o.o=['goal','save','post','out'].includes(d.o)?d.o:'goal';if('i'in d)o.i=String(d.i).slice(0,20);return o}
function avanza(r){const L=Q.m[r];while(L[Q.v[r]]){const d=L[Q.v[r]++];anota(r,d);if(r!=Q.r)Q.cola.push(d)}if(!Q.frio)cambio()}
function anota(r,d){const g=()=>((Q.reg[d.j]=Q.reg[d.j]||{})[d.k]=Q.reg[d.j][d.k]||{});
 if(d.q=='hola'){Q.club[r]=d.c;Q.hay[r]=1;Q.id[r]=d.i}if(d.q=='club')Q.club[r]=d.c;if(d.q=='listo'){Q.listo[r]=1;if(r=='h')Q.s=d.s}if(d.q=='otra')Q.pide[r]=d.j;if(d.q=='gane'&&Q.gane[d.j]===undefined)Q.gane[d.j]=r;if(['pon','tiro','fin'].includes(d.q))g()[d.q]=d}
async function manda(q,o={}){if(!Q||Q.mudo)return;if(q=='tiro'){shot.x=o.x=r1(o.x);shot.y=o.y=r1(o.y)}
 const d={q,...o};if(jugando()){d.j=Q.j;d.k=S.match.k}for(const k of['x','y'])if(k in d)d[k]=r1(d[k]);
 const w=Q,i=w.n++,s=JSON.stringify(d);w.m[w.r][i]=limpia(d);avanza(w.r);return sube(w,i,s)}
// si no hay señal insiste, siempre con el mismo número: nunca se duplica ni se pierde
async function sube(w,i,s){for(let v=0;v<60&&!w.ok[i];v++){try{if(await escribe(`${w.c}/${w.r}/m${i}`,s,true)){w.ok[i]=1;return true}}catch{}if(w.fin&&v>2)return false;await new Promise(f=>setTimeout(f,Math.min(3000,350+v*300)))}return!!w.ok[i]}
function late(){if(!Q||Q.frio||document.hidden&&jugando())return;const n=ahora();if(n-Q.eco>SILENCIO&&n-(Q.reab||0)>6000){Q.reab=n;abre()}if(!Q.pin||n-Q.pin>6000)Q.pin=n;escribe(`${Q.c}/p${Q.r}`,HORA).catch(()=>{});const a=ausente();if(!jugando()&&a!=Q.aus&&!Q.sor){Q.aus=a;pinta()}}
const ausente=()=>!!Q&&!!Q.hay[otro(Q.r)]&&ahora()-Q.vio>16000;
setInterval(late,LATIDO);
document.addEventListener('visibilitychange',()=>{if(!Q||document.hidden)return;Q.eco=Q.vio=ahora();Q.pin=0;if(!Q.frio){abre();late()}});

// ---------- entrar y salir
const MEM='doce-sala',guarda=()=>{const v=JSON.stringify({c:Q.c,r:Q.r,i:Q.id[Q.r],t:Date.now()});try{sessionStorage.setItem(MEM,v)}catch{}try{localStorage.setItem(MEM,v)}catch{}},memo=(b,c)=>{try{const d=JSON.parse(b.getItem(MEM)||'null');return d&&d.c==c&&Date.now()-d.t<DIA?d:null}catch{return null}},olvida=()=>{for(const b of['sessionStorage','localStorage'])try{window[b].removeItem(MEM)}catch{}};
const enlace=()=>location.href.split('#')[0]+'#sala='+Q.c,barraDir=h=>{try{history.replaceState(null,'',location.href.split('#')[0]+h)}catch{}};
const nueva=(c,r)=>({c,r,n:0,m:{h:[],g:[]},v:{h:0,g:0},ok:[],cola:[],reg:{},club:{},hay:{},id:{},listo:{},pide:{h:0,g:0},gane:{},p:{},g:{h:0,g:0},s:0,j:-1,cerrado:-1,frio:1,eco:ahora(),vio:ahora()});
const aviso_=(t,p,b)=>{Q=null;show(`<h2>${t}</h2>${p?`<p class="big">${p}</p>`:''}<div class="row"><button id="b" class="no">Volver</button>${b?`<button id="n" class="ok">${b[0]}</button>`:''}</div>`);on('b',()=>{barraDir('');menu('amigo')});if(b)on('n',b[1])};
const espere=t=>show(`<h2>${t}</h2><p class="big">Un segundo…</p>`);
async function crear(){espere('Armando la sala');
 try{for(let v=0;v<4;v++){const c=[...crypto.getRandomValues(new Uint32Array(LARGO))].map(n=>LET[n%LET.length]).join(''),i=crypto.getRandomValues(new Uint32Array(2)).join('-').slice(0,20);
  if(await escribe(c,{t:HORA,h:{m0:JSON.stringify({q:'hola',c:S.me,i})}})){Q=nueva(c,'h');Q.id.h=i;guarda();barraDir('#sala='+c);abre();return}}}catch{}
 aviso_('No se pudo crear la sala','Fijate si tenés internet y probá de nuevo.',['Probar de nuevo',crear])}
async function entra(c){espere('Entrando a la sala');let d;
 try{d=await lee(c)}catch{return aviso_('No se pudo entrar','Fijate si tenés internet y probá de nuevo.',['Probar de nuevo',()=>entra(c)])}
 if(!d||!d.h||Date.now()-d.t>DIA)return aviso_('No encontramos esa sala','Revisá el código. Las salas duran un día.',['Escribir otro código',()=>pide()]);
 // si ya eras parte de esta sala, volvés a tu lugar
 const quien=r=>{try{return JSON.parse(d[r].m0).i}catch{return''}},ses=memo(sessionStorage,c),loc=memo(localStorage,c);let r='';
 if(ses&&d[ses.r]&&quien(ses.r)==ses.i)r=ses.r;else if(d.g&&loc&&d[loc.r]&&quien(loc.r)==loc.i&&Date.now()-(d['p'+loc.r]||0)>6000)r=loc.r;
 if(r){Q=nueva(c,r);Q.id[r]=quien(r);guarda();barraDir('#sala='+c);return abre()}
 const llena=()=>aviso_('Esa sala ya está completa','Son dos por sala. Creá una y pasale el enlace a tu amigo.',['Crear una sala',crear]);if(d.g)return llena();
 const i=crypto.getRandomValues(new Uint32Array(2)).join('-').slice(0,20);let ok=false;try{ok=await escribe(`${c}/g/m0`,JSON.stringify({q:'hola',c:S.me,i}))}catch{return aviso_('No se pudo entrar','Fijate si tenés internet y probá de nuevo.',['Probar de nuevo',()=>entra(c)])}
 if(!ok)return llena();Q=nueva(c,'g');Q.id.g=i;guarda();barraDir('#sala='+c);abre()}
function pide(v=''){show(`<h2>Entrar a una sala</h2><form class="card entra" id="fo"><p>Escribí el código que te pasó tu amigo</p><input id="co" aria-label="Código de la sala" maxlength="60" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${v}"></form><div class="row">${BACK}<button id="n" class="ok">Entrar</button></div>`);
 // si pegan el enlace entero, se toma el código
 const lim=()=>{let s=$('co').value.toUpperCase();const p=s.match(/SALA=([A-Z]+)/);s=(p?p[1]:s.replace(/[^A-Z]/g,'')).slice(0,LARGO);if($('co').value!=s)$('co').value=s;return s},va=()=>{const s=lim();s.length==LARGO?entra(s):$('co').focus()};$('co').oninput=lim;$('fo').onsubmit=e=>{e.preventDefault();va()};on('n',va);on('b',()=>menu('amigo'));$('co').focus()}
// el invitado con el mismo club usa los colores al revés
const ALT=64;function alt(c){const t=T[c],k=KIT[c],a=k.b,b=k.a,q=t.p==1||t.p==4?(lum(a)+lum(b))/2:lum(a);T[ALT]={...t,a:t.b,b:t.a,n:Q.r=='g'?'Vos':'Tu rival'};KIT[ALT]={...k,a,b,v:k.m==b?a:b,s:k.s==a?b:k.s==b?a:k.s,m:k.m==a?b:k.m==b?a:k.m,c:q>.56||b=='#ffffff'&&t.p==1?'#17171c':'#ffffff',id:100+c};CL[ALT]={...CL[c],k:KIT[ALT]}}
const sinAlt=()=>{T.length=KIT.length=ALT;delete CL[ALT]},club=r=>{const c=Q.club[r];if(r=='g'&&c===Q.club.h){if(!T[ALT]||KIT[ALT].id!=100+c)alt(c);return ALT}return c},gemelos=()=>Q.club.h===Q.club.g;
const nombre=r=>gemelos()?(r==Q.r?'vos':'tu rival'):T[Q.club[r]].n;
function sueltaMatch(){if(jugando()){S.match=S.match.guardada||null;save()}}
function deja(){const w=Q;if(!w)return;if(!w.fue)manda('chau',jugando()?{}:{j:Math.max(0,w.j)});w.fin=1;if(w.es)w.es.close();sueltaMatch();Q=null;corte=null;sobre('');clearTimeout(w.sor);sinAlt();olvida();barraDir('');menu('amigo')}
function sale(){if(!jugando())return deja();corte={q:'sale'};sobre('<h3>¿Salir de la sala?</h3><p>La tanda sigue corriendo. Si te vas, la gana tu rival.</p><div class="row"><button id="s2" class="no">Salir</button><button id="s1" class="ok">Seguir jugando</button></div>');on('s1',()=>{corte=null;sobre('')});on('s2',deja)}

// ---------- la sala antes y después de cada tanda
const lista=()=>Q.listo.h&&Q.listo.g;
function cambio(){if(!Q||jugando()||Q.sor)return;escurre();if(lista()&&Q.j<0)return sortea(0);if(Q.j>=0&&Q.cerrado==Q.j&&Q.pide.h>Q.j&&Q.pide.g>Q.j)return sortea(Q.j+1);pinta()}
// fuera de la cancha solo importa si el otro se fue; lo de la próxima tanda espera
function escurre(){Q.cola=Q.cola.filter(d=>{if(d.q=='chau'){Q.fue=1;return false}return['pon','amague','final','tiro','vuela','gesto','fin'].includes(d.q)&&d.j>Q.cerrado})}
const placa=(r)=>{const hay=Q.hay[r],yo=r==Q.r,l=Q.listo[r];return`<div class="eq ${hay?'':'falta'}">${shirt(T[hay?club(r):(Q.club.h+21)%64])}${hay?T[Q.club[r]].n:'Tu rival'}<small>${hay?yo?'Vos':'Tu rival':'Todavía no entró'}</small>${hay&&Q.hay.g?l?'<span class="tag si">Listo</span>':`<span class="tag">${yo?'Falta que confirmes':ausente()?'Se fue un momento':'Eligiendo club'}</span>`:''}</div>`};
function pinta(){if(!Q||Q.elige||jugando()||Q.sor)return;if(Q.ult)return fin_();const yo=Q.r,el=otro(yo),hay=Q.hay[el],SAL='<button id="b" class="no">Salir de la sala</button>',CAM='<button id="cc" class="no">Cambiar de club</button>';
 if(Q.fue)return aviso_('Tu rival se fue de la sala','',['Crear otra sala',crear]),olvida(),sinAlt();
 const cl=hay&&rivals(Q.club[yo]).includes(Q.club[el]);
 if(!hay){const man=TACTIL&&navigator.share;show(`<h2>Tu sala</h2><div class="card sala">${placa(yo)}<div class="med"><p>Código de la sala</p><div class="cod">${Q.c}</div><button id="cp">${man?'Mandar el enlace':'Copiar el enlace'}</button></div>${placa(el)}</div><div class="row">${SAL}${CAM}</div>`);
  on('cp',async()=>{const u=enlace(),b=$('cp');if(man)try{return await navigator.share({title:'Desde los doce pasos',text:`Te juego una tanda de penales. Sala ${Q.c}`,url:u})}catch(e){if(e&&e.name=='AbortError')return}try{await navigator.clipboard.writeText(u);b.textContent='Copiado'}catch{b.textContent='No se pudo copiar'}setTimeout(()=>{if(b.isConnected)b.textContent=man?'Mandar el enlace':'Copiar el enlace'},1800)})}
 else{show(`<h2>${cl?'Clásico online':'Tanda online'}</h2><div class="card sala">${placa(yo)}<div class="med"><b>vs</b><p>Van las dos hinchadas. La presión crece según cómo viene la tanda.</p><p>${Q.listo[yo]?'Esperando que tu rival confirme.':'Cinco penales cada uno. Se sortea quién empieza.'}</p></div>${placa(el)}</div><div class="row">${SAL}${Q.listo[yo]?'':CAM+'<button id="n" class="ok">Estoy listo</button>'}</div>`);
  on('n',()=>{wake();manda('listo',yo=='h'?{s:Math.random()<.5?1:0}:{})})}
 on('b',deja);on('cc',()=>{Q.elige=1;const c=Q.club[yo],ya=()=>{if(!Q)return;Q.elige=0;cambio()};teams('¿Con qué club jugás?',catOf(c,CATS0),n=>{if(!Q)return menu();if(n!=c)manda('club',{c:n});ya()},undefined,ya)})}
const pri=j=>(Q.s+j)%2?'g':'h';
// arma la tanda j con lo que ya se jugó de ella
function arma(j){const yo=Q.r,cl=rivals(Q.club.h).includes(Q.club.g),p=cl?1:0,m={r:[[],[]],k:0,us:[[],[]],at:0,a:club(yo),b:club(otro(yo)),home:2,e:2,lv:2,red:1,rev:pri(j)==yo?0:1,clas:cl,kind:'amistoso',label:cl?'Clásico online':'Online',eT:10,pf:[p,p],pr:0,lad:0,ev:'',uev:-9,guardada:jugando()?S.match.guardada:S.match||null};
 for(let k=0;k<400;k++){const x=(Q.reg[j]||{})[k];if(!x||!x.fin||!x.pon)break;const l=k%2==(m.rev?1:0)?0:1,g=x.fin.o=='goal';if(m.us[l].length>4)m.us[l]=[];m.us[l].push(cual(l,x.pon.r,m.b));m.r[l].push(g);if(x.fin.o=='save'&&l)m.at++;m.pf[l]=clamp(m.pf[l]+(g?-1:1),0,3);m.pf[1-l]=clamp(m.pf[1-l]+(g?1:-1),0,3);m.k++}
 return m}
const cual=(l,r,b)=>l?AN.plantel(b).find(i=>AN.rol(i)==r):r;
function sortea(j){Q.j=j;Q.ult=null;const r=pri(j),w=Q;show('');sobre(`<h3>${j?'Revancha':'Se tiró la moneda'}</h3>${shirt(T[club(r)])}<p class="sor">${j?'Ahora empieza':'Empieza'} ${nombre(r)}</p>`);silbato();
 Q.sor=setTimeout(()=>{if(Q!==w)return;Q.sor=0;sobre('');empieza(j)},2400)}
function empieza(j){Q.j=j;Q.vio=Q.eco=ahora();Q.am=Q.fi=Q.ti=Q.f=null;Q.pre='';Q.base=0;S.match=arma(j);const m=S.match;if(winner()>=0)return resume();
 const x=(Q.reg[j]||{})[m.k]||{};if(!mine()||!x.pon)return resume();
 // recargaste la página con el pateador ya elegido: sigue el mismo
 escenario(m);if(m.us[0].length>4)m.us[0]=[];Q.mudo=1;pon(x.pon.r,1);if(x.tiro){shot={x:x.tiro.x,y:x.tiro.y,v:TUNE.flight};arrow.intent=arrow.final=CX;go('fly')}Q.mudo=0}
// primera lectura de la sala: puede ser recién entrado o alguien que vuelve
function rearma(){Q.n=Q.m[Q.r].length;late();if(!lista())return cambio();
 for(let j=0;;j++){Q.j=j;const viejo=S.match,m=arma(j);S.match=m;const g=Q.gane[j],w=g?(g==Q.r?0:1):winner();S.match=viejo;if(w<0)break;suma(j,w);Q.ult={m,w,x:g?(w?'ido':'gane'):''};if(Q.pide.h>j&&Q.pide.g>j)continue;Q.cola=Q.cola.filter(d=>d.q=='chau'||d.j>j);return cambio()}
 Q.ult=null;if(Q.gano0===undefined&&!Q.reg[Q.j])return sortea(Q.j);empieza(Q.j)}
function suma(j,w){if(j<=Q.cerrado)return false;Q.cerrado=j;Q.g[w?otro(Q.r):Q.r]++;return true}
function cierra(w,x=''){const m=S.match;corte=null;sobre('');S.match=m.guardada||null;save();suma(Q.j,w);Q.ult={m,w,x};Q.aus=ausente();cambio()}
function fin_(){const{m,w,x}=Q.ult,v=S.match;S.match=m;const a=goals(0),b=goals(1);S.match=v;const fila=i=>`<div class="pen">${m.r[i].map(q=>`<i class="${q?'s':'n'}"></i>`).join('')}</div>`,yo=Q.r,el=otro(yo),pd=Q.pide[yo]>Q.j,otra=Q.pide[el]>Q.j,mot={gane:'Tu rival no volvió a tiempo.',ido:'Se cortó tu conexión y pasó el tiempo de espera.',chau:'Tu rival se fue de la sala.'}[x]||(m.clas?(w?'Se festeja en la otra vereda.':'El clásico es tuyo.'):'');
 show(`<h2>${w?'Perdiste':'¡Ganaste!'}</h2><div class="card next">${vsBox(m.a,m.b)}<p class="res">${a} - ${b}</p><div class="dosf">${fila(0)}${fila(1)}</div>${mot?`<p>${mot}</p>`:''}<p class="big">En esta sala: ${nombre(yo)} ${Q.g[yo]}, ${nombre(el)} ${Q.g[el]}</p>${Q.fue?x=='chau'?'':'<p>Tu rival se fue de la sala.</p>':pd?`<p>${ausente()?'Tu rival no está. Esperando que vuelva.':'Esperando que tu rival acepte la revancha.'}</p>`:otra?'<p>Tu rival quiere la revancha.</p>':''}<div class="row"><button id="b" class="no">Salir de la sala</button>${Q.fue||pd?'':'<button id="n" class="ok">Revancha</button>'}</div></div>`);
 on('b',deja);on('n',()=>{wake();manda('otra',{j:Q.j+1})})}

// ---------- durante la tanda
function espera(){const m=S.match;ph='prep';$('quit').hidden=false;$('ges').hidden=true;cv.style.cursor='default';ball={x:SPOT.x,y:SPOT.y,q:8,a:.4,g:SPOT.y+7};gk={h:{...HOME},t:null,v:TUNE.mySpeed,ge:null,gt:0,wait:9,fall:0,drop:0};kk={no:1,id:FILA[0],r:FILA[0],k:KIT[m.b],d:1e9};shot=null;S.nerv=[];arrow={x:CX,d:1,intent:null,final:null,down:0,hold:0,t:0,n:0};m.pz=1;joy=0;feliz=-1;msg2='';say(m.k==serie()*2?'Muerte súbita':'El rival elige quién patea');go('wait')}
// un mensaje del rival: devuelve falso si todavía no es el momento
function aplica(d){const m=S.match;if(d.j<Q.j||!['pon','amague','final','tiro','vuela','gesto','fin','chau','gane'].includes(d.q))return true;if(d.j>Q.j)return false;
 if(d.q=='chau'||d.q=='gane'){if(d.q=='chau')Q.fue=1;if(winner()>=0||ph=='fly'&&llego())return false;cierra(d.q=='chau'?0:1,d.q=='chau'?'chau':'ido');return true}
 if(d.k<m.k)return true;if(d.k>m.k||modo||ph=='res')return false;
 if(tira()){if(d.q=='vuela'){if(!gk.t)gk.t={x:clamp(d.x,G.l+8,G.r-8),y:clamp(d.y,G.top+8,G.line-6)}}else if(d.q=='gesto'){if(!gk.t)gesture(d.g,d.z)}else if(d.q=='fin'){if(ph!='fly')return false;Q.f=d}return true}
 if(d.q=='pon'){if(!kk.no){if(ph=='run')go('wait');return true}Q.am=Q.fi=Q.ti=null;Q.pre='';pon(cual(1,d.r,m.b));return true}
 if(kk.no)return false;if(ph=='fly')return true;
 if(d.q=='amague'){Q.am=d.x;Q.fi=Q.ti=null;tone(600,800,.05,.05,'square');go('run')}else if(d.q=='final')Q.fi=d.x;else if(d.q=='tiro'){Q.ti=d;if(ph=='wait')go('run')}return true}
// el arquero ve el amague durante la carrera y el lado verdadero recién sobre el final
function marca_(){if(!kk||kk.no)return null;if(ph=='fly')return shot;if(ph!='run'||Q.am==null)return null;return{x:aimX(Q.fi!=null&&pt>corre()-Math.max(.45,guia())?Q.fi:Q.am),y:168}}
function remata(){const c=corre();if(Q.ti&&pt>=c-.02){shot={x:Q.ti.x,y:Q.ti.y};Q.ti=null;kick()}else pt=Math.min(pt,c-.001)}
const afuera=()=>{const{x,y}=shot;return(Math.abs(x-G.l)<7||Math.abs(x-G.r)<7)&&y>G.top-5||Math.abs(y-G.top)<6&&x>G.l&&x<G.r||x<G.l||x>G.r||y<G.top};
const llego=()=>ataja()||afuera()||!!Q.f;
// el que ataja se tira una sola vez: con el tiro y la estirada ya se sabe cómo termina, y se avisa sin esperar a la pelota
function adelanta(){if(Q.pre||ph!='fly'||!gk.t||afuera())return;const real=gk,g=gk={...real,h:{...real.h}},dt=1/60;for(let p=pt;p<shot.v;p+=dt){const dx=g.t.x-g.h.x,dy=g.t.y-g.h.y,d=Math.hypot(dx,dy);if(d>1&&!g.fall){const q=Math.min(d,g.v*dt);g.h.x+=dx/d*q;g.h.y+=dy/d*q}else{g.fall+=dt;if(g.fall>.7)g.drop+=dt}}const o=reach()<15?'save':'goal';gk=real;Q.pre=o;manda('fin',{o,x:g.h.x,y:g.h.y})}
// en la pantalla del que patea, la pelota frena de a poco mientras no llega la respuesta
function vuelo(){if(!Q.base){Q.base=.6;Q.pq=Q.upt=0}const d=Math.max(0,pt-Q.upt);Q.upt=pt;Q.pq=Math.min(1,Q.pq+d/Q.base*(Q.f||afuera()?1:clamp((1-Q.pq)/.45,.12,1)));shot.v=pt/Math.max(.001,Q.pq)}
function juzga(o){if(ataja()){if(Q.pre)o=Q.pre;else manda('fin',{o,x:gk.h.x,y:gk.h.y});Q.pre='';return o}Q.base=0;const f=Q.f;Q.f=null;if(afuera()||!f)return o;gk.h.x=f.x;gk.h.y=f.y;return f.o}
// cada cuadro: mensajes que esperan, cortes y cuenta regresiva. Devuelve verdadero si la tanda tiene que esperar
function frena(){if(!Q||!jugando())return false;const n=ahora(),mio=n-Q.eco>SILENCIO;
 while(Q&&jugando()&&Q.cola.length&&aplica(Q.cola[0]))Q.cola.shift();if(!Q||!jugando())return true;if(!modo&&ph=='fly')tira()?pt>0&&vuelo():adelanta();
 if(mio){if(!corte||corte.q!='mio'){corte={q:'mio'};sobre('<h3>Se cortó tu conexión</h3><p>Estamos tratando de volver a la sala. La tanda sigue donde quedó.</p><button id="s2" class="no">Salir de la sala</button>');on('s2',deja)}Q.vio=n;return true}
 if(corte&&corte.q=='mio'){corte=null;sobre('')}
 // está conectado pero no juega: también cuenta como ausente
 const quieto=!modo&&(ph=='wait'||ph=='fly')&&pt>(kk.no?32:20);
 if(n-Q.vio>SILENCIO||quieto&&corte&&corte.q=='rival'||quieto){if(!corte||corte.q!='rival'){corte={q:'rival',t:n,s:-1};sobre('<h3>Se cortó la conexión de tu rival</h3><p>Lo esperamos <b id="sg"></b> segundos más. Si vuelve, la tanda sigue donde quedó.</p><div class="barr"><i id="bg"></i></div><p>Si no vuelve, la tanda es tuya.</p><button id="s2" class="no">Salir de la sala</button>');on('s2',deja)}
  const f=GRACIA-(n-corte.t),s=Math.max(0,Math.ceil(f/1000));$('bg').style.width=Math.max(0,f/GRACIA*100)+'%';if(s!=corte.s){corte.s=s;$('sg').textContent=s}if(f<=0){manda('gane');cierra(0,'gane')}return true}
 if(corte&&corte.q=='rival'){corte=null;sobre('')}
 if(!modo&&kk&&kk.no&&msgT>1&&pt>.1){if(msg!='El rival elige quién patea'&&pt>1.6)say('El rival elige quién patea');else msgT=Math.min(msgT,1.2)}
 return false}
const deEnlace=()=>{const c=(location.hash.match(/^#sala=([A-Za-z]{5})$/)||[])[1];return c&&c.toUpperCase()};
addEventListener('hashchange',()=>{const c=deEnlace();if(c&&(!Q||Q.c!=c)&&!jugando()){if(Q)deja();entra(c)}});
return{crear,pide,manda,espera,marca:marca_,remata,llego,juzga,frena,sale,extra(){Q.base=shot.v*1.25;Q.pq=Q.upt=0;return shot.v*.25},get lat(){return lat},fin:w=>cierra(w),arranca(){const c=deEnlace();if(c)entra(c)},get q(){return Q}}})();

// ---------- Cuadro por cuadro ----------
let last=0;
function pantalla(n,dt){const t=calm?1.2:n/1000;
 if(modo=='ele')return dibElec(t,dt);
 if(modo=='esc'){tp+=dt;ambiente();const z=esc.bg=='barracas'&&(!paso||tp<1.2);if(n-ul<(z?16:55))return;ul=n;return PE.escena(E,esc,t,calm&&esc.bg=='final'?9:tp,paso,gestoDe)}
 if(modo=='tar')return;
 if(n-ul<(modo=='por'?31:modo=='map'?600:55))return;ul=n;
 if(modo=='por')dibPortada(t);
 if(modo=='map'){const s=S.sup;PE.sala(E,{zona:0,rep:1,previa:2,copa:3}[s.fase],s.fase=='copa'?2:s.n?1:0)}
 if(modo=='dec'){PE.decide(E,dec.k,t);for(const b of $('cartas').children)PE.carta(b.firstChild.getContext('2d'),b.dataset.o,t)}}
const cuadro=n=>{requestAnimationFrame(cuadro);if(enGiro()&&!S.match?.red||RED?.frena()){last=n;return}if(!modo&&ph!='menu')cuida(n-last);const dt=Math.min(.04,Math.max(0,(n-last)/1000));last=n;if(modo)pantalla(n,dt);else if(ph!='menu'){step(dt);if(!modo&&ph!='menu')draw()}};
size();PE.viste(KIT[S.me],S.me,T[S.me].n);
const arranca=()=>{porDe=-1;PE.viste(KIT[(S.me+1)%64],-1,'');PE.viste(KIT[S.me],S.me,T[S.me].n);menu();RED?.arranca();traePrimera();requestAnimationFrame(n=>{last=n;cuadro(n)})};
Promise.race([Promise.all(['24px Anton','24px Lobster','700 16px Barlow','500 16px Barlow'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(arranca);
