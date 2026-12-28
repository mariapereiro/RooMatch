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

    const { foto_perfil, nombre, apellido1, apellido2, email, tipo_usuario } = req.body;

    //Comprobar campos
    if (typeof nombre !== 'string' || !nombre.trim() || typeof apellido1 !== 'string' || !apellido1.trim() || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Todos los campos deben estar rellenos'
      })
    }

    if (apellido2 != null && typeof apellido2 !== 'string') {
      return res.status(400).json({
        ok: false,
        mensaje: 'El segundo apellido no es válido'
      })
    }

    //Validar email
    const emailNormalizado = email.trim().toLowerCase();

    if (!emailNormalizado.includes('@') || !emailNormalizado.includes('.')) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El email necesita tener un formato válido'
      })
    }

    const usuarioActual = await usuario.mostrarDatosPerfil(id_usuario);

    if (!usuarioActual) {
      return res.status(404).json({
        ok: false,
        mensaje: 'El usuario no existe'
      })
    }


    const tipoUsuario = usuarioActual.tipo_usuario === 'administrador' ? 'administrador' : tipo_usuario || usuarioActual.tipo_usuario;

    //Para no ser admin
    if (tipoUsuario !== usuarioActual.tipo_usuario) {
      if (tipoUsuario !== 'comprador' && tipoUsuario !== 'vendedor') {
        return res.status(400).json({
          ok: false,
          mensaje: 'Tipo de usuario no válido'
        });
      }
    }


    //Comprobar email que no se haya usado
    if (emailNormalizado !== usuarioActual.email.toLowerCase()) {
      const existeEmail = await usuario.comprobarEmail(emailNormalizado);

      if (existeEmail) {
        return res.status(400).json({
          ok: false,
          mensaje: 'El correo ya está en uso'
        });
      }
    }

    const nombreSinEspacio = nombre.trim();
    const apellido1SinEspacio = apellido1.trim();
    const apellido2SinEspacio = apellido2 ? apellido2.trim() : null;
    const fotoPerfil = foto_perfil ? foto_perfil : usuarioActual.foto_perfil;

    const modificarDatos = await usuario.modificarDatosPerfil(id_usuario, fotoPerfil, nombreSinEspacio, apellido1SinEspacio, apellido2SinEspacio, emailNormalizado, tipoUsuario);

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
        email: emailNormalizado,
        tipo_usuario: tipoUsuario
      }
    })

  } catch (error) {
    return next(error);

  }
}


export async function cambiar_password(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const { password, passwordNew, confirmar_password } = req.body;

    if (!password || !passwordNew || !confirmar_password) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Todos los campos deben estar rellenos'
      })
    }

    if (passwordNew.length < 8) {
      return res.status(400).json({
        ok: false,
        mensaje: 'La contraseña debe tener al menos 9 carácteres'
      })
    }

    if (passwordNew !== confirmar_password) {
      return res.status(400).json({
        ok: false,
        mensaje: 'La contraseña no coincide'
      })
    }

    const usuarioActual = await usuario.mostrarDatosPerfil(id_usuario);

    if (!usuarioActual) {
      return res.status(404).json({
        ok: false,
        mensaje: 'El usuario no existe'
      })
    }

    //comprueba pss actual
    const passwordBuena = await bcrypt.compare(password, usuarioActual.password);

    if (!passwordBuena) {
      return res.status(400).json({
        ok: false,
        mensaje: 'La contraseña no es correcta'
      })
    }

    if (password === passwordNew) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Has puesto la misma contraseña que tenías antes'
      })
    }

    const hashedPassword = await bcrypt.hash(passwordNew, 10);

    await usuario.modificarPassword(id_usuario, hashedPassword);

    return res.status(200).json({
      ok: true,
      mensaje: 'Contraseña actualizada con éxito'
    });

  } catch (error) {
    return next(error);
  }
}

export async function eliminar_perfil(req, res, next) {
  try {
    //Eliminar perfil
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    //Comprobar contratos que esten activos
    const contratosActivos = await usuario.contarContratosActivos(id_usuario);

    if (contratosActivos > 0) {
      return res.status(409).json({
        ok: false,
        mensaje: 'No puedes eliminar la cuenta ya que tienes contratos activos asociados'
      })
    }

    //Comprobar gastos que esten pendientes
    const gastosPendientes = await usuario.contarGastosPendientes(id_usuario);

    if (gastosPendientes > 0) {
      return res.status(409).json({
        ok: false,
        mensaje: 'No puedes eliminar la cuenta con gastos pendientes asociados'
      })
    }


    const eliminarUsuario = await usuario.borrarPerfilUsuario(id_usuario);

    if (eliminarUsuario.affectedRows === 0) {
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
  cambiar_password,
  eliminar_perfil
};