import usuario from '../bbdd/queries/usuarios.js';
import bcrypt from 'bcryptjs';

export async function consultar_perfil(req, res, next) {
  try {
    //Verificar el token 
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    //Obtener datos del usuario (nombre, apellido, )

    const datosPerfil = await usuario.mostrarDatosPerfil(id_usuario);

    if (!datosPerfil) {
      return res.status(404).json({
        ok: false,
        mensaje: 'El usuario no existe'
      })
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Mostrar datos de usuario con éxito',
      usuario: {
        id_usuario,
        foto_perfil: datosPerfil.foto_perfil,
        nombre: datosPerfil.nombre,
        apellido1: datosPerfil.apellido1,
        apellido2: datosPerfil.apellido2,
        email: datosPerfil.email
      }
    })

  } catch (error) {
    return next(error);
  }
}


//Modificar datos de la cuenta
export async function modificar_perfil(req, res, next) {
  try {

    //Comprobar que esten los campos rellenos
    //Comprobar que el antiguo email(campos) no sea igual
    //Comprobar que no exista el nuevo email(campos) en la bbdd

    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const { foto_perfil, nombre, apellido1, apellido2, email, password, passwordNew, confirmar_password } = req.body;

    //Comprobar campos
    if (!nombre.trim() || !apellido1.trim() || !apellido2.trim() || !email.trim() || !password || !passwordNew || !confirmar_password) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Todos los campos deben estar rellenos'
      })
    }

    //Validar email
    const emailNormalizado = email.trim().toLowerCase();

    if (!emailNormalizado.includes('@') || !emailNormalizado.includes('.')) {
      return res.status(400).json({ mensaje: 'El email necesita tener un formato válido con @' })
    }

    const usuarioActual = await usuario.mostrarDatosPerfil(id_usuario);
    if (!usuarioActual) {
      return res.status(404).json({
        ok: false,
        mensaje: 'El usuario no existe'
      })
    }
    
    //Comprobar que te sabes la password antigua
    const comprobarPasswordAntigua = await bcrypt.compare(password, usuarioActual.password);
    if (!comprobarPasswordAntigua) {
      return res.status(400).json({
        ok: false,
        mensaje: 'La contraseña no es correcta' 
      });
    }

    //Comprobar contraseña antigua 
    const comprobarMismaPassword = await bcrypt.compare(passwordNew, usuarioActual.password);
    if (comprobarMismaPassword) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Has puesto la misma contraseña que tenías anteriormente' 
      });
    }

    // Confirmar la contraseña
    if (passwordNew !== confirmar_password) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'Las contraseñas no coinciden' 
      });
    }

    //Comprobar email que no se haya usado
    const existeEmail = await usuario.comprobarEmail(emailNormalizado);
    
    if (existeEmail) {
      return res.status(400).json({ mensaje: 'El correo ya está en uso' });
    }

    // Hashear contraseña con bcrypt 
    const hashedPassword = await bcrypt.hash(passwordNew, 10);
    const nombreSinEspacio = nombre.trim();
    const apellido1SinEspacio = apellido1.trim();
    const apellido2SinEspacio = apellido2 ? apellido2.trim() : null;
    const fotoPerfil = foto_perfil;

    if(foto_perfil === undefined || foto_perfil === null){
      fotoPerfil = null;
    }

    const modificarDatos = await usuario.modificarDatosPerfil(id_usuario, fotoPerfil, nombreSinEspacio, apellido1SinEspacio, apellido2SinEspacio, emailNormalizado, hashedPassword);
    
    //Comprueba que no hay ninguna fila con ese id_usuario para actualizar
    if (modificarDatos.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'El usuario no existe'
      })
    }
    
    return res.status(200).json({
      ok: true,
      mensaje: 'Perfil actualizado con éxito',
      usuario: {
        id_usuario,
        foto_perfil: fotoPerfil,
        nombre: nombreSinEspacio,
        apellido1: apellido1SinEspacio,
        apellido2: apellido2SinEspacio,
        email: emailNormalizado
      }
    })

  } catch (error) {
    return next(error);

  }
}


export async function eliminar_perfil(req, res, next) {
  try {
    //Eliminar perfil
    const id_usuario = req.usuario.id_usuario;

    if(!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const eliminarUsuario = await usuario.borrarPerfilUsuario(id_usuario);

    if(eliminarUsuario.affectedRows === 0){
      return res.status(404).json({
        ok: false, 
        mensaje: 'El usuario no existe'
      })
    }

    return res.status(200).json({
      ok: true, 
      mensaje: 'Perfil eliminado correctamente'
    })

  } catch (error) {
    return next(error);
  }
}


export default {
  consultar_perfil,
  modificar_perfil,
  eliminar_perfil

};