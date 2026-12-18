import tareaHogar from '../bbdd/queries/usuario_logueado/tarea_hogar.js';

export async function crearTarea(req, res, next) {

  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }


  } catch (error) {

    return next(error);
  }
}

export async function consultarTareas(req, res, next) {

  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }


  } catch (error) {
    return next(error);
  }
}

export async function actualizarTarea(req, res, next) {

  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }


  } catch (error) {
    return next(error);
  }
}

export async function eliminarTarea(req, res, next) {

  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }



  } catch (error) {
    return next(error);
  }
}

export default {
  crearTarea,
  consultarTareas,
  actualizarTarea,
  eliminarTarea
}