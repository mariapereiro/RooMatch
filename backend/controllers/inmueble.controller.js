import inmueble from '../bbdd/queries/usuario_logueado/inmueble';
import usuario from '../bbdd/queries/usuarios.js';

export async function crearInmueble(req, res, next) {
  try {

    const id_usuario = req.usuario.id_usuario;

    const datosUsuario = await usuario.mostrarDatosPerfil(id_usuario);

    if (!datosUsuario || datosUsuario.tipo_usuario !== 'vendedor') {
      return res.status(403).json({
        ok: false,
        mensaje: 'Solo los vendedores pueden publicar inmuebles'
      })
    }

    const total = await inmueble.contarInmuebles(id_usuario);

    if (total >= 3) {
      return res.status(409).json({
        ok: false,
        mensaje: 'No puedes tener más de 3 inmuebles'
      })
    }

    const body = req.body;
    const datos = {};

    //campos texto
    const campos_texto = ['nombre', 'planta', 'descripcion'];

    for (let i = 0; i < campos_texto.length; i++) {
      const campo = campos_texto[i];

      if (body[campo] != null && typeof body[campo] !== 'string') {
        return res.status(400).json({
          ok: false,
          mensaje: `El campo ${campo} debe ser texto`
        })
      }

      datos[campo] = body[campo] ? body[campo].trim() : null;
    }

    if (!datos.nombre || datos.nombre.length > 100) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El nombre es obligatorio y debe tener máximo 100 carácteres'
      })
    }

    if (datos.planta && datos.planta.length > 50) {
      return res.status(400).json({
        ok: false,
        mensaje: 'La planta del inmueble debe tener máximo 50 carácteres'
      })
    }


    // campos nº
    const campos_numero = ['num_habitaciones', 'num_banios', 'superficie'];

    for (let i = 0; i < campos_numero.length; i++) {
      const campo = campos_numero[i];
      const valor = body[campo];

      if (valor == null || valor === '') {
        datos[campo] = null;
      } else {
        datos[campo] = Number(valor);

        if (!Number.isFinite(datos[campo]) || datos[campo] < 0 || datos[campo] > 99999999) {
          return res.status(400).json({
            ok: false,
            mensaje: `El campo ${campo} no es válido`
          })
        }

        if (campo !== 'superficie' && !Number.isInteger(datos[campo])) {
          return res.status(400).json({
            ok: false,
            mensaje: `El campo ${campo} debe ser un número entero`
          })
        }
      }
    }

    //campos opciones

    const valores_enum = {
      tipoInmueble: ['piso', 'casa', 'residencia'],
      eficiencia_energetica: ['alta', 'media', 'baja'],
      estado: ['obra nueva', 'buen estado', 'a reformar'],
      aire_acondicionado: ['si', 'no'],
      ascensor: ['si', 'no'],
      calefaccion: ['si', 'no']
    };

    const campos_enum = Object.keys(valores_enum);

    for (let i = 0; i < campos_enum.length; i++) {

      const campo = campos_enum[i];
      const valor = body[campo];

      if (!valor && campo !== 'tipoInmueble') {
        datos[campo] = null

      } else if (!valores_enum[campo].includes(valor)) {

        return res.status(400).json({
          ok: false,
          mensaje: `Valor no válido en ${campo}`
        })
      } else {
        datos[campo] = valor;
      }
    }

    const id_localizacion = Number(body.id_localizacion);

    if (!Number.isInteger(id_localizacion) || id_localizacion <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'La localización no es válida'
      })
    }

    const resultado = await inmueble.insertarInmueble(id_usuario, id_localizacion, datos);

    return res.status(201).json({
      ok: true,
      mensaje: 'Inmueble creado con éxito',
      id_inmueble: resultado.insertId
    })

  } catch (error) {
    return next(error);
  }
}

// vendedor
export async function consultarMisInmuebles(req, res, next) {
  try {
    const inmuebles = await inmueble.mostrarMisInmuebles(req.usuario.id_usuario);

    return res.status(200).json({
      ok: true,
      inmuebles
    })

  } catch (error) {
    return next(error);
  }
}


// comprador y vendedor(propietario)
export async function consultarDetalles(req, res, next) {
  try {

    const id_usuario = req.usuario.id_usuario;

    //ruta /:id_inmueble
    const id_inmueble = Number(req.params.id_inmueble);

    if (!Number.isInteger(id_inmueble) || id_inmueble <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del inmueble no es válido'
      })
    }

    const detalle = await inmueble.obtenerInmueble(id_inmueble);

    if (!detalle) {
      return res.status(404).json({
        ok: false,
        mensaje: 'El inmueble no existe'
      })
    }

    if (detalle.id_usuario !== id_usuario) {
      const datosUsuario = await usuario.mostrarDatosPerfil(id_usuario);

      if (!datosUsuario || datosUsuario.tipo_usuario !== 'comprador') {
        return res.status(403).json({
          ok: false,
          mensaje: 'No tienes permiso de ver este inmueble'
        })
      }

      if (!detalle.activa) {
        return res.status(404).json({
          ok: false,
          mensaje: 'El inmueble no existe'
        })
      }
    }

    const fotos = await inmueble.mostrarFotos(id_inmueble);
    const categorias = await inmueble.mostrarCategorias(id_inmueble);

    const verInmueble = { ...detalle, fotos, categorias };

    return res.status(200).json({
      ok: true,
      inmueble: verInmueble
    })


  } catch (error) {
    return next(error);
  }
}


