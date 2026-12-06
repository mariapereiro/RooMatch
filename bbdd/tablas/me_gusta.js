
const me_gusta = "CREATE TABLE me_gusta (" +
  "id_megusta INT AUTO_INCREMENT PRIMARY KEY," +
  "fecha_megusta DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "id_usuario INT NOT NULL," +
  "id_inmueble INT NOT NULL," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"

export default me_gusta;