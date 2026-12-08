import mysql from 'mysql2/promise';

//Crear conexión
const conexion = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'roomatch',
  connectionLimit: 10
});


export default conexion;