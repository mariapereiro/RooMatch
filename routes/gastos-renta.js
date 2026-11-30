import express from 'express';
const app=express();
const router = express.Router();



router.get('/rooMatch/gastos-renta', (req, res) => {
    return res.send("Ruta de repartir gastos y renta")
})

router.get('/rooMatch/gastos-renta', (req, res) => {
    return res.send("Ruta de formulario añadir gasto")
})

router.post('/rooMatch/gastos-renta', (req, res) => {
    return res.send("Ruta de añadir gasto")
})

router.put('/rooMatch/gastos-renta', (req, res) => {
    return res.send("Ruta de modificar gasto")
})

router.delete('/rooMatch/gastos-renta', (req, res) => {
    return res.send("Ruta de eliminar gasto")
})

