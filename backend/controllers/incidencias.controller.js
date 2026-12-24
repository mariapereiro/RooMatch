import incidencia from '../bbdd/queries/usuario_logueado/incidencia.js';



export async function crearIncidencia(req, res) {
  try {
    const MAX_DESCRIPCION = 100;


    const id_usuario = req.usuario.id_usuario; // autenticado por JWT
    const { tipo, descripcion, id_valoracion, id_anuncio_inmueble } = req.body;

    // id_usuario (autenticado)
    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'Usuario no autenticado'
      });
    }

    // tipo obligatorio y no vacío
    if (typeof tipo !== 'string' || tipo.trim() === '') {
      return res.status(400).json({
        ok: false,
        mensaje: 'El tipo es obligatorio'
      });
    }

    // descripcion obligatoria, no vacía y dentro de la longitud máxima
    if (typeof descripcion !== 'string' || descripcion.trim() === '') {
      return res.status(400).json({
        ok: false,
        mensaje: 'La descripción es obligatoria'
      });
    }

    if (descripcion.trim().length > MAX_DESCRIPCION) {
      return res.status(400).json({
        ok: false,
        mensaje: `La descripción no puede superar ${MAX_DESCRIPCION} caracteres`
      });
    }

    // id_valoracion o id_anuncio_inmueble según corresponda (solo uno)
    if (!id_valoracion && !id_anuncio_inmueble) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Indica id_valoracion o id_anuncio_inmueble'
      });
    }

    if (id_valoracion && id_anuncio_inmueble) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Indica solo uno: id_valoracion o id_anuncio_inmueble'
      });
    }

    const id_origen = Number(id_valoracion || id_anuncio_inmueble);

    if (!Number.isInteger(id_origen) || id_origen <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id de la valoración o del inmueble no es válido'
      })
    }


    if (id_valoracion) {
      await incidencia.crearIncidenciaValoracion(tipo.trim(), descripcion.trim(), id_usuario, id_origen);
    } else {
      await incidencia.crearIncidenciaInmueble(tipo.trim(), descripcion.trim(), id_usuario, id_origen);
    }

    return res.status(201).json({
      ok: true,
      mensaje: 'Incidencia registrada'
    });

  } catch (error) {
    return next(error);
  }
}

// GET /api/incidencias
export async function consultarIncidencias(req, res) {
  try {
    const id_usuario = req.usuario.id_usuario;
    const tipo_usuario = req.usuario.tipo_usuario;

    // rol obligatorio ('administrador' ve todas; usuario normal solo las suyas)
    if (!id_usuario || !tipo_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'Usuario o rol no válido'
      });
    }

    const valoraciones = await incidencia.consultarIncidenciasValoracion(tipo_usuario, id_usuario);
    const inmuebles = await incidencia.consultarIncidenciasInmueble(tipo_usuario, id_usuario);

    return res.status(200).json({
      ok: true,
      valoraciones, 
      inmuebles
    });
  } catch (error) {
    return next(error);
  }
}

// PUT /api/incidencias/:id   body: { origen, estado, respuesta }
export async function actualizarIncidencia(req, res) {
  try {
    const MAX_RESPUESTA = 100;
    const estados_validos = ['abierta','en_proceso','resuelta'];
    const origenes = ['valoracion','inmueble']

    const { origen, estado, respuesta } = req.body;

    // solo el administrador gestiona incidencias
    if (req.usuario.tipo_usuario !== 'administrador') {
      return res.status(403).json({
        ok: false,
        mensaje: 'Solo el administrador puede gestionar incidencias'
      });
    }

    const id = Number(req.params.id);

    // identificador obligatorio
    if (!Number.isInteger(id) || id <=0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id de la incidencia no es válido'
      });
    }

    // origen válido (decide la tabla)
    if (!origenes.includes(origen)) {
      return res.status(400).json({
        ok: false,
        mensaje: "origen debe ser 'valoracion' o 'inmueble'"
      });
    }

    // estado válido del ENUM
    if (!estados_validos.includes(estado)) {
      return res.status(400).json({
        ok: false,
        mensaje: `Estado no válido. Usa: ${estados_validos.join(', ')}`
      });
    }

    // respuesta obligatoria, no vacía y con longitud máxima
    if (typeof respuesta !== 'string' || respuesta.trim() === '') {
      return res.status(400).json({
        ok: false,
        mensaje: 'La respuesta es obligatoria'
      });
    }


    if (respuesta.trim().length > MAX_RESPUESTA) {
      return res.status(400).json({
        ok: false,
        mensaje: `La respuesta no puede superar ${MAX_RESPUESTA} caracteres`
      });
    }

    let filas;

    if (origen === 'valoracion') {
      filas = await incidencia.actualizarIncidenciaValoracion(estado, respuesta.trim(), id);
    } else {
      filas = await incidencia.actualizarIncidenciaInmueble(estado, respuesta.trim(), id);
    }

    if (filas === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Incidencia no encontrada'
      });
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Incidencia actualizada'
    });
  } catch (error) {
    return next(error);
  }
}

// DELETE /api/incidencias/:id?origen=valoracion
export async function eliminarIncidencia(req, res) {
  try {

    const origenes = ['valoracion','inmueble'];

    const { origen } = req.query;

    if(req.usuario.tipo_usuario !== 'administrador'){
      return res.status(403).json({
        ok: false,
        mensaje: 'Solo el administrador puede eliminar las incidencias'
      })
    }

    const id = Number(req.params.id);

    // identificador obligatorio
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id de la incidencia no es válido'
      });
    }

    // origen válido (decide la tabla)
    if (!origenes.includes(origen)) {
      return res.status(400).json({
        ok: false,
        mensaje: "origen debe ser 'valoracion' o 'inmueble'"
      });
    }

    let filas;

    // la query solo borra si estado = 'resuelta'
    if (origen === 'valoracion') {
      filas = await incidencia.eliminarIncidenciaValoracion(id);
    } else {
      filas = await incidencia.eliminarIncidenciaInmueble(id);
    }

    if (filas === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Incidencia no encontrada o no está resuelta'
      });
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Incidencia eliminada con éxito'
    });
  } catch (error) {
    return next(error);
  }
}

export default {
  crearIncidencia,
  consultarIncidencias,
  actualizarIncidencia,
  eliminarIncidencia
};