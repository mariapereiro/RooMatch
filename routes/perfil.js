import express from 'express';
const app=express();
const router = express.Router();


router.get('/perfil',(req,res)=>{
    return res.send("Ruta de perfil");
});

router.get('/perfil/megusta',(req,res)=>{
    return res.send("Ruta de perfil y sus me gustas")
})

router.post('/perfil/megusta',(req,res)=>{
    return res.send("Ruta de añadir un inmueble a tu perfil de me gustas")
})

router.put('/perfil',(req,res)=>{
    return res.send("Ruta de modificar perfil")
})

router.delete('/perfil/megusta/:idInmueble',(req,res)=>{
    return res.send("Ruta de perfil y sus me gustas")
})

export default router;

