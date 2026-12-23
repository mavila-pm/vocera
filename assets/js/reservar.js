// Reserva de Vocera: el prospecto elige día y hora y deja sus datos. Las horas y la reunión son las de Web.eo.
{
const $=i=>document.getElementById(i),pad=n=>String(n).padStart(2,'0'),API=document.documentElement.dataset.api||'',Q=new URLSearchParams(location.search);
const DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],MES=['ene','feb','mar','abr','may','jun','jul','ago','set','oct','nov','dic'],MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','setiembre','octubre','noviembre','diciembre'];
const CAMPOS=['nombre','tel','correo','negocio','rubro','otro','permiso'];
/* Lo orgánico no cuenta como pauta: si no, el costo por lead saldría más bajo de lo real. */
const FUENTE=Q.get('utm_medium')==='organico'?'':Q.get('utm_source')||(Q.has('ttclid')?'tiktok':Q.has('fbclid')?'meta':''),ORIGEN=Q.get('utm_content')||'',VL=Q.get('vl')||'';
let e={paso:1,dia:'',min:null,movida:false,k:Q.get('k')||''},D=null;

/* ---------- Conexión con Web.eo ---------- */
async function pedir(ruta,datos){
 let r;const c=new AbortController(),t=setTimeout(()=>c.abort(),30000);
 try{r=await fetch(API+'/api/reserva'+ruta,{signal:c.signal,credentials:'omit',...(datos&&{method:'POST',headers:{'content-type':'application/json','x-webeo':'1'},body:JSON.stringify(datos)})})}catch{throw{red:true}}finally{clearTimeout(t)}
 const j=await r.json().catch(()=>({}));if(!r.ok)throw{estado:r.status,mensaje:j.error||'No se pudo completar. Vuelve a intentarlo.'};return j;
}
/* Cuenta aperturas y horas elegidas. No envía ningún dato de la persona. */
const contar=tipo=>{try{if(sessionStorage.getItem('v-'+tipo))return;sessionStorage.setItem('v-'+tipo,1)}catch{}fetch(API+'/api/reserva/visita',{method:'POST',keepalive:true,credentials:'omit',headers:{'content-type':'application/json','x-webeo':'1'},body:JSON.stringify({tipo,fuente:FUENTE,origen:ORIGEN})}).catch(()=>{})};
const traer=async()=>{D={...D,...await pedir(e.k?'?k='+encodeURIComponent(e.k):'')}};
const wa=t=>`https://wa.me/${D?.whatsapp||'51972315091'}?text=${encodeURIComponent(t)}`;

const ahora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Lima',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return`${p.year}-${p.month}-${p.day}`};
const fecha=f=>new Date(f+'T12:00:00Z'),aMin=h=>+h.slice(0,2)*60+ +h.slice(3),aHora=m=>`${pad(Math.floor(m/60))}:${pad(m%60)}`;
const dias=()=>D.dias.map(d=>d.fecha),libres=f=>(D.dias.find(d=>d.fecha===f)?.horas||[]).map(aMin);
const h12=m=>`${Math.floor(m/60)%12||12}:${pad(m%60)}`,ap=m=>m<720?'a. m.':'p. m.';
const largo=f=>{const d=fecha(f);return`${DIAS[d.getUTCDay()]} ${d.getUTCDate()} de ${MESL[d.getUTCMonth()]}`};
const nombreDia=f=>f===ahora()?'Hoy':DIAS[fecha(f).getUTCDay()];

