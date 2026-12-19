/* Único lugar para cambiar datos de contacto y destinos de los formularios. Nada secreto va aquí: el archivo es público. */
window.VOCERA = {
  whatsapp: '51972315091',
  correo: 'mavila@vocera.lat',
  /* Consultas de marcas: hoja de Google que ya usaba la web anterior. */
  consultas: 'https://script.google.com/macros/s/AKfycbyNjBn4udDbWUTIcDjfD3ThmJVMUTFh1isf4gq8zegulG5Xwqd6g7ij7XYFny9Ns-I6/exec',
  /* Postulaciones: pega aquí la URL /exec del script de postulaciones. Vacío = la postulación se envía por WhatsApp. */
  postulaciones: '',
  pixel: '2554214388386876',
  produccion: /(^|\.)vocera\.lat$/.test(location.hostname)
};
