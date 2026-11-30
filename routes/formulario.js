import express from 'express';
const app=express();
const router = express.Router();


router.get('/perfil/formulario-companiero',(req,res)=>{
    return res.send("Ruta de formulario compañero")
})

router.get('/perfil/formulario-anunciante',(req,res)=>{
    return res.send("Ruta de formulario anunciante")
})

router.get('/perfil/formulario-buscador',(req,res)=>{
    return res.send("Ruta de formulario buscador")
})

export default router;