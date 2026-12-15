

/*Mostrar valoraciones que hayas hecho*/


/*Mostrar valoracion que te hayan hecho*/


/* INSERT Poner una valoracion a un compañero de piso */




/*DELETE una valoracion que hayas realizado*/




/*Modificar una valoracion que hayas realizado*/


/* Mirar que valoracion te hicieron */


/* Mirar que valoracion hicieron a cada usuario

SELECT evaluado.id_usuario, evaluado.nombre AS usuario_evaluado,
  evaluado.apellido1 AS apellido_evaluado, v.puntuacion,
  v.comentario, v.fecha,
  autor.nombre AS escrito_por, autor.apellido1 AS escrito_por_apellido
FROM valoracion v
INNER JOIN usuario AS evaluado ON v.id_evaluado = evaluado.id_usuario
INNER JOIN usuario AS autor ON v.id_autor = autor.id_usuario
ORDER BY evaluado.id_usuario, v.fecha DESC;
*/
async function comprobarConvivencia(id_autor, id_evaluado) {
  const sql = `SELECT COUNT(*) AS convivieron
    FROM contrato_alquiler c1
    JOIN contrato_alquiler c2 ON c1.id_inmueble = c2.id_inmueble
    WHERE c1.id_inquilino = ? AND c2.id_inquilino = ?;`;

  const [datos] = await conexion.query(sql, [id_autor, id_evaluado]);

  return datos[0].convivieron;
}

// Comprobar valoración duplicada
async function buscarValoracionDuplicada(id_autor, id_evaluado) {
  const sql = `SELECT id_valoracion FROM valoracion WHERE id_autor = ? AND id_evaluado = ?;`;

  const [datos] = await conexion.query(sql, [id_autor, id_evaluado]);

  return datos[0] || null;
}

// Crear valoración
async function crearValoracion(id_autor, id_evaluado, puntuacion, comentario) {
  const sql = `INSERT INTO valoracion (id_autor, id_evaluado, puntuacion, comentario) VALUES (?, ?, ?, ?);`;

  const [datos] = await conexion.query(sql, [id_autor, id_evaluado, puntuacion, comentario]);

  return datos.insertId;
}

// Consultar valoraciones recibidas
async function consultarPorEvaluado(id_evaluado) {
  const sql = `SELECT * FROM valoracion WHERE id_evaluado = ? ORDER BY fecha DESC;`;

  const [datos] = await conexion.query(sql, [id_evaluado]);

  return datos;
}

// Consultar valoraciones hechas
async function consultarPorAutor(id_autor) {
  const sql = `SELECT * FROM valoracion WHERE id_autor = ? ORDER BY puntuacion DESC;`;

  const [datos] = await conexion.query(sql, [id_autor]);

  return datos;
}

// Eliminar valoración (solo el autor)
async function eliminarValoracion(id_valoracion, id_autor) {
  const sql = `DELETE FROM valoracion WHERE id_valoracion = ? AND id_autor = ?;`;

  const [datos] = await conexion.query(sql, [id_valoracion, id_autor]);

  return datos.affectedRows;
}

export default {
  comprobarConvivencia,
  buscarValoracionDuplicada,
  crearValoracion,
  consultarPorEvaluado,
  consultarPorAutor,
  eliminarValoracion
};