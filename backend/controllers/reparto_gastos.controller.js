import conexion from '../bbdd/conexion.js';
import gastosCompartidos from '../bbdd/queries/usuario_logueado/gasto_compartido.js';

function importeValido(valor) {
  const numero = Number(valor);

  //que es un numero y es mayor a 0
  if (isNaN(numero) || numero <= 0) {
    return false;
  }
  //deciamal(10,2)-> 10 numeros y 2 decimales
  if (numero >= 100000000) {
    return false;
  }
  //si el numero multiplicado lo redondeamos y lo dividimos y no sale el numero inical
  if (Math.round(numero * 100) / 100 !== numero) {
    return false;
  }

  return true;
}

function fechaValida(fecha) {
  //que sea un string y YYYY-MM-DD
  return typeof fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(fecha);
}

function comprobarFiltros(req, res, next) {
  const { id_inmueble, estado_pago, fecha_desde, fecha_hasta } = req.body;

  if (!id_inmueble || isNaN(id_inmueble)) {
    return "id_inmueble es obligatorio.";
  }

  if (estado_pago && estado_pago !== 'pendiente' && estado_pago !== 'pagado') {
    return "estado_pago debe ser 'pendiente' o 'pagado'.";
  }

  if (fecha_desde && !fechaValida(fecha_desde)) {
    return "fecha_desde debe tener formato AAAA-MM-DD.";
  }

  if (fecha_hasta && !fechaValida(fecha_hasta)) {
    return "fecha_hasta debe tener formato AAAA-MM-DD.";
  }

  if (fecha_desde && fecha_hasta && fecha_desde > fecha_hasta) {
    return "fecha_desde no puede ser posterior a fecha_hasta.";
  }

  return null;
}

async function crearGastoConCuotas(id_inmueble, concepto, importe_total, fecha_emision, cuotas) {
  // Pedimos UNA conexión al pool (la llamamos "con", no "conexion")

  try {
    // Empezamos la transacción(tiene que funcionar las dos cosas)
    gastosCompartidos.beginTransaction();

    // Guardamos el gasto y nos quedamos con su id
    const id_gasto_compartido = await gastosCompartidos.insertarGastoCompartido(id_inmueble, concepto, importe_total, fecha_emision);

    // Guardamos lo que le toca pagar a cada usuario
    await gastosCompartidos.insertarGastosUsuario(id_gasto_compartido, cuotas);

    // guardamos definitivamente
    await gastosCompartidos.commit();

    return { id_gasto_compartido };
  } catch (error) {
    // deshacemos todo lo que se hizo
    await gastosCompartidos.rollback();
    throw error;
  } 
}

