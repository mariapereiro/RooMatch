
const inmueble = "CREATE TABLE inmueble (" +
  "id_inmueble INT AUTO_INCREMENT PRIMARY KEY," +
  "num_habitaciones INT," +
  "num_banios INT," +
  "tipoInmueble ENUM('piso', 'casa', 'residencia') NOT NULL," +
  "nombre VARCHAR(100) NOT NULL," +
  "planta VARCHAR(50), " +
  "superficie DECIMAL(10,2)," +
  "activa BOOLEAN DEFAULT true," +
  "eficiencia_energetica ENUM('alta', 'media', 'baja')," +
  "estado ENUM('obra nueva', 'buen estado', 'a reformar')," +
  "aire_acondicionado ENUM('si','no'),"+
  "ascensor ENUM('si','no'),"+
  "calefaccion ENUM('si','no'),"+
  "situacion ENUM('disponible','reservado','alquilado') DEFAULT 'disponible'," +
  "descripcion TEXT, " +
  "id_usuario INT NOT NULL, " +
  "id_localizacion INT UNIQUE NOT NULL," +
  "estado_reserva ENUM('solicitada', 'confirmada', 'realizada', 'cancelada') NOT NULL," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE," +
  "FOREIGN KEY (id_localizacion) REFERENCES localizacion(id_localizacion) ON DELETE CASCADE);"

export default inmueble;