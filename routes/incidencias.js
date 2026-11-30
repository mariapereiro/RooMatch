import express from 'express';
const app=express();
const router = express.Router();

router.get('/rooMatch/incidencias', (req, res) => {
  return res.send('Muestra las incidencias de los usuarios')
});

router.post('/rooMatch/incidencias', (req, res) => {
  return res.send('Creas una incidencia')
});

router.delete('/rooMatch/incidencias', (req, res) => {
  return res.send('Borrar una incidencia')
});