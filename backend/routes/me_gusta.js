import express from 'express';

import verificarToken from '../midleware/verificaToken';

import {consultarMeGustas, crearMeGusta, eliminarMeGusta} from '../controllers/me_gusta.controller'

const router = express.Router();

router.get('/', verificarToken, consultarMeGustas)

router.post('/', verificarToken, crearMeGusta)

router.delete('/:idInmueble', verificarToken, eliminarMeGusta)



export default router;