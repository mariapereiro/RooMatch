import express from 'express';

const router = express.Router();


router.post('/inmuebles', (req, res) => {
    return res.json({
        mensaje: "Enviar y registrar una valoración sobre un inmueble"
    })
})

router.post('/companeros', (req, res) => {
    return res.json({
        mensaje: "Enviar y registrar una valoración sobre un compañero de piso"
    })
})

export default router;