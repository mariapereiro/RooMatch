//Importar las funciones por separado
import usuario from '../bbdd/queries/usuarios.js';
import bcrypt from 'bcryptjs';


async function crear_cuenta (req, res, next){
  //Añadir try catch
  // Comprobar campos obligatorios
  //Comprobar que el email ya existe
  //Hashear la contraseña
  //Insertar el usuario en la BBDD
  try {
    const { nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario, password } = req.body;
    
    //Comprobar campos obligatorios
    if(!nombre || !apellido1  || !apellido2 || !email || !tipo_red_social || !usuario_red_social ||
      !edad || !genero || !presupuesto_max || !tipo_usuario || !password){
      return res.status(400).send('Todos los campos deben estar rellenos');
    }

    const emailNormalizado = email.trim().toLowerCase();
    
    //Verificar que el email exista
    const existeUsuario = await usuario.comprobarEmail(emailNormalizado);

    if (existeUsuario) {
      //Error
      return res.status(400).send('El email ya está en uso');
    }


    //Encriptar password
    const hashedPassword = await bcrypt.hash(password, 10);
    

    //Guardar usuario en la BBDD
    const passwordHasheada = hashedPassword;
    const esperarRespuesta = await usuario.insertarDatosUsuario(nombre, apellido1, apellido2, emailNormalizado, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario, passwordHasheada);

    res.status(201).send('Usuario registrado con éxito')

  } catch (error) {
    //Te gestiona los errores que están dentro del try
    return next(error);
  }
}



export default {
  crear_cuenta
}