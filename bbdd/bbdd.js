const mysql = require('mysql');

//Crear conexión
const conexion = mysql.createPool({
  connectionLimit: 10,
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nebrIdealista'
})


//CREAR TABLAS

const usuario = "CREATE TABLE usuario (" +
  "id_usuario INT AUTO_INCREMENT PRIMARY KEY," +
  "nombre VARCHAR(100) NOT NULL," +
  "apellido1 VARCHAR(200) NOT NULL," +
  "apellido2 VARCHAR(200) NOT NULL," +
  "email VARCHAR(200) NOT NULL," +
  "telefono VARCHAR(9)," +
  "edad TINYINT NOT NULL," +
  "genero ENUM('masculino', 'femenino')," +
  "presupuesto_max DECIMAL(10,2)," +
  "tipo_usuario ENUM('comprador', 'vendedor', 'administrador') NOT NULL," +
  "activo BOOLEAN DEFAULT TRUE)";



const perfil_companiero = "CREATE TABLE perfil_companiero (" +
  "id_perfil INT AUTO_INCREMENT PRIMARY KEY," +
  "id_usuario INT UNIQUE," +
  "localidad VARCHAR(100) NOT NULL," +
  "ocupacion VARCHAR(100)," +
  "fumador ENUM('si','no') NOT NULL," +
  "mascota ENUM('si','no') NOT NULL," +
  "horario ENUM('mañana','tarde','noche','otro') NOT NULL," +
  "nivel_limpieza ENUM('bajo', 'medio', 'alto', 'muy alto') NOT NULL," +
  "frecuencia_limpieza ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL," +
  "frecuencia_invitados ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL," +
  "fiesta ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL," +
  "uso_zonas_comunes ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL," +
  "personalidad TEXT," +
  "gustos TEXT," +
  "nivel_privacidad ENUM('muy bajo','baja','medio','alto','muy alto') NOT NULL," +
  "nivel_silencio ENUM('baja', 'media', 'alta', 'muy alta') NOT NULL," +
  "tipo_convivencia ENUM('independiente', 'amistosa', 'equilibrada') NOT NULL," +
  "descripcion_extra TEXT," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE)";

const localizacion = "CREATE TABLE localizacion (" +
  "id_localizacion INT AUTO_INCREMENT PRIMARY KEY," +
  "direccion VARCHAR(500) NOT NULL," +
  "codigo_postal VARCHAR(10) NOT NULL," +
  "ciudad VARCHAR(100) NOT NULL," +
  "provincia VARCHAR(100) NOT NULL," +
  "latitud DECIMAL(10,7)," +
  "longitud DECIMAL(10,7));"


const inmueble = "CREATE TABLE inmueble (" +
  "id_inmueble INT AUTO_INCREMENT PRIMARY KEY," +
  "num_habitaciones INT," +
  "num_banios INT," +
  "tipoInmueble ENUM('piso','casa','residencia') NOT NULL," +
  "nombre VARCHAR(100) NOT NULL," +
  "planta VARCHAR(50), " +
  "superficie DECIMAL(10,2)," +
  "activa BOOLEAN DEFAULT true," +
  "eficiencia_energetica ENUM('alta', 'media', 'baja')," +
  "estado ENUM('obra nueva', 'buen estado', 'a reformar')," +
  "situacion ENUM('disponible','reservado','alquilado') DEFAULT 'disponible'," +
  "descripcion TEXT, " +
  "id_usuario INT NOT NULL, " +
  "id_localizacion INT UNIQUE NOT NULL," +
  "estado_reserva ENUM('solicitada', 'confirmada', 'realizada', 'cancelada') NOT NULL," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_localizacion) REFERENCES localizacion(id_localizacion) ON DELETE CASCADE);"


const habitacion = "CREATE TABLE habitacion (" +
  "id_habitacion INT AUTO_INCREMENT PRIMARY KEY," +
  "id_inmueble INT NOT NULL," +
  "titulo VARCHAR(200) NOT NULL," +
  "precio_mes DECIMAL(10,2) NOT NULL," +
  "fianza DECIMAL(10,2)," +
  "superficie_m2 DECIMAL(10,2)," +
  "tipo_cama ENUM('individual','doble','litera','sin cama')," +
  "amueblada ENUM('si','no') NOT NULL," +
  "banio_privado ENUM('si', 'no') NOT NULL," +
  "disponible BOOLEAN DEFAULT TRUE," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"



