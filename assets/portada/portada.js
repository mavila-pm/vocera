/* Vocera. Sin dependencias. Lo que se escribe aquí no se guarda ni se envía: solo viaja en el WhatsApp que la persona decide mandar. */
{
/* ---------- Datos que puedes cambiar ---------- */
const WHATSAPP='51972315091';
const RUBROS={
 comida:{t:'Comida',k:'#B3170F',c:'#120805',l:'#FFC012',f:"'Passion One'",p:900,b:'#C8201A',bt:'#fff',tx:'#fff',plan:'plena',frase:'Hoy no cocinas.',accion:'Pedir ahora',menu:['La carta','Combos','Dónde estamos']},
 flores:{t:'Flores',k:'#F0A3C0',c:'#F7A8C4',l:'#0E4A34',f:"'Oleo Script'",p:700,b:'#0E4A34',bt:'#fff',tx:'#0E4A34',plan:'media',frase:'Dinos para quién es.',accion:'Armar un ramo',menu:['Ramos','Bodas','Hoy llega']},
 taller:{t:'Taller',k:'#3A63E0',c:'#EAF0F4',l:'#1746D1',f:"'Racing Sans One'",p:400,b:'#1746D1',bt:'#fff',tx:'#1B1E22',plan:'media',frase:'¿Suena raro? Tráelo.',accion:'Describir el ruido',menu:['Motor','Frenos','Suspensión']},
 hospedaje:{t:'Hospedaje',k:'#4E86D8',c:'#1C4C9A',l:'#fff',f:'Chango',p:400,b:'#E8447F',bt:'#fff',tx:'#fff',plan:'plena',frase:'Tu cuarto ya tiene vista.',accion:'Ver fechas',menu:['Cuartos','La ruta','Llegar']},
 tienda:{t:'Tienda',k:'#17805A',c:'#0E6B45',l:'#FFD23C',f:'Shrikhand',p:400,b:'#FF5A2C',bt:'#fff',tx:'#fff',plan:'piso',frase:'¿Qué falta en tu casa?',accion:'Mandar mi lista',menu:['Lo de siempre','Ofertas','Te lo llevo']},
 ferreteria:{t:'Ferretería',k:'#F2B705',c:'#F2B705',l:'#1B1E22',f:"'Alfa Slab One'",p:400,b:'#1B1E22',bt:'#fff',tx:'#1B1E22',plan:'piso',frase:'Dinos qué se rompió.',accion:'Pedir cotización',menu:['Herramientas','Pintura','Gasfitería']},
 otro:{t:'Otro',k:'#C9D3DE',c:'#fff',l:'#0B0D10',f:'Archivo',p:750,b:'#1F4BD8',bt:'#fff',tx:'#0B0D10',plan:'media',frase:'Cuéntanos qué necesitas.',accion:'Escribir ahora',menu:['Qué hacemos','Precios','Contacto']}
};
/* ---------- */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],R=document.documentElement;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;if(quieto)R.classList.add('quieta');
const movil=()=>matchMedia('(max-width:760px),(max-aspect-ratio:4/5)').matches,lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),suave=t=>(t=lim(t),t*t*(3-2*t)),tramo=(p,a,b)=>suave((p-a)/(b-a));
const lista=i=>i.complete&&i.naturalWidth?Promise.resolve():new Promise(r=>{i.addEventListener('load',r,{once:true});i.addEventListener('error',r,{once:true})});

