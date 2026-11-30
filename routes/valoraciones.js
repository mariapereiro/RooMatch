import express from 'express';
const app=express();
const router = express.Router();


router.post('/rooMatch/valoracion-de-inmuebles', (req, res) => {
    return res.send("Ruta de valoración de inmuebles")
})

router.post('/rooMatch/valoracion-de-companiero-piso', (req, res) => {
    return res.send("Ruta de valoración de compañero de piso")
})
