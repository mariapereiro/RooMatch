
const inmueble_categoria = "CREATE TABLE inmueble_categoria (" +
  "id_categoria INT AUTO_INCREMENT PRIMARY KEY," +
  "id_inmueble INT," +
  "id_categoria_extra INT," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE," +
  "FOREIGN KEY (id_categoria_extra) REFERENCES categorias_extras(id_categoria_extra) ON DELETE CASCADE);"

export default inmueble_categoria;