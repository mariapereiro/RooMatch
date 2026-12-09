import express from 'express';

const router = express.Router();

import { inicio_sesion } from '../controllers/inicio_sesion.controller.js'

import verificarToken from '../midleware/verificaToken.js';

router.get('/inicio-sesion', verificarToken, (req, res) => {
  return res.json({
    mensaje: 'Se inicio sesión correctamente'
  })
});

router.post('/inicio-sesion', inicio_sesion);

export default router;