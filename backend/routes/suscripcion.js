import express from 'express';

const router = express.Router();


router.get('', (req, res) => {
  return res.json({
    mensaje: 'Mostrar planes, ventajas y mejoras disponibles con la suscripción'
  })
});


router.post('',(req, res) => {
  return res.json({
    mensaje: 'Procesar la compra y activar una suscripción para el usuario'
  })
})

router.delete('',(req, res) => {
  return res.json({
    mensaje: 'Cancelar la suscripción activa del usuario'
  })
})

export default router;