import perfil from '../bbdd/queries/usuario_logueado/perfil_companiero.js'

export async function mostrarPerfil(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const activo = await perfil.comprobarUsuarioActivo(id_usuario);

    if (!activo) {
      return res.status(403).json({
        ok: false,
        mensaje: "El usuario no existe"
      })
    }

    const datosPerfil = await perfil.mostrarPerfil(id_usuario);

    if (!datosPerfil) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Todavía no tienes perfil de compañero de piso'
      })
    };

    return res.status(200).json({
      ok: true,
      perfil: datosPerfil
    });

  } catch (error) {
    return next(error);
  }
}



export async function crearPerfil(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const activo = await perfil.comprobarUsuarioActivo(id_usuario);

    if (!activo) {
      return res.status(403).json({
        ok: false,
        mensaje: "El usuario no existe"
      })
    }

    const existe = await perfil.mostrarPerfil(id_usuario);

    if (existe) {
      return res.status(409).json({
        ok: false,
        mensaje: 'Ya tienes un perfil de compañero'
      })
    }

    const body = req.body;

    const texto = {};
    const campos = ['localidad', 'ocupacion', 'personalidad', 'gustos', 'descripcion_extra', 'usuario_red_social']

    for (let i = 0; i < campos.length; i++) {
      const campo = campos[i];

      if (body[campo] !== null && typeof body[campo] !== 'string') {
        return res.status(400).json({
          ok: false,
          mensaje: `El campo ${campo} debe ser texto(string)`
        });
      }

      //si no pones nada null
      texto[campo] = body[campo] ? body[campo].trim() : null;
    }

    if (!texto.localidad || texto.localidad.length > 100) {
      return res.status(400).json({
        ok: false,
        mensaje: "La localidad es un campo obligatorio, máx 100 carácteres"
      })
    }

    if (texto.ocupacion && texto.ocupacion.length > 100) {
      return res.status(400).json({
        ok: false,
        mensaje: "La ocupacion máx 100 carácteres"
      })
    }

    if (texto.usuario_red_social && texto.usuario_red_social.length > 30) {
      return res.status(400).json({
        ok: false,
        mensaje: "El usuario de la red social máx 30 carácteres"
      })
    }

    const edad = Number(body.edad);

    if (!Number.isInteger(edad) || edad < 18) {
      return res.status(400).json({
        ok: false,
        mensaje: "La edad es obligatoria y debe ser mayor a 18"
      })
    }

    let presupuesto_max = null;
    if (body.presupuesto_max !== null && body.presupuesto_max !== '') {
      presupuesto_max = Number(body.presupuesto_max);

      //que no sea infinito
      if (!Number.isFinite(presupuesto_max) || presupuesto_max < 0 || presupuesto_max > 99999999.99) {
        return res.status(400).json({
          ok: false,
          mensaje: 'El presupuesto max no es válido'
        })
      }
    }

    const valores_enum = {
      fumador: ['si', 'no'],
      mascota: ['si', 'no'],
      horario: ['mañana', 'tarde', 'noche', 'otro'],
      nivel_limpieza: ['bajo', 'medio', 'alto', 'muy alto'],
      frecuencia_limpieza: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      frecuencia_invitados: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      fiesta: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      uso_zonas_comunes: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      nivel_privacidad: ['muy bajo', 'bajo', 'medio', 'alto', 'muy alto'],
      nivel_silencio: ['baja', 'media', 'alta', 'muy alta'],
      tipo_convivencia: ['independiente', 'amistosa', 'equilibrada'],
      tipo_red_social: ['instagram', 'linkedin', 'facebook'],
      genero: ['masculino', 'femenino']
    };

    const campos_no_obligatorios = ['tipo_red_social', 'genero'];

    //object: valores dentro del objeto (enums)
    const campos_enum = Object.keys(valores_enum);
    //guardar valores es objecto
    const opciones = {};

    for (let i = 0; i < campos_enum.length; i++) {
      const campo = campos_enum[i];
      const valor = body[campo];

      if (campos_no_obligatorios.includes(campo) && !valor) {
        opciones[campo] = null
      } else {
        //opciones del enum que no valen
        if (!valores_enum[campo].includes(valor)) {
          return res.status(400).json({
            ok: false,
            mensaje: `Valor no válido en ${campo}`
          })
        }
      }

      //se guardan todas las respuestas del form en el object
      opciones[campo] = valor;
    }

    //... - copia elementos de un object entero a otro object
    //texto: datos form
    // opciones: enums
    const datosForm = { ...texto, ...opciones, edad, presupuesto_max };

    const resultado = await perfil.insertarPerfil(id_usuario, datosForm.localidad, datosForm.ocupacion, datosForm.fumador, datosForm.mascota,
      datosForm.horario, datosForm.nivel_limpieza, datosForm.frecuencia_limpieza, datosForm.frecuencia_invitados,
      datosForm.fiesta, datosForm.uso_zonas_comunes, datosForm.personalidad, datosForm.gustos,
      datosForm.nivel_privacidad, datosForm.nivel_silencio, datosForm.tipo_convivencia, datosForm.descripcion_extra,
      datosForm.tipo_red_social, datosForm.usuario_red_social, datosForm.edad, datosForm.presupuesto_max,
      datosForm.genero);

    return res.status(200).json({
      ok: true,
      mensaje: 'Perfil compañero creado con éxito',
      id_perfil: resultado.inse
    });

  } catch (error) {
    return next(error);
  }
}


