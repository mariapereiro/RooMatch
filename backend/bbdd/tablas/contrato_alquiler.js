
const contrato_alquiler = "CREATE TABLE contrato_alquiler (" +
  "id_contrato INT AUTO_INCREMENT PRIMARY KEY," +
  "id_inmueble INT NOT NULL," +
  "id_inquilino INT NOT NULL," +
  "fecha_inicio DATE NOT NULL," +
  "fecha_fin DATE," +
  "gastos_incluidos ENUM('si','no') NOT NULL," +
  "estado_contrato ENUM('pendiente','activo','finalizado','cancelado') NOT NULL DEFAULT 'pendiente'," +
  "FOREIGN KEY (id_inquilino) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE);"

export default contrato_alquiler;