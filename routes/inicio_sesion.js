import express from 'express';
const app=express();
const router = express.Router();


router.get('/login', (req, res) => {
  return res.send('Muestra el formulario de inicio de sesión')
});

router.post('/login', (req, res) => {
  return res.send('Envía el formulario con los datos para iniciar sesión')
});

export default router;