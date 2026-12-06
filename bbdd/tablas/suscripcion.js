
const suscripcion = "CREATE TABLE suscripcion (" +
  "id_suscripcion INT AUTO_INCREMENT PRIMARY KEY," +
  "tipo_plan ENUM('gratis','plus') NOT NULL," +
  "precio DECIMAL(10,2) NOT NULL," +
  "fecha_inicio DATE NOT NULL," +
  "fecha_fin DATE," +
  "estado ENUM('activa', 'cancelada', 'caducada') NOT NULL," +
  "metodo_pago VARCHAR(100)," +
  "id_usuario INT NOT NULL," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE);"

export default suscripcion;