const TRAMOS=[['Mañana',0,720],['Tarde',720,1080],['Noche',1080,1440]];
const boton=(t,on,clic)=>{const b=document.createElement('button');b.type='button';b.append(...[].concat(t));b.setAttribute('aria-pressed',on);b.onclick=clic;return b};
function pintarHoras(anima){
 const L=dias();if(!L.includes(e.dia)){e.dia=L[0];e.tramo=null}
 $('dias').style.setProperty('--n',L.length);$('dias').style.setProperty('--i',L.indexOf(e.dia));
 $('dias').replaceChildren(...L.map((f,i)=>{const s=document.createElement('span'),n=document.createElement('b'),d=fecha(f);s.textContent=nombreDia(f);n.textContent=`${d.getUTCDate()} ${MES[d.getUTCMonth()]}`;return boton([s,n],f===e.dia,()=>{e.dia=f;pintarHoras(true);$('dias').children[i].focus({preventScroll:true});guardar()})}));
 const H=libres(e.dia),T=TRAMOS.filter(([,a,z])=>H.some(m=>m>=a&&m<z));
 if(!T.some(t=>t[0]===e.tramo))e.tramo=T[0][0];const k=T.findIndex(t=>t[0]===e.tramo),[,a,z]=T[k];
 $('tramos').style.setProperty('--n',T.length);$('tramos').style.setProperty('--i',k);
 $('tramos').replaceChildren(...T.map(([t],i)=>boton(t,i===k,()=>{e.tramo=t;pintarHoras(true);$('tramos').children[i].focus({preventScroll:true});guardar()})));
 const g=$('horas');if(anima){g.style.animation='none';g.offsetWidth;g.style.animation=''}
 g.replaceChildren(...H.filter(m=>m>=a&&m<z).map(m=>{const b=boton(h12(m),m===e.min,()=>{if(enviando)return;e.min=m;$('aviso').hidden=true;b.dataset.vuela=1;contar('inicio');e.movida?mover(b):ir(2)});b.setAttribute('aria-label',`${h12(m)} ${ap(m)}, ${largo(e.dia)}`);return b}));
}
/* La hora elegida viaja del botón al bloque azul (y de vuelta): muestra que esa cita ya es la suya. */
const quieto=matchMedia('(prefers-reduced-motion:reduce)');let previo=1;
function mostrar(){
 const va=e.paso>=previo?1:-1,antes=previo===1?document.querySelector('[data-vuela]'):previo>1&&e.paso===1?$('citaHora'):null;
 const cambio=()=>{if(antes)antes.style.viewTransitionName='';ver(true);const d=e.paso===1?$('horas').querySelector('[aria-pressed=true]'):$('citaHora');if(d&&antes){d.style.viewTransitionName='hora';return d}};
 previo=e.paso;if(!document.startViewTransition||quieto.matches||document.hidden){const d=cambio();if(d)d.style.viewTransitionName='';return}
 document.documentElement.style.setProperty('--va',va);if(antes)antes.style.viewTransitionName='hora';let d;
 const t=document.startViewTransition(()=>{d=cambio()});t.ready.catch(()=>{});t.finished.finally(()=>{if(d)d.style.viewTransitionName=''});
}
/* Quien llega con su enlace ya dejó sus datos: solo se le pide el correo si falta. */
const conocido=()=>!!e.k,pide=i=>i==='correo'?!(conocido()&&D.conCorreo):!conocido()&&(i!=='otro'||$('rubro').value==='Otro');
const quien=()=>($('nombre').value.trim()||D.contacto||'').split(/\s+/)[0];
function ver(foco){
 $('p0').hidden=true;for(const n of[1,2,3])$('p'+n).hidden=n!==e.paso;
 const c=e.paso>1;$('promesa').hidden=c;$('cita').hidden=!c;$('cambiar').hidden=e.paso!==2;$('sello').toggleAttribute('hidden',e.paso!==3);document.querySelector('.lado').classList.toggle('hecho',e.paso===3);
 if(c){$('rotulo').textContent=rotulo();$('citaDia').textContent=largo(e.dia);const s=document.createElement('small');s.textContent=ap(e.min);$('citaHora').replaceChildren(h12(e.min),s)}
 for(const x of document.querySelectorAll('[data-nuevo]'))x.hidden=conocido();$('c-correo').hidden=!pide('correo');$('c-otro').hidden=!pide('otro');
 $('t2').textContent=conocido()?`${quien()?quien()+', c':'C'}onfirma tu reunión`:'¿Con quién nos reunimos?';
 const mv=e.paso===1&&e.movida;$('t1').textContent=mv?'Elige la nueva hora':conocido()&&quien()?`${quien()}, elige el día y la hora`:'Elige el día y la hora';$('conservar').hidden=!mv;
 if(mv){const[f,m]=e.antes;$('conservar').textContent=`Mantener ${DIAS[fecha(f).getUTCDay()].toLowerCase()} ${fecha(f).getUTCDate()}, ${h12(m)} ${ap(m)}`}
 if(e.paso===1)pintarHoras();
 if(e.paso===3){const n=quien(),neg=e.negocio||$('negocio').value.trim();$('t3').textContent=`Listo${n?', '+n:''}. ${e.cambio?'Cambiamos tu reunión.':'Tu hora está reservada.'}`;$('resumen').textContent=`${e.atiende?`Te atenderá ${e.atiende}`:'Nos vemos'} por Google Meet para hablar de ${neg}.`;$('alTel').textContent=$('tel').value.trim()?' al '+$('tel').value.trim():'';$('alCorreo').textContent=$('correo').value.trim()?' a '+$('correo').value.trim():'';$('moverla').hidden=!e.k;$('porWa').hidden=!!e.k;$('porWa').href=wa(`Hola, Vocera. Necesito cambiar mi reunión del ${largo(e.dia).toLowerCase()} a las ${h12(e.min)} ${ap(e.min)}, de ${neg}.`)}
 if(foco){scrollTo(0,0);$('t'+e.paso).focus({preventScroll:true})}
}
const rotulo=()=>`Agendar ${DIAS[fecha(e.dia).getUTCDay()].toLowerCase()} ${fecha(e.dia).getUTCDate()}, ${h12(e.min)} ${ap(e.min)}`;
const HASH={1:'',2:'datos',3:'listo'};
function ir(n){e.paso=n;mostrar();guardar();if(location.hash.slice(1)!==HASH[n])location.hash=HASH[n]}
addEventListener('hashchange',()=>{if(!D)return;const h=location.hash.slice(1),n=h==='datos'?2:h==='listo'?3:1;if(n===e.paso)return;if(e.paso===3&&!e.movida){location.hash='listo';return}if(!D.dias.length)return;e.paso=n===1||e.min===null?1:e.paso===1&&n===3?(e.movida?1:2):n;mostrar();guardar()});
$('cambiar').onclick=()=>ir(1);
$('moverla').onclick=async()=>{const b=$('moverla');b.disabled=true;try{await traer()}catch{}b.disabled=false;if(!D.dias.length)return vacio();e.movida=true;e.antes=[e.dia,e.min];ir(1)};
$('conservar').onclick=()=>{[e.dia,e.min]=e.antes;e.movida=false;e.cambio=false;ir(3)};

