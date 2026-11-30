import express from 'express';
const app=express();
const router = express.Router();

router.get('/incidencias', (req, res) => {
  return res.send('Muestra las incidencias de los usuarios')
});

router.post('/incidencias', (req, res) => {
  return res.send('Creas una incidencia')
});

router.delete('/incidencias', (req, res) => {
  return res.send('Borrar una incidencia')
});

export default router;