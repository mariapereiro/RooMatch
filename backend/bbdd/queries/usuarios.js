import conexion from '../conexion.js';

/* Buscar datos de un perfil especifico */

async function buscarDatosPerfil(id_usuario) {
  const consultaDatosUsuario = 'SELECT * FROM usuario WHERE id_usuario = ?';

  const [datos] = await conexion.query(consultaDatosUsuario, [id_usuario]);

  console.log(datos);
  return datos;
}

buscarDatosPerfil(1);




/*Añadir un usuario nuevo 
INSERT INTO usuario (nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario)
VALUES (?,?,?,?,?,?,?,?,?,?);

async function insertarDatosUsuario(nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario, password) {
  const insertarDatos = 'INSERT INTO usuario (nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario, password) VALUES (?,?,?,?,?,?,?,?,?,?,?);'

  conexion.query(insertarDatos, [nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario, password], function (error, datos) {
    if (error) throw error;
    else {
      console.log("Usuario insertado con éxito");

      console.log(datos);
      return datos;
      //Liberar / Cerrar la conexión
      conexion.release();
    }
  })

}



/* Comprobar que el email exista 
const comprobarEmail = (email) => {
  const comprobar = 'SELECT * FROM usuario WHERE email = ?';

  conexion.query(insertarDatos, [email], function (error, datos) {
    if (error) throw error;
    else {
      console.log("El email éxiste");

      console.log(datos);
      return datos;
      //Liberar / Cerrar la conexión
      conexion.release();
    }
  })
}



/* Modificar datos del perfil
//Pensar si se modifican varios campos a la vez

UPDATE usuario SET apellido1 ='?'
WHERE id_usuario = 1;
*/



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
  buscarDatosPerfil
};


