import tareaHogar from '../bbdd/queries/usuario_logueado/tarea_hogar.js';

function textoVacio(valor) {
  return typeof valor !== 'string' || valor.trim() === '';
}

function fechaValida(fecha) {
  return typeof fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(fecha);
}

function estadoValido(estado) {
  return estado === 'pendiente' || estado === 'finalizada';
}

export async function crearTarea(req, res) {

  try {
    const { id_inmueble, nombre_tarea, descripcion, fecha_asignacion, fecha_limite } = req.body;
    const id_usuario = req.usuario.id_usuario;
    if (!id_inmueble || !id_usuario) {
      return res.status(400).json({
        ok: false,
        mensaje: "id_inmueble e id_usuario son obligatorios."
      });
    }

    if (textoVacio(nombre_tarea) || nombre_tarea.length > 100) {
      return res.status(400).json({
        ok: false,
        mensaje: "nombre_tarea es obligatorio (máximo 100 caracteres)."
      });
    }

    if (textoVacio(descripcion)) {
      return res.status(400).json({
        ok: false,
        mensaje: "La descripción es obligatoria."
      });
    }

    if (!fechaValida(fecha_asignacion)) {
      return res.status(400).json({
        ok: false,
        mensaje: "fecha_asignacion es obligatoria y debe tener formato AAAA-MM-DD."
      });
    }

    // La fecha límite es opcional, pero si se envía tiene que ser válida y no anterior a la asignación
    if (fecha_limite) {
      if (!fechaValida(fecha_limite)) {
        return res.status(400).json({
          ok: false,
          mensaje: "fecha_limite debe tener formato AAAA-MM-DD."
        });
      }

      if (fecha_limite < fecha_asignacion) {
        return res.status(400).json({
          ok: false,
          mensaje: "fecha_limite no puede ser anterior a fecha_asignacion."
        });
      }
    }
    // Comprobamos que el usuario pertenece al inmueble con contrato activo
    const pertenece = await tareaHogar.comprobarPertenencia(id_inmueble, id_usuario);

    if (!pertenece) {
      return res.status(403).json({
        ok: false,
        mensaje: "El usuario no pertenece a este inmueble con un contrato activo."
      });
    }

    const datos = await tareaHogar.crearTarea(
      id_inmueble,
      id_usuario,
      nombre_tarea.trim(),
      descripcion.trim(),
      fecha_asignacion,
      fecha_limite || null
    );

    return res.status(201).json({
      ok: true,
      mensaje: "Tarea creada correctamente.",
      id_tarea: datos.insertId
    });

  } catch (error) {

    console.error("Error al crear la tarea:", error);

    return res.status(500).json({
      ok: false,
      mensaje: "Error interno al crear la tarea."
    });
  }
}

export async function consultarTareas(req, res) {


  try {
    const { id_inmueble, id_usuario, estado, fecha_limite } = req.query;

    if (!id_inmueble || isNaN(id_inmueble)) {
      return res.status(400).json({
        ok: false,
        mensaje: "id_inmueble es obligatorio."
      });
    }

    if (id_usuario && isNaN(id_usuario)) {
      return res.status(400).json({
        ok: false,
        mensaje: "id_usuario debe ser un número."
      });
    }

    if (estado && !estadoValido(estado)) {
      return res.status(400).json({
        ok: false,
        mensaje: "estado debe ser 'pendiente' o 'finalizada'."
      });
    }

    if (fecha_limite && !fechaValida(fecha_limite)) {
      return res.status(400).json({
        ok: false,
        mensaje: "fecha_limite debe tener formato AAAA-MM-DD."
      });
    }
    const datos = await tareaHogar.consultarTareas(
      id_inmueble,
      id_usuario || null,
      estado || null,
      fecha_limite || null
    );

    return res.json({
      ok: true,
      tareas: datos
    });
  } catch (error) {

    console.error("Error al consultar las tareas:", error);

    return res.status(500).json({
      ok: false,
      mensaje: "Error interno al consultar las tareas."
    });
  }
}

export async function actualizarTarea(req, res) {
  const { id_tarea, id_inmueble, id_usuario, nombre_tarea, descripcion, fecha_limite, estado } = req.body;

  if (!id_tarea || !id_inmueble) {
    return res.status(400).json({
      ok: false,
      mensaje: "id_tarea e id_inmueble son obligatorios."
    });
  }

  if (!id_usuario) {
    return res.status(400).json({
      ok: false,
      mensaje: "id_usuario es obligatorio."
    });
  }

  if (textoVacio(nombre_tarea) || nombre_tarea.length > 100) {
    return res.status(400).json({
      ok: false,
      mensaje: "nombre_tarea no puede estar vacío (máximo 100 caracteres)."
    });
  }

  if (textoVacio(descripcion)) {
    return res.status(400).json({
      ok: false,
      mensaje: "La descripción no puede estar vacía."
    });
  }

  if (!estadoValido(estado)) {
    return res.status(400).json({
      ok: false,
      mensaje: "estado debe ser 'pendiente' o 'finalizada'."
    });
  }

  if (fecha_limite && !fechaValida(fecha_limite)) {
    return res.status(400).json({
      ok: false,
      mensaje: "fecha_limite debe tener formato AAAA-MM-DD."
    });
  }

  try {
    const datos = await tareaHogar.actualizarTarea(
      id_tarea,
      id_inmueble,
      id_usuario,
      nombre_tarea.trim(),
      descripcion.trim(),
      fecha_limite || null,
      estado
    );

    if (datos.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: "La tarea no existe en este inmueble."
      });
    }

    return res.json({
      ok: true,
      mensaje: "Tarea actualizada correctamente."
    });
  } catch (error) {
    console.error("Error al actualizar la tarea:", error);
    return res.status(500).json({
      ok: false,
      mensaje: "Error interno al actualizar la tarea."
    });
  }
}

export async function eliminarTarea(req, res) {
  let id_tarea = req.params.id_tarea;
  let id_inmueble = req.query.id_inmueble;

  // Si el id de la tarea no llegó por la URL, lo buscamos en el body
  if (!id_tarea && req.body) {
    id_tarea = req.body.id_tarea;
  }

  // Si el id del inmueble no llegó por la query, lo buscamos en el body
  if (!id_inmueble && req.body) {
    id_inmueble = req.body.id_inmueble;
  }

  if (!id_tarea || !id_inmueble) {
    return res.status(400).json({
      ok: false,
      mensaje: "id_tarea e id_inmueble son obligatorios."
    });
  }

  try {
    const datos = await tareaHogar.eliminarTarea(id_tarea, id_inmueble);

    // Si la consulta no afectó a ninguna fila (la tarea no existe en ese inmueble)
    if (datos.affectedRows === 0) {
      // Respondemos 404 con ok:false y un mensaje, y cortamos con return
      return res.status(404).json({
        ok: false,
        mensaje: "La tarea no existe en este inmueble."
      });
    }

    return res.json({
      ok: true,
      mensaje: "Tarea eliminada correctamente."
    });
  } catch (error) {
    console.error("Error al eliminar la tarea:", error);
    return res.status(500).json({
      ok: false,
      mensaje: "Error interno al eliminar la tarea."
    });
  }
}