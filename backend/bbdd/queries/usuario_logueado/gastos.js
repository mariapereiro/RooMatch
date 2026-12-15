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

  return datos;
}

async function insertarGastosUsuario(id_gasto_compartido, importe, id_usuario) {
  const sql = `INSERT INTO gasto_usuario ( id_gasto_compartido, id_usuario, importe, estado_pago) VALUES (?,?,?,'pendiente');`;

  const [datos] = await conexion.query(sql, [id_gasto_compartido, id_usuario, importe])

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

//Mostrar pago que corresponde a cada usuario (separado)
async function mostrarReparto(id_inmueble) {
  const sql = `SELECT gc.id_gasto_compartido, gc.concepto, gu.id_gasto_usuario, gu.id_usuario, gu.importe, gu.estado_pago AS estado_cuota
    FROM gasto_compartido gc
    JOIN gasto_usuario gu ON gu.id_gasto_compartido = gc.id_gasto_compartido
    WHERE gc.id_inmueble = ?`;

    const [datos] = await conexion.query(sql, [id_inmueble]);

    return datos;
}

async function marcarGastoPagado(id_gasto_usuario, id_usuario) {
  const sql = `UPDATE gasto_compartido SET estado_pago = 'pagado' WHERE id_gasto_compartido = ? AND id_usuario =?;`;
  
  const [datos] = await cn.query(sql, [id_gasto_usuario, id_usuario]);
  
  return datos;
}

//Muestra gastos del inmueble, usas filtros
async function mostrarGastos(id_inmueble, estado_pago, fecha_desde, fecha_hasta) {
  const sql = `SELECT * FROM gasto_compartido
    WHERE id_inmueble = ?
      AND (? IS NULL OR estado_pago = ?)
      AND (? IS NULL OR fecha_emision >= ?)
      AND (? IS NULL OR fecha_emision <= ?);`;

  const [datos] = await conexion.query(sql, [
    id_inmueble,
    estado_pago, estado_pago,
    fecha_desde, fecha_desde,
    fecha_hasta, fecha_hasta
  ]);

  return datos;
}

export default {
  comprobarContratoActivo,
  insertarGastosUsuario,
  insertarGastoCompartido,
  modificarGasto,
  eliminarGasto,
  mostrarReparto,
  marcarGastoPagado,
  mostrarGastos
};