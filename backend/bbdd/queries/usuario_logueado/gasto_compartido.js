import conexion from '../../conexion.js';

//Comprobar contrato activo
async function comprobarContratoActivo(id_inmueble, id_inquilino) {
  const sql = `SELECT id_contrato FROM contrato_alquiler WHERE id_inmueble = ? AND id_inquilino = ? AND estado_contrato = 'activo' LIMIT 1;`;

  const [datos] = await conexion.query(sql, [id_inmueble, id_inquilino]);
  
  return datos[0] || null;
}

//
async function insertarGastoCompartido(id_inmueble, concepto, importe_total, fecha_emision) {
  const sql = `INSERT INTO gasto_compartido (id_inmueble, concepto, importe_total, fecha_emision, estado_pago) VALUES (?, ?, ?, ?, 'pendiente');`;

  const [datos] = await conexion.query(sql, [id_inmueble, concepto, importe_total, fecha_emision]);

  return datos.insertId;
}

async function insertarGastosUsuario(id_gasto_compartido, cuotas) {
  const sql = `INSERT INTO gasto_usuario (id_usuario, id_gasto_compartido, importe, estado_pago) VALUES ?;`;

  const filas = cuotas.map(cuota => [cuota.id_usuario, id_gasto_compartido, cuota.importe, 'pendiente']);

  const [datos] = await conexion.query(sql, [filas]);

  return datos;
}
//

// Modificar gasto compartido (solo si está pendiente)
async function modificarGasto(id_gasto_compartido, concepto, importe_total, fecha_emision) {
  const sql = `UPDATE gasto_compartido SET concepto = ?, importe_total = ?, fecha_emision = ? WHERE id_gasto_compartido = ? AND estado_pago = 'pendiente';`;
  
  const [datos] = await conexion.query(sql, [concepto, importe_total, fecha_emision, id_gasto_compartido]);
  
  return datos;
}

//Eliminar gasto compartido
async function eliminarGasto(id_gasto_compartido) {
  const sql = `DELETE FROM gasto_compartido WHERE id_gasto_compartido = ?;`;
  const [datos] = await conexion.query(sql, [id_gasto_compartido]);

  return datos;
}

// Consultar gastos
async function consultarGastos(id_inmueble, estado_pago = null, fecha_desde = null, fecha_hasta = null) {
  const sql = `SELECT gc.*, gu.id_gasto_usuario, gu.id_usuario, gu.importe, gu.estado_pago AS estado_cuota FROM gasto_compartido gc LEFT JOIN gasto_usuario gu ON gu.id_gasto_compartido = gc.id_gasto_compartido WHERE gc.id_inmueble = ? AND (? IS NULL OR gc.estado_pago = ?) AND (? IS NULL OR gc.fecha_emision >= ?) AND (? IS NULL OR gc.fecha_emision <= ?)`;
  
  const params = [id_inmueble, estado_pago, estado_pago, fecha_desde, fecha_desde, fecha_hasta, fecha_hasta];
  
  const [datos] = await conexion.query(sql, params);

  return datos;
}

// Pagar cuota de usuario 
async function marcarCuotaPagada(id_gasto_usuario, id_usuario) {
  const sql = `UPDATE gasto_usuario SET estado_pago = 'pagado' WHERE id_gasto_usuario = ? AND id_usuario = ? AND estado_pago = 'pendiente';`;
  
  const [datos] = await conexion.query(sql, [id_gasto_usuario, id_usuario]);

  return datos;
}

// Devuelve el id del gasto compartido al que pertenece la cuota
async function obtenerIdGastoCompartido(id_gasto_usuario) {
  const sql = `SELECT id_gasto_compartido FROM gasto_usuario WHERE id_gasto_usuario = ?;`;
  
  const [filas] = await conexion.query(sql, [id_gasto_usuario]);
  
  return filas[0]?.id_gasto_compartido ?? null;
}

// Cuenta cuántas cuotas siguen pendientes en un gasto compartido
async function contarCuotasPendientes(id_gasto_compartido) {
  const sql = `SELECT COUNT(*) AS pendientes FROM gasto_usuario WHERE id_gasto_compartido = ? AND estado_pago = 'pendiente';`;
  
  const [filas] = await conexion.query(sql, [id_gasto_compartido]);
  
  return filas[0].pendientes;
}

async function marcarGastoPagado(id_gasto_compartido) {
  const sql = `UPDATE gasto_compartido SET estado_pago = 'pagado' WHERE id_gasto_compartido = ?;`;
  
  const [datos] = await cn.query(sql, [id_gasto_compartido]);
  
  return datos;
}

export default {
  comprobarContratoActivo,
  insertarGastosUsuario,
  insertarGastoCompartido,
  modificarGasto,
  eliminarGasto,
  consultarGastos,
  marcarCuotaPagada,
  obtenerIdGastoCompartido,
  contarCuotasPendientes,
  marcarGastoPagado
};