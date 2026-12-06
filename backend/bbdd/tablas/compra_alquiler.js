
const compra_alquiler = "CREATE TABLE compra_alquiler (" +
  "id_compraAlquiler INT AUTO_INCREMENT PRIMARY KEY," +
  "fecha_compra DATETIME DEFAULT CURRENT_TIMESTAMP," +
  "forma_pago VARCHAR(50)," +
  "estado ENUM('reservada', 'en tramite', 'completada', 'cancelada') NOT NULL DEFAULT 'reservada'," +
  "id_inmueble INT," +
  "id_usuario INT," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"

export default compra_alquiler;