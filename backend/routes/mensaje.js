import express from 'express';

import verificarToken from '../midleware/verificaToken.js';

import { mostrarEnviados, mostrarRecibidos, mostrarMensajes, enviarMensaje } from '../controllers/mensajes.controller.js';

const router = express.Router();

//Mensajes recibidos
router.get('/', verificarToken, mostrarRecibidos);

//Mensajes enviados
router.get('/enviados', verificarToken, mostrarEnviados);

//leido
router.get('/:id', verificarToken, mostrarMensajes);

//enviar mess
router.post('/', verificarToken, enviarMensaje);


export default router;