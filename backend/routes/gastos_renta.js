import express from 'express';

const router = express.Router();


router.get('/reparto', (req, res) => {
    return res.json({
        mensaje: "Obtener resumen y cálculo del reparto de gastos y renta del hogar"
    })
})

router.get('', (req, res) => {
    return res.json({
        mensaje: "Listar todos los gastos y pagos de renta registrados"
    })
})

router.post('', (req, res) => {
    return res.json({
        mensaje: "Registrar un nuevo gasto compartido o recibido de renta"
    })
})

router.put('', (req, res) => {
    return res.json({
        mensaje: "Modificar un registro de gasto o renta que ya existe"
    })
})

router.delete('', (req, res) => {
    return res.json({
        mensaje: "Eliminar un registro de gasto o renta"
    })
})

export default router;