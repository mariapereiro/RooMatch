import mensaje from "../bbdd/queries/usuario_logueado/mensaje.js";
import usuario from "../bbdd/queries/usuarios.js";

export async function mostrarRecibidos(req, res, next) {
  try {
    //token consigue id
    const mensajes = await mensaje.mostrarRecibidos(req.usuario.id_usuario);

    return res.status(200).json({
      ok: true,
      mensajes
    })
  } catch (error) {
    return next(error);
  }
}


export async function mostrarEnviados(req, res, next) {
  try {
    const mensajes = await mensaje.mostrarEnviado(req.usuario.id_usuario);

    return res.status(200).json({
      ok: true,
      mensajes
    })

  } catch (error) {
    return next(error);
  }
}


export async function mostrarMensajes(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;
    const id_mensaje = Number(req.params.id);
    
    if(!Number.isInteger(id_mensaje) || id_mensaje <=0){
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del mensaje no es válido'
      });
    }

    const mensajes = await mensaje.mostrarMensaje(id_mensaje, id_usuario);

    if(!mensajes){
      return res.status(404).json({
        ok: false,
        mensaje: 'El mensaje no existe'
      });
    }

    if(mensajes.id_receptor === id_usuario && !mensajes.leido){
      await mensaje.marcarLeido(id_mensaje);
      mensajes.leido = 1;
    }

    return res.status(200).json({
      ok: true,
      mensajes
    })

  } catch (error) {
    return next(error);
  }
}

export async function enviarMensaje(req, res, next) {
  try {
    const id_emisor = req.usuario.id_usuario;

    if (!id_emisor) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    let { asunto, contenido, id_receptor, id_anuncio_inmueble} = req.body;

    if(typeof contenido !== 'string' || contenido.trim() === ''){
      return res.status(401).json({
        ok: false,
        mensaje: 'El contenido no puede estar vacío'
      })
    }

    if(!id_receptor){
      return res.status(400).json({
        ok: false,
        mensaje: 'No hay receptor, a quien enviar el mensaje'
      })
    }

    if(!asunto){
      asunto = null;
    }else if(typeof asunto !== 'string'){
      return res.status(400).json({
        ok: false,
        mensaje: 'El asunto no es válido'
      })
    }else{
      asunto = asunto.trim();
    }

    if(asunto && asunto.length > 200){
      return res.status(400).json({
        ok: false,
        mensaje: 'No puede superar los 200 carácteres'
      })
    }

    if(Number(id_receptor) === id_emisor){
      return res.status(400).json({
        ok: false,
        mensaje: 'No puedes enviarte un mensaje a ti mismo'
      })
    }

    const receptor = await usuario.mostrarDatosPerfil(id_receptor);

    if(!receptor){
      return res.status(404).json({
        ok: false,
        mensaje: 'No existe el usuario'
      })
    }

    if(id_anuncio_inmueble){
      const anuncio = await mensaje.comprobarInmueble(id_anuncio_inmueble);

      if(!anuncio){
        return res.status(404).json({
        ok: false,
        mensaje: 'No existe el anuncio del inmueble'
      })
      }
    }else{
      id_anuncio_inmueble = null;
    }

    const nuevoMensaje = await mensaje.insertarMensaje(
      asunto,
      contenido.trim(),
      id_anuncio_inmueble,
      id_emisor,
      id_receptor
    );

    return res.status(201).json({
        ok: true,
        mensaje: 'Mensaje enviado',
        id_mensaje: nuevoMensaje.insertId
    })


  } catch (error) {
    return next(error);
  }
}


export default {
  mostrarRecibidos,
  mostrarEnviados,
  mostrarMensajes,
  enviarMensaje
};
