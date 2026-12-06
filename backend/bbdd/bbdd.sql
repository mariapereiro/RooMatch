
CREATE TABLE usuario  (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  apellido1 VARCHAR(200) NOT NULL,
  apellido2 VARCHAR(200) NOT NULL,
  email VARCHAR(200) NOT NULL,
  telefono VARCHAR(9),
  edad TINYINT NOT NULL,
  genero ENUM('masculino', 'femenino'),
  presupuesto_max DECIMAL(10,2),
  tipo_usuario ENUM('comprador', 'vendedor', 'administrador') NOT NULL,
  activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE perfil_companiero (
  id_perfil INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT UNIQUE,
  localidad VARCHAR(100) NOT NULL,
  ocupacion VARCHAR(100),
  fumador ENUM('si','no') NOT NULL,
  mascota ENUM('si','no') NOT NULL,
  horario ENUM('mañana','tarde','noche','otro') NOT NULL,
  nivel_limpieza ENUM('bajo', 'medio', 'alto', 'muy alto') NOT NULL,
  frecuencia_limpieza ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL,
  frecuencia_invitados ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL,
  fiesta ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL,
  uso_zonas_comunes, ENUM('nunca','rara vez','ocasionalmente','frecuentemente','muy frecuente') NOT NULL,
  personalidad TEXT,
  gustos TEXT, 
  nivel_privacidad ENUM('muy bajo','baja','medio','alto','muy alto') NOT NULL, 
  nivel_silencio ENUM('baja', 'media', 'alta', 'muy alta') NOT NULL,
  tipo_convivencia ENUM('independiente', 'amistosa', 'equilibrada')NOT NULL,
  descripcion_extra TEXT,
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE,

);

CREATE TABLE contrato_alquiler (
  id_contrato INT AUTO_INCREMENT PRIMARY KEY,
  id_habitacion INT NOT NULL,
  id_inquilino INT NOT NULL,
  fecha_inico DATE NOT NULL,
  fecha_fin DATE,
  gastos_incluidos ENUM('si','no') NOT NULL,
  estado_contrato ENUM('pendiente','activo','finalizado','cancelado') NOT NULL,
  FOREIGN KEY (id_inquilino) REFERENCES usuario(id_usuario) ON DELETE CASCADE,
  FOREIGN KEY (id_habitacion) REFERENCES habitacion(id_habitacion) ON DELETE CASCADE

);

CREATE TABLE gasto_compartido (
  id_gasto_compartido INT AUTO_INCREMENT PRIMARY KEY,
  id_inmueble INT NOT NULL,
  concepto VARCHAR(500) NOT NULL,
  importe_total DECIMAL(10,2) NOT NULL,
  fecha_emision DATE NOT NULL,
  estado_pago ENUM('pendiente','pagado') NOT NULL,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE
);


CREATE TABLE gasto_usuario (
  id_gasto_usuario INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  id_gasto_compartido INT NOT NULL,
  importe DECIMAL(10,2) NOT NULL,
  estado_pago ENUM('pendiente','pagado') NOT NULL,
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE,
  FOREIGN KEY (id_gasto_compartido) REFERENCES gasto_compartido(id_gasto_compartido) ON DELETE CASCADE
);

CREATE TABLE tarea_hogar (
  id_tarea INT AUTO_INCREMENT PRIMARY KEY,
  id_inmueble INT NOT NULL,
  id_usuario INT NOT NULL,
  nombre_tarea VARCHAR(100) NOT NULL,
  descripcion TEXT,
  fecha_asignacion DATE NOT NULL,
  fecha_limite DATE,
  estado ENUM('pendiente','finalizada') DEFAULT 'pendiente',
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE

);

CREATE TABLE localizacion (
  id_localizacion INT AUTO_INCREMENT PRIMARY KEY,
  direccion VARCHAR(500) NOT NULL,
  codigo_postal VARCHAR(10) NOT NULL,
  ciudad VARCHAR(100) NOT NULL,
  provincia VARCHAR(100) NOT NULL,
  latitud DECIMAL(10,7),
  longitud DECIMAL(10,7)

);

CREATE TABLE inmueble (
  id_inmueble INT AUTO_INCREMENT PRIMARY KEY,
  num_habitaciones INT, 
  num_banios INT,
  tipoInmueble ENUM('piso','casa','residencia') NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  planta VARCHAR(50), 
  superficie DECIMAL(10,2),
  activa BOOLEAN DEFAULT true,
  eficiencia_energetica ENUM('alta', 'media', 'baja'),
  estado ENUM('obra nueva', 'buen estado', 'a reformar'),
  situacion ENUM('disponible','reservado','alquilado') DEFAULT 'disponible',
  descripcion TEXT, 
  id_usuario INT NOT NULL, 
	id_localizacion INT UNIQUE NOT NULL,
  estado_reserva ENUM('solicitada', 'confirmada', 'realizada', 'cancelada') NOT NULL,
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE,
  FOREIGN KEY (id_localizacion) REFERENCES localizacion(id_localizacion) ON DELETE CASCADE
);

CREATE TABLE inmueble_categoria (
  id_categoria INT AUTO_INCREMENT PRIMARY KEY,
  id_inmueble INT,
  id_categoria_extra INT,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE,
  FOREIGN KEY (id_categoria_extra) REFERENCES categorias_extras(id_categoria_extra) ON DELETE CASCADE

);

CREATE TABLE habitacion (
  id_habitacion INT AUTO_INCREMENT PRIMARY KEY,
  id_inmueble INT NOT NULL,
  titulo VARCHAR(200) NOT NULL,
  precio_mes DECIMAL(10,2) NOT NULL,
  fianza DECIMAL(10,2),
  superficie_m2 DECIMAL(10,2),
  tipo_cama ENUM('individual','doble','litera','sin cama'),
  amueblada ENUM('si','no') NOT NULL,
  banio_privado ENUM('si', 'no') NOT NULL,
  disponible BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE

);

CREATE TABLE anuncio (
  id_anuncio INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  descripcion TEXT,
  fecha_publicacion DATETIME DEFAULT CURRENT_TIMESTAMP,
  estado ENUM('activo', 'pausado','alquilado') NOT NULL,
  id_inmueble INT,
  id_usuario INT,
  id_habitacion INT,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE,
  FOREIGN KEY (id_habitacion) REFERENCES habitacion(id_habitacion) ON DELETE CASCADE,
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE

);

CREATE TABLE suscripcion (
  id_suscripcion INT AUTO_INCREMENT PRIMARY KEY,
	tipo_plan ENUM('gratis','plus') NOT NULL,
	precio DECIMAL(10,2) NOT NULL,
	fecha_inicio DATE NOT NULL,
	fecha_fin DATE,
	estado ENUM('activa', 'cancelada', 'caducada') NOT NULL,
	metodo_pago VARCHAR(100),
  id_usuario INT NOT NULL,
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE
);


CREATE TABLE incidencias (
  id_incidencia INT AUTO_INCREMENT PRIMARY KEY,
  tipo VARCHAR(100) NOT NULL,
  estado ENUM('abierta', 'en revisiOn', 'resuelta', 'cerrada') NOT NULL,
  fecha_resolucion DATE,
  respuesta TEXT,
  descripcion TEXT NOT NULL,
  fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
  id_usuario INT NOT NULL, 
  id_anuncio INT,
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE RESTRICT,
  FOREIGN KEY (id_anuncio) REFERENCES anuncio(id_anuncio) ON DELETE SET NULL
);

CREATE TABLE compra_alquiler (
  id_compraAlquiler INT AUTO_INCREMENT PRIMARY KEY,
  fecha_compra DATE DEFAULT CURRENT_TIMESTAMP,
  forma_pago VARCHAR(50),
  estado ENUM('reservada', 'en tramite', 'completada', 'cancelada') NOT NULL DEFAULT 'pendiente',
  id_inmueble INT,
  id_usuario INT,
  id_habitacion INT NOT NULL,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE,
  FOREIGN KEY (id_habitacion) REFERENCES habitacion(id_habitacion) ON DELETE CASCADE,
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

CREATE TABLE inmueble_foto (
  id_inmueble_foto INT AUTO_INCREMENT PRIMARY KEY,
  ruta_imagen VARCHAR(500) NOT NULL,
  descripcion TEXT,
  fecha_subida DATETIME DEFAULT CURRENT_TIMESTAMP,
  id_inmueble INT NOT NULL,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE

);

CREATE TABLE me_gusta (
  id_megusta INT AUTO_INCREMENT PRIMARY KEY,
  fecha_megusta DATETIME DEFAULT CURRENT_TIMESTAMP,
  id_usuario INT NOT NULL,
  id_inmueble INT NOT NULL,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE,
  FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

CREATE TABLE mensaje (
  id_mensaje INT AUTO_INCREMENT PRIMARY KEY,
  asunto VARCHAR(200),
  contenido TEXT NOT NULL,
  leido BOOLEAN DEFAULT FALSE,
  fecha_envio DATE NOT NULL DEFAULT CURRENT_TIMESTAMP,
  id_anuncio INT,
  id_emisor INT NOT NULL,
  id_receptor INT NOT NULL,
  FOREIGN KEY (id_emisor) REFERENCES usuario(id_usuario) ON DELETE CASCADE,
  FOREIGN KEY (id_receptor) REFERENCES usuario(id_usuario) ON DELETE CASCADE,
  FOREIGN KEY (id_anuncio) REFERENCES anuncio(id_anuncio) ON DELETE CASCADE

);

CREATE TABLE categorias_extras (
  id_categoria_extra INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(200) NOT NULL,
  descripcion TEXT,
  tipo ENUM('inmueble','habitacion') NOT NULL
  id_inmueble INT,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE

);

CREATE TABLE precio (
  id_precio INT AUTO_INCREMENT PRIMARY KEY,
  tipo_pago ENUM ('dias', 'mes', 'año') NOT NULL,
  importe DECIMAL(12,2) NOT NULL, 
  fianza DECIMAL(10,2),
  gastos_comunidad DECIMAL(10,2),
  id_inmueble INT NOT NULL,
  FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble) ON DELETE CASCADE
);

CREATE TABLE valoracion (
  id_valoracion INT AUTO_INCREMENT PRIMARY KEY,
  id_autor INT NOT NULL,
  id_evaluado INT NOT NULL,
  puntuacion TINYINT NOT NULL,
  comentario TEXT,
  fecha DATE DEFAULT CURRENT_TIMESTAMP,  
  FOREIGN KEY (id_evaluado) REFERENCES usuario(id_usuario) ON DELETE CASCADE,
  FOREIGN KEY (id_autor) REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

/*
CARDINALIDAD
Inmueble — Habitacion: 1 : N
Inmueble — Localizacion: 1 : 1
Inmueble — Inmuebles_foto: 1 : N
Inmueble — Categorias_extras: N:M 
Inmueble — Gasto_Compartido: 1 : N
Gasto_compartido — Gasto_usuario: 1: N
Habitacion — Anuncio: 1 : N
Habitacion — Contrato_Alquiler: 1 : N
Habitacion — Categorias_extras: N : M 
Habitacion — Me_gustas: 1 : N
Usuario (Propietario) — Inmueble: 1 : N
Usuario (Inquilino) — Contrato_Alquiler: 1 : N
Usuario — Suscripcion: 1 : N
Usuario — Incidencias: 1 : N
Usuario — Me_gustas: 1 : N
Usuario (Emisor/Receptor) — Mensaje: 1 : N
Usuario — Valoracion: 1 : N (resuelta en entidad intermedia)
Usuario — Perfil_compañero: 1:1
Usuario — Gastos_usuario 1:N 
Usuario — Tarea_hogar: 1:N
Anuncio — Mensaje: 1 : N
Anuncio — Incidencias: 1 : N
Inmueble — Valoracion: 1: N 

Inmueble — inmueble_categoria: 1:N
categorias_extras — inmueble_categoria: 1:N
*/

/*

/* USUARIOS Y PERFILES DE COMPAÑEROS */

/* Registrar usuario */

INSERT INTO usuario (nombre, apellido1, apellido2, email, telefono, edad, genero, presupuesto_max)
VALUES ('Pepe', 'González', 'Martínez', 'pepe@gmail.com','600123456', 20, 'masculino', 600);

/* Registrar perfil compañero */

INSERT INTO perfil_companiero (id_usuario,localidad, ocupacion, fumador, mascota, horario, nivel_limpieza, frecuencia_limpieza, frecuencia_invitados, fiesta, uso_zonas_comunes,
personalidad, gustos, nivel_privacidad, nivel_silencio, tipo_convivencia, descripcion)
VALUES ( 1, 'Madrid','Estudiante', 'no','no','mañana', 'alto','frecuentemente','ocasionalmente','rara vez','frecuentemente',
    'Soy una persona tranquila, responsable y organizada.', 'Me gusta escuchar música, ver películas y hacer deporte.','alto','alto',
    'equilibrada','Busco compañeros de piso respetuosos, limpios y responsables.');

/* Buscar datos de un perfil especifico */

SELECT u.*, p.* FROM usuario u
INNER JOIN perfil_companiero p
ON u.id_usuario = p.id_usuario
WHERE u.id_usuario = 1;

/* Buscar compañeros según sus preferencias  */

SELECT u.nombre, u.apellido1, u.edad, u.genero, p.ocupacion, p.nivel_limpieza, p.tipo_convivencia FROM usuario u 
INNER JOIN perfil_companiero p 
ON u.id_usuario = p.id_usuario
WHERE u.activo = TRUE
AND p.fumador = 'no'
AND p.nivel_limpieza IN ('alto')
AND p.tipo_convivencia ='equilibrada';

/* Modificar datos del perfil */
/* En este caso modificaremos el nivel de limpieza y el tipo de convivencia */

UPDATE perfil_companiero 
SET nivel_limpieza ='muy alto',
    tipo_convivencia ='amistosa'
WHERE id_usuario = 1;




/* INMUEBLES Y HABITACIONES */

/* Mostrar todos los anuncios activos */

SELECT a.id_anuncio, a.titulo, a.descripcion, i.tipo_inmueble, l.ciudad, l.provincia
FROM anuncio a
INNER JOIN inmueble i ON a.id_inmueble = i.id_inmueble
INNER JOIN localizacion l ON i.id_localizacion = l.id_localizacion
WHERE a.estado = 'activo';


/* Buscar por presupuesto y ciudad */

SELECT i.nombre, i.tipo_inmueble, l.ciudad, i.num_habitaciones
FROM inmueble i 
INNER JOIN localizacion l 
ON i.id_localizacion = l.id_localizacion
WHERE l.ciudad = 'Madrid'
AND i.situacion = 'disponible';


/* Buscar habitacion por precio máx */

SELECT titulo, precio_mes, amueblada
FROM habitacion h 
WHERE precio_mes <= 500
AND h.disponible = TRUE;


/* Mostras características de un inmueble  */

SELECT c.nombre, i.num_habitaciones, i.num_banios
FROM inmueble_categoria ic 
INNER JOIN categorias_extras cx 
ON ic.id_categoria_extra = cx.id_categoria_extra
WHERE ic.id_inmueble = 1;


/* ANUNCIO */

/* Publicar anuncio */

INSERT INTO anuncio (titulo, descripcion, id_inmueble, id_usuario)
VALUES ('Piso en Moncloa', 'Luminosos con 2 habitaciones', 2, 1);

/* Modificar el estado de un anuncio */

UPDATE anuncio 
SET estado = 'alquilado'
WHERE id_anuncio = 1;


/* ME GUSTAS */

/* Añadir a me gusta un inmueble */

INSERT INTO me_gusta(id_usuario, id_inmueble)
VALUES (1, 10);

/* Mostrar los me gusta de un usuario especifico */

SELECT i.nombre, i.descripcion, l.localizacion
FROM me_gusta m 
INNER JOIN inmueble i ON m.id_inmueble, i.id_inmueble
INNER JOIN localizacion l ON i.id_localizacion = l.id_localizacion
WHERE m.id_usuario =1;

/* Eliminar un inmueble de me gusta */

DELETE FROM me_gusta
WHERE id_usuario = 1
AND id_inmueble = 2;



/* MENSAJE */

/* Consultar mensajes que has recibido */

SELECT u.nombre AS EMISOR, m.contenido, m.fecha_envio, m.leido
FROM mensaje m 
INNER JOIN usuario u 
ON m.id_emisor = u.id_usuario
WHERE m.id_receptor = 1
ORDER BY m.fecha_envio DESC;



/* ALQUILER */

/* Mostrar gastos compartidos */

SELECT importe_total, concepto, fecha_emision, estado_pago 
FROM gasto_compartido
WHERE id_inmueble = 1;


/* TAREAS ASIGNADAS */

/* Mirar que tareas tienes asignadas */

SELECT nombre_tarea, descripcion, fecha_limite, estado
FROM tarea_hogar
WHERE id_usuario = 1;

/* Marcar una tarea como finalizada */

UPDATE tarea_hogar 
SET estado = 'finalizada'
WHERE id_tarea = 1;


/* VALORACIONES */

/* Poner una valoracion a un compañero de piso */

INSERT INTO valoracion (id_autor, id_evaluado, puntuacion, comentario, fecha)
VALUES (1, 2, 5, 'Muy buena convivencia.', CURRENT_DATE);

/* Mirar que valoracion te hicieron */

SELECT u.nombre, v.puntuacion, v.comentario, v.fecha
FROM valoracion v
INNER JOIN usuario u
ON v.id_autor = u.id_usuario
WHERE v.id_evaluado = 2;

/* SUSCRIPCION */

/* Mirar que tipo de plan de suscripción tiene un usuario */

SELECT tipo_plan, precio, fecha_inicio, fecha_fin, estado
FROM suscripcion
WHERE id_usuario = 1;


/* INCIDENCIAS */

/* Hacer una incidencia */

INSERT INTO incidencias (tipo, descripcion, id_usuario, id_anuncio)
VALUES ('Problema con el anuncio','La información del anuncio no coincide con las fotografías.', 1, 2);

/* Mirar las incidencias que estan sin resolver */

SELECT id_incidencia, tipo, descripcion, fecha_creacion, estado
FROM incidencias
WHERE estado IN ('abierta', 'en_revision');
*/