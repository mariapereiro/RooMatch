
const inmueble_foto = "CREATE TABLE inmueble_foto (" +
  "id_inmueble_foto INT AUTO_INCREMENT PRIMARY KEY," +
  "ruta_imagen VARCHAR(500) NOT NULL," +
  "descripcion TEXT," +
  "fecha_subida DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "id_inmueble INT NOT NULL," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"

export default inmueble_foto;