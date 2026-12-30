import express from 'express';
const app = express();

let PORT = 4004;
const PUBLICA = 'publica';

import helmet from 'helmet';
app.use(helmet());

import dotentv from 'dotenv';
dotentv.config();

//hace que express lea las cookies cuando se realiza una peticion del usuario
import cookieParser from 'cookie-parser';
app.use(cookieParser());

//Permite manejar JSON en las solicitudes
app.use(express.json());

const myLogger=(req,res,next) =>{
    console.log(`Logger: ${req.method} ${req.originalUrl}`)
    next();
};

app.use(myLogger);

app.use(express.static(PUBLICA));

//Importar js de cada endpoint

//HOME

//Inicio sesión
import inicio_sesion from './routes/inicio_sesion.js';
app.use('/api/autenticacion', inicio_sesion);


//Crear cuenta
import crear_cuenta from './routes/crear_cuenta.js'
app.use('/api/autenticacion', crear_cuenta);


import home from './routes/home.js';
app.use("/api", home);


//Busqueda de multizona
import multizona from './routes/multizona.js';
app.use("/api/busqueda", multizona);


//Busqueda inmueble por categoria
import inmueble_categoria from './routes/inmueble_categoria.js';
app.use("/api/busqueda", inmueble_categoria);


//Perfil
import perfil from './routes/perfil.js';
app.use("/api/perfil", perfil);

import me_gusta from './routes/me_gusta.js';
app.use("/api/perfil/megusta", me_gusta);

import formulario from './routes/formulario.js';
app.use("/api/perfil", formulario);


//Mensaje
import mensaje from './routes/mensaje.js';
app.use("/api/mensajes", mensaje);


//Repartir gastos y renta
import gasto_renta from './routes/gastos_renta.js';
app.use("/api/gastos", gasto_renta);


//Tareas del hogar
import tareas_hogar from './routes/tareas_hogar.js';
app.use("/api/tareas", tareas_hogar)

//Valoraciones
import valoraciones from './routes/valoraciones.js';
app.use("/api/valoraciones", valoraciones);


//Inmueble
import inmuebles from './routes/inmuebles.js';
app.use("/api/inmuebles", inmuebles);



//Suscripción
import suscripcion from './routes/suscripcion.js';
app.use("/api/suscripciones", suscripcion);


//Incidencias
import incidencias from './routes/incidencias.js';
app.use("/api/incidencias", incidencias);




app.listen(PORT, ()=>{
    console.log(`App running in port ${PORT}`);
});
