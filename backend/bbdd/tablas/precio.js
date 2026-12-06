
const precio = "CREATE TABLE precio (" +
  "id_precio INT AUTO_INCREMENT PRIMARY KEY," +
  "tipo_pago ENUM ('dias', 'mes', 'año') NOT NULL," +
  "importe DECIMAL(12,2) NOT NULL," +
  "fianza DECIMAL(10,2)," +
  "gastos_comunidad DECIMAL(10,2)," +
  "id_inmueble INT NOT NULL," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"

export default precio;