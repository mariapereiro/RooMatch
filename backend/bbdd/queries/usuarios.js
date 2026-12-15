import conexion from '../conexion.js';

//REGISTRARSE

/*Añadir un usuario nuevo 
INSERT INTO usuario (nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario)
VALUES (?,?,?,?,?,?,?,?,?,?);*/

async function insertarDatosUsuario(nombre, apellido1, apellido2, email, password, tipo_usuario) {
  const insertarDatosUsuario = 'INSERT INTO usuario (nombre, apellido1, apellido2, email, password, tipo_usuario) VALUES (?,?,?,?,?,?);'

  const [datos] = await conexion.query(insertarDatosUsuario, [nombre, apellido1, apellido2, email, password ,tipo_usuario]);
  
  return datos;

}



/* Comprobar que el email exista */
async function comprobarEmail (email) {
  const comprobar = 'SELECT * FROM usuario WHERE email = ?';

  const [datos] = await conexion.query(comprobar, [email]);

  
  return datos[0];
}


/* LOGIN: comprobar que el email y contraseña sean correctas */
async function comprobarPassword(email) {
  const comprobar = 'SELECT password FROM usuario WHERE email=? AND activo = TRUE';

  const [datos] = await conexion.query(comprobar, [email]);

  return datos[0];
}




/* Buscar datos de un perfil especifico */

async function buscarDatosPerfil(id_usuario) {
  const consultaDatosUsuario = 'SELECT * FROM usuario WHERE id_usuario = ?';

  const [datos] = await conexion.query(consultaDatosUsuario, [id_usuario]);

  return datos[0];
}


//Mostrar datos del usuario
async function mostrarDatosPerfil(id_usuario) {
  const consultaDatosUsuario = 'SELECT foto_perfil, nombre, apellido1, apellido2, email, password, tipo_usuario FROM usuario WHERE id_usuario = ? AND activo =TRUE ';

  const [datos] = await conexion.query(consultaDatosUsuario,[id_usuario]);


  return datos[0] || null;
  
}



/* Modificar datos del perfil - Nombre
//Pensar si se modifican varios campos a la vez

UPDATE usuario SET nombre ='?'
WHERE id_usuario = ?;
*/

async function modificarDatosPerfil(id_usuario, foto_perfil,nombre, apellido1, apellido2, email, tipo_usuario) {
  const modificarDatosUsuario ='UPDATE usuario SET foto_perfil=?, nombre=?, apellido1=?, apellido2=?, email=?, tipo_usuario=? WHERE id_usuario =?';

  const [datos] = await conexion.query(modificarDatosUsuario,[foto_perfil, nombre, apellido1, apellido2, email, tipo_usuario, id_usuario]);

  return datos;
}

async function modificarPassword(id_usuario, password) {
  const modificarPassword = 'UPDATE usuario SET password = ? WHERE id_usuario=?';

  const [datos] = await conexion.query(modificarPassword,[password, id_usuario]);

  return datos;
}

//Comprobar si hay contratos activos
async function contarContratosActivos(id_usuario) {
  const consulta = "SELECT COUNT(*) AS contratos_activos FROM contrato_alquiler WHERE id_inquilino=? AND estado_contrato = TRUE";

  const [datos] = await conexion.query(consulta, [id_usuario]);

  //Devuelve el nº
  return datos[0].contratos_activos;
  
}

//Comporbar que hay gastos pendientes
async function contarGastosPendientes(id_usuario) {
  const consulta = "SELECT COUNT(*) AS gastos_pendientes FROM gasto_usuario WHERE id_usuario = ? AND estado_pago = 'pendiente'";

  const [datos] = await conexion.query(consulta, [id_usuario]);

  //Devuelve nº
  return datos[0].gastos_pendientes;
}


// Borrar usuario
async function borrarPerfilUsuario(id_usuario) {
  const borrarPerfil = 'DELETE FROM usuario WHERE id_usuario = ?';

  const [datos] = await conexion.query(borrarPerfil, [id_usuario]);


  return datos;
}






export default {
  buscarDatosPerfil, 
  insertarDatosUsuario,
  comprobarEmail,
  comprobarPassword,
  mostrarDatosPerfil,
  modificarDatosPerfil,
  modificarPassword,
  contarContratosActivos,
  contarGastosPendientes,
  borrarPerfilUsuario
};


