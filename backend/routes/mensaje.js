import express from 'express';

import verificarToken from '../midleware/verificaToken.js';

const router = express.Router();

//Mensajes recibidos
router.get('/', verificarToken, );

//Mensajes enviados
router.get('/enviados', verificarToken,);

//leido
router.get('/:id', verificarToken, );

//enviar mess
router.post('/', verificarToken);


export default router;