# Datos de Vocera
Recibe los formularios de vocera.lat y los muestra en un panel privado. PHP 8.1 o superior y SQLite, sin dependencias. Corre en el hosting (Stellar Plus), en datos.vocera.lat.

- Carpeta pública: `publico/`. La base, las copias diarias (14) y las sesiones están en `~/vocera-privado`, fuera de la web y de este repositorio.
- Primer acceso: abrir `https://datos.vocera.lat/?acceso=CODIGO` con el código de `~/vocera-privado/codigo-inicial.txt`. Vence en 7 días y sirve una vez.
- Puntaje de postulantes: `~/vocera-privado/puntaje.json`.
- Restaurar: copiar un archivo de `~/vocera-privado/respaldos` sobre `~/vocera-privado/vocera.sqlite`.
- Actualizar: cPanel > Git Version Control > Manage > Pull or Deploy > Update from Remote.
