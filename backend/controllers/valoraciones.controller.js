// backend/controllers/valoraciones.controller.js
import valoracion from '../bbdd/queries/usuario_logueado/valoracion.js';

const MAX_COMENTARIO = 500;

export async function crearValoracion(req, res) {
  try {
    const id_autor = req.usuario.id; // usuario autenticado (ajusta al nombre de tu middleware)
    const { id_evaluado, puntuacion, comentario } = req.body;

    // id_autor e id_evaluado obligatorios
    if (!id_autor || !id_evaluado) {
      return res.status(400).json({ error: 'id_autor e id_evaluado son obligatorios' });
    }

    // id_autor <> id_evaluado
    if (Number(id_autor) === Number(id_evaluado)) {
      return res.status(400).json({ error: 'No puedes valorarte a ti mismo' });
    }

    // puntuacion entera entre 1 y 5
    if (!Number.isInteger(puntuacion) || puntuacion < 1 || puntuacion > 5) {
      return res.status(400).json({ error: 'La puntuación debe ser un entero entre 1 y 5' });
    }

    // longitud máxima del comentario
    if (comentario && comentario.length > MAX_COMENTARIO) {
      return res.status(400).json({ error: `El comentario no puede superar ${MAX_COMENTARIO} caracteres` });
    }

    // convivencia: ambos con contrato en el mismo inmueble
    const convivieron = await valoracion.comprobarConvivencia(id_autor, id_evaluado);
    if (convivieron === 0) {
      return res.status(403).json({ error: 'Solo puedes valorar a quien haya compartido piso contigo' });
    }

    // sin valoración duplicada
    const duplicada = await valoracion.buscarValoracionDuplicada(id_autor, id_evaluado);
    if (duplicada) {
      return res.status(409).json({ error: 'Ya has valorado a este usuario' });
    }

    // crear valoración
    const id_valoracion = await valoracion.crearValoracion(
      id_autor,
      id_evaluado,
      puntuacion,
      comentario || null
    );

    return res.status(201).json({ id_valoracion, mensaje: 'Valoración creada' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error del servidor' });
  }
}

// GET /api/valoraciones?id_evaluado=3  o  ?id_autor=3
export async function consultarValoraciones(req, res) {
  try {
    const { id_evaluado, id_autor } = req.query;

    // id_evaluado o id_autor obligatorio
    if (!id_evaluado && !id_autor) {
      return res.status(400).json({ error: 'Indica id_evaluado o id_autor' });
    }

    // valoraciones recibidas
    if (id_evaluado) {
      const datos = await valoracion.consultarPorEvaluado(id_evaluado);
      return res.status(200).json(datos);
    }

    // valoraciones hechas
    const datos = await valoracion.consultarPorAutor(id_autor);
    return res.status(200).json(datos);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error del servidor' });
  }
}

// DELETE /api/valoraciones/:id_valoracion
export async function eliminarValoracion(req, res) {
  try {
    const { id_valoracion } = req.params;
    const id_autor = req.usuario.id;

    // id_valoracion obligatorio
    if (!id_valoracion) {
      return res.status(400).json({ error: 'id_valoracion es obligatorio' });
    }

    const filasEliminadas = await valoracion.eliminarValoracion(id_valoracion, id_autor);

    // no existe o no es tuya
    if (filasEliminadas === 0) {
      return res.status(404).json({ error: 'Valoración no encontrada o no te pertenece' });
    }

    return res.status(200).json({ mensaje: 'Valoración eliminada' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error del servidor' });
  }
}

export default {
  crearValoracion,
  consultarValoraciones,
  eliminarValoracion
};