const contrato_alquiler = "CREATE TABLE contrato_alquiler (" +
  "id_contrato INT AUTO_INCREMENT PRIMARY KEY," +
  "id_habitacion INT NOT NULL," +
  "id_inquilino INT NOT NULL," +
  "fecha_inico DATE NOT NULL," +
  "fecha_fin DATE," +
  "gastos_incluidos ENUM('si','no') NOT NULL," +
  "estado_contrato ENUM('pendiente','activo','finalizado','cancelado') NOT NULL DEFAULT 'pendiente'," +
  "FOREIGN KEY (id_inquilino) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_habitacion) REFERENCES habitacion(id_habitacion) ON DELETE CASCADE);"


//

const gasto_compartido = "CREATE TABLE gasto_compartido (" +
  "id_gasto_compartido INT AUTO_INCREMENT PRIMARY KEY," +
  "id_inmueble INT NOT NULL," +
  "concepto VARCHAR(500) NOT NULL," +
  "importe_total DECIMAL(10,2) NOT NULL," +
  "fecha_emision DATE NOT NULL," +
  "estado_pago ENUM('pendiente','pagado') NOT NULL," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"


const gasto_usuario = "CREATE TABLE gasto_usuario (" +
  "id_gasto_usuario INT AUTO_INCREMENT PRIMARY KEY," +
  "id_usuario INT NOT NULL," +
  "id_gasto_compartido INT NOT NULL," +
  "importe DECIMAL(10,2) NOT NULL," +
  "estado_pago ENUM('pendiente','pagado') NOT NULL," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_gasto_compartido) REFERENCES gasto_compartido(id_gasto_compartido) ON DELETE CASCADE);"


const tarea_hogar = "CREATE TABLE tarea_hogar (" +
  "id_tarea INT AUTO_INCREMENT PRIMARY KEY," +
  "id_inmueble INT NOT NULL," +
  "id_usuario INT NOT NULL," +
  "nombre_tarea VARCHAR(100) NOT NULL," +
  "descripcion TEXT," +
  "fecha_asignacion DATE NOT NULL," +
  "fecha_limite DATE," +
  "estado ENUM('pendiente','finalizada') DEFAULT 'pendiente'," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"



const inmueble_categoria = "CREATE TABLE inmueble_categoria (" +
  "id_categoria INT AUTO_INCREMENT PRIMARY KEY," +
  "id_inmueble INT," +
  "id_categoria_extra INT," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE," +
  "FOREIGN KEY (id_categoria_extra) REFERENCES categorias_extras(id_categoria_extra) ON DELETE CASCADE);"



const anuncio = "CREATE TABLE anuncio (" +
  "id_anuncio INT AUTO_INCREMENT PRIMARY KEY," +
  "titulo VARCHAR(200) NOT NULL," +
  "descripcion TEXT," +
  "fecha_publicacion DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "estado ENUM('activo', 'pausado','alquilado') NOT NULL," +
  "id_inmueble INT," +
  "id_usuario INT," +
  "id_habitacion INT," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE," +
  "FOREIGN KEY (id_habitacion) REFERENCES habitacion(id_habitacion) ON DELETE CASCADE," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"


const suscripcion = "CREATE TABLE suscripcion (" +
  "id_suscripcion INT AUTO_INCREMENT PRIMARY KEY," +
  "tipo_plan ENUM('gratis','plus') NOT NULL," +
  "precio DECIMAL(10,2) NOT NULL," +
  "fecha_inicio DATE NOT NULL," +
  "fecha_fin DATE," +
  "estado ENUM('activa', 'cancelada', 'caducada') NOT NULL," +
  "metodo_pago VARCHAR(100)," +
  "id_usuario INT NOT NULL," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"


const incidencia = "CREATE TABLE incidencias (" +
  "id_incidencia INT AUTO_INCREMENT PRIMARY KEY," +
  "tipo VARCHAR(100) NOT NULL," +
  "estado ENUM('abierta', 'en revisiOn', 'resuelta', 'cerrada') NOT NULL," +
  "fecha_resolucion DATE," +
  "respuesta TEXT," +
  "descripcion TEXT NOT NULL," +
  "fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "id_usuario INT NOT NULL," +
  "id_anuncio INT," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE RESTRICT," +
  "FOREIGN KEY (id_anuncio) REFERENCES anuncio(id_anuncio) ON DELETE SET NULL);"