export async function crearGasto(req, res) {
  const { id_inmueble, id_inquilino, concepto, importe_total, fecha_emision, cuotas } = req.body;

  if (!id_inmueble || !id_inquilino) {
    return res.status(400).json({
      ok: false,
      mensaje: "id_inmueble e id_inquilino son obligatorios."
    });
  }

  if (!concepto || concepto.trim() === '' || concepto.length > 500) {
    return res.status(400).json({
      ok: false,
      mensaje: "El concepto es obligatorio (máximo 500 caracteres)."
    });
  }

  // formato AAAA-MM-DD
  if (!fecha_emision || !/^\d{4}-\d{2}-\d{2}$/.test(fecha_emision)) {
    return res.status(400).json({
      ok: false,
      mensaje: "fecha_emision es obligatoria y debe tener formato AAAA-MM-DD."
    });
  }

  if (!importeValido(importe_total)) {
    return res.status(400).json({
      ok: false,
      mensaje: "importe_total debe ser mayor que 0 y tener máximo 2 decimales."
    });
  }

  // Comprobamos que cuotas sea un array con al menos una cuota
  if (!Array.isArray(cuotas) || cuotas.length === 0) {
    return res.status(400).json({
      ok: false,
      mensaje: "Debes indicar al menos una cuota."
    });
  }

  // Comprobamos cada cuota y vamos sumando sus importes
  let sumaCuotas = 0;

  for (let i = 0; i < cuotas.length; i++) {
    const cuota = cuotas[i];

    if (!cuota.id_usuario) {
      return res.status(400).json({
        ok: false,
        mensaje: "Cada cuota necesita un id_usuario."
      });
    }

    if (!importeValido(cuota.importe)) {
      return res.status(400).json({
        ok: false,
        mensaje: "El importe de cada cuota debe ser mayor que 0 y tener máximo 2 decimales."
      });
    }

    sumaCuotas = sumaCuotas + Number(cuota.importe);
  }

  // La suma de las cuotas tiene que ser igual al importe total
  if (sumaCuotas.toFixed(2) !== Number(importe_total).toFixed(2)) {
    return res.status(400).json({
      ok: false,
      mensaje: "La suma de las cuotas no coincide con el importe_total."
    });
  }

  try {
    // Comprobamos que el inquilino tiene un contrato activo en ese inmueble
    const contrato = await gastosCompartidos.comprobarContratoActivo(id_inmueble, id_inquilino);

    if (!contrato) {
      return res.status(403).json({
        ok: false,
        mensaje: "No existe un contrato activo para este inmueble e inquilino."
      });
    }

    // Creamos el gasto y sus cuotas
    const resultado = await crearGastoConCuotas(id_inmueble, concepto.trim(), importe_total, fecha_emision, cuotas);

    return res.status(201).json({
      ok: true,
      mensaje: "Gasto compartido creado correctamente.",
      id_gasto_compartido: resultado.id_gasto_compartido
    });

  } catch (error) {
    console.error("Error al crear el gasto compartido:", error);
    return res.status(500).json({
      ok: false,
      mensaje: "Error interno al crear el gasto compartido."
    });
  }
}

export async function modificarGasto(req, res) {
  const { id_gasto_compartido, concepto, importe_total, fecha_emision } = req.body;

  if (!id_gasto_compartido) {
    return res.status(400).json({
      ok: false,
      mensaje: "id_gasto_compartido es obligatorio."
    });
  }

  if (!concepto || concepto.trim() === '' || concepto.length > 500) {
    return res.status(400).json({
      ok: false,
      mensaje: "El concepto es obligatorio (máximo 500 caracteres)."
    });
  }

  if (!fechaValida(fecha_emision)) {
    return res.status(400).json({
      ok: false,
      mensaje: "fecha_emision es obligatoria y debe tener formato AAAA-MM-DD."
    });
  }

  if (!importeValido(importe_total)) {
    return res.status(400).json({
      ok: false,
      mensaje: "importe_total debe ser mayor que 0 y tener máximo 2 decimales."
    });
  }

  try {
    const datos = await gastosCompartidos.modificarGasto(id_gasto_compartido, concepto.trim(), importe_total, fecha_emision);

    if (datos.affectedRows === 0) {
      return res.status(409).json({
        ok: false,
        mensaje: "El gasto no existe o ya está pagado, por lo que no se puede modificar."
      });
    }

    return res.json({
      ok: true,
      mensaje: "Gasto actualizado correctamente."
    });
  } catch (error) {

    console.error("Error al modificar el gasto:", error);

    return res.status(500).json({
      ok: false,
      mensaje: "Error interno al modificar el gasto."
    });
  }
}

