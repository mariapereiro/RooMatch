import express from 'express';

const router = express.Router();


router.get('/multizona',(req,res)=>{
    return res.json({
        mensaje: "Búsqueda multizona de inmuebles mediante criterios y áreas múltiples"
    });
});

export default router;