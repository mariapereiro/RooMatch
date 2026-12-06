/*const anuncio_habitacion = "CREATE TABLE anuncio_habitacion (" +
  "id_anuncio_habitacion INT AUTO_INCREMENT PRIMARY KEY," +
  "titulo VARCHAR(200) NOT NULL," +
  "descripcion TEXT," +
  "fecha_publicacion DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "estado ENUM('activo', 'pausado','alquilado') NOT NULL," +
  "id_usuario INT," +
  "id_habitacion INT," +
  "FOREIGN KEY (id_habitacion) REFERENCES habitacion(id_habitacion) ON DELETE CASCADE," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"


  export default anuncio_habitacion;
  */