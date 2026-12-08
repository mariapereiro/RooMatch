import usuario from '../bbdd/queries/usuarios.js';
import bcrypt from 'bcryptjs';

/*
  crear_cuenta
*/
export async function crear_cuenta(req, res, next) {
  try {
    const {nombre,apellido1,apellido2,email,telefono, edad, tipo_usuario, password, confirmar_password
    } = req.body;

    //Comprobar campos obligatorios comunes 
    if (!nombre || !apellido1 || !apellido2 || !email || !password || !confirmar_password || !tipo_usuario) {
      return res.status(400).json({ mensaje: 'Todos los campos obligatorios deben estar rellenos' });
    }

    // Validar tipo de usuario permitido 
    const tiposPermitidos = ['comprador', 'vendedor', 'administrador'];
    if (!tiposPermitidos.includes(tipo_usuario)) {
      return res.status(400).json({ mensaje: 'El tipo de usuario no es válido' });
    }

    //  Validar estructura del email 
    const emailNormalizado = email.trim().toLowerCase();

    if(!emailNormalizado.includes('@') || !emailNormalizado.includes('.')){
      return res.status(400).json({mensaje: 'El email necesita tener un formato válido con @'})
    }

    //  Validar teléfono (9 dígitos) si se envía 
    const telefonoNormalizado = String(telefono).trim();

    //isNaN daria false ya que es númerio
    if(telefono && (telefonoNormalizado.length !== 9 || isNaN(telefonoNormalizado))){
      return res.status(400).json({mensaje:'El teléfono debe tener 9 dígitos'})
    }

    // Validar edad mínimo 18 años si se envía 
    if(edad && (isNaN(edad) || Number(edad) < 18)){
      return res.status(400).json({mensaje:'Debes tener 18 años para poder registrarte'})
    }

    // Validar longitud de contraseña (mínimo 8 caracteres) 
    if (password.length < 8) {
      return res.status(400).json({ mensaje: 'La contraseña debe tener al menos 8 caracteres' });
    }

    //Validar que confirmar_password coincida
    if (password !== confirmar_password) {
      return res.status(400).json({ mensaje: 'Las contraseñas no coinciden' });
    }

    //Verificar que el email no esté ya registrado 
    const existeEmail = await usuario.comprobarEmail(emailNormalizado);

    if (existeEmail && existeEmail.length > 0) {
      return res.status(400).json({ mensaje: 'El correo ya está en uso' });
    }

    //  Hashear contraseña con bcrypt 
    const hashedPassword = await bcrypt.hash(password, 10);

    //Insertar en la Base de Datos ---
    await usuario.insertarDatosUsuario(
      nombre,
      apellido1,
      apellido2,
      emailNormalizado,
      hashedPassword,
      tipo_usuario
    );

    return res.status(201).json({
      mensaje: 'Usuario registrado con éxito'
    });

  } catch (error) {
    return next(error);
  }
}






export default {
  crear_cuenta
   
};
