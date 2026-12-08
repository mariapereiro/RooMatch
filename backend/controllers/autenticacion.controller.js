//Importar las funciones por separado
import usuario from '../bbdd/queries/usuarios.js';
import bcrypt from 'bcryptjs';


export async function crear_cuenta (req, res, next){
  //Añadir try catch
  // Comprobar campos obligatorios
  //Comprobar que el email ya existe
  //Hashear la contraseña
  //Insertar el usuario en la BBDD
  try {
    const { nombre, apellido1, apellido2, email, password, tipo_usuario } = req.body;
    
    //Comprobar campos obligatorios
    if(!nombre || !apellido1  || !apellido2 || !email || !password || !tipo_usuario ){
      return res.status(400).json({mensaje: 'Todos los campos deben estar rellenos'});
    }

    const emailNormalizado = email.trim().toLowerCase();

    //Verificar que el email exista
    const existeUsuario = await usuario.comprobarEmail(emailNormalizado);

    if (existeUsuario && existeUsuario.length > 0) {
      //Error
      return res.status(400).json({mensaje:  'El email ya está en uso'});
    }


    //Encriptar password
    const hashedPassword = await bcrypt.hash(password, 10);
    

    //Guardar usuario en la BBDD

    await usuario.insertarDatosUsuario(nombre, apellido1, apellido2, emailNormalizado, hashedPassword, tipo_usuario);
    res.status(201).json({mensaje: 'Usuario registrado con éxito'})

  } catch (error) {
    //Te gestiona los errores que están dentro del try
    return next(error);
  }
}



export default {
  crear_cuenta
}