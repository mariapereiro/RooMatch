import express from 'express';
const app=express();
const router = express.Router();


router.get('/rooMatch/perfil',(req,res)=>{
    return res.send("Ruta de perfil");
});

router.get('/rooMatch/perfil/megusta',(req,res)=>{
    return res.send("Ruta de perfil y sus me gustas")
})

router.post('/rooMatch/perfil/megusta',(req,res)=>{
    return res.send("Ruta de añadir un inmueble a tu perfil de me gustas")
})

router.put('/rooMatch/perfil',(req,res)=>{
    return res.send("Ruta de modificar perfil")
})

router.delete('/rooMatch/perfil/megusta/:idInmueble',(req,res)=>{
    return res.send("Ruta de perfil y sus me gustas")
})