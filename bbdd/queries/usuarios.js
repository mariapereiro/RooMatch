import conexion from '../conexion.js';

/* Buscar datos de un perfil especifico */

const buscarDatosPerfil = (id_usuario) => {
  const consultaDatosUsuario = 'SELECT * FROM usuario WHERE id_usuario = ?';

  conexion.getConnection(function (err, conex) {
    //Convertimos id usuario en un array ya que mysql espera asi la ?
    conex.query(consultaDatosUsuario, [id_usuario], function (error, datos) {
      if (error) throw error;
      else {
        console.log("Consulta realizada con éxito");
        console.log(datos);
      }
    
      //Liberar / Cerrar la conexión
    conex.release();
    })

  })
}

buscarDatosPerfil(1);


/*Añadir un usuario nuevo 
INSERT INTO usuario (nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario, activo)
VALUES (?,?,?,?,?,?,?,?,?,?,?);
*/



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





export default buscarDatosPerfil;


