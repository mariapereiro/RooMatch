import express from 'express';
const app=express();
const router = express.Router();


router.get('/rooMatch',(req,res)=>{
    return res.send("Inicio de la página web")
});
