
const localizacion = "CREATE TABLE localizacion (" +
  "id_localizacion INT AUTO_INCREMENT PRIMARY KEY," +
  "direccion VARCHAR(500) NOT NULL," +
  "codigo_postal VARCHAR(10) NOT NULL," +
  "ciudad VARCHAR(100) NOT NULL," +
  "provincia VARCHAR(100) NOT NULL," +
  "latitud DECIMAL(10,7)," +
  "longitud DECIMAL(10,7));"

export default localizacion;