export async function eliminarPerfil(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;
    const eliminar = await perfil.eliminarPerfil(id_usuario);

    if (eliminar.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'No tiene perfil de compañero'
      })
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Perfil de comapañero eliminado'
    });

  } catch (error) {
    return next(error);
  }
}

export async function modificarPerfil(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const activo = await perfil.comprobarUsuarioActivo(id_usuario);

    if (!activo) {
      return res.status(403).json({
        ok: false,
        mensaje: "El usuario no existe"
      })
    }

    //recibe datos form
    const body = req.body;
    //comprueba que sea string
    const texto = {};
    const campos = ['localidad', 'ocupacion', 'personalidad', 'gustos', 'descripcion_extra', 'usuario_red_social']

    for (let i = 0; i < campos.length; i++) {
      const campo = campos[i];

      if (body[campo] !== null && typeof body[campo] !== 'string') {
        return res.status(400).json({
          ok: false,
          mensaje: `El campo ${campo} debe ser texto(string)`
        });
      }

      //si no pones nada null
      texto[campo] = body[campo] ? body[campo].trim() : null;
    }

    if (!texto.localidad || texto.localidad.length > 100) {
      return res.status(400).json({
        ok: false,
        mensaje: "La localidad es un campo obligatorio, máx 100 carácteres"
      })
    }

    if (texto.ocupacion && texto.ocupacion.length > 100) {
      return res.status(400).json({
        ok: false,
        mensaje: "La ocupacion máx 100 carácteres"
      })
    }

    if (texto.usuario_red_social && texto.usuario_red_social.length > 30) {
      return res.status(400).json({
        ok: false,
        mensaje: "El usuario de la red social máx 30 carácteres"
      })
    }

    const edad = Number(body.edad);

    if (!Number.isInteger(edad) || edad < 18) {
      return res.status(400).json({
        ok: false,
        mensaje: "La edad es obligatoria y debe ser mayor a 18"
      })
    }

    let presupuesto_max = null;
    if (body.presupuesto_max !== null && body.presupuesto_max !== '') {
      presupuesto_max = Number(body.presupuesto_max);

      //que no sea infinito
      if (!Number.isFinite(presupuesto_max) || presupuesto_max < 0 || presupuesto_max > 99999999.99) {
        return res.status(400).json({
          ok: false,
          mensaje: 'El presupuesto max no es válido'
        })
      }
    }

    const valores_enum = {
      fumador: ['si', 'no'],
      mascota: ['si', 'no'],
      horario: ['mañana', 'tarde', 'noche', 'otro'],
      nivel_limpieza: ['bajo', 'medio', 'alto', 'muy alto'],
      frecuencia_limpieza: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      frecuencia_invitados: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      fiesta: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      uso_zonas_comunes: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      nivel_privacidad: ['muy bajo', 'bajo', 'medio', 'alto', 'muy alto'],
      nivel_silencio: ['baja', 'media', 'alta', 'muy alta'],
      tipo_convivencia: ['independiente', 'amistosa', 'equilibrada'],
      tipo_red_social: ['instagram', 'linkedin', 'facebook'],
      genero: ['masculino', 'femenino']
    };

    const campos_no_obligatorios = ['tipo_red_social', 'genero'];

    //object: valores dentro del objeto (enums)
    const campos_enum = Object.keys(valores_enum);
    //guardar valores es objecto
    const opciones = {};

    for (let i = 0; i < campos_enum.length; i++) {
      const campo = campos_enum[i];
      const valor = body[campo];

      if (campos_no_obligatorios.includes(campo) && !valor) {
        opciones[campo] = null
      } else {
        //opciones del enum que no valen
        if (!valores_enum[campo].includes(valor)) {
          return res.status(400).json({
            ok: false,
            mensaje: `Valor no válido en ${campo}`
          })
        }
      }

      //se guardan todas las respuestas del form en el object
      opciones[campo] = valor;
    }

    //... - copia elementos de un object entero a otro object
    //texto: datos form
    // opciones: enums
    const datosForm = { ...texto, ...opciones, edad, presupuesto_max };

    const resultado = await perfil.modificarPerfil(id_usuario, datosForm.localidad, datosForm.ocupacion, datosForm.fumador, datosForm.mascota,
      datosForm.horario, datosForm.nivel_limpieza, datosForm.frecuencia_limpieza, datosForm.frecuencia_invitados,
      datosForm.fiesta, datosForm.uso_zonas_comunes, datosForm.personalidad, datosForm.gustos,
      datosForm.nivel_privacidad, datosForm.nivel_silencio, datosForm.tipo_convivencia, datosForm.descripcion_extra,
      datosForm.tipo_red_social, datosForm.usuario_red_social, datosForm.edad, datosForm.presupuesto_max,
      datosForm.genero);


    //no encontro fila que modificar o tiene mismo valor
    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: 'No tienes perfil de compañero'
      })
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Datos del perfil actualizado con éxito'
    });


  } catch (error) {
    return next(error);
  }
}


