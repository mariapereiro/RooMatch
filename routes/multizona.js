import express from 'express';
const app=express();
const router = express.Router();


router.get('/rooMatch/busqueda-multizona',(req,res)=>{
    return res.send("Ruta de busqueda en multizona");
});
