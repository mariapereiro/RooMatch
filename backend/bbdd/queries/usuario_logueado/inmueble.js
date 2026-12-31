import conexion from '../../conexion.js';

/* Contar inmuebles */
async function contarInmuebles(id_usuario) {

  const sql = 'SELECT COUNT(*) AS total FROM inmueble WHERE id_usuario = ?';

  const [datos] = await conexion.query(sql, [id_usuario]);

  return datos[0].total;
}


/* INSERTAR inmueble*/
async function insertarInmueble(id_usuario, id_localizacion, datos) {

  const sql = 'INSERT INTO inmueble (num_habitaciones, num_banios, tipoInmueble, nombre, planta, superficie, eficiencia_energetica, estado, aire_acondicionado, ascensor, calefaccion, descripcion, id_usuario, id_localizacion) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);';

  const [resultado] = await conexion.query(sql, [datos.num_habitaciones, datos.num_banios, datos.tipoInmueble, datos.nombre, datos.planta,
  datos.superficie, datos.eficiencia_energetica, datos.estado, datos.aire_acondicionado, datos.ascensor, datos.calefaccion, datos.descripcion,
    id_usuario, id_localizacion]);

  return resultado;

}


/* Mostrar mis inmuebles */
async function mostrarMisInmuebles(id_usuario) {

  const sql = 'SELECT * FROM inmueble WHERE id_usuario = ? ORDER BY id_inmueble DESC;';

  const [datos] = await conexion.query(sql, [id_usuario]);

  return datos;
}


/* Obtener inmueble */
async function obtenerInmueble(id_inmueble) {

  const sql = 'SELECT * FROM inmueble WHERE id_inmueble = ?;';

  const [datos] = await conexion.query(sql, [id_inmueble]);

  return datos[0];
}


/* Mostrar fotos */
async function mostrarFotos(id_inmueble) {

  const sql = 'SELECT id_inmueble_foto, ruta_imagen, descripcion FROM inmueble_foto WHERE id_inmueble = ? ORDER BY fecha_subida;';

  const [datos] = await conexion.query(sql, [id_inmueble]);

  return datos;

}


/* Mostrar categorias */
async function mostrarCategorias(id_inmueble) {

  const sql = `SELECT ce.* FROM inmueble_categoria ic
              JOIN categorias_extras ce ON ce.id_categoria_extra = ic.id_categoria_extra
              WHERE ic.id_inmueble = ?;`;

  const [datos] = await conexion.query(sql, [id_inmueble]);

  return datos;
}


/* Modificar inmueble */
async function modificarInmueble(id_inmueble, id_usuario, datos) {

  const sql = `UPDATE inmueble SET num_habitaciones = ?, num_banios = ?, tipoInmueble = ?, nombre = ?, planta = ?,
            superficie = ?, eficiencia_energetica = ?, estado = ?, aire_acondicionado = ?, ascensor = ?,
            calefaccion = ?, descripcion = ?
            WHERE id_inmueble = ? AND id_usuario = ?;`;

  const [resultado] = await conexion.query(sql, [datos.num_habitaciones, datos.num_banios, datos.tipoInmueble, datos.nombre, datos.planta, datos.superficie, 
    datos.eficiencia_energetica, datos.estado, datos.aire_acondicionado, datos.ascensor, datos.calefaccion, datos.descripcion, id_inmueble, id_usuario]);

  return resultado;

}


/*Eliminar inmueble*/
async function eliminarInmueble(id_inmueble, id_usuario) {

  const sql = 'DELETE FROM inmueble WHERE id_inmueble = ? AND id_usuario = ?;';

  const [datos] = await conexion.query(sql, [id_inmueble, id_usuario]);

  return datos;
}


/* Buscar Inmueble */
async function buscarInmueble(tipoInmueble, provincia = null, zona = null) {
  const sql = `SELECT i.*, l.provincia, l.zona FROM inmueble i
              JOIN localizacion l ON i.id_localizacion = l.id_localizacion
              WHERE i.tipoInmueble = ? AND i.activa = 1 AND i.situacion = 'disponible'
              AND (? IS NULL OR l.provincia = ?)
              AND (? IS NULL OR l.zona = ?);`;
  
  const [datos] = await conexion.query(sql,[tipoInmueble,
      provincia, provincia,
      zona, zona]);
  
  return datos;
}

export default {
  contarInmuebles,
  insertarInmueble,
  mostrarMisInmuebles,
  obtenerInmueble,
  mostrarFotos,
  mostrarCategorias,
  modificarInmueble,
  eliminarInmueble,
  buscarInmueble
}