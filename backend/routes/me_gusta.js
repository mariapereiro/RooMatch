import express from 'express';

import verificarToken from '../midleware/verificaToken';

import {consultarMeGusta, crearMeGusta, eliminarMeGusta} from '../controllers/me_gusta.controller'

const router = express.Router();

router.get('/', verificarToken, consultarMeGusta)

router.post('/', verificarToken, crearMeGusta)

router.delete('/:idInmueble', verificarToken, eliminarMeGusta)



export default router;