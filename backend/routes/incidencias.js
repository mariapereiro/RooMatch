import express from 'express';

const router = express.Router();

router.get('', (req, res) => {
  return res.json({
    mensaje: 'Listar las incidencias reportadas por los usuarios'
  })
});

router.post('', (req, res) => {
  return res.json({
    mensaje: 'Crear y registrar una nueva incidencia'
  })
});

router.delete('', (req, res) => {
  return res.json({
    mensaje: 'Eliminar una incidencia registrada'
  })
});

export default router;