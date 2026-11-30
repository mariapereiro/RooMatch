import express from 'express';
const app=express();
const router = express.Router();

router.get('/rooMatch/crear-cuenta', (req, res) => {
  return res.send('Muestra el formulario para crear una cuenta')
});

router.post('/rooMatch/crear-cuenta', (req, res) => {
  return res.send('Envía el formulario con los datos para crear una cuenta')
});
 