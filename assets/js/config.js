/* Único lugar para cambiar datos de contacto y destinos de los formularios. Nada secreto va aquí: el archivo es público. */
window.VOCERA = {
  whatsapp: '51972315091',
  correo: 'mavila@vocera.lat',
  /* Base de datos propia (datos.vocera.lat): consultas, postulaciones y pedidos. */
  api: 'https://datos.vocera.lat/api.php',
  /* Reserva: hoja de Google de la web anterior. Solo se usa si la base no responde a una consulta. */
  reserva: 'https://script.google.com/macros/s/AKfycbyNjBn4udDbWUTIcDjfD3ThmJVMUTFh1isf4gq8zegulG5Xwqd6g7ij7XYFny9Ns-I6/exec',
  pixel: '2554214388386876',
  /* Versión de la política que acepta la persona. Igual a «actualizada» en fuente/legal.json. */
  politica: '2026-12-23',
  produccion: /(^|\.)vocera\.lat$/.test(location.hostname)
};
