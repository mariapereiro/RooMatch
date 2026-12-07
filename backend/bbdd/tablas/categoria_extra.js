
const categoria_extra = "CREATE TABLE categorias_extras (" +
  "id_categoria_extra INT AUTO_INCREMENT PRIMARY KEY," +
  "nombre VARCHAR(200) NOT NULL," +
  "descripcion TEXT," +
  "tipo ENUM('inmueble') NOT NULL," +
  "id_inmueble INT," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"

export default categoria_extra;