const compra_alquiler = "CREATE TABLE compra_alquiler (" +
  "id_compraAlquiler INT AUTO_INCREMENT PRIMARY KEY," +
  "fecha_compra DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "forma_pago VARCHAR(50)," +
  "estado ENUM('reservada', 'en tramite', 'completada', 'cancelada') NOT NULL DEFAULT 'reservada'," +
  "id_inmueble INT," +
  "id_usuario INT," +
  "id_habitacion INT NOT NULL," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE," +
  "FOREIGN KEY (id_habitacion) REFERENCES habitacion(id_habitacion) ON DELETE CASCADE," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"


const inmueble_foto = "CREATE TABLE inmueble_foto (" +
  "id_inmueble_foto INT AUTO_INCREMENT PRIMARY KEY," +
  "ruta_imagen VARCHAR(500) NOT NULL," +
  "descripcion TEXT," +
  "fecha_subida DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "id_inmueble INT NOT NULL," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"




const me_gusta = "CREATE TABLE me_gusta (" +
  "id_megusta INT AUTO_INCREMENT PRIMARY KEY," +
  "fecha_megusta DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "id_usuario INT NOT NULL," +
  "id_inmueble INT NOT NULL," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"




const mensaje = "CREATE TABLE mensaje (" +
  "id_mensaje INT AUTO_INCREMENT PRIMARY KEY," +
  "asunto VARCHAR(200)," +
  "contenido TEXT NOT NULL," +
  "leido BOOLEAN DEFAULT FALSE," +
  "fecha_envio DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP," +
  "id_anuncio INT," +
  "id_emisor INT NOT NULL," +
  "id_receptor INT NOT NULL," +
  "FOREIGN KEY (id_emisor) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_receptor) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_anuncio) REFERENCES anuncio(id_anuncio) ON DELETE CASCADE);"


const categoria_extra = "CREATE TABLE categorias_extras (" +
  "id_categoria_extra INT AUTO_INCREMENT PRIMARY KEY," +
  "nombre VARCHAR(200) NOT NULL," +
  "descripcion TEXT," +
  "tipo ENUM('inmueble','habitacion') NOT NULL," +
  "id_inmueble INT," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"


const precio = "CREATE TABLE precio (" +
  "id_precio INT AUTO_INCREMENT PRIMARY KEY," +
  "tipo_pago ENUM ('dias', 'mes', 'año') NOT NULL," +
  "importe DECIMAL(12,2) NOT NULL," +
  "fianza DECIMAL(10,2)," +
  "gastos_comunidad DECIMAL(10,2)," +
  "id_inmueble INT NOT NULL," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"


const valoracion = "CREATE TABLE valoracion (" +
  "id_valoracion INT AUTO_INCREMENT PRIMARY KEY," +
  "id_autor INT NOT NULL," +
  "id_evaluado INT NOT NULL," +
  "puntuacion TINYINT NOT NULL," +
  "comentario TEXT," +
  "fecha DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "FOREIGN KEY (id_evaluado) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_autor) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"




conexion.getConnection(function (err, conex) {
  if (err) throw err;

  conex.query(usuario, function (error) {
    if (error) throw error;
    console.log("Tabla Usuarioa creada con éxito");

    conex.query(perfil_companiero, function (error) {
      if (error) throw error;
      console.log("Tabla Perfil compañero creada con éxito");

      conex.query(localizacion, function (error) {
        if (error) throw error;
        console.log("Tabla de Localización creada con éxito");

        conex.query(inmueble, function (error) {
          if (error) throw error;
          console.log("Tabla de Inmueble creada con éxito");

          conex.query(habitacion, function (error) {
            if (error) throw error;
            console.log("Tabla de Habitacion creada con éxito");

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

                      conex.query(anuncio, function (error) {
                        if (error) throw error;
                        console.log("Tabla de Anuncio creada con éxito");

                        conex.query(suscripcion, function (error) {
                          if (error) throw error;
                          console.log("Tabla de Incidencia creada con éxito");

                          conex.query(incidencia, function (error) {
                            if (error) throw error;
                            console.log("Tabla de Incidencia creada con éxito");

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
                                          console.log("Tabla de Valoracion creada con éxito")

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

    });
  });
});
