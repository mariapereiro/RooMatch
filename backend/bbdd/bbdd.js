import {conexionCallback } from './conexion.js';

import usuario from './tablas/usuario.js';
import perfil_companiero from './tablas/perfil_companiero.js';
import localizacion from './tablas/localizacion.js';
import inmueble from './tablas/inmueble.js';
//import habitacion from './tablas/habitacion.js';
import contrato_alquiler from './tablas/contrato_alquiler.js';
import gasto_compartido from './tablas/gasto_compartido.js';
import gasto_usuario from './tablas/gasto_usuario.js';
import tarea_hogar from './tablas/tarea_hogar.js';
import categoria_extra from './tablas/categoria_extra.js';
import anuncio_inmueble from './tablas/anuncio_inmueble.js';
import suscripcion from './tablas/suscripcion.js';

import compra_alquiler from './tablas/compra_alquiler.js';
import inmueble_foto from './tablas/inmueble_foto.js';
import me_gusta from './tablas/me_gusta.js';
import mensaje from './tablas/mensaje.js';
import inmueble_categoria from './tablas/inmueble_categoria.js';
import precio from './tablas/precio.js';
import valoracion from './tablas/valoracion.js';
import incidencia_valoracion from './tablas/incidencia_valoracion.js';
import incidencia_inmueble from './tablas/incidencia_inmueble.js';

//import anuncio_habitacion from './tablas/anuncio_inmueble.js';


conexionCallback.getConnection(function (err, conex) {
  if (err) throw err;

  conex.query(usuario, function (error) {
    if (error) throw error;
    console.log("Tabla Usuario creada con éxito");

    conex.query(perfil_companiero, function (error) {
      if (error) throw error;
      console.log("Tabla Perfil compañero creada con éxito");

      conex.query(localizacion, function (error) {
        if (error) throw error;
        console.log("Tabla de Localización creada con éxito");

        conex.query(inmueble, function (error) {
          if (error) throw error;
          console.log("Tabla de Inmueble creada con éxito");

          conex.query(contrato_alquiler, function (error) {
            if (error) throw error;
            console.log("Tabla de Compra de alquiler creada con éxito");

            conex.query(gasto_compartido, function (error) {
              if (error) throw error;
              console.log("Tabla de Gasto compartido creada con éxito");

              conex.query(gasto_usuario, function (error) {
                if (error) throw error;
                console.log("Tabla de Gasto de usuario creada con éxito");

                conex.query(tarea_hogar, function (error) {
                  if (error) throw error;
                  console.log("Tabla de Tarea del hogar creada con éxito");

                  conex.query(categoria_extra, function (error) {
                    if (error) throw error;
                    console.log("Tabla de Categoria extra creada con éxito");

                    conex.query(anuncio_inmueble, function (error) {
                      if (error) throw error;
                      console.log("Tabla de Anuncio Inmueble creada con éxito");

                      conex.query(suscripcion, function (error) {
                        if (error) throw error;
                        console.log("Tabla de Suscripción creada con éxito");

                        conex.query(compra_alquiler, function (error) {
                          if (error) throw error;
                          console.log("Tabla de Compra de alquiler creada con éxito");

                          conex.query(inmueble_foto, function (error) {
                            if (error) throw error;
                            console.log("Tabla de Inmueble foto creada con éxito");

                            conex.query(me_gusta, function (error) {
                              if (error) throw error;
                              console.log("Tabla de Me gusta creada con éxito");

                              conex.query(mensaje, function (error) {
                                if (error) throw error;
                                console.log("Tabla de Mensaje creada con éxito");

                                conex.query(inmueble_categoria, function (error) {
                                  if (error) throw error;
                                  console.log("Tabla de Inmueble categoría creada con éxito");

                                  conex.query(precio, function (error) {
                                    if (error) throw error;
                                    console.log("Tabla de Precio creada con éxito");

                                    conex.query(valoracion, function (error) {
                                      if (error) throw error;
                                      console.log("Tabla de Valoracion creada con éxito");

                                      conex.query(incidencia_valoracion, function (error) {
                                        if (error) throw error;
                                        console.log("Tabla de Incidendias de valoración creada con éxito")

                                        conex.query(incidencia_inmueble, function(error){
                                          if(error) throw error;
                                          console.log("Tabla de Incidendias de inmueble creada con éxito")
                                          conex.release();
                                        })
                                      })
                                    })
                                  })
                                })
                              })
                            })
                          })
                        })
                      })
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
});


