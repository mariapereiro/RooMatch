
const anuncio_inmueble = "CREATE TABLE anuncio_inmueble (" +
  "id_anuncio_inmueble INT AUTO_INCREMENT PRIMARY KEY," +
  "titulo VARCHAR(200) NOT NULL," +
  "descripcion TEXT," +
  "fecha_publicacion DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "estado ENUM('activo', 'pausado','alquilado') NOT NULL," +
  "id_inmueble INT," +
  "id_usuario INT," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"

export default anuncio_inmueble;