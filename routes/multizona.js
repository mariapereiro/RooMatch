import express from 'express';
const app=express();
const router = express.Router();


router.get('/busqueda-multizona',(req,res)=>{
    return res.send("Ruta de busqueda en multizona");
});

export default router;