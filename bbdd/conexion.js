const mysql = require('mysql');


//Crear conexión
const conexion = mysql.createPool({
  connectionLimit: 10,
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nebrIdealista'
});

module.exports = conexion;