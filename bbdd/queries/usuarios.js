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


/*Añadir un usuario nuevo */





/* Buscar compañeros según sus preferencias  */



/* Modificar datos del perfil */



/* Mirar que valoracion te hicieron */


export default buscarDatosPerfil;


