import incidencia from '../bbdd/queries/usuario_logueado/incidencia.js';

const MAX_DESCRIPCION = 500;
const MAX_RESPUESTA = 500;
const estados_validos = ['abierta', 'en_proceso', 'resuelta']; // ajusta a tu ENUM real
const origenes = ['valoracion', 'inmueble'];

export async function crearIncidencia(req, res) {
  try {
    const id_usuario = req.usuario.id; // autenticado por JWT
    const { tipo, descripcion, id_valoracion, id_anuncio_inmueble } = req.body;

    // id_usuario (autenticado)
    if (!id_usuario) {
      return res.status(401).json({ error: 'Usuario no autenticado' });
    }

    // tipo obligatorio y no vacío
    if (!tipo || typeof tipo !== 'string' || tipo.trim() === '') {
      return res.status(400).json({ error: 'El tipo es obligatorio' });
    }

    // descripcion obligatoria, no vacía y dentro de la longitud máxima
    if (!descripcion || typeof descripcion !== 'string' || descripcion.trim() === '') {
      return res.status(400).json({ mensaje: 'La descripción es obligatoria' });
    }
    if (descripcion.trim().length > MAX_DESCRIPCION) {
      return res.status(400).json({ mensaje: `La descripción no puede superar ${MAX_DESCRIPCION} caracteres` });
    }

    // id_valoracion o id_anuncio_inmueble según corresponda (solo uno)
    if (!id_valoracion && !id_anuncio_inmueble) {
      return res.status(400).json({ mensaje: 'Indica id_valoracion o id_anuncio_inmueble' });
    }
    if (id_valoracion && id_anuncio_inmueble) {
      return res.status(400).json({ mensaje: 'Indica solo uno: id_valoracion o id_anuncio_inmueble' });
    }

    let id_incidencia;

    if (id_valoracion) {
      id_incidencia = await incidencia.crearIncidenciaValoracion(
        tipo.trim(), descripcion.trim(), id_usuario, id_valoracion
      );
    } else {
      id_incidencia = await incidencia.crearIncidenciaInmueble(
        tipo.trim(), descripcion.trim(), id_usuario, id_anuncio_inmueble
      );
    }

    return res.status(201).json({ id_incidencia, mensaje: 'Incidencia registrada' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error del servidor' });
  }
}

// GET /api/incidencias
export async function consultarIncidencias(req, res) {
  try {
    const id_usuario = req.usuario.id;
    const rol = req.usuario.rol;

    // rol obligatorio ('administrador' ve todas; usuario normal solo las suyas)
    if (!id_usuario || !rol) {
      return res.status(401).json({ mensaje: 'Usuario o rol no válido' });
    }

    const valoraciones = await incidencia.consultarIncidenciasValoracion(rol, id_usuario);
    const inmuebles = await incidencia.consultarIncidenciasInmueble(rol, id_usuario);

    return res.status(200).json({ valoraciones, inmuebles });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error del servidor' });
  }
}

// PUT /api/incidencias/:id   body: { origen, estado, respuesta }
export async function actualizarIncidencia(req, res) {
  try {
    const { id } = req.params;
    const { origen, estado, respuesta } = req.body;

    // solo el administrador gestiona incidencias
    if (req.usuario.rol !== 'administrador') {
      return res.status(403).json({ mensaje: 'Solo el administrador puede gestionar incidencias' });
    }

    // identificador obligatorio
    if (!id) {
      return res.status(400).json({ mensaje: 'El id de la incidencia es obligatorio' });
    }

    // origen válido (decide la tabla)
    if (!origenes.includes(origen)) {
      return res.status(400).json({ mensaje: "origen debe ser 'valoracion' o 'inmueble'" });
    }

    // estado válido del ENUM
    if (!estados_validos.includes(estado)) {
      return res.status(400).json({ mensaje: `Estado no válido. Usa: ${estados_validos.join(', ')}` });
    }

    // respuesta obligatoria, no vacía y con longitud máxima
    if (!respuesta || typeof respuesta !== 'string' || respuesta.trim() === '') {
      return res.status(400).json({ mensaje: 'La respuesta es obligatoria' });
    }
    if (respuesta.trim().length > MAX_RESPUESTA) {
      return res.status(400).json({ mensaje: `La respuesta no puede superar ${MAX_RESPUESTA} caracteres` });
    }

    let filas;

    if (origen === 'valoracion') {
      filas = await incidencia.actualizarIncidenciaValoracion(estado, respuesta.trim(), id);
    } else {
      filas = await incidencia.actualizarIncidenciaInmueble(estado, respuesta.trim(), id);
    }

    if (filas === 0) {
      return res.status(404).json({ mensaje: 'Incidencia no encontrada' });
    }

    return res.status(200).json({ mensaje: 'Incidencia actualizada' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error del servidor' });
  }
}

// DELETE /api/incidencias/:id?origen=valoracion
export async function eliminarIncidencia(req, res) {
  try {
    const { id } = req.params;
    const { origen } = req.query;

    // identificador obligatorio
    if (!id) {
      return res.status(400).json({ mensaje: 'El id de la incidencia es obligatorio' });
    }

    // origen válido (decide la tabla)
    if (!origenes.includes(origen)) {
      return res.status(400).json({ mensaje: "origen debe ser 'valoracion' o 'inmueble'" });
    }

    let filas;

    // la query solo borra si estado = 'resuelta'
    if (origen === 'valoracion') {
      filas = await incidencia.eliminarIncidenciaValoracion(id);
    } else {
      filas = await incidencia.eliminarIncidenciaInmueble(id);
    }

    if (filas === 0) {
      return res.status(404).json({ mensaje: 'Incidencia no encontrada o no está resuelta' });
    }

    return res.status(200).json({ mensaje: 'Incidencia eliminada' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error del servidor' });
  }
}

export default {
  crearIncidencia,
  consultarIncidencias,
  actualizarIncidencia,
  eliminarIncidencia
};