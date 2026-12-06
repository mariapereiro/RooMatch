import express from 'express';

const router = express.Router();


router.get('/:id_inmueble', (req, res) => {
    return res.json({
        mensaje: "Mostrar detalle completo de un inmueble y sus características"
    })
})

router.put('/:id_inmueble', (req, res) => {
    return res.json({
        mensaje: "Modificar los datos y características de un inmueble existente"
    })
})

router.delete('/:id_inmueble', (req, res) => {
    return res.json({
        mensaje: "Eliminar un inmueble de la base de datos" 
    })
})

export default router;