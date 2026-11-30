import express from 'express';
const app=express();
const router = express.Router();


router.get('/rooMatch/alquiler-tipoInmueble',(req,res)=>{
    return res.send("Ruta de alquiler de tipo de inmueble");
});


router.get('/rooMatch/alquiler-tipoInmueble/provincia',(req,res)=>{
    return res.send("Ruta de alquiler de tipo de inmueble por provincia")
})

router.get('/rooMatch/alquiler-tipoInmueble/provincia/zona',(req,res)=>{
    return res.send("Ruta de alquiler de tipo de inmueble por provincia y zona")
})

router.get('/rooMatch/alquiler-tipoInmueble/provincia/zona/:categoria',(req,res)=>{
    return res.send("Ruta de alquiler de tipo de inmueble por provincia, zona y categoria")
})
