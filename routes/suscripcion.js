import express from 'express';
const app=express();
const router = express.Router();


router.get('/rooMatch/suscripcion', (req, res) => {
  return res.send('Muestra las mejores que tendrías con la suscripción')
});


router.post('/rooMatch/suscripcion',(req, res) => {
  return res.send('Compras la suscripción')
})

router.delete('/rooMatch/suscripcion',(req, res) => {
  return res.send('Cancelar la suscripción')
})
