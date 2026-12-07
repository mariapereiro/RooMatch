import express from 'express';

const router = express.Router();


router.get('/:tipoInmueble', (req, res) => {
    return res.json({
        mensaje: "Filtrar inmuebles en alquiler por tipo y provincia"
    });
});


router.get('/:tipoInmueble/:provincia', (req, res) => {
    return res.json({
        mensaje: "Filtrar inmuebles en alquiler por tipo y provincia"
    })
})

router.get('/:tipoInmueble/:provincia/:zona', (req, res) => {
    return res.json({
        mensaje: "Filtrar por tipo, provincia, zona y categorías opcionales  "
    })
})


export default router;
