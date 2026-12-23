// Texto de la política de privacidad. La fecha sale de fuente/legal.json.
const ANPD = 'https://www.gob.pe/anpd';

export function politica({ legal, correo, whatsapp }) {
  const mail = `<a href="mailto:${correo}?subject=Datos%20personales">${correo}</a>`;
  const fecha = new Date(legal.actualizada + 'T12:00:00Z').toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const s = [
    ['responsable', 'Quién responde por tus datos', `<p>Vocera, agencia de marketing en Perú, responde por el uso de tus datos. En esta página, «nosotros» es Vocera.</p>
<p>Para cualquier pedido sobre tus datos, escribe a ${mail}. También atendemos en el WhatsApp ${whatsapp}.</p>
<p>Esta política cubre vocera.lat y sus subdominios, nuestros formularios en Meta y TikTok, nuestras redes, el correo, WhatsApp y las reuniones comerciales. No reemplaza el contrato ni la propuesta de cada servicio.</p>`],
    ['datos', 'Qué datos recibimos', `<ul>
<li><strong>Consultas:</strong> empresa, correo y, si los agregas, WhatsApp, horario de reunión, objetivo, web o redes y mensaje.</li>
<li><strong>Reserva de reunión:</strong> nombre, WhatsApp, correo, negocio, rubro, día y hora. Google Calendar te envía la invitación. También contamos cuántas veces se abre esa página, se elige una hora o se toca uno de nuestros enlaces cortos, y desde qué red social, sin guardar datos de quien lo hace.</li>
<li><strong>Formularios de anuncios en Meta y TikTok:</strong> los datos que ves y confirmas antes de enviar, como nombre, teléfono, correo, empresa, cargo o servicio que te interesa.</li>
<li><strong>Conversaciones y reuniones:</strong> lo que nos cuentas por WhatsApp, correo, redes o llamada, y nuestras notas para darte seguimiento.</li>
<li><strong>Clientes:</strong> datos de contacto, de facturación y los necesarios para hacer el trabajo.</li>
<li id="postulantes"><strong>Postulaciones:</strong> nombre, WhatsApp, ciudad, experiencia, respuestas del formulario y canal por el que llegaste.</li>
<li><strong>Arma tu pedido:</strong> las opciones que marcas y el canal por el que llegaste, sin tu nombre ni tu teléfono.</li>
<li><strong>Datos técnicos:</strong> los servidores que alojan la web reciben tu dirección IP y los datos de tu navegador para mostrarla y protegerla. Si aceptas la medición, Meta recibe además los que explicamos en <a href="#medicion">Medición y cookies</a>.</li></ul>
<p>Los campos marcados como opcionales puedes dejarlos vacíos. Sin los demás no podemos responderte o evaluar tu postulación. No nos envíes datos sensibles, como información de salud, ni contraseñas.</p>`],
    ['fuentes', 'Si te contactamos primero', `<p>A veces buscamos empresas en fuentes abiertas al público, como Google Maps, su página web o sus redes, y usamos el contacto comercial que publican. Si te escribimos o llamamos, puedes preguntarnos de dónde salió tu dato. Si nos dices que no, dejamos de contactarte.</p>`],
    ['finalidades', 'Para qué los usamos', `<p><strong>Necesario para atenderte:</strong></p><ul>
<li>Responder consultas, coordinar reuniones, cotizar y presentar propuestas.</li>
<li>Dar seguimiento a lo que nos pediste.</li>
<li>Prestar el servicio contratado, facturar, cobrar y dar soporte.</li>
<li>Evaluar postulaciones y contactar a quien postula.</li>
<li>Proteger la web contra abusos y fraudes, y cumplir obligaciones legales.</li></ul>
<p><strong>Opcional, solo si lo autorizas aparte:</strong></p><ul>
<li>Enviarte novedades y promociones por WhatsApp o correo.</li>
<li>Medir qué anuncios y páginas generan consultas.</li></ul>
<p>Decir que no a lo opcional no afecta la atención de tu consulta. Usamos lo que marcan las empresas en «Arma tu pedido», sin identificarlas, para mejorar nuestros servicios. No vendemos tus datos. Si queremos usarlos para algo distinto, te pediremos permiso antes.</p>`],
    ['consentimiento', 'Cómo das y retiras tu permiso', `<p>Nos autorizas al marcar la casilla de cada formulario. En esta web guardamos la fecha, la versión de esta política y si aceptaste promociones. En los formularios de anuncios, el registro sale de Meta o TikTok. Leer esta página no equivale a aceptar publicidad: esa casilla es aparte, opcional y nunca viene marcada.</p>
<p>Puedes retirar tu permiso cuando quieras, gratis y sin explicar por qué: escribe a ${mail} o responde BAJA al mensaje que recibiste. Dejaremos de enviarte promociones desde que recibamos tu pedido.</p>`],
    ['terceros', 'Quién más los recibe', `<p>Acceden a tus datos las personas del equipo que los necesitan y, según el caso, colaboradores comerciales independientes que trabajan para Vocera. También usamos estos proveedores:</p><ul>
<li><strong>Namecheap:</strong> base de datos de formularios, sistema de clientes y reenvío de correo.</li>
<li><strong>GitHub:</strong> alojamiento de esta web.</li>
<li><strong>Google:</strong> correo, calendario y hojas de cálculo. Una recibe los datos de los formularios y mensajes de anuncios en TikTok para pasarlos a nuestro sistema de clientes. Otra es de respaldo y recibe la consulta de esta web solo si nuestra base no responde.</li>
<li><strong>Meta:</strong> WhatsApp, Facebook, Instagram, formularios de anuncios y, si lo aceptas, medición.</li>
<li><strong>TikTok:</strong> formularios de anuncios y mensajes en esa red.</li>
<li><strong>Anthropic (Claude):</strong> apoyo de inteligencia artificial, como explicamos <a href="#ia">más abajo</a>.</li></ul>
<p>Meta y TikTok también usan los datos según sus propias políticas. Podemos entregar información a una autoridad cuando la ley lo ordene.</p>
<p><strong>Fuera del Perú.</strong> Estos proveedores guardan o procesan datos en Estados Unidos y en otros países donde operan. Al autorizar el uso de tus datos en nuestros formularios, autorizas también ese envío, solo para los fines de esta política.</p>`],
    ['ia', 'Inteligencia artificial y puntajes', `<p>Usamos inteligencia artificial para tareas de apoyo, como ordenar información comercial, preparar propuestas y redactar borradores. Procuramos no incluir datos personales que la tarea no necesite. Una persona revisa el resultado.</p>
<p><strong>Si postulas a un puesto,</strong> hay dos pasos automáticos. El formulario se cierra, sin guardar nada, si no cumples un requisito indicado en el aviso, como la experiencia mínima o aceptar el tipo de pago. Después, un puntaje calculado con tus respuestas ordena las postulaciones. El puntaje no decide: una persona revisa y elige a quién contactar. Puedes pedirnos que revisemos tu caso.</p>`],
    ['medicion', 'Medición y cookies', `<p>Esta web guarda en tu navegador dos datos propios: tu respuesta sobre la medición y, hasta que cierres la pestaña, el canal por el que llegaste.</p>
<p>Solo si aceptas, cargamos el píxel de Meta. Usa cookies e identificadores para registrar las páginas que visitas y si enviaste un formulario o abriste WhatsApp, y Meta puede relacionarlo con tu cuenta. Lo configuramos para que no recoja el nombre, correo ni teléfono que escribes en los formularios. Si dices que no, no se carga. Hoy no usamos Google Analytics, etiquetas de Google Ads ni el píxel de TikTok. Si los activamos, actualizaremos esta página y te pediremos permiso antes.</p>
<p><button type="button" class="enlace-btn" data-medicion>Cambiar mi decisión</button></p>`],
    ['plazos', 'Cuánto tiempo los guardamos', `<ul>
<li><strong>Consultas, formularios de anuncios y postulaciones:</strong> hasta 12 meses desde el último contacto, salvo que empecemos a trabajar contigo.</li>
<li><strong>Clientes:</strong> mientras dure el servicio y, después, los plazos que exigen las normas tributarias y los necesarios para atender reclamos.</li>
<li><strong>Promociones:</strong> hasta que retires tu permiso. Conservamos solo lo mínimo para no volver a escribirte.</li>
<li><strong>Copias de seguridad de la base de formularios:</strong> 14 días.</li></ul>
<p>Al vencer el plazo los eliminamos o los dejamos sin forma de identificarte. Si una ley obliga a conservarlos, los bloqueamos y no les damos otro uso.</p>`],
    ['seguridad', 'Cómo los protegemos', `<p>La web y los formularios viajan cifrados (HTTPS). La base de datos está fuera de la parte pública, con acceso por usuario y contraseña para el equipo autorizado, límite de intentos y copias diarias. Ningún sistema es infalible. Si un incidente afecta tus datos, avisaremos a ti y a la autoridad en los casos y plazos que fija la ley.</p>`],
    ['derechos', 'Tus derechos', `<p>Escribe a ${mail} con tu nombre, qué pides, un medio para responderte y copia de tu documento de identidad, que usaremos solo para comprobar que eres tú. Es gratis. Si actúas por otra persona, adjunta el documento que lo acredita. Respondemos en estos plazos, en días hábiles desde el día siguiente a tu pedido:</p><ul>
<li><strong>Información</strong> sobre cómo usamos tus datos: 8 días.</li>
<li><strong>Acceso</strong> a los datos que tenemos de ti: 20 días.</li>
<li><strong>Rectificación</strong> de datos inexactos o incompletos: 10 días.</li>
<li><strong>Cancelación</strong>, es decir, su eliminación: 10 días.</li>
<li><strong>Oposición</strong> a un uso concreto: 10 días.</li>
<li><strong>Revocación</strong> de tu permiso: máximo 10 días. En promociones, el efecto es inmediato.</li></ul>
<p>También puedes pedir la portabilidad de tus datos cuando corresponda. Si tu pedido está incompleto, te diremos qué falta. Salvo el de información, los plazos pueden ampliarse una vez, por igual tiempo, si hay motivo y te lo avisamos antes de que venzan.</p>
<p>Si no respondemos o no quedas conforme, puedes reclamar ante la <a href="${ANPD}" target="_blank" rel="noopener">Autoridad Nacional de Protección de Datos Personales</a>, del Ministerio de Justicia y Derechos Humanos.</p>`],
    ['menores', 'Menores de edad', `<p>Nuestros servicios, anuncios y puestos están dirigidos a mayores de 18 años. No buscamos datos de menores. Si descubrimos que recibimos alguno sin la autorización que exige la ley, lo eliminamos. Si crees que ocurrió, avísanos.</p>`],
    ['clientes', 'Datos que manejamos para clientes', `<p>Cuando hacemos una web, una campaña o una automatización para otra empresa, ella decide para qué se usan los datos de su público y nosotros seguimos sus instrucciones. En ese caso, consulta la política de esa empresa. Si nos escribes a nosotros, le trasladaremos tu pedido.</p>`],
    ['cambios', 'Cambios en esta política', `<p>La fecha del inicio indica la última actualización. Si el cambio es importante, lo avisaremos en esta web y por los medios de contacto que tengamos. Si implica un uso nuevo que necesita tu permiso, te lo pediremos otra vez.</p>
<p>Esta política se rige por la Ley N.º 29733, Ley de Protección de Datos Personales, y su reglamento, aprobado por el Decreto Supremo N.º 016-2024-JUS.</p>`]
  ];
  return `<section class="legal" data-tema="papel"><h1>Política de privacidad</h1><p>Última actualización: <time datetime="${legal.actualizada}">${fecha}</time>.</p>
<p class="legal__breve">Usamos tus datos para responderte y trabajar contigo. No los vendemos. La publicidad y la medición son opcionales, y puedes pedir que eliminemos tus datos en ${mail}.</p>
<nav class="legal__indice" aria-label="Contenido de la política"><ol>${s.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>
${s.map(([id, t, c]) => `<h2 id="${id}">${t}</h2>${c}`).join('\n')}</section>`;
}
