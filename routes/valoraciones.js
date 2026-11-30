import express from 'express';
const app=express();
const router = express.Router();


router.post('/valoracion-de-inmuebles', (req, res) => {
    return res.send("Ruta de valoración de inmuebles")
})

router.post('/valoracion-de-companiero-piso', (req, res) => {
    return res.send("Ruta de valoración de compañero de piso")
})

export default router;