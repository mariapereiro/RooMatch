const conexion = require('../conexion');

const insertarUsuario = 'INSERT INTO usuario (nombre, apellido1, apellido2, email, telefono, edad, genero, presupuesto_max) VALUES (?,?,?,?,?,?,?,?)';

conexion.getConnection(function(err, conex){
  conex.query(insertarUsuario,['Pepe', 'González', 'Martínez', 'pepe@gmail.com','600123456', 20, 'masculino', 600], function(error){
    if(error) throw error;
    else{
      console.log("Usuario insertado con éxito")
    }
  })
  conex.release();
})


const insertarPerfil_companiero = 'INSERT INTO perfil_companiero (id_usuario,localidad, ocupacion, fumador, mascota, horario, nivel_limpieza, frecuencia_limpieza, frecuencia_invitados, fiesta, uso_zonas_comunes, personalidad, gustos, nivel_privacidad, nivel_silencio, tipo_convivencia, descripcion) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)';

conexion.getConnection(function(err, conex){
  conex.query(insertarPerfil_companiero,[1, 'Madrid','Estudiante', 'no','no','mañana', 'alto','frecuentemente','ocasionalmente','rara vez','frecuentemente',
    'Soy una persona tranquila, responsable y organizada.', 'Me gusta escuchar música, ver películas y hacer deporte.','alto','alto',
    'equilibrada','Busco compañeros de piso respetuosos, limpios y responsables.'], function(error){
    if(error) throw error;
    else{
      console.log("Usuario insertado con éxito")
    }
  })
  conex.release();
})


module.exports = {

};