import express from 'express';

import { modificar_perfil } from '../controllers/perfil.controller.js';
import { eliminar_perfil } from '../controllers/perfil.controller.js';
import { consultar_perfil } from '../controllers/perfil.controller.js';
import { cambiar_password } from '../controllers/perfil.controller.js';

import verificarToken from '../midleware/verificaToken.js';


const router = express.Router();


router.get('/', verificarToken, consultar_perfil);

router.put('/', verificarToken, modificar_perfil);

router.put('/password', verificarToken, cambiar_password);

router.delete('/',verificarToken, eliminar_perfil);


router.get('/mensajes',(req,res)=>{
    return res.json({
        mensaje: "Mostrar mensajes"
    })
})



export default router;