export async function modificarInmueble(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    //ruta /:id_inmueble
    const id_inmueble = Number(req.params.id_inmueble);

    if (!Number.isInteger(id_inmueble) || id_inmueble <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del inmueble no es válido'
      })
    }

    const body = req.body;
    const datos = {};

    //campos texto
    const campos_texto = ['nombre', 'planta', 'descripcion'];

    for (let i = 0; i < campos_texto.length; i++) {
      const campo = campos_texto[i];

      if (body[campo] != null && typeof body[campo] !== 'string') {
        return res.status(400).json({
          ok: false,
          mensaje: `El campo ${campo} debe ser texto`
        })
      }

      datos[campo] = body[campo] ? body[campo].trim() : null;
    }

    if (!datos.nombre || datos.nombre.length > 100) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El nombre es obligatorio y debe tener máximo 100 carácteres'
      })
    }

    if (datos.planta && datos.planta.length > 50) {
      return res.status(400).json({
        ok: false,
        mensaje: 'La planta del inmueble debe tener máximo 50 carácteres'
      })
    }

    // campos nº
    const campos_numero = ['num_habitaciones', 'num_banios', 'superficie'];

    for (let i = 0; i < campos_numero.length; i++) {
      const campo = campos_numero[i];
      const valor = body[campo];

      if (valor == null || valor === '') {

        datos[campo] = null;

      } else {
        datos[campo] = Number(valor);

        if (!Number.isFinite(datos[campo]) || datos[campo] < 0 || datos[campo] > 99999999) {
          return res.status(400).json({
            ok: false,
            mensaje: `El campo ${campo} no es válido`
          })
        }

        if (campo !== 'superficie' && !Number.isInteger(datos[campo])) {
          return res.status(400).json({
            ok: false,
            mensaje: `El campo ${campo} debe ser un número entero`
          })
        }
      }
    }


    //campos opciones

    const valores_enum = {
      tipoInmueble: ['piso', 'casa', 'residencia'],
      eficiencia_energetica: ['alta', 'media', 'baja'],
      estado: ['obra nueva', 'buen estado', 'a reformar'],
      aire_acondicionado: ['si', 'no'],
      ascensor: ['si', 'no'],
      calefaccion: ['si', 'no']
    };

    const campos_enum = Object.keys(valores_enum);

    for (let i = 0; i < campos_enum.length; i++) {

      const campo = campos_enum[i];
      const valor = body[campo];

      if (!valor && campo !== 'tipoInmueble') {
        datos[campo] = null

      } else if (!valores_enum[campo].includes(valor)) {

        return res.status(400).json({
          ok: false,
          mensaje: `Valor no válido en ${campo}`
        })
      } else {
        datos[campo] = valor;
      }
    }

    const resultado = await inmueble.modificarInmueble(id_inmueble, id_usuario, datos);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'No se encuentra el inmueble, ya que no éxiste'
      })
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Inmueble actualizado con éxito'
    })

  } catch (error) {
    return next(error)
  }
}


export async function eliminarInmueble(req, res, next) {

  try {
    const id_usuario = req.usuario.id_usuario;

    //ruta /:id_inmueble
    const id_inmueble = Number(req.params.id_inmueble);

    if (!Number.isInteger(id_inmueble) || id_inmueble <= 0) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El id del inmueble no es válido'
      })
    }

    const detalle = await inmueble.obtenerInmueble(id_inmueble);

    if(!detalle || detalle.id_usuario !== id_usuario){
      return res.status(404).json({
        ok: false,
        mensaje: 'No se encuentra el inmueble, ya que no éxiste'
      })
    }

    if(detalle.situacion !== 'disponible'){
      return res.status(409).json({
        ok: false,
        mensaje: 'No se puede eliminar el inmueble, ya que está reservado o alquilado'
      })
    }

    await inmueble.eliminarInmueble(id_inmueble, id_usuario);

    return res.status(200).json({
      ok: true,
      mensaje: 'El inmueble fue eliminado con éxito'
    })

  } catch (error) {
    return next(error)
  }
}


export async function buscarInmueble(req, res, next) {
  try {
    
    //rutas /buscar/:tipoInmueble/:provincia/:zona
    const { tipoInmueble, provincia, zona } = req.params;

    const tipos = ['piso','casa', 'residencia'];

    if(!tipos.includes(tipoInmueble)){
      return res.status(400).json({
        ok: false,
        mensaje: 'El tipo de inmueble no es válido'
      })
    }

    const inmuebles = await inmueble.buscarInmueble(tipoInmueble, provincia, zona);

    return res.status(200).json({
      ok: true,
      inmuebles
    })
  } catch (error) {
    return next(error);
  }
}

export default {
  crearInmueble,
  consultarMisInmuebles,
  consultarDetalles,
  modificarInmueble,
  eliminarInmueble,
  buscarInmueble
}