import express from 'express';
const app=express();
const router = express.Router();


router.get('/alquiler-tipoInmueble',(req,res)=>{
    return res.send("Ruta de alquiler de tipo de inmueble");
});


router.get('/alquiler-tipoInmueble/provincia',(req,res)=>{
    return res.send("Ruta de alquiler de tipo de inmueble por provincia")
})

router.get('/alquiler-tipoInmueble/provincia/zona',(req,res)=>{
    return res.send("Ruta de alquiler de tipo de inmueble por provincia y zona")
})

router.get('/alquiler-tipoInmueble/provincia/zona/:categoria',(req,res)=>{
    return res.send("Ruta de alquiler de tipo de inmueble por provincia, zona y categoria")
})

export default router;
