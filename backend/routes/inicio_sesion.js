import express from 'express';

const router = express.Router();


router.get('/inicio-sesion', (req, res) => {
  return res.json({
    mensaje: 'Verificar estado de sesión activa o parámetros iniciales de inicio de sesión'
  })
});

router.post('/inicio-sesion', (req, res) => {
  return res.json({
    mensaje: 'Autenticar credenciales y imitar token de sesión'
  })
});

export default router;