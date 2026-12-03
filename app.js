import express from 'express';
const app = express();

let PORT = 4004;
const PUBLICA = 'publica';

import helmet from 'helmet';
app.use(helmet());

import dotentv from 'dotenv';
dotentv.config();

//Permite manejar JSON en las solicitudes
app.use(express.json());


//Importar js de cada endpoint

//HOME
import home from './routes/home';
app.use("/rooMatch", home);


//Busqueda de multizona
import multizona from './routes/multizona';
app.use("/rooMatch", multizona);


//Busqueda inmueble por categoria
import inmueble_categoria from './routes/inmueble_categoria';
app.use("/rooMatch", inmueble_categoria);


//Perfil
import perfil from './routes/perfil';
app.use("/rooMatch", perfil);

//Formulario
import formulario from './routes/formulario';
app.use("/rooMatch", formulario);


//Repartir gastos y renta
import gasto_renta from './routes/gastos_renta';
app.use("/rooMatch", gasto_renta);

//Tareas del hogar
import tareas_hogar from './routes/tareas_hogar';
app.use("/rooMatch", tareas_hogar)

//Valoraciones
import valoraciones from './routes/valoraciones';
app.use("/rooMatch", valoraciones);


//Inmueble
import inmuebles from './routes/inmuebles';
app.use("/rooMatch", inmuebles);



//Suscripción
import suscripcion from './routes/suscripcion';
app.use("/rooMatch", suscripcion);


//Incidencias
import incidencias from './routes/incidencias';
app.use("/rooMatch", incidencias);


//Inicio sesión
import inicio_sesion from './routes/inicio_sesion';
app.use("/rooMatch", inicio_sesion);


//Crear cuenta
import crear_cuenta from './routes/crear_cuenta';
app.use("/rooMatch", crear_cuenta);



//puertos

app.listen(PORT, ()=>{
    console.log(`App running in port ${PORT}`);
});

const myLogger=(req,res,next) =>{
    console.log(`Logger: ${req.method} ${req.originalUrl}`)
    next();
};

app.use(myLogger);

app.use(express.static(PUBLICA));
