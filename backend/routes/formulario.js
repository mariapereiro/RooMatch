import express from 'express';

const router = express.Router();

import { mostrarPerfil } from '../controllers/perfil_companiero.controller';

import { modificarPerfil } from '../controllers/perfil_companiero.controller';

import verificarToken from '../midleware/verificaToken.js';



router.get('/formulario/companiero',verificarToken, mostrarPerfil)

router.put('/formulario/companiero',verificarToken, modificarPerfil)

router.get('/formulario/anunciante',(req,res)=>{
    return res.json({
        mensaje: "Obtener datos del formulario de perfil anunciante "
    })
})

router.get('/formulario/buscador',(req,res)=>{
    return res.json({
        mensaje: "Obtener datos del formulario de perfil buscador"
    })
})


 


export default router;
