import meGusta from '../bbdd/queries/usuario_logueado/me_gusta_logueado.js';

export async function crearMeGusta(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    if(!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const id_inmueble = Number(req.body.id_inmueble);
    
    if(!Number.isInteger(id_inmueble) || id_inmueble <= 0){
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del inmueble no es válido'
      })
    }

    const inmueble = await meGusta.comprobarInmueble(id_inmueble);

    if(!inmueble){
      return res.status(404).json({
        ok: false,
        mensaje: 'El inmueble no existe'
      })
    }

    const existe = await meGusta.comprobarMeGusta(id_usuario, id_inmueble);

    if(existe) {
      return res.status(409).json({
        ok: false,
        mensaje: 'Ya le diste me gusta a este inmueble'
      })
    }

    const resultado = await meGusta.crearMeGusta(id_usuario, id_inmueble);

    return res.status(201).json({
      ok: true,
      mensaje: 'Me gusta añadido correctamente',
      id_megusta: resultado.insertId
    })

  } catch (error) {
    return next(error);
  }
}

export async function consultarMeGustas(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    if(!id_usuario){
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const megustas = await meGusta.consultarMeGusta(id_usuario);

    return res.status(200).json({
      ok: true,
      megustas
    })

  } catch (error) {
    return next(error);
  }
}


export async function eliminarMeGusta(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    if(!id_usuario){
      return res.status(401).json({
        ok: false, 
        mensaje: 'El usuario no está autorizado'
      })
    }

    //params son los valores que están en :/id_inmueble de las rutas
    const id_inmueble = Number(req.params.id_inmueble);

    if(!Number.isInteger(id_inmueble) || id_inmueble <= 0){
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del inmueble no es válido'
      })
    }

    const resultado = await meGusta.eliminarMeGusta(id_usuario, id_inmueble);

    if(resultado.affectedRows === 0){
      return res.status(404).json({
        ok: false,
        mensaje: 'No le habías dado me gusta al inmueble'
      })
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Me gusta eliminado correctamente'
    })
    
  } catch (error) {
    return next(error);
  }
}

export default {
  crearMeGusta,
  consultarMeGustas,
  eliminarMeGusta
}