import express from 'express';
const app=express();
const router = express.Router();


router.get('/:id_inmueble', (req, res) => {
    return res.send("Ruta de mostrar inmueble " + req.params.id_inmueble)
})

router.put('/:id_inmueble', (req, res) => {
    return res.send("Ruta de modificar inmueble " + req.params.id_inmueble)
})

router.delete('/:id_inmueble', (req, res) => {
    return res.send("Ruta de eliminar inmueble " + req.params.id_inmueble)
})

export default router;