import usuario from '../bbdd/queries/usuarios.js';
import bcrypt from 'bcryptjs';

/*
  crear_cuenta
*/
export async function crear_cuenta(req, res, next) {
  try {
    const { nombre, apellido1, apellido2, email, tipo_usuario, password, confirmar_password
    } = req.body;

    //Comprobar campos obligatorios comunes 
    if (!nombre || !apellido1 || !apellido2 || !email || !password || !confirmar_password || !tipo_usuario) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Todos los campos obligatorios deben estar rellenos'
      });
    }

    // Validar tipo de usuario permitido 
    const tiposPermitidos = ['comprador', 'vendedor'];
    if (!tiposPermitidos.includes(tipo_usuario)) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El tipo de usuario no es válido' 
      });
    }

    //  Validar estructura del email 
    const emailNormalizado = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'El email debe tener un formato válido' 
      })
    }


    // Validar longitud de contraseña (mínimo 8 caracteres) 
    if (password.length < 8) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'La contraseña debe tener al menos 8 caracteres' 
      });
    }

    //Validar que confirmar_password coincida
    if (password !== confirmar_password) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'Las contraseñas no coinciden' 
      });
    }

    //Verificar que el email no esté ya registrado 
    const existeEmail = await usuario.comprobarEmail(emailNormalizado);

    if (existeEmail) {
      return res.status(409).json({
        ok: false, 
        mensaje: 'El correo ya está en uso' 
      });
    }

    //  Hashear contraseña con bcrypt 
    const hashedPassword = await bcrypt.hash(password, 10);

    //Insertar en la Base de Datos ---
    const resultadoCrearCuenta = await usuario.insertarDatosUsuario(
      nombre.trim(),
      apellido1.trim(),
      apellido2.trim(),
      emailNormalizado,
      hashedPassword,
      tipo_usuario
    );

    return res.status(201).json({
      ok: true,
      mensaje: 'Usuario registrado con éxito',
      usuario: {
        id_usuario: resultadoCrearCuenta.insertId,
        nombre,
        apellido1,
        apellido2,
        email: emailNormalizado,
        tipo_usuario
      }
    });

  } catch (error) {
    return next(error);
  }
}


export default {
  crear_cuenta
};
