
const gasto_compartido = "CREATE TABLE gasto_compartido (" +
  "id_gasto_compartido INT AUTO_INCREMENT PRIMARY KEY," +
  "id_inmueble INT NOT NULL," +
  "concepto VARCHAR(500) NOT NULL," +
  "importe_total DECIMAL(10,2) NOT NULL," +
  "fecha_emision DATE NOT NULL," +
  "estado_pago ENUM('pendiente','pagado') NOT NULL," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"

export default gasto_compartido;