/* ---------- Tu página: se dibuja con el nombre y el rubro ---------- */
const neg=$('#negocio'),esp=$('.esp'),fotos=Object.fromEntries($$('#fotos img').map(i=>[i.dataset.r,i])),base=$('#base'),solo=$('#solo');
let rubro='comida';const nombre=()=>neg.value.trim().replace(/\s+/g,' ')||'Tu negocio';
const med=document.createElement('canvas').getContext('2d');
function lineas(t,r,ancho,alto){const w=s=>(med.font=`${r.p} 100px ${r.f}`,med.measureText(s).width/100),p=t.split(' '),o=[[t]];for(let i=1;i<p.length;i++)o.push([p.slice(0,i).join(' '),p.slice(i).join(' ')]);return o.map(l=>[l,Math.min(ancho/Math.max(...l.map(w)),alto/(l.length*.95))]).sort((a,b)=>b[1]-a[1])[0]}
function cubre(x,i,X,Y,W,H,fy=.45){if(!i?.naturalWidth)return;const s=Math.max(W/i.naturalWidth,H/i.naturalHeight),w=W/s,h=H/s;x.drawImage(i,(i.naturalWidth-w)/2,(i.naturalHeight-h)*fy,w,h,X,Y,W,H)}
function sitio(x,X,Y,W,H,tapa){
 const r=RUBROS[rubro],m=H>W,u=m?W/390:W/1440,pl=r.plan,foto=fotos[rubro],fy=rubro==='ferreteria'?.2:.45,n=nombre();
 x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.fillStyle=r.c;x.fillRect(X,Y,W,H);
 const mg=(m?22:46)*u;let nx=X+mg,na=W*(tapa?.77:1)-2*mg,nb,nh;const T=(t,px,py,s,p,c,al='left')=>{x.font=`${p} ${s*u}px Archivo`;x.fillStyle=c;x.textAlign=al;x.fillText(t,px,py)};
 if(pl==='plena'){cubre(x,foto,X,Y,W,H,fy);const g=x.createLinearGradient(0,Y+H*.55,0,Y+H);g.addColorStop(0,'#0000');g.addColorStop(1,'#000c');x.fillStyle=g;x.fillRect(X,Y,W,H);nb=Y+H-(m?150:104)*u;nh=H*(m?.32:.5)}
 else if(pl==='media'){m?cubre(x,foto,X,Y,W,H*.5,fy):cubre(x,foto,X+W*.54,Y,W*.46,H,fy);if(!m)na=W*.54-mg*1.7;nh=m?H*.22:H*.44;nb=m?Y+H-150*u:Y+H*.5+nh*.42}
 else{const f=m?.54:rubro==='ferreteria'?.55:.64;cubre(x,foto,X,Y,W,H*f,fy);nh=m?H*.2:H*(rubro==='ferreteria'?.27:.34);nb=Y+H-(m?150:112)*u}
 const[l,s]=lineas(n,r,na,nh);x.fillStyle=r.l;x.textAlign='left';x.font=`${r.p} ${s}px ${r.f}`;x.textBaseline='alphabetic';l.forEach((t,i)=>x.fillText(t,nx,nb-(l.length-1-i)*s*.92-s*.14));
 const oscuro=pl!=='media'||m;if(oscuro){const g=x.createLinearGradient(0,Y,0,Y+100*u);g.addColorStop(0,'#000a');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(X,Y,W,100*u)}
 T(n,X+mg,Y+(m?66:52)*u,m?16:19,640,oscuro?'#fff':r.tx);if(!m){let px=X+W-mg;x.fillStyle='#0008';if(pl==='media')x.fillRect(px-330*u,Y+22*u,330*u+mg*.4,48*u);[...r.menu].reverse().forEach(t=>{T(t,px,Y+52*u,18,560,'#fff','right');px-=x.measureText(t).width+28*u})}
 if(m){T(r.frase,X+mg,Y+H-112*u,19,520,r.tx);x.fillStyle=r.b;x.fillRect(X+mg,Y+H-84*u,W-2*mg,58*u);T(r.accion,X+W/2,Y+H-48*u,19,700,r.bt,'center')}
 else{T(r.frase,X+mg,Y+H-44*u,27,520,r.tx);x.font=`700 ${22*u}px Archivo`;const w=x.measureText(r.accion).width+64*u;x.fillStyle=r.b;x.fillRect(X+W-mg-w,Y+H-100*u,w,66*u);T(r.accion,X+W-mg-w/2,Y+H-59*u,22,700,r.bt,'center')}
 x.restore();
}
/* La pantalla y el celular de la foto son un render nuestro; aquí se les pone la página encima. */
const lz=document.createElement('canvas'),x=lz.getContext('2d');lz.width=1240;lz.height=1100;
const redondo=(X,Y,W,H,r)=>{x.beginPath();x.roundRect?x.roundRect(X,Y,W,H,r):x.rect(X,Y,W,H)};
const celus=$$('canvas.mio');
function dibuja(){
 if(!base.naturalWidth)return;x.globalCompositeOperation='source-over';x.fillStyle=RUBROS[rubro].k;x.fillRect(0,0,1240,1100);x.globalCompositeOperation='multiply';x.drawImage(base,0,0,1240,1100);x.globalCompositeOperation='source-over';x.drawImage(solo,0,0,1240,1100);
 x.save();redondo(136.5,226.5,853.2,533.2,10);x.clip();sitio(x,136.5,226.5,853.2,533.2,true);x.restore();
 x.save();redondo(801,315,345,714,58);x.clip();x.drawImage(solo,0,0,1240,1100);x.restore();
 x.save();redondo(815,329,317,686,45);x.clip();sitio(x,815,329,317,686);x.restore();x.fillStyle='#000';redondo(933,348,81,23,12);x.fill();
 for(const c of celus){c.width=585;c.height=1266;sitio(c.getContext('2d'),0,0,585,1266)}
 tex(0,lz);pedir();
}
let rel=0;
function ajusta(){const h=$('h1'),tn=$('.tn');tn.style.fontSize='';const w=esp.scrollWidth;if(w>h.clientWidth)tn.style.fontSize=(h.clientWidth/w*.98)+'em'}
function cambia(){
 const v=neg.value.trim();esp.textContent=neg.value||neg.placeholder;const h=$('h1');h.classList.toggle('con-nombre',!!neg.value);
 ajusta();
 const msj=v?`Hola, Vocera. Mi negocio es ${nombre()}${rubro==='otro'?'':` (${RUBROS[rubro].t.toLowerCase()})`}. Quiero ver cómo sería mi página web.`:'Hola, Vocera. Quiero ver cómo sería la página web de mi negocio.';
 $$('[data-wa]').forEach(a=>a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msj)}`);$('.glo').textContent=msj;$$('[data-nom]').forEach(e=>e.textContent=v?nombre():'tu negocio');
 clearTimeout(rel);rel=setTimeout(async()=>{const r=RUBROS[rubro];await Promise.allSettled([document.fonts.load(`${r.p} 60px ${r.f}`),document.fonts.load('700 20px Archivo'),lista(fotos[rubro]),lista(base),lista(solo)]);dibuja();leyenda()},60);
}
neg.addEventListener('input',()=>{cambia();ve(0);para()});neg.addEventListener('focus',()=>{ve(0);para()});neg.addEventListener('keydown',e=>{if(e.key==='Enter'){neg.blur();$('.tira').scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'})}});
$$('.rubros button').forEach(b=>b.onclick=()=>{rubro=b.dataset.r;$$('.rubros button').forEach(o=>o.setAttribute('aria-pressed',o===b));cambia();ve(0);para()});
$('#verla').onclick=()=>neg.focus();

/* ---------- Carrusel: una sola tira que se curva y se difumina en los bordes ---------- */
const tira=$('.tira'),cv=$('canvas',tira),imgs=$$('#paneles img'),N=imgs.length+1;
const DATOS=[null,...imgs.map(i=>[i.dataset.n,i.dataset.t,i.dataset.k])];
let gl=quieto?null:cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true}),U={},TX=[],pos=0,meta=0,vel=0,sola=true,arr=null,visto=true,ulti=0;
function tex(i,f){if(!gl)return;const nueva=!TX[i];TX[i]??=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TX[i]);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);if(nueva)for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,f)}
if(gl){
 const S=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram();
 gl.attachShader(P,S(gl.VERTEX_SHADER,`attribute vec2 a;uniform vec4 r;uniform vec2 v;varying vec2 u;varying float n;void main(){u=a;float X=r.x+a.x*r.z;n=(X-v.x*.5)/(v.x*.5);float y=(a.y-.5)*r.w*(1.+.075*n*n);gl_Position=vec4(X/v.x*2.-1.,-y/v.y*2.,0.,1.);}`));
 gl.attachShader(P,S(gl.FRAGMENT_SHADER,`precision highp float;uniform sampler2D t;uniform float s,m;varying vec2 u;varying float n;void main(){float e=smoothstep(m,1.12,abs(n));float k=e*e*.13+abs(s);float d=sign(n);vec3 c=vec3(0.);for(int i=0;i<12;i++){float q=(float(i)/11.-.5)*k;c.r+=texture2D(t,vec2(clamp(u.x+q+k*.09*d,.002,.998),u.y)).r;c.g+=texture2D(t,vec2(clamp(u.x+q,.002,.998),u.y)).g;c.b+=texture2D(t,vec2(clamp(u.x+q-k*.09*d,.002,.998),u.y)).b;}gl_FragColor=vec4(c/12.,1.);}`));
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))gl=null;else{gl.useProgram(P);const K=40,v=[];for(let i=0;i<=K;i++)v.push(i/K,0,i/K,1);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const k of'rvtsm')U[k]=gl.getUniformLocation(P,k);U.K=(K+1)*2}
}
if(!gl){cv.remove();$('.pie-t div').hidden=true}
else{tira.classList.add('gl');imgs.forEach((im,i)=>lista(im).then(()=>{tex(i+1,im);pedir()}))}
const ancho=()=>tira.clientWidth*(movil()?.8:.392);
function medir(){if(gl){const d=Math.min(devicePixelRatio||1,2,2400/tira.clientWidth);cv.width=tira.clientWidth*d;cv.height=tira.clientHeight*d;gl.viewport(0,0,cv.width,cv.height)}}
function giro(){
 if(!gl)return;const W=tira.clientWidth,H=tira.clientHeight,w=ancho(),g=movil()?7:10,h=w*.887;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(U.v,W,H);gl.uniform1f(U.s,vel*.35);gl.uniform1f(U.m,movil()?.86:.5);
 const c=Math.round(pos);for(let i=c-3;i<=c+3;i++){const X=W/2-w/2+(i-pos)*(w+g);if(X>W||X+w<0)continue;const k=((i%N)+N)%N;if(!TX[k])continue;gl.bindTexture(gl.TEXTURE_2D,TX[k]);gl.uniform4f(U.r,X,0,w,h);gl.drawArrays(gl.TRIANGLE_STRIP,0,U.K)}
}
const cual=()=>((Math.round(meta)%N)+N)%N;
function leyenda(){const k=gl?cual():0,p=$('.pie-t p'),d=DATOS[k];p.replaceChildren(d?d[0]:nombre()==='Tu negocio'?'Tu negocio':nombre(),Object.assign(document.createElement('span'),{textContent:d?`  ${d[1]}`:'  así podría verse'}))}
function ve(k){const c=cual();let d=k-c;if(d>N/2)d-=N;if(d<-N/2)d+=N;meta=Math.round(meta)+d;leyenda();pedir()}
const para=()=>{sola=false};
$$('.pie-t button').forEach((b,i)=>b.onclick=()=>{para();meta=Math.round(meta)+(i?1:-1);leyenda();pedir()});
tira.addEventListener('pointerdown',e=>{if(!gl||e.button)return;arr={x:e.clientX,p:pos,t:Date.now(),m:0};tira.setPointerCapture(e.pointerId);para()});
tira.addEventListener('pointermove',e=>{if(!arr)return;const d=e.clientX-arr.x;arr.m=Math.max(arr.m,Math.abs(d));meta=pos=arr.p-d/ancho();vel=lim((e.movementX||0)/ancho()*.5,-.25,.25);pedir()});
const suelta=e=>{if(!arr)return;const d=arr.p-pos,rap=Date.now()-arr.t<350&&Math.abs(d)>.06;meta=rap?Math.round(arr.p)-Math.sign(d):Math.round(pos);const toque=arr.m<6&&e.type==='pointerup';arr=null;leyenda();pedir();if(toque){const w=ancho(),o=e.clientX-tira.clientWidth/2;if(Math.abs(o)<w/2){if(!cual())neg.focus()}else{meta+=Math.sign(o);leyenda()}}};
tira.addEventListener('pointerup',suelta);tira.addEventListener('pointercancel',suelta);
if(gl)setInterval(()=>{if(sola&&visto&&!document.hidden&&scrollY<innerHeight*.9){meta=Math.round(meta)+1;leyenda();pedir()}},3600);

/* ---------- La regla: el recorrido arma una página real, cuadro por cuadro ---------- */
const regla=$('.regla'),mr=$('.marca-r'),rc=$('canvas',mr),rx=rc.getContext('2d'),etq=$$('button',mr),pasos=$$('.regla .tit>div'),obra=$('.obra'),lien=$('.lienzo'),pel=$('canvas',lien),px=pel.getContext('2d'),boc=$('.l-boc'),dato=$('.l-dato');
const NC=72;let cua=[],juego='',vis=-1,quiere=0;
function carga(){const k=movil()?'m':'d';if(k===juego)return;juego=k;vis=-1;const g=cua=Array(NC);pel.width=k==='m'?600:1200;pel.height=k==='m'?953:750;
 /* Primero uno de cada ocho, para que ya se vea; después el resto. */
 const orden=[...Array(NC).keys()].sort((a,b)=>(a%8?a%4?2:1:0)-(b%8?b%4?2:1:0)||a-b);let n=0;const sig=()=>{if(n>=NC||g!==cua)return;const i=orden[n++],im=new Image();im.onload=()=>{g[i]=im;if(g===cua){cuad(quiere,true);sig()}};im.onerror=sig;im.src=window.CUADROS?window.CUADROS[k][i]:`assets/portada/cuadros/${k}${String(i).padStart(2,'0')}.webp`};for(let q=0;q<5;q++)sig()}
function cuad(i,f){quiere=i;let c=-1;for(let d=0;d<NC;d++){if(cua[i-d]){c=i-d;break}if(cua[i+d]){c=i+d;break}}if(c<0||c===vis&&!f)return;if(c===vis)return;vis=c;px.drawImage(cua[c],0,0,pel.width,pel.height)}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();carga()}},{rootMargin:'1600px'}).observe(regla);
function boceto(){const m=movil(),W=m?620:1440,H=m?985:900;boc.setAttribute('viewBox',`0 0 ${W} ${H}`);const r=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}z`,o=(x,y,q)=>`M${x-q} ${y}a${q} ${q} 0 1 0 ${2*q} 0a${q} ${q} 0 1 0 ${-2*q} 0`;boc.innerHTML=`<path d="${m?o(310,330,225)+'M85 330h450M310 105v450'+r(46,590,528,120)+'M46 750h420M46 785h300'+r(46,836,528,90):o(1010,410,300)+'M710 410h600M1010 110v600M790 205q220 120 440 0M790 615q220 -120 440 0'+r(60,430,560,190)+'M60 665h420M60 700h330'+r(60,752,210,66)+r(290,752,170,66)+'M60 46h120M800 46h70M910 46h70M1020 46h70'+r(1200,24,180,46)}"/>`}
function pintaRegla(p){
 const W=mr.clientWidth,H=mr.clientHeight,d=Math.min(devicePixelRatio||1,2);if(rc.width!==Math.round(W*d)){rc.width=W*d;rc.height=H*d}
 rx.setTransform(d,0,0,d,0,0);rx.clearRect(0,0,W,H);const S=movil()?W*.58:Math.min(W*.3,430),g=8.5,of=p*3*S;rx.lineWidth=1.2;const n0=Math.floor((of-W/2)/g)-2;
 for(let i=n0;i*g<of+W/2+20;i++){const X=W/2+i*g-of,q=Math.exp(-(((X-W/2)/34)**2)),h=11+22*q;rx.strokeStyle=q>.12?`rgba(31,75,216,${.35+.65*q})`:'#C3C8CD';rx.beginPath();rx.moveTo(X-h*.18,H-8);rx.lineTo(X+h*.18,H-8-h);rx.stroke()}
 const k=Math.round(p*3);etq.forEach((b,i)=>{b.style.left=W/2+i*S-of+'px';i===k?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});
 pasos.forEach((e,i)=>e.hidden=i!==k);
}
etq.forEach((b,i)=>b.onclick=()=>{const c=regla.getBoundingClientRect(),h=c.height-innerHeight;scrollTo({top:c.top+scrollY+h*(.02+.94*i/3),behavior:quieto?'auto':'smooth'})});
function arma(p){
 const s=lien.style;s.setProperty('--b',tramo(p,.1,.26));s.setProperty('--s',tramo(p,.92,.98));obra.style.setProperty('--c',tramo(p,.8,.9));boc.style.opacity=1-tramo(p,.2,.27);dato.style.opacity=1-tramo(p,.09,.15);
 cuad(Math.round(lim((p-.12)/.8)*(NC-1)));
}
/* ---------- De noche: el celular queda fijo y las pantallas pasan ---------- */
const noche=$('.noche'),cols=$$('.cols>div'),pant=$$('.noche .celu>div>*');
function pasa(p){const H=innerHeight;cols.forEach((c,i)=>{const s=c.scrollHeight-H,q=i%2?1-p:p;c.style.transform=`translate3d(0,${-Math.max(0,s)*(.06+.86*q)}px,0)`});const k=lim(Math.floor(p*pant.length*.999),0,pant.length-1);pant.forEach((e,i)=>e.style.clipPath=i<=k?'inset(0)':'inset(100% 0 0 0)')}

