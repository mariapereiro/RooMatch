import express from 'express';

import { inicio_sesion } from '../controllers/inicio_sesion.controller.js'

import verificarToken from '../midleware/verificaToken.js';

const router = express.Router();


router.post('/inicio-sesion', inicio_sesion);


router.get('/inicio-sesion', verificarToken, (req, res) => {
  return res.json({
    ok: true,
    mensaje: 'Se inicio sesión correctamente'
  })
});


export default router;