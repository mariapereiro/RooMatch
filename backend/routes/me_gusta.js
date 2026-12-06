import express from 'express';

const router = express.Router();

router.get('/megusta',(req,res)=>{
    return res.json({
        mensaje: "Listar inmuebles guardados en Me gustas del usuario"
    })
})

router.post('/megusta',(req,res)=>{
    return res.json({
        mensaje: "Añadir un inmueble a la lista de favoritos"
    })
})

router.delete('/megusta/:idInmueble',(req,res)=>{
    return res.json({
        mensaje: "Eliminar un inmueble especifico de los favoritos del usuario"
    })
})



export default router;