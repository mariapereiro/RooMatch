import gastos from '../bbdd/queries/usuario_logueado/gastos.js';

export async function crearGasto(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const { id_inmueble, concepto, importe_total, fecha_emision, importeIndividual } = req.body;

    //Date.parse : convierte texto a nº
    if (!id_inmueble || typeof concepto !== 'string' || !concepto.trim() || concepto.trim().length > 500 || !fecha_emision || isNaN(Date.parse(fecha_emision))) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Todos los campos deben estar rellenos'
      })
    }

    if (!Number.isFinite(Number(importe_total)) || Number(importe_total) <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El importe debe ser mayor a 0'
      })
    }

    //comprobar que sea array
    if (!Array.isArray(importeIndividual)) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Las cuotas deben estar en una lista'
      })
    }


    if (importeIndividual.length === 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Debe haber al menos un importe en el reparto'
      })
    }

    //mira repetidos y suma importes indivi
    const usuarios = [];
    let suma = 0;

    //varios usuarios
    for (let i = 0; i < importeIndividual.length; i++) {
      const cuota = importeIndividual[i];

      //comprueba cada user
      if (!cuota || !cuota.id_usuario || !Number.isFinite(Number(cuota.importe)) || Number(cuota.importe) <= 0 || Number(cuota.importe) <= 0 || usuarios.includes(Number(cuota.id_usuario))) {

        return res.status(400).json({
          ok: false,
          mensaje: 'Los datos no son válidos'
        })
      }

      usuarios.push(Number(cuota.id_usuario));
      suma += Number(cuota.importe);

      const contrato = await gastos.comprobarContratoActivo(id_inmueble, cuota.id_usuario);

      if (!contrato) {
        return res.status(400).json({
          ok: false,
          mensaje: 'Hay usuarios en el reparto sin contrato activo en este inmueble'
        })
      }
    }

    //toFixed: deja dos decimales
    if (suma.toFixed(2) !== Number(importe_total).toFixed(2)) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Las cuotas no suman el importe total'
      })
    }

    const gasto = await gastos.insertarGastoCompartido(id_inmueble, concepto.trim(), importe_total, fecha_emision);

    for (let i = 0; i < importeIndividual.length; i++) {
      await gastos.insertarGastosUsuario(
        gasto.insertId,
        importeIndividual[i].id_usuario,
        importeIndividual[i].importe
      )
    }

    return res.status(201).json({
      ok: true,
      mensaje: 'Gasto creado con éxito',
      id_gasto_compartido: gasto.insertId
    })


  } catch (error) {
    return next(error);
  }
}


export async function modificarGasto(req, res, next) {
  try {

    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const { id_gasto_compartido, concepto, importe_total, fecha_emision } = req.body;

    if (!id_gasto_compartido) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del gasto es obligatorio'
      })
    }

    //Date.parse : sea fecha válida Año-Mes-Dia
    if (typeof concepto !== 'string' || !concepto.trim() || concepto.trim().length > 500 || !fecha_emision || isNaN(Date.parse(fecha_emision))) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Todos los campos deben estar rellenos'
      })
    }

    if (!Number.isFinite(Number(importe_total)) || Number(importe_total) <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El importe debe ser mayor que 0'
      })
    }

    const modificarGasto = await gastos.modificarGasto(id_gasto_compartido, concepto.trim(), importe_total, fecha_emision);

    //no está pendiente o no existe
    if (modificarGasto.affectedRows === 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El gasto no existe o no está pendiente'
      })
    }

    return res.json({
      ok: true,
      mensaje: "Gasto actualizado correctamente."
    });

  } catch (error) {

    return next(error);
  }
}

export async function eliminarGasto(req, res, next) {

  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    //gasto que quieres modificar
    const { id_gasto_compartido } = req.params;

    if (!id_gasto_compartido || isNaN(id_gasto_compartido)) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del gasto no es válido'
      })
    }

    const eliminar = await gastos.eliminarGasto(id_gasto_compartido);

    // Si no se borró ninguna fila, el gasto no existe
    if (eliminar.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: "El gasto no existe."
      });
    }

    return res.json({
      ok: true,
      mensaje: "Gasto eliminado correctamente."
    });

  } catch (error) {
    return next(error);
  }
}


export async function consultarGastos(req, res, next) {

  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const { id_inmueble, estado_pago, fecha_desde, fecha_hasta } = req.query;

    if (!id_inmueble) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del inmueble es obligatorio'
      })
    }

    if (estado_pago && estado_pago !== 'pendiente' && estado_pago !== 'pagado') {
      return res.status(400).json({
        ok: false,
        mensaje: 'El estado de pago no es válido'
      })
    }

    const filtrosGastos = await gastos.mostrarGastos(
      id_inmueble,
      estado_pago || null,
      fecha_desde || null,
      fecha_hasta || null
    )

    return res.json({
      ok: true,
      mensaje: 'Mostrar gastos con éxito',
      gastos: filtrosGastos
    });

  } catch (error) {
    return next(error);
  }
}

export async function consultarReparto(req, res, next) {

  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const { id_inmueble } = req.query;

    if (!id_inmueble) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del inmueble es obligatorio'
      })
    }

    const reparto = await gastos.mostrarReparto(id_inmueble);

    return res.status(200).json({
      ok: true,
      mensaje: 'Mostrar reparto con éxito',
      reparto
    })

  } catch (error) {
    return next(error);
  }
}

export async function pagarCuotaUsuario(req, res, next) {

  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const { id_gasto_usuario } = req.query;

    if (!id_gasto_usuario) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del importe es obligatorio'
      })
    }

    const pagar = await gastos.marcarGastoPagado(id_gasto_usuario, id_usuario);

    if (pagar.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'La cuota no existe'
      })
    }

    return res.json({
      ok: true,
      mensaje: 'Cuota pagada con éxito'
    });
  } catch (error) {
    return next(error);
  }
}


export default {
  crearGasto,
  modificarGasto,
  eliminarGasto,
  consultarGastos,
  consultarReparto,
  pagarCuotaUsuario
}