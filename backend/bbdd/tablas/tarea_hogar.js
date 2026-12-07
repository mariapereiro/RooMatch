
const tarea_hogar = "CREATE TABLE tarea_hogar (" +
  "id_tarea INT AUTO_INCREMENT PRIMARY KEY," +
  "id_inmueble INT NOT NULL," +
  "id_usuario INT NOT NULL," +
  "nombre_tarea VARCHAR(100) NOT NULL," +
  "descripcion TEXT," +
  "fecha_asignacion DATE NOT NULL," +
  "fecha_limite DATE," +
  "estado ENUM('pendiente','finalizada') DEFAULT 'pendiente'," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"

export default tarea_hogar;