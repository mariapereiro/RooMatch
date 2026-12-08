import express from 'express';

const router = express.Router();

import crear_cuenta from '../controllers/autenticacion.controller'

router.get('/crear-cuenta', (req, res) => {
  return res.json({
    mensaje: 'Obtener datos iniciales para el formulario de creación de la cuenta'
  });
});


router.post('/crear-cuenta', crear_cuenta);

export default router;