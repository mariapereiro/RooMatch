import mysql from 'mysql2/promise';
import mysqlCallback from 'mysql2';

//Crear conexión
export const conexion = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'roomatch',
  connectionLimit: 10
});



export const conexionCallback = mysqlCallback.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'roomatch',
  connectionLimit: 10
})

export default {
  conexion,
  conexionCallback
};