export async function buscarCompaneros(req, res, next) {
  try {
    const id_usuario = req.usuario.id_usuario;

    if (!id_usuario) {
      return res.status(401).json({
        ok: false,
        mensaje: 'El usuario no está autorizado'
      })
    }

    const activo = await perfil.comprobarUsuarioActivo(id_usuario);

    if (!activo) {
      return res.status(403).json({
        ok: false,
        mensaje: "El usuario no existe"
      })
    }


    //obtener filtro front
    const body = req.body;
    const filtro = {};

    if (body.localidad.trim() !== '' && typeof body.localidad !== 'string') {
      filtro.localidad = body.localidad.trim();
    } else {
      filtro.localidad = null;
    }

    const valores_enum = {
      fumador: ['si', 'no'],
      mascota: ['si', 'no'],
      horario: ['mañana', 'tarde', 'noche', 'otro'],
      nivel_limpieza: ['bajo', 'medio', 'alto', 'muy alto'],
      frecuencia_limpieza: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      frecuencia_invitados: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      fiesta: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      uso_zonas_comunes: ['nunca', 'rara vez', 'ocasionalmente', 'frecuentemente', 'muy frecuente'],
      nivel_privacidad: ['muy bajo', 'bajo', 'medio', 'alto', 'muy alto'],
      nivel_silencio: ['baja', 'media', 'alta', 'muy alta'],
      tipo_convivencia: ['independiente', 'amistosa', 'equilibrada'],
      tipo_red_social: ['instagram', 'linkedin', 'facebook'],
      genero: ['masculino', 'femenino']
    };

    //object: valores dentro del objeto (enums)
    const campos_busqueda = ['fumador', 'mascota', 'horario', 'nivel_limpieza', 'frecuencia_limpieza',
      'frecuencia_invitados', 'fiesta', 'uso_zonas_comunes', 'nivel_silencio', 'tipo_convivencia', 'genero'];

    const opciones = {};

    for (let i = 0; i < campos_busqueda.length; i++) {
      const campo = campos_busqueda[i];
      const valor = body[campo];

      opciones[campo] = valor || null;

      if (valor && !valores_enum[campo].includes(valor)) {
        return res.status(400).json({
          ok: false,
          mensaje: `Valor no válido en ${campo}`
        });
      }
    }

    //Comprobar edad
    const campo_edad = ['edad_min', 'edad_max'];

    for (let i = 0; i < campo_edad.length; i++) {
      const campo = campo_edad[i];

      filtro[campo] = body[campo] ? Number(body[campo]) : null;

      if (filtro[campo] !== null) {
        if (!Number.isInteger(filtro[campo])) {
          return res.status(400).json({
            ok: false,
            mensaje: `El campo ${campo} no es válido`
          });
        }

        if (filtro[campo] <= 0) {
          return res.status(400).json({
            ok: false,
            mensaje: `El campo ${campo} no es válido`
          })
        }
      }
    }

    //comprueba edad min max
    if (filtro.edad_min !== null && filtro.edad_max !== null && filtro.edad_min > filtro.edad_max) {
      return res.status(400).json({
        ok: false,
        mensaje: `La edad mínima no puede ser mayor a la máxima`
      })
    }


    //comprueba presupuesto
    filtro.presupuesto_max = body.presupuesto_max ? Number(body.presupuesto_max) : null;

    //que no sea finito
    if (filtro.presupuesto_max !== null && (!Number.isFinite(presupuesto_max) || presupuesto_max < 0 || presupuesto_max > 99999999.99)) {
      return res.status(400).json({
        ok: false,
        mensaje: `El presupuesto máximo no es válido`
      });
    }

    //nº max compa
    filtro.limit = body.limit ? Number(body.limit) : 20;

    if (!Number.isInteger(filtro.limit) || filtro.limit <= 0 || filtro.limit > 30) {
      return res.status(400).json({
        ok: false,
        mensaje: 'El límite es entre 1 y 30'
      })
    }

    const datos = { ...filtro, ...opciones };

    const companieros = await perfil.buscarCompaneros(id_usuario, datos);

    return res.status(200).json({
      ok: true,
      companieros
    })

  } catch (error) {
    return next(error);
  }

}






export default {
  mostrarPerfil,
  crearPerfil,
  modificarPerfil,
  buscarCompaneros,
  eliminarPerfil
}