import express from 'express';

const router = express.Router();


router.get('',(req,res)=>{
    return res.json({
        mensaje: "Obtener datos del perfil del usuario autenticado"
    });
});

router.put('',(req,res)=>{
    return res.json({
        mensaje: "Modificar datos personales y preferencias del perfil existente"
    })
})

export default router;

