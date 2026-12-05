/*
añadir precio gastos compartidos

INSERT INTO gasto_compartido (id_inmueble, concepto,importe_total, fecha_emision, estado_pago) VALUES
(?,?,?,?,?);

*/


/*añadir precio cada anuncio

INSERT INTO precio (tipo_pago, importe, fianza, gastos_comunidad, id_inmueble)
SELECT 'mes', 750.00,750.00, 60.00, ai.id_inmueble FROM anuncio_inmueble ai
WHERE ai.id_anuncio_inmueble = 1;

*/



/*mostrar precios cada anuncio
SELECT ai.titulo, ai.estado AS estado_anuncio, p.tipo_pago, p.importe, p.fianza, p.gastos_comunidad
FROM anuncio_inmueble ai
JOIN precio p ON p.id_inmueble = ai.id_inmueble
ORDER BY ai.id_anuncio_inmueble;

*/


/*mostrar precio gastos compartidos

SELECT i.nombre AS nombre_inmueble,
  gc.concepto, gc.importe_total, gc.fecha_emision, gc.estado_pago AS estado_gasto
FROM gasto_compartido gc
INNER JOIN inmueble i ON i.id_inmueble = gc.id_inmueble
ORDER BY gc.fecha_emision DESC, gc.id_gasto_compartido DESC;

*/


/* Mostrar el precio que le corresponde a cada usuario

SELECT gc.id_gasto_compartido, gc.concepto, gc.importe_total, u.id_usuario, u.nombre AS nombre_usuario,
  gu.importe AS importe_usuario,  gu.estado_pago AS estado_pago_usuario
FROM gasto_compartido gc
JOIN gasto_usuario gu ON gu.id_gasto_compartido = gc.id_gasto_compartido
JOIN usuario u ON u.id_usuario = gu.id_usuario
ORDER BY gc.id_gasto_compartido, u.id_usuario;

*/