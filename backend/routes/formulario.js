import express from 'express';

const router = express.Router();


router.get('/formulario/companiero',(req,res)=>{
    return res.json({
        mensaje: "Obtener respuestas guardads del formulario de compañero ideal"
    });
})

router.get('/formulario/anunciante',(req,res)=>{
    return res.json({
        mensaje: "Obtener datos del formulario de perfil anunciante "
    })
})

router.get('/formulario/buscador',(req,res)=>{
    return res.json({
        mensaje: "Obtener datos del formulario de perfil buscador"
    })
})


 


export default router;
