import express from 'express';

const router = express.Router();

import { inicio_sesion } from '../controllers/inicio_sesion.controller.js'

router.get('/inicio-sesion', (req, res) => {
  return res.json({
    mensaje: 'Verificar estado de sesión activa o parámetros iniciales de inicio de sesión'
  })
});

router.post('/inicio-sesion', inicio_sesion);

export default router;