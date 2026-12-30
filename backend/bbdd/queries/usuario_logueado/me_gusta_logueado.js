import conexion from '../../conexion.js';

/*Comprobar que el inmueble existe */
async function comprobarInmueble(id_inmueble) {
  const sql = 'SELECT id_inmueble FROM inmueble WHERE id_inmueble = ?;'

  const [datos] = await conexion.query(sql, [id_inmueble]);

  return datos[0] || null;
}


/* Comprobar usuario no repitio me gusta al inmueble */
async function comprobarMeGusta(id_usuario, id_inmueble) {
  const sql = 'SELECT id_megusta FROM me_gusta WHERE id_usuario = ? AND id_inmueble = ?;';

  const [datos] = await conexion.query(sql, [id_usuario, id_inmueble]);

  return datos[0] || null;
}


/*  INSERT / Añadir a me gusta un inmueble */
async function crearMeGusta(id_usuario, id_inmueble) {
  const sql = 'INSERT INTO me_gusta (id_usuario, id_inmueble) VALUES (?,?);';

  const [datos] = await conexion.query(sql,[id_usuario, id_inmueble]);

  return datos;
}


/* Eliminar un inmueble de me gusta */
async function eliminarMeGusta(id_usuario, id_inmueble) {
  const sql = 'DELETE FROM me_gusta WHERE id_usuario = ? AND id_inmueble = ?;';

  const [datos] = await conexion.query(sql, [id_usuario, id_inmueble]);

  return datos;
}


/*Mostrar me gustas del usuario */
async function consultarMeGusta(id_usuario) {
  const sql = 'SELECT id_megusta, fecha_megusta, id_inmueble FROM me_gusta WHERE id_usuario = ? ORDER BY fecha_megusta DESC;';

  const [datos] = await conexion.query(sql, [id_usuario]);

  return datos;
}


/*  INSERT / Añadir a me gusta un usuario*/



/* Mostrar los me gusta del usuario especifico */


export default {
  comprobarInmueble,
  comprobarMeGusta,
  crearMeGusta,
  eliminarMeGusta,
  consultarMeGusta
}