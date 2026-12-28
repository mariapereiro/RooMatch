import usuario from '../bbdd/queries/usuarios.js';

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';


//LOGIN - hacer token

export async function inicio_sesion(req, res, next) {
  try {
    const { email, password } = req.body;

    //Comprobar campos obligatorios

    if (typeof email !== 'string' || typeof password !== 'string' || email.trim() === '' || password === '') {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'Todos los campos obligatorios deben estar rellenos' 
      });
    }


    const emailNormalizado = email.trim().toLowerCase();
    const existeEmail = await usuario.comprobarEmail(emailNormalizado);

    //Verificamos que existe el email
    if (!existeEmail) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'El correo no fue encontrado' 
      });
    }

    //Verificamos la password
    const passwordUsuario = await usuario.comprobarPassword(emailNormalizado);
    const validarPassword = await bcrypt.compare(password, passwordUsuario.password);

    if (!validarPassword) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'Contraseña incorrecta' 
      });
    }

    //Generar token
    const token = jwt.sign(
      { 
        id_usuario: existeEmail.id_usuario,
        tipo_usuario: existeEmail.tipo_usuario
      },
      process.env.TOKEN_SECRET,
      { expiresIn: '7d' }
    );
         
    //Guardar el token en una cookie para no estar iniciando sesion todo el rato
    res.cookie('token', token, {
      httpOnly: true,
      secure: false, 
      maxAge: 7 * 24 * 60 * 60 * 1000 //7 dias 
    })

    return res.status(200).json({
      ok: true,
      mensaje: 'Inicio de sesión correcto',
      token, 
      usuario: {
        id_usuario: existeEmail.id_usuario,
        nombre: existeEmail.nombre,
        apellido1: existeEmail.apellido1,
        apellido2: existeEmail.apellido2,
        email: existeEmail.email,
        tipo_usuario: existeEmail.tipo_usuario,
        activo: existeEmail.activo
      }
    });


  } catch (error) {
    return next(error);
  }
}

 

export default {
  inicio_sesion
};