
const habitacion = "CREATE TABLE habitacion (" +
  "id_habitacion INT AUTO_INCREMENT PRIMARY KEY," +
  "id_inmueble INT NOT NULL," +
  "titulo VARCHAR(200) NOT NULL," +
  "precio_mes DECIMAL(10,2) NOT NULL," +
  "fianza DECIMAL(10,2)," +
  "superficie_m2 DECIMAL(10,2)," +
  "tipo_cama ENUM('individual','doble','litera','sin cama')," +
  "amueblada ENUM('si','no') NOT NULL," +
  "banio_privado ENUM('si', 'no') NOT NULL," +
  "disponible BOOLEAN DEFAULT TRUE," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"

export default habitacion;