const tel=()=>{let t=$('tel').value.replace(/\D/g,'');if(t.length===11&&t.startsWith('51'))t=t.slice(2);return t};
const DOM={'gmial.com':'gmail.com','gmai.com':'gmail.com','gmail.co':'gmail.com','gmail.con':'gmail.com','gamil.com':'gmail.com','hotmial.com':'hotmail.com','hotmail.con':'hotmail.com','hotmai.com':'hotmail.com','outlok.com':'outlook.com','outlook.con':'outlook.com','yaho.com':'yahoo.com'};
const REGLA={
 nombre:()=>$('nombre').value.trim().length>1?'':'Escribe tu nombre.',
 tel:()=>/^9\d{8}$/.test(tel())?'':'Escribe los 9 dígitos de tu celular. Empieza con 9.',
 correo:()=>/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i.test($('correo').value.trim())?'':'Escribe tu correo completo, como nombre@empresa.com.',
 negocio:()=>$('negocio').value.trim()?'':'Escribe el nombre de tu negocio.',
 rubro:()=>$('rubro').value?'':'Elige tu rubro.',
 otro:()=>$('rubro').value!=='Otro'||$('otro').value.trim().length>1?'':'Escribe tu rubro, por ejemplo: veterinaria.',
 permiso:()=>$('permiso').checked?'':'Marca la autorización para poder agendar.'};
const bien=i=>{if(i!=='permiso')$(i).parentNode.classList.toggle('bien',!REGLA[i]())};
const revisa=i=>{const m=REGLA[i]();bien(i);$('e-'+i).textContent=m;$(i).setAttribute('aria-invalid',!!m);return!m};
for(const i of CAMPOS){$(i).addEventListener('input',()=>{bien(i);if($('e-'+i).textContent)revisa(i);guardar()});if(i!=='permiso')$(i).addEventListener('blur',()=>{if($(i).value)revisa(i)})}
$('rubro').addEventListener('change',()=>{$('c-otro').hidden=!pide('otro');if(!$('c-otro').hidden)$('otro').focus()});
$('tel').addEventListener('blur',()=>{const t=tel();if(/^9\d{8}$/.test(t))$('tel').value=t.replace(/(\d{3})(?=\d)/g,'$1 ')});
$('correo').addEventListener('input',()=>$('sugiere').hidden=true);
$('correo').addEventListener('blur',()=>{const[a,d]=$('correo').value.trim().toLowerCase().split('@'),b=DOM[d];$('sugiere').hidden=!b;if(b){$('sugiere').textContent=`¿Quisiste escribir ${a}@${b}?`;$('sugiere').onclick=()=>{$('correo').value=`${a}@${b}`;$('sugiere').hidden=true;revisa('correo');guardar()}}});

