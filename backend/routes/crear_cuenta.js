import express from 'express';

import {crear_cuenta} from '../controllers/autenticacion.controller.js'

const router = express.Router();


router.get('/crear-cuenta', (req, res) => {
  return res.json({
    mensaje: 'Obtener datos iniciales para el formulario de creación de la cuenta'
  });
});


router.post('/crear-cuenta', crear_cuenta);

export default router;