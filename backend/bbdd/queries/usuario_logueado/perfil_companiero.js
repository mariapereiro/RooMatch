import conexion from "../../conexion";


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

  const [datos] = await conexion.query(modificar, [ localidad, ocupacion, fumador, mascota, horario, nivel_limpieza, frecuencia_limpieza, frecuencia_invitados,
    fiesta, uso_zonas_comunes, personalidad, gustos, nivel_privacidad, nivel_silencio, tipo_convivencia, descripcion_extra, tipo_red_social, usuario_red_social, edad,
    presupuesto_max, genero, id_usuario]);
  
  return datos;
}


/* INSERTAR perfil compañero */






/*Eliminar perfil_compañero*/




/* Buscar compañeros según sus preferencias  */















export default {
  comprobarUsuarioActivo,
  mostrarPerfil,
  modificarPerfil
}