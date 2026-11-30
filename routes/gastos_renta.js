import express from 'express';
const app=express();
const router = express.Router();



router.get('/gastos-renta', (req, res) => {
    return res.send("Ruta de repartir gastos y renta")
})

router.get('/gastos-renta', (req, res) => {
    return res.send("Ruta de formulario añadir gasto")
})

router.post('/gastos-renta', (req, res) => {
    return res.send("Ruta de añadir gasto")
})

router.put('/gastos-renta', (req, res) => {
    return res.send("Ruta de modificar gasto")
})

router.delete('/gastos-renta', (req, res) => {
    return res.send("Ruta de eliminar gasto")
})

export default router;