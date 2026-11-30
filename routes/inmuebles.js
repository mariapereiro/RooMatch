import express from 'express';
const app=express();
const router = express.Router();


router.get('/rooMatch/:id_inmueble', (req, res) => {
    return res.send("Ruta de mostrar inmueble " + req.params.id_inmueble)
})

router.put('/rooMatch/:id_inmueble', (req, res) => {
    return res.send("Ruta de modificar inmueble " + req.params.id_inmueble)
})

router.delete('/rooMatch/:id_inmueble', (req, res) => {
    return res.send("Ruta de eliminar inmueble " + req.params.id_inmueble)
})