/* ---------- Un solo movimiento ---------- */
const pal=$$('.frase span'),fr=$('.frase'),cab=$('.cab'),abajo=$('.abajo'),porta=$('.porta'),fin=$('.fin');let pide=false;
const av=e=>{const c=e.getBoundingClientRect();return c.top<innerHeight&&c.bottom>0?lim(-c.top/(c.height-innerHeight)):-1};
function cuadro(){
 pide=false;const H=innerHeight,pf=porta.getBoundingClientRect();visto=pf.bottom>0;
 if(gl&&visto){if(!arr){const d=meta-pos;pos+=d*.085;vel+=(lim(d*.05,-.22,.22)-vel)*.25;if(Math.abs(d)<.0006&&Math.abs(vel)<.0008){pos=meta;vel=0}else pedir()}else{vel*=.86}giro()}
 if(!quieto){
  const f=fr.getBoundingClientRect();if(f.top<H&&f.bottom>0){const p=lim((H*.86-f.top)/(H*.42+f.height*.5));pal.forEach((e,i)=>e.style.setProperty('--v',lim(p*(pal.length+3)-i)))}
  const a=av(regla);if(a>=0){const p=lim((a-.02)/.94);pintaRegla(p);arma(p)}const n=av(noche);if(n>=0)pasa(n);
 }
 cab.classList.toggle('arriba',scrollY<6);cab.classList.toggle('blanca',pf.bottom<70);const quita=e=>{const c=e.getBoundingClientRect();return c.top<H*.35&&c.bottom>H*.9};abajo.classList.toggle('va',scrollY>H*.8&&!quita(regla)&&!quita(noche)&&fin.getBoundingClientRect().top>H*.45);
}
function pedir(){if(!pide){pide=true;requestAnimationFrame(cuadro)}}
addEventListener('scroll',pedir,{passive:true});let an=0;addEventListener('resize',()=>{if(innerWidth!==an){an=innerWidth;medir();boceto();carga();cambia()}pedir()});
an=innerWidth;medir();boceto();leyenda();cambia();if(quieto){pintaRegla(1);quiere=26;boc.style.opacity=dato.style.opacity=0;pant.forEach(e=>e.style.clipPath='inset(0)')}else{pintaRegla(0);arma(0);pasa(0)}cuadro();document.fonts.ready.then(cambia);

