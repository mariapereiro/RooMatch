
const perfil_companiero = "CREATE TABLE perfil_companiero (" +
  "id_perfil INT AUTO_INCREMENT PRIMARY KEY," +
  "id_usuario INT UNIQUE," +
  "foto_perfil VARCHAR(255) DEFAULT NULL,"+
  "localidad VARCHAR(100) NOT NULL," +
  "ocupacion VARCHAR(100)," +
  "fumador ENUM('si','no') NOT NULL," +
  "mascota ENUM('si','no') NOT NULL," +
  "horario ENUM('mañana','tarde','noche','otro') NOT NULL," +
  "nivel_limpieza ENUM('bajo', 'medio', 'alto', 'muy alto') NOT NULL," +
  "frecuencia_limpieza ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL," +
  "frecuencia_invitados ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL," +
  "fiesta ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL," +
  "uso_zonas_comunes ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL," +
  "personalidad TEXT," +
  "gustos TEXT," +
  "nivel_privacidad ENUM('muy bajo','baja','medio','alto','muy alto') NOT NULL," +
  "nivel_silencio ENUM('baja', 'media', 'alta', 'muy alta') NOT NULL," +
  "tipo_convivencia ENUM('independiente', 'amistosa', 'equilibrada') NOT NULL," +
  "descripcion_extra TEXT," +
  "tipo_red_social ENUM('instagram','linkedin','facebook'),"+
  "usuario_red_social VARCHAR(9)," +
  "edad TINYINT NOT NULL," +
  "presupuesto_max DECIMAL(10,2)," +
  "genero ENUM('masculino', 'femenino')," +
  "FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE)";


export default perfil_companiero;