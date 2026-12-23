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

    const body = req.body;

    const id_inmueble = Number(body.id_inmueble);

    if (!Number.isInteger(id_inmueble) || id_inmueble <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del inmueble no es válido'
      })
    }

    //usuario a quien se le asigna tarea
    const id_tareaAsignada = body.id_usuario ? Number(body.id_usuario) : id_usuario;

    if (!Number.isInteger(id_tareaAsignada) || id_tareaAsignada <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del usuario no es válido, para asignarle una tarea'
      })
    }

    const usuarioCreaTarea = await tareaHogar.comprobarPertenencia(id_inmueble, id_usuario);

    if (!usuarioCreaTarea) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El usuario que crea la tarea no pertenece a este inmueble'
      })
    }

    //usuario que crea tarea (tiene que tener contrato activo inmueble)
    if (id_tareaAsignada !== id_usuario) {
      const usuarioTieneContrato = await tareaHogar.comprobarPertenencia(id_inmueble, id_tareaAsignada);
      if (!usuarioTieneContrato) {
        return res.status(400).json({
          ok: false,
          mensaje: 'El usuario que crea la tarea no pertenece a este inmueble'
        })
      }
    }

    const texto = {};
    const campos = ['nombre_tarea', 'descripcion'];

    for (let i = 0; i < campos.length; i++) {
      const campo = campos[i];

      if (typeof body[campo] !== 'string' || body[campo].trim() === '') {
        return res.status(400).json({
          ok: false,
          mensaje: `El campo ${campo} es obligatorio y no puede estar vacío`
        })
      }
      texto[campo] = body[campo].trim();
    }

    if (texto.nombre_tarea.length > 100) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El nombre de la tarea no puede superar los 100 carácteres'
      })
    }


    //fechas
    const fechas = {};
    const campos_fecha = ['fecha_asignacion', 'fecha_limite'];

    for (let i = 0; i < campos_fecha.length; i++) {
      const campo = campos_fecha[i];
      const valor = body[campo];

      if (campo === 'fecha_limite' && !valor) {
        fechas[campo] = null;
      } else {
        //comprueba formato || comprueba que sea una fecha
        if (!/^\d{4}-\d{2}-\d{2}$/.test(valor) || isNaN(Date.parse(valor))) {
          return res.status(400).json({
            ok: false,
            mensaje: `El campo ${campo} no es una fecha válida (AAAA-MM-DD)`
          })
        }

        fechas[campo] = valor;
      }

    }

    if (fechas.fecha_limite !== null && fechas.fecha_limite < fechas.fecha_asignacion) {
      return res.status(400).json({
        ok: false,
        mensaje: 'La fecha límite no puede ser anterior a la fecha de asignación'
      })
    }

    const resultadoCrearTarea = await tareaHogar.crearTarea(id_inmueble, id_tareaAsignada, texto.nombre_tarea, texto.descripcion, fechas.fecha_asignacion, fechas.fecha_limite);

    return res.status(201).json({
      ok: true,
      mensaje: 'Tarea creada con éxito',
      id_tarea: resultadoCrearTarea.insertId
    })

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

    const query = req.query;

    const id_inmueble = Number(query.id_inmueble);

    if (!Number.isInteger(id_inmueble) || id_inmueble <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del inmueble no es válido'
      })
    }

    const usuarioCreaTarea = await tareaHogar.comprobarPertenencia(id_inmueble, id_usuario);

    if (!usuarioCreaTarea) {
      return res.status(400).json({
        ok: false,
        mensaje: 'No perteneces a este inmueble'
      })
    }

    //filtros opcionales que no vienen null
    let id_filtro = null;

    if (query.id_usuario) {
      id_filtro = Number(query.id_usuario);

      if (!Number.isInteger(id_filtro) || id_filtro <= 0) {
        return res.status(400).json({
          ok: false,
          mensaje: 'El id del usuario no es válido'
        })
      }
    }

    const estados_validos = ['pendiente', 'finalizada'];
    const estado = query.estado || null;

    if (estado && !estados_validos.includes(estado)) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El estado no es válido'
      })
    }


    let fecha_limite = null;

    if (query.fecha_limite) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(query.fecha_limite) || isNaN(Date.parse(query.fecha_limite))) {
        return res.status(400).json({
          ok: false,
          mensaje: 'La fecha límite no es válida (AAAA-MM-DD)'
        })
      }

      fecha_limite = query.fecha_limite;
    }

    const tareas = await tareaHogar.consultarTareas(id_inmueble, id_filtro, estado, fecha_limite);

    return res.status(200).json({
      ok: true,
      tareas
    })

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

    const body = req.body;

    const id_tarea = Number(body.id_tarea);
    const id_inmueble = Number(body.id_inmueble);

    if (!Number.isInteger(id_tarea) || id_tarea <= 0 || !Number.isInteger(id_inmueble) || id_inmueble <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id de la tarea y el id del inmueble son obligatorios'
      })
    }

    const id_asignado = Number(body.id_usuario);

    if (!Number.isInteger(id_asignado) || id_asignado <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del usuario asignado no es válido'
      })
    }

    const pertenece = await tareaHogar.comprobarPertenencia(id_inmueble, id_usuario);

    if (!pertenece) {
      return res.status(403).json({
        ok: false,
        mensaje: 'No pertenece a este inmueble'
      })
    }

    if (id_asignado !== id_usuario) {
      const asignadoPertenece = await tareaHogar.comprobarPertenencia(id_inmueble, id_asignado);

      if (!asignadoPertenece) {
        return res.status(400).json({
          ok: false,
          mensaje: 'El usuario asignado no pertenece a este inmueble'
        })
      }
    }

    const texto = {};
    const campos = ['nombre_tarea', 'descripcion'];

    for (let i = 0; i < campos.length; i++) {
      const campo = campos[i];

      if (typeof body[campo] !== 'string' || body[campo].trim() === '') {
        return res.status(400).json({
          ok: false,
          mensaje: `El campo ${campo} es obligatorio y no puede estar vacío`
        })
      }

      texto[campo] = body[campo].trim();
    }

    if (texto.nombre_tarea.length > 100) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El nombre de la tarea no puede superar los 100 carácteres'
      })
    }

    const estados_validos = ['pendiente', 'finalizada'];

    if (!estados_validos.includes(body.estado)) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El estado no es válido debe ser (pendiente o finalizada)'
      })
    }

    let fecha_limite = null;

    if (body.fecha_limite) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(body.fecha_limite) || isNaN(Date.parse(body.fecha_limite))) {
        return res.status(400).json({
          ok: false,
          mensaje: 'La fecha límite no es válida debe ser (AAAA-MM-DD)'
        })
      }
      fecha_limite = body.fecha_limite;
    }

    const resultado = await tareaHogar.actualizarTarea(id_tarea, id_inmueble, id_asignado, texto.nombre_tarea, texto.descripcion, fecha_limite, body.estado);

    //si no existe la tarea en el inmueble saldra 0 filas
    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'La tarea no existe en este inmueble'
      })
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Tarea actualizada con éxito'
    })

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

    const id_tarea = Number(req.params.id_tarea);
    const id_inmueble = Number(req.query.id_inmueble);

    if (!Number.isInteger(id_tarea) || id_tarea <= 0 || !Number.isInteger(id_inmueble) || id_inmueble <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id de la tarea y el del inmueble es obligatorio'
      })
    }

    const pertenece = await tareaHogar.comprobarPertenencia(id_inmueble, id_usuario);

    if (!pertenece) {
      return res.status(403).json({
        ok: false,
        mensaje: 'No perteneces a este inmueble'
      })
    }

    const resultado = await tareaHogar.eliminarTarea(id_tarea, id_inmueble);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'La tarea no existe en este inmueble'
      })
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Tarea eliminada con éxito'
    })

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