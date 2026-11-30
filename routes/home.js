import express from 'express';
const app=express();
const router = express.Router();


router.get('/home',(req,res)=>{
    return res.send("Inicio de la página web")
});

export default router;