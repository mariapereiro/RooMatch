import express from 'express';
const app=express();
const router = express.Router();


router.get('/rooMatch/perfil/formulario-companiero',(req,res)=>{
    return res.send("Ruta de formulario compañero")
})

router.get('/rooMatch/perfil/formulario-anunciante',(req,res)=>{
    return res.send("Ruta de formulario anunciante")
})

router.get('/rooMatch/perfil/formulario-buscador',(req,res)=>{
    return res.send("Ruta de formulario buscador")
})
