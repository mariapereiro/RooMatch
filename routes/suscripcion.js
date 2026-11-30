import express from 'express';
const app=express();
const router = express.Router();


router.get('/suscripcion', (req, res) => {
  return res.send('Muestra las mejores que tendrías con la suscripción')
});


router.post('/suscripcion',(req, res) => {
  return res.send('Compras la suscripción')
})

router.delete('/suscripcion',(req, res) => {
  return res.send('Cancelar la suscripción')
})

export default router;