import conexion from '../conexion.js';

// ---------- INCIDENCIA VALORACIÓN ----------

async function crearIncidenciaValoracion(tipo, descripcion, id_usuario, id_valoracion) {
  const sql = `INSERT INTO incidencia_valoracion (tipo, estado, descripcion, id_usuario, id_valoracion) VALUES (?, 'abierta', ?, ?, ?);`;

  const [datos] = await conexion.query(sql, [tipo, descripcion, id_usuario, id_valoracion]);

  return datos.insertId;
}

async function consultarIncidenciasValoracion(rol, id_usuario) {
  const sql = `SELECT * FROM incidencia_valoracion WHERE (? = 'administrador' OR id_usuario = ?);`;

  const [datos] = await conexion.query(sql, [rol, id_usuario]);

  return datos;
}

async function actualizarIncidenciaValoracion(estado, respuesta, id_incidencia_valoracion) {
  const sql = `UPDATE incidencia_valoracion SET estado = ?, respuesta = ?, fecha_resolucion = CURDATE() WHERE id_incidencia_valoracion = ?;`;

  const [datos] = await conexion.query(sql, [estado, respuesta, id_incidencia_valoracion]);

  return datos.affectedRows;
}

async function eliminarIncidenciaValoracion(id_incidencia_valoracion) {
  const sql = `DELETE FROM incidencia_valoracion WHERE id_incidencia_valoracion = ? AND estado = 'resuelta';`;

  const [datos] = await conexion.query(sql, [id_incidencia_valoracion]);

  return datos.affectedRows;
}

// ---------- INCIDENCIAS INMUEBLE ----------

async function crearIncidenciaInmueble(tipo, descripcion, id_usuario, id_anuncio_inmueble) {
  const sql = `INSERT INTO incidencias_inmueble (tipo, estado, descripcion, id_usuario, id_anuncio_inmueble) VALUES (?, 'abierta', ?, ?, ?);`;

  const [datos] = await conexion.query(sql, [tipo, descripcion, id_usuario, id_anuncio_inmueble]);

  return datos.insertId;
}

async function consultarIncidenciasInmueble(rol, id_usuario) {
  const sql = `SELECT * FROM incidencias_inmueble WHERE (? = 'administrador' OR id_usuario = ?);`;

  const [datos] = await conexion.query(sql, [rol, id_usuario]);

  return datos;
}

async function actualizarIncidenciaInmueble(estado, respuesta, id_incidencia_inmueble) {
  const sql = `UPDATE incidencias_inmueble SET estado = ?, respuesta = ?, fecha_resolucion = CURDATE() WHERE id_incidencia_inmueble = ?;`;

  const [datos] = await conexion.query(sql, [estado, respuesta, id_incidencia_inmueble]);

  return datos.affectedRows;
}

async function eliminarIncidenciaInmueble(id_incidencia_inmueble) {
  const sql = `DELETE FROM incidencias_inmueble WHERE id_incidencia_inmueble = ? AND estado = 'resuelta';`;

  const [datos] = await conexion.query(sql, [id_incidencia_inmueble]);

  return datos.affectedRows;
}

export default {
  crearIncidenciaValoracion,
  consultarIncidenciasValoracion,
  actualizarIncidenciaValoracion,
  eliminarIncidenciaValoracion,
  crearIncidenciaInmueble,
  consultarIncidenciasInmueble,
  actualizarIncidenciaInmueble,
  eliminarIncidenciaInmueble
};
/* INSERT una incidencia */


/* Ver estado de incidencia*/


/*Eliminar incidencia*/