let enviando=false;
async function choque(){e.min=null;try{await traer()}catch{}if(!D.dias.length)return vacio();ir(1);$('aviso').textContent='Esa hora se acaba de ocupar. Elige otra: no tendrás que escribir tus datos otra vez.';$('aviso').hidden=false}
const RED='No pudimos guardar la reunión. Revisa tu conexión y vuelve a intentarlo: tus datos siguen aquí.';
async function enviar(){
 const r=await pedir('',{fecha:e.dia,hora:aHora(e.min),...(e.k&&{k:e.k}),...(pide('correo')&&!e.movida&&{correo:$('correo').value.trim()}),...(!e.k&&{nombre:$('nombre').value.trim(),telefono:tel(),negocio:$('negocio').value.trim(),rubro:$('rubro').value==='Otro'?$('otro').value.trim():$('rubro').value,acepto:$('permiso').checked,fuente:FUENTE,origen:ORIGEN,vl:VL})});
 e.atiende=r.atiende||'';e.negocio=r.negocio;if(r.clave)e.k=r.clave;D.conCorreo=true;
}
const ocupada=x=>x.estado===409&&!/ya tiene/i.test(x.mensaje);
async function mover(b){
 enviando=true;b.setAttribute('aria-busy','true');try{await enviar();e.cambio=true;e.movida=false;enviando=false;ir(3)}catch(x){enviando=false;if(ocupada(x))return choque();delete b.dataset.vuela;e.min=null;pintarHoras();$('aviso').textContent=x.red?'No pudimos cambiar la hora. Revisa tu conexión y vuelve a tocarla: tu reunión sigue como estaba.':x.mensaje;$('aviso').hidden=false}
}
$('f').onsubmit=async ev=>{ev.preventDefault();if(enviando)return;$('e-envio').textContent='';
 const mal=CAMPOS.filter(i=>pide(i)&&!revisa(i));if(mal.length){$(mal[0]).focus();return}
 enviando=true;const b=$('agendar');b.setAttribute('aria-disabled','true');$('rotulo').textContent='Agendando…';let error;
 try{await enviar()}catch(x){error=x}
 enviando=false;b.removeAttribute('aria-disabled');$('rotulo').textContent=rotulo();
 if(!error){e.cambio=false;return ir(3)}if(ocupada(error))return choque();$('e-envio').textContent=error.red?RED:error.mensaje;$('e-envio').scrollIntoView({block:'center'})};

/* Los datos escritos se recuerdan solo en esta pestaña, por si la persona recarga o vuelve atrás. */
const LLAVE='vocera-reserva';
function guardar(){try{sessionStorage.setItem(LLAVE,JSON.stringify({e,q:Q.get('k')||'',v:CAMPOS.map(i=>i==='permiso'?$(i).checked:$(i).value)}))}catch{}}
function recordar(){try{const d=JSON.parse(sessionStorage.getItem(LLAVE));if(!d||d.q!==(Q.get('k')||''))return;e={...e,...d.e};CAMPOS.forEach((i,k)=>i==='permiso'?$(i).checked=d.v[k]:$(i).value=d.v[k]);CAMPOS.forEach(bien)}catch{}}
function vacio(t='No quedan horas libres en los próximos días.',otra){
 for(const n of[1,2,3])$('p'+n).hidden=true;$('p0').hidden=false;const p=document.createElement('p'),a=document.createElement('a');p.textContent=t;a.className='otra';a.textContent='Coordinar por WhatsApp';a.target='_blank';a.rel='noopener';a.href=wa('Hola, Vocera. Quiero agendar una reunión para ver cómo sería la web de mi negocio.');
 $('carga').replaceChildren(p,...(otra?[boton('Volver a intentar',false,iniciar)]:[]),a);if(otra){const b=$('carga').querySelector('button');b.className='otra';b.removeAttribute('aria-pressed')}
}
async function iniciar(){
 try{await traer()}catch(x){return vacio(x.red?'No pudimos cargar las horas. Revisa tu conexión.':x.mensaje||'No pudimos cargar las horas.',!!x.red||x.estado>=500)}
 if(D.cita){Object.assign(e,{paso:3,dia:D.cita.fecha,min:aMin(D.cita.hora),atiende:D.cita.atiende,negocio:D.negocio,movida:false})}
 else{if(e.paso===3){e.paso=1;e.min=null}if(!D.dias.length)return vacio();if(e.min!==null&&!libres(e.dia).includes(e.min)){e.min=null;e.paso=1}e.movida=false}
 previo=e.paso;history.replaceState(null,'',location.pathname+location.search+(e.paso>1?'#'+HASH[e.paso]:''));ver(false);
}
recordar();contar('visita');iniciar();
setInterval(async()=>{if(!D||e.paso!==1||enviando||document.hidden||$('p1').hidden||$('p1').contains(document.activeElement)&&document.activeElement!==$('t1'))return;try{await traer()}catch{return}if(e.paso===1&&!enviando)D.dias.length?pintarHoras():vacio()},60000);
}