/* ---------- Aparecer y despedirse ---------- */
/* Entra y sale con un fundido, al bajar y al subir. El navegador avisa cuando un bloque cruza el borde: aquí no se calcula nada en cada scroll. */
const fa=$$('[data-fa]');if(quieto||!('IntersectionObserver'in window))fa.forEach(e=>e.classList.add('ya'));else{
 const mira=l=>l.forEach(({target:t,isIntersecting:v,boundingClientRect:r,rootBounds:b})=>{const c=t.classList;
  if(v){c.remove('arri');c.add('ya');if(!c.contains('vez'))setTimeout(()=>c.add('vez'),2200)}
  else{c.toggle('arri',r.top<(b?b.top:0));c.remove('ya')}});
 const libre=new IntersectionObserver(mira,{rootMargin:'-15% 0px -7% 0px'}),fijo=new IntersectionObserver(mira,{rootMargin:'-64px 0px 0px 0px'});
 fa.forEach(e=>(e.closest('.fija,footer')?fijo:libre).observe(e))}

/* ---------- El titular se escribe solo y luego prueba negocios ---------- */
const h1=$('h1'),EJ=['tu negocio','tu restaurante','tu taller','tu hotel','tu tienda','tu clínica'],duerme=ms=>new Promise(r=>setTimeout(r,ms));
const marcador=t=>{neg.placeholder=t;if(!neg.value){esp.textContent=t||'\u200b';ajusta()}},libre=()=>!neg.value&&document.activeElement!==neg;
async function escribe(){
 if(quieto){h1.classList.add('lista');return}
 const ks=$$('.k',h1),cu=document.createElement('i');cu.className='cur';cu.ariaHidden='true';const corte=ks.findIndex(k=>k.dataset.p==='2');neg.placeholder='';esp.textContent='\u200b';
 for(let i=0;i<ks.length;i++){
  if(i===corte){cu.remove();$('.tn').classList.add('ya');for(let n=1;n<=EJ[0].length;n++){marcador(EJ[0].slice(0,n));await duerme(46)}await duerme(140)}
  ks[i].classList.add('ya');ks[i].after(cu);await duerme(ks[i].textContent===' '?24:40);
 }
 cu.remove();h1.classList.add('lista');marcador(EJ[0]);
 for(let k=1;;k=(k+1)%EJ.length){await duerme(2600);if(!libre()||!visto||document.hidden){if(!neg.value)marcador('tu negocio');k--;if(k<0)k=EJ.length-1;continue}
  const a=neg.placeholder,b=EJ[k];for(let n=a.length;n>=3&&libre();n--){marcador(a.slice(0,n));await duerme(32)}for(let n=3;n<=b.length&&libre();n++){marcador(b.slice(0,n));await duerme(62)}if(!libre())marcador('tu negocio')}
}
escribe();neg.addEventListener('focus',()=>marcador('tu negocio'));

