// backend/controllers/valoraciones.controller.js
import valoracion from '../bbdd/queries/usuario_logueado/valoracion_logueado.js';


export async function crearValoracion(req, res, next) {
  try {
    const id_autor = req.usuario.id_usuario; // usuario autenticado (ajusta al nombre de tu middleware)

    const { id_evaluado, puntuacion, comentario } = req.body;

    // id_autor e id_evaluado obligatorios
    if (!id_autor || !id_evaluado) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'id_autor e id_evaluado son obligatorios' 
      });
    }

    // id_autor <> id_evaluado
    if (Number(id_autor) === Number(id_evaluado)) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'No puedes valorarte a ti mismo' 
      });
    }

    // puntuacion entera entre 1 y 5
    if (!Number.isInteger(puntuacion) || puntuacion < 1 || puntuacion > 5) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'La puntuación debe ser un entero entre 1 y 5' 
      });
    }

    // longitud máxima del comentario
    if (comentario && (typeof comentario !== 'string' || comentario.length > 500)) {
      return res.status(400).json({ 
        ok: false,
        mensaje: `El comentario no puede superar 500 caracteres` 
      });
    }

    // convivencia: ambos con contrato en el mismo inmueble
    const convivieron = await valoracion.comprobarConvivencia(id_autor, id_evaluado);
    if (convivieron === 0) {
      return res.status(403).json({ 
        ok: false,
        mensaje: 'Solo puedes valorar a quien haya compartido piso contigo' 
      });
    }

    // sin valoración duplicada
    const duplicada = await valoracion.buscarValoracionDuplicada(id_autor, id_evaluado);
    if (duplicada) {
      return res.status(409).json({ 
        ok: false,
        mensaje: 'Ya has valorado a este usuario' 
      });
    }

    // crear valoración
    const id_valoracion = await valoracion.crearValoracion(
      id_autor,
      id_evaluado,
      puntuacion,
      comentario || null
    );

    return res.status(201).json({ 
      ok: true,
      id_valoracion, 
      mensaje: 'Valoración creada' 
    });
  } catch (error) {
    return next(error);
  }
}

// GET /api/valoraciones?id_evaluado=3  o  ?id_autor=3
export async function consultarValoraciones(req, res, next) {
  try {
    const { id_evaluado, id_autor } = req.query;

    // id_evaluado o id_autor obligatorio
    if (!id_evaluado && !id_autor) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'Indica id_evaluado o id_autor' 
      });
    }

    // valoraciones recibidas
    if (id_evaluado) {
      const datos = await valoracion.consultarPorEvaluado(id_evaluado);
      return res.status(200).json({
        ok: true,
        valoraciones: datos
       });
    }

    // valoraciones hechas
    const datos = await valoracion.consultarPorAutor(id_autor);
    return res.status(200).json({
      ok: true,
      valoraciones: datos
    });
    
  } catch (error) {
    return next(error);
  }
}

// DELETE /api/valoraciones/:id_valoracion
export async function eliminarValoracion(req, res, next) {
  try {
    const { id_valoracion } = req.params;
    const id_autor = req.usuario.id_usuario;

    // id_valoracion obligatorio
    if (!id_valoracion) {
      return res.status(400).json({ 
        ok: false,
        mensaje: 'id_valoracion es obligatorio' 
      });
    }

    const filasEliminadas = await valoracion.eliminarValoracion(id_valoracion, id_autor);

    // no existe o no es tuya
    if (filasEliminadas === 0) {
      return res.status(404).json({ 
        ok: false,
        mensaje: 'Valoración no encontrada o no te pertenece' 
      });
    }

    return res.status(200).json({ 
      ok: true,
      mensaje: 'Valoración eliminada' 
    });
  } catch (error) {
    return next(error);
  }
}

export default {
  crearValoracion,
  consultarValoraciones,
  eliminarValoracion
};