export async function eliminarGasto(req, res) {
  let id_gasto_compartido = req.params.id_gasto_compartido;

  // Si el id no llegó por la URL, lo buscamos en el body
  if (!id_gasto_compartido && req.body) {
    id_gasto_compartido = req.body.id_gasto_compartido;
  }

  if (!id_gasto_compartido) {
    return res.status(400).json({
      ok: false,
      mensaje: "id_gasto_compartido es obligatorio."
    });
  }

  try {
    const datos = await gastosCompartidos.eliminarGasto(id_gasto_compartido);

    // Si no se borró ninguna fila, el gasto no existe
    if (datos.affectedRows === 0) {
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
    console.error("Error al eliminar el gasto:", error);

    return res.status(500).json({ 
      ok: false, 
      mensaje: "Error interno al eliminar el gasto." 
    });
  }
}

export async function consultarGastos(req, res) {
  const mensajeError = comprobarFiltros(req.query);

  if (mensajeError) {
    return res.status(400).json({
      ok: false,
      mensaje: mensajeError
    });
  }
  const { id_inmueble, estado_pago, fecha_desde, fecha_hasta } = req.query;

  try {
    const datos = await gastosCompartidos.consultarGastos(
      id_inmueble,
      estado_pago || null,
      fecha_desde || null,
      fecha_hasta || null
    );

    return res.json({ 
      ok: true, 
      gastos: datos 
    });
  } catch (error) {

      console.error("Error al consultar los gastos:", error);

    return res.status(500).json({ 
      ok: false, 
      mensaje: "Error interno al consultar los gastos." 
    });
  }
}

export async function consultarReparto(req, res) {
  const mensajeError = comprobarFiltros(req.query);

  if (mensajeError) {
    return res.status(400).json({ 
      ok: false, 
      mensaje: mensajeError 
    });
  }

  const { id_inmueble, estado_pago, fecha_desde, fecha_hasta } = req.query;

  try {
    const filas = await gastosCompartidos.consultarGastos(id_inmueble, estado_pago || null, fecha_desde || null, fecha_hasta || null);

    // La query devuelve una fila por cuota, así que agrupamos por gasto
    const gastos = [];

    for (let i = 0; i < filas.length; i++) {
      const fila = filas[i];

      // Buscamos si este gasto ya está en la lista
      let gasto = gastos.find(gasto => gasto.id_gasto_compartido === fila.id_gasto_compartido);

      // Si no está, lo añadimos con la lista de cuotas vacía
      if (!gasto) {
        gasto = {
          id_gasto_compartido: fila.id_gasto_compartido,
          id_inmueble: fila.id_inmueble,
          concepto: fila.concepto,
          importe_total: fila.importe_total,
          fecha_emision: fila.fecha_emision,
          estado_pago: fila.estado_pago,
          cuotas: []
        };
        gastos.push(gasto);
      }

      if (fila.id_gasto_usuario) {
        gasto.cuotas.push({
          id_gasto_usuario: fila.id_gasto_usuario,
          id_usuario: fila.id_usuario,
          importe: fila.importe,
          estado_cuota: fila.estado_cuota
        });
      }
    }

    return res.json({ 
      ok: true, 
      gastos: gastos 
    });
  } catch (error) {
    console.error("Error al consultar el reparto:", error);
    return res.status(500).json({
      ok: false,
      mensaje: "Error interno al consultar el reparto."
    });
  }
}

export async function pagarCuotaUsuario(req, res) {
 const { id_gasto_usuario } = req.body; 
 const id_usuario = req.usuario.id_usuario;

  if (!id_gasto_usuario || !id_usuario) {
    return res.status(400).json({
      ok: false,
      mensaje: "id_gasto_usuario e id_usuario son obligatorios."
    });
  }

  try {
    //Marcamos la cuota de este usuario como 'pagado'
    const datos = await gastosCompartidos.marcarCuotaPagada(id_gasto_usuario, id_usuario);

    if (datos.affectedRows === 0) {
      return res.status(404).json({ 
        ok: false, 
        mensaje: "La cuota no existe, no pertenece a este usuario o ya estaba pagada." 
      });
    }

    //Buscamos a qué gasto compartido pertenece
    const id_gasto_compartido = await gastosCompartidos.obtenerIdGastoCompartido(id_gasto_usuario);

    //Contamos cuántas cuotas siguen pendientes
    const pendientes = await gastosCompartidos.contarCuotasPendientes(id_gasto_compartido);

    //Si no queda ninguna, el gasto compartido pasa a 'pagado'
    let gastoSaldado = false;

    if (pendientes === 0) {
      await gastosCompartidos.marcarGastoPagado(id_gasto_compartido);
      gastoSaldado = true;

      console.log("¡Todos han pagado! Gasto compartido marcado como pagado.");
    }

    return res.json({
      ok: true,
      mensaje: gastoSaldado ? "Cuota pagada. El gasto compartido ha quedado saldado." : "Cuota pagada correctamente.",
      gastoSaldado: gastoSaldado
    });
  } catch (error) {
    console.error("Error al pagar la cuota:", error);
    return res.status(500).json({
      ok: false,
      mensaje: "Error interno al pagar la cuota."
    });
  }
}