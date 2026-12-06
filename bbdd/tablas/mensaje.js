
const mensaje = "CREATE TABLE mensaje (" +
  "id_mensaje INT AUTO_INCREMENT PRIMARY KEY," +
  "asunto VARCHAR(200)," +
  "contenido TEXT NOT NULL," +
  "leido BOOLEAN DEFAULT FALSE," +
  "fecha_envio DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP," +
  "id_anuncio_inmueble INT," +
  "id_emisor INT NOT NULL," +
  "id_receptor INT NOT NULL," +
  "FOREIGN KEY (id_emisor) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_receptor) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_anuncio_inmueble) REFERENCES anuncio_inmueble(id_anuncio_inmueble) ON DELETE CASCADE);"

export default mensaje;