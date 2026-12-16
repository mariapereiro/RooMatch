import conexion from "../../conexion.js";


// Comprobar que el usuario existe y esta activo
async function comprobarUsuarioActivo(id_usuario) {
  const comprobar = "SELECT id_usuario FROM usuario WHERE id_usuario = ? AND activo = TRUE";

  const [datos] = await conexion.query(comprobar, [id_usuario]);

  return datos[0] || null;
}


/*Mostrar perfil_compañero*/
async function mostrarPerfil(id_usuario) {
  const mostrar = 'SELECT * FROM perfil_companiero WHERE id_usuario = ?';

  const [datos] = await conexion.query(mostrar, [id_usuario]);

  return datos[0] || null
}

/*UPDATE /Modificar perfil_compañero*/
async function modificarPerfil(id_usuario, localidad, ocupacion, fumador, mascota, horario, nivel_limpieza, frecuencia_limpieza, frecuencia_invitados,
  fiesta, uso_zonas_comunes, personalidad, gustos, nivel_privacidad, nivel_silencio, tipo_convivencia, descripcion_extra, tipo_red_social, usuario_red_social, edad,
  presupuesto_max, genero) {
  const modificar = 'UPDATE perfil_companiero SET localidad=?, ocupacion=?, fumador=?, mascota=?, horario=?, ' +
    'nivel_limpieza=?, frecuencia_limpieza=?, frecuencia_invitados=?, fiesta=?, uso_zonas_comunes=?, ' +
    'personalidad=?, gustos=?, nivel_privacidad=?, nivel_silencio=?, tipo_convivencia=?, ' +
    'descripcion_extra=?, tipo_red_social=?, usuario_red_social=?, edad=?, presupuesto_max=?, genero=? ' +
    'WHERE id_usuario=?';

  const [datos] = await conexion.query(modificar, [localidad, ocupacion, fumador, mascota, horario, nivel_limpieza, frecuencia_limpieza, frecuencia_invitados,
    fiesta, uso_zonas_comunes, personalidad, gustos, nivel_privacidad, nivel_silencio, tipo_convivencia, descripcion_extra, tipo_red_social, usuario_red_social, edad,
    presupuesto_max, genero, id_usuario]);

  return datos;
}



/* Buscar compañeros según sus preferencias  */
async function buscarCompaneros(id_usuario, filtro) {
  const buscar = `
    SELECT u.id_usuario, u.nombre, u.apellido1, u.apellido2, u.foto_perfil, pc.*
    FROM usuario u
    INNER JOIN perfil_companiero pc ON pc.id_usuario = u.id_usuario
    WHERE u.activo = TRUE
      AND u.id_usuario <> ?
      AND (? IS NULL OR pc.localidad = ?)
      AND (? IS NULL OR pc.edad >= ?)
      AND (? IS NULL OR pc.edad <= ?)
      AND (? IS NULL OR pc.presupuesto_max <= ?)
      AND (? IS NULL OR pc.fumador = ?)
      AND (? IS NULL OR pc.mascota = ?)
      AND (? IS NULL OR pc.horario = ?)
      AND (? IS NULL OR pc.nivel_limpieza = ?)
      AND (? IS NULL OR pc.frecuencia_limpieza = ?)
      AND (? IS NULL OR pc.frecuencia_invitados = ?)
      AND (? IS NULL OR pc.fiesta = ?)
      AND (? IS NULL OR pc.uso_zonas_comunes = ?)
      AND (? IS NULL OR pc.nivel_silencio = ?)
      AND (? IS NULL OR pc.tipo_convivencia = ?)
      AND (? IS NULL OR pc.genero = ?)
    LIMIT ?`;

  //1º null y 2º dato que pone user
  const parametros = [id_usuario,
    filtro.localidad, filtro.localidad,
    filtro.edad_min, filtro.edad_min,
    filtro.edad_max, filtro.edad_max,
    filtro.presupuesto_max, filtro.presupuesto_max,
    filtro.fumador, filtro.fumador,
    filtro.mascota, filtro.mascota,
    filtro.horario, filtro.horario,
    filtro.nivel_limpieza, filtro.nivel_limpieza,
    filtro.frecuencia_limpieza, filtro.frecuencia_limpieza,
    filtro.frecuencia_invitados, filtro.frecuencia_invitados,
    filtro.fiesta, filtro.fiesta,
    filtro.uso_zonas_comunes, filtro.uso_zonas_comunes,
    filtro.nivel_silencio, filtro.nivel_silencio,
    filtro.tipo_convivencia, filtro.tipo_convivencia,
    filtro.genero, filtro.genero,
    filtro.limit
  ];

  const [datos] = await conexion.query(buscar, parametros);
  return datos;

}


/* INSERTAR perfil compañero */
async function insertarPerfil(id_usuario, localidad, ocupacion, fumador, mascota, horario,
  nivel_limpieza, frecuencia_limpieza, frecuencia_invitados, fiesta, uso_zonas_comunes, personalidad,
  gustos, nivel_privacidad, nivel_silencio, tipo_convivencia, descripcion_extra, tipo_red_social,
  usuario_red_social, edad, presupuesto_max, genero) {
  const insertar = 'INSERT INTO perfil_companiero (id_usuario, localidad, ocupacion, fumador, mascota, horario, ' +
    'nivel_limpieza, frecuencia_limpieza, frecuencia_invitados, fiesta, uso_zonas_comunes, personalidad, gustos, ' +
    'nivel_privacidad, nivel_silencio, tipo_convivencia, descripcion_extra, tipo_red_social, usuario_red_social, ' +
    'edad, presupuesto_max, genero) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)';

  const [datos] = await conexion.query(insertar, [id_usuario, localidad, ocupacion, fumador, mascota, horario,
    nivel_limpieza, frecuencia_limpieza, frecuencia_invitados, fiesta, uso_zonas_comunes, personalidad,
    gustos, nivel_privacidad, nivel_silencio, tipo_convivencia, descripcion_extra, tipo_red_social,
    usuario_red_social, edad, presupuesto_max, genero]);

  return datos;
}


/*Eliminar perfil_compañero*/

async function eliminarPerfil(id_usuario) {
  const eliminar = 'DELETE FROM perfil_companiero WHERE id_usuario = ?';

  const [datos] = await conexion.query(eliminar, [id_usuario]);

  return datos;
}





export default {
  comprobarUsuarioActivo,
  mostrarPerfil,
  modificarPerfil,
  buscarCompaneros,
  insertarPerfil,
  eliminarPerfil
}