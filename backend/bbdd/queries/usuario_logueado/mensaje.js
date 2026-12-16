import conexion from "../../conexion.js";

/* Consultar mensajes que has recibido */
async function mostrarRecibidos(id_usuario) {
  const mostrar = 'SELECT m.id_mensaje, m.asunto, m.contenido, m.leido, m.fecha_envio, m.id_anuncio_inmueble, m.id_emisor,'+
                  'u.nombre, u.apellido1 FROM mensaje m'+
                  'JOIN usuario u ON u.id_usuario = m.id_emisor'+
                  'WHERE m.id_receptor = ?'+
                  'ORDER BY m.fecha_envio DESC';

  const [datos] = await conexion.query(mostrar,[id_usuario]);
  return datos;
}


//Consultar mensajes enviador
async function mostrarEnviado(id_usuario) {
  const mostrar = 'SELECT m.id_mensaje, m.asunto, m.contenido, m.leido, m.fecha_envio, m.id_anuncio_inmueble, m.id_receptor,'+
                  'u.nombre, u.apellido1 FROM mensaje m'+
                  'JOIN usuario u ON u.id_usuario = m.id_receptor'+
                  'WHERE m.id_emisor = ?'+
                  'ORDER BY m.fecha_envio DESC';
  const [datos] = await conexion.query(mostrar, [id_usuario]);
  return datos;
}

//Mostrar mensajes
async function mostrarMensaje(id_mensaje, id_usuario) {
  //comprueba usuario que envia o quien recibe
  const mostrar = 'SELECT * FROM mensaje WHERE id_mensaje = ? AND ? IN(id_emisor, id_receptor)';

  const [datos] = await conexion.query(mostrar, [id_mensaje, id_usuario, id_usuario]);

  return datos[0] || null;
  
}


//Actualizar leido en menss

async function marcarLeido(id_mensaje) {
  const actualizar = 'UPDATE mensaje SET leido = TRUE WHERE id_mensaje = ?';

  await conexion.query(actualizar, [id_mensaje]);
}


//Comprobar si el inmueble existe
async function comprobarInmueble(id_anuncio_inmueble) {
  const comprobar = 'SELECT id_anuncio_inmueble FROM anuncio_inmueble WHERE id_anuncio_inmueble =?';
  
  const [datos] = await conexion.query(comprobar, [id_anuncio_inmueble]);

  return datos[0] || null;


}

/* INSERTAR/enviar mensaje */
async function  insertarMensaje(asunto, contenido, id_anuncio_inmueble, id_emisor, id_receptor) {
  const insertar = 'INSERT INTO mensaje (asunto, contenido, id_anuncio_inmueble, id_emisor, id_receptor) VALUES (?,?,?,?,?)';

  const [datos] = await conexion.query(insertar, [asunto, contenido, id_anuncio_inmueble, id_emisor, id_receptor]);

  return datos;
}




export default {
  mostrarRecibidos,
  mostrarEnviado,
  mostrarMensaje,
  marcarLeido,
  comprobarInmueble,
  insertarMensaje
}