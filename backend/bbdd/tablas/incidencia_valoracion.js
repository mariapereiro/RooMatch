const incidencia_valoracion = "CREATE TABLE incidencia_valoracion (" +
  "id_incidencia_valoracion INT AUTO_INCREMENT PRIMARY KEY," +
  "tipo VARCHAR(100) NOT NULL," +
  "estado ENUM('abierta', 'en revisiOn', 'resuelta', 'cerrada') NOT NULL," +
  "fecha_resolucion DATE," +
  "respuesta TEXT," +
  "descripcion TEXT NOT NULL," +
  "fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "id_usuario INT NOT NULL," +
  "id_valoracion INT," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE RESTRICT," +
  "FOREIGN KEY (id_valoracion) REFERENCES valoracion(id_valoracion) ON DELETE SET NULL);"

export default incidencia_valoracion;