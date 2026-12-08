import usuario from '../bbdd/queries/usuarios.js';

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';


//LOGIN - hacer token

export async function inicio_sesion(req, res, next) {
  try {
    const { email, password } = req.body;

    const emailNormalizado = email.trim().toLowerCase();

    const existeEmail = await usuario.comprobarEmail(emailNormalizado);

    //Verificamos que existe el email
    if (!existeEmail) {
      return res.status(400).json({ mensaje: 'El correo no fue encontrado' });
    }

    //Verificamos la password
    const passwordUsuario = await usuario.comprobarPassword(emailNormalizado);
    const validarPassword = await bcrypt.compare(password, passwordUsuario.password);

    if (!validarPassword) {
      return res.status(400).json({ mensaje: 'Contraseña incorrecta' });
    }

    //Generar token
    const token = jwt.sign(
      { id_usuario: existeEmail.id_usuario },
      process.env.TOKEN_SECRET,
      { expiresIn: '7d' }
    );
    res.header('auth-token', token).send(token);
        
  } catch (error) {
    return next(error);
  }
}

 

export default {
  inicio_sesion
};