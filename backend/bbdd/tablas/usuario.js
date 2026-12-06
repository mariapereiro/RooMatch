
const usuario = "CREATE TABLE usuario (" +
  "id_usuario INT AUTO_INCREMENT PRIMARY KEY," +
  "nombre VARCHAR(100) NOT NULL," +
  "apellido1 VARCHAR(200) NOT NULL," +
  "apellido2 VARCHAR(200) NOT NULL," +
  "email VARCHAR(200) NOT NULL," +
  "password VARCHAR(255) NOT NULL,"+
  "tipo_red_social ENUM('instagram','linkedin','facebook'),"+
  "usuario_red_social VARCHAR(9)," +
  "edad TINYINT NOT NULL," +
  "genero ENUM('masculino', 'femenino')," +
  "presupuesto_max DECIMAL(10,2)," +
  "tipo_usuario ENUM('comprador', 'vendedor', 'administrador') NOT NULL," +
  "activo BOOLEAN DEFAULT TRUE)"+
  "CONSTRAIN email_unico UNIQUE(email))";

export default usuario;