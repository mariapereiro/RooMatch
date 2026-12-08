/* Mostrar todos los anuncios

SELECT ai.id_anuncio_inmueble, ai.titulo, ai.descripcion, ai.fecha_publicacion, ai.estado,
u.nombre AS Nombre_Usuario, u.email AS Email, 
i.nombre AS Nombre_Inmueble FROM anuncio_inmueble ai
JOIN usuario u ON ai.id_usuario = u.id_usuario
JOIN inmueble i ON i.id_inmueble = ai.id_inmueble;

*/

/*Actualizar anuncio, si no es una estafa


*/



/*Eliminar anuncio si es una estafa*/



/* Mostrar/Verificar usuarios*/




/* Modificar usuario, si hay algún problema*/




/* Eliminar usuario, por si incumple algúna norma / no existe */







