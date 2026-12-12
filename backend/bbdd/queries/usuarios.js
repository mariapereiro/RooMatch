import conexion from '../conexion.js';

//REGISTRARSE

/*Añadir un usuario nuevo 
INSERT INTO usuario (nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario)
VALUES (?,?,?,?,?,?,?,?,?,?);*/

async function insertarDatosUsuario(nombre, apellido1, apellido2, email, password, tipo_usuario) {
  const insertarDatosUsuario = 'INSERT INTO usuario (nombre, apellido1, apellido2, email, password, tipo_usuario) VALUES (?,?,?,?,?,?);'

  const [datos] = await conexion.query(insertarDatosUsuario, [nombre, apellido1, apellido2, email, password ,tipo_usuario]);
  
  console.log("Usuario insertado con éxito");
  console.log(datos);
  
  return datos;

}



/* Comprobar que el email exista */
async function comprobarEmail (email) {
  const comprobar = 'SELECT * FROM usuario WHERE email = ?';

  const [datos] = await conexion.query(comprobar, [email]);

  console.log(datos);
  
  return datos[0];
}


/* LOGIN: comprobar que el email y contraseña sean correctas */
async function comprobarPassword(email) {
  const comprobar = 'SELECT password FROM usuario WHERE email=?';
  const [datos] = await conexion.query(comprobar, [email]);
  console.log(datos);
  return datos[0];
}




/* Buscar datos de un perfil especifico */

async function buscarDatosPerfil(id_usuario) {
  const consultaDatosUsuario = 'SELECT * FROM usuario WHERE id_usuario = ?';

  const [datos] = await conexion.query(consultaDatosUsuario, [id_usuario]);

  console.log("Consulta realizada con éxito")
  console.log(datos);
  
  return datos[0];
}


//Mostrar datos del usuario
async function mostrarDatosPerfil(id_usuario) {
  const consultaDatosUsuario = 'SELECT foto_perfil, nombre, apellido1, apellido2, email FROM usuario WHERE id_usuario = ?';

  const [datos] = await conexion.query(consultaDatosUsuario,[id_usuario]);

  console.log("Consulta realizada con éxito");
  console.log(datos);

  return datos[0] || null;
  
}



/* Modificar datos del perfil - Nombre
//Pensar si se modifican varios campos a la vez

UPDATE usuario SET nombre ='?'
WHERE id_usuario = ?;
*/

async function modificarDatosPerfil(id_usuario, foto_perfil,nombre, apellido1, apellido2, email, password) {
  const modificarDatosUsuario ='UPDATE usuario SET foto_perfil=?, nombre=?, apellido1=?, apellido2=?, email=?, password=? WHERE id_usuario =?';

  const [datos] = await conexion.query(modificarDatosUsuario,[foto_perfil, nombre, apellido1, apellido2, email, password, id_usuario]);

  console.log("Modificación del perfin realizada con éxito");
  console.log(datos);

  return datos;
}



// Borrar usuario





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


export default {
  buscarDatosPerfil, 
  insertarDatosUsuario,
  comprobarEmail,
  comprobarPassword,
  mostrarDatosPerfil,
  modificarDatosPerfil
};


