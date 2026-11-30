import express from 'express';
const app=express();
const router = express.Router();


router.get('/rooMatch/login', (req, res) => {
  return res.send('Muestra el formulario de inicio de sesión')
});

router.post('/rooMatch/login', (req, res) => {
  return res.send('Envía el formulario con los datos para iniciar sesión')
});