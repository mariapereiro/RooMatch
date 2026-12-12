/*Mostrar valoraciones que hayas hecho*/


/*Mostrar valoracion que te hayan hecho*/


/* INSERT Poner una valoracion a un compañero de piso */




/*DELETE una valoracion que hayas realizado*/




/*Modificar una valoracion que hayas realizado*/


/* Mirar que valoracion te hicieron */


/* Mirar que valoracion hicieron a cada usuario

SELECT evaluado.id_usuario, evaluado.nombre AS usuario_evaluado,
  evaluado.apellido1 AS apellido_evaluado, v.puntuacion,
  v.comentario, v.fecha,
  autor.nombre AS escrito_por, autor.apellido1 AS escrito_por_apellido
FROM valoracion v
INNER JOIN usuario AS evaluado ON v.id_evaluado = evaluado.id_usuario
INNER JOIN usuario AS autor ON v.id_autor = autor.id_usuario
ORDER BY evaluado.id_usuario, v.fecha DESC;
*/