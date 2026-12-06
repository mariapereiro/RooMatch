import express from 'express';

const router = express.Router();

router.get('/crear-cuenta', (req, res) => {
  return res.json({
    mensaje: 'Obtener datos iniciales para el formulario de creación de la cuenta'
  });
});


router.post('/crear-cuenta', (req, res) => {
  return res.json({
    mensaje: 'Registrar nuevo usuario en MySQL'
  });
});

export default router;