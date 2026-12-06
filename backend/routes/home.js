import express from 'express';

const router = express.Router();


router.get('/home',(req,res)=>{
    return res.json({
        mensaje: "Inicio de la página web"
    })
});

export default router;