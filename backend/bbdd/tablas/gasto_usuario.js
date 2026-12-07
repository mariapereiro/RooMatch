
const gasto_usuario = "CREATE TABLE gasto_usuario (" +
  "id_gasto_usuario INT AUTO_INCREMENT PRIMARY KEY," +
  "id_usuario INT NOT NULL," +
  "id_gasto_compartido INT NOT NULL," +
  "importe DECIMAL(10,2) NOT NULL," +
  "estado_pago ENUM('pendiente','pagado') NOT NULL," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_gasto_compartido) REFERENCES gasto_compartido(id_gasto_compartido) ON DELETE CASCADE);"

export default gasto_usuario;