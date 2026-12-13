
const usuario = "CREATE TABLE usuario (" +
  "id_usuario INT AUTO_INCREMENT PRIMARY KEY," +
  "foto_perfil VARCHAR(255) DEFAULT NULL," +
  "nombre VARCHAR(100) NOT NULL," +
  "apellido1 VARCHAR(200) NOT NULL," +
  "apellido2 VARCHAR(200) NOT NULL," +
  "email VARCHAR(200) NOT NULL," +
  "password VARCHAR(255) NOT NULL," +
  "tipo_usuario ENUM('comprador', 'vendedor', 'administrador') NOT NULL," +
  "activo BOOLEAN DEFAULT TRUE," +
  "CONSTRAINT email_unico UNIQUE(email))";

export default usuario;