
const valoracion = "CREATE TABLE valoracion (" +
  "id_valoracion INT AUTO_INCREMENT PRIMARY KEY," +
  "id_autor INT NOT NULL," +
  "id_evaluado INT NOT NULL," +
  "puntuacion TINYINT NOT NULL," +
  "comentario TEXT," +
  "fecha DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "FOREIGN KEY (id_evaluado) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_autor) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"

export default valoracion;