/*const incidencia = "CREATE TABLE incidencia_habitacion (" +
  "id_incidencia_habitacion INT AUTO_INCREMENT PRIMARY KEY," +
  "tipo VARCHAR(100) NOT NULL," +
  "estado ENUM('abierta', 'en revisiOn', 'resuelta', 'cerrada') NOT NULL," +
  "fecha_resolucion DATE," +
  "respuesta TEXT," +
  "descripcion TEXT NOT NULL," +
  "fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "id_usuario INT NOT NULL," +
  "id_anuncio_habitacion INT," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE RESTRICT," +
  "FOREIGN KEY (id_anuncio_habitacion) REFERENCES anuncio(id_anuncio_habitacion) ON DELETE SET NULL);"

export default incidencia;
*/