import conexion from '../../conexion.js';

async function comprobarPertenencia(id_inmueble, id_usuario) {
  const sql = `SELECT COUNT(*) AS pertenece FROM contrato_alquiler WHERE id_inmueble = ? AND id_inquilino = ? AND estado_contrato = 'activo';`;

  const [filas] = await conexion.query(sql, [id_inmueble, id_usuario]);


  // Si el COUNT es mayor que 0, el usuario pertenece al inmueble
  return filas[0].pertenece > 0;
}

async function crearTarea(id_inmueble, id_usuario, nombre_tarea, descripcion, fecha_asignacion, fecha_limite) {
  const sql = `INSERT INTO tarea_hogar (id_inmueble, id_usuario, nombre_tarea, descripcion, fecha_asignacion, fecha_limite, estado) VALUES (?, ?, ?, ?, ?, ?, 'pendiente');`;

  const [datos] = await conexion.query(sql, [id_inmueble, id_usuario, nombre_tarea, descripcion, fecha_asignacion, fecha_limite]);

  return datos;
}

async function consultarTareas(id_inmueble, id_usuario = null, estado = null, fecha_limite = null) {
  const sql = `SELECT * FROM tarea_hogar WHERE id_inmueble = ? AND (? IS NULL OR id_usuario = ?) AND (? IS NULL OR estado = ?) AND (? IS NULL OR fecha_limite <= ?);`;

  const params = [id_inmueble, id_usuario, id_usuario, estado, estado, fecha_limite, fecha_limite];

  const [datos] = await conexion.query(sql, params);

  return datos;
}

async function actualizarTarea(id_tarea, id_inmueble, id_usuario, nombre_tarea, descripcion, fecha_limite, estado) {
  const sql = `UPDATE tarea_hogar SET id_usuario = ?, nombre_tarea = ?, descripcion = ?, fecha_limite = ?, estado = ? WHERE id_tarea = ? AND id_inmueble = ?;`;

  const [datos] = await conexion.query(sql, [id_usuario, nombre_tarea, descripcion, fecha_limite, estado, id_tarea, id_inmueble]);

  return datos;
}

async function eliminarTarea(id_tarea, id_inmueble) {
  const sql = `DELETE FROM tarea_hogar WHERE id_tarea = ? AND id_inmueble = ?;`;

  const [datos] = await conexion.query(sql, [id_tarea, id_inmueble]);

  return datos;
}

export default {
  comprobarPertenencia,
  crearTarea,
  consultarTareas,
  actualizarTarea,
  eliminarTarea
};