import express from 'express';

const router = express.Router();

import {  mostrarPerfil, modificarPerfil, buscarCompaneros, crearPerfil, eliminarPerfil, } from '../controllers/perfil_companiero.controller.js';

import verificarToken from '../midleware/verificaToken.js';



router.get('/formulario/companiero',verificarToken, mostrarPerfil);

router.put('/formulario/companiero',verificarToken, modificarPerfil);

router.post('/formulario/companiero', verificarToken, crearPerfil);

router.delete('/formulario/companiero', verificarToken, eliminarPerfil);

router.post('/companiero/buscar', verificarToken, buscarCompaneros)

 
export default router;