/* ---------- Creadores: el botón abre WhatsApp con la ficha ya escrita ---------- */
const fc=$('.crea form'),bc=$('.crea .en .btn'),val=n=>fc.elements[n].value.trim(),err=(n,t)=>{$(`[data-e=${n}]`,fc).textContent=t;const c=fc.elements[n];if(c&&c.setAttribute&&!c.length)c.setAttribute('aria-invalid',!!t);return!t};
const temas=()=>$$('[name=tema]:checked',fc).map(i=>i.value),cel=()=>val('cel').replace(/\D/g,'').replace(/^51(?=9\d{8}$)/,'');
const REV={nombre:()=>val('nombre').length>2?'':'Escribe tu nombre y apellido.',ciudad:()=>val('ciudad').length>1?'':'Escribe tu ciudad o distrito.',cel:()=>/^9\d{8}$/.test(cel())?'':'Son 9 dígitos y empieza con 9.',redes:()=>val('tiktok')||val('instagram')?'':'Déjanos al menos una red.',tema:()=>temas().length?'':'Elige al menos un tema.',mayor:()=>fc.elements.mayor.checked?'':'Marca esta casilla para continuar.'};
const ficha=()=>['Hola, Vocera. Quiero ser creador o creadora.',`Nombre: ${val('nombre')}`,`Ciudad: ${val('ciudad')}`,`Celular: ${cel()}`,val('tiktok')&&`TikTok: ${val('tiktok')}`,val('instagram')&&`Instagram: ${val('instagram')}`,`Temas: ${temas().join(', ')}`,val('video')&&`Mi mejor video: ${val('video')}`,'Soy mayor de 18 años.'].filter(Boolean).join('\n');
fc.addEventListener('input',e=>{const n={tiktok:'redes',instagram:'redes'}[e.target.name]||e.target.name;if(REV[n]&&$(`[data-e=${n}]`,fc).textContent)err(n,REV[n]())});
bc.addEventListener('click',e=>{const mal=Object.keys(REV).filter(n=>!err(n,REV[n]()));if(mal.length){e.preventDefault();const n=mal[0]==='redes'?'tiktok':mal[0],c=fc.elements[n];(c.length&&!c.tagName?c[0]:c).focus();return}bc.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(ficha())}`;$('.crea .en p').textContent='Se abrió WhatsApp con tu ficha. Falta que toques enviar.'});
fc.addEventListener('submit',e=>{e.preventDefault();bc.click()});

/* ---------- Saludo de fiestas: del 20 de diciembre al 6 de enero, una vez por visita ---------- */
const F=$('dialog'),hoy=Date.now(),FIESTAS=['2026-12-20T00:00:00-05:00','2027-01-07T00:00:00-05:00'].map(Date.parse);let visto2=false;try{visto2=!!sessionStorage.getItem('fiestas')}catch{}
if(F.showModal&&hoy>FIESTAS[0]&&hoy<FIESTAS[1]&&!visto2){const abre=()=>{if(document.activeElement===neg||neg.value||scrollY>innerHeight*1.2)return;F.showModal();try{sessionStorage.setItem('fiestas','1')}catch{}};setTimeout(abre,quieto?1500:5200)}
$('.x',F).onclick=()=>F.close();F.onclick=e=>{if(e.target===F)F.close()};
document.addEventListener('contextmenu',e=>{if(e.target.closest('.fila,.noche,.tira,.obra'))e.preventDefault()});
}
