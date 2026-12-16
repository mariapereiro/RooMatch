import express from 'express';

const router = express.Router();

import {  mostrarPerfil } from '../controllers/perfil_companiero.controller.js';

import { modificarPerfil } from '../controllers/perfil_companiero.controller.js';

import { buscarCompaneros } from '../controllers/perfil_companiero.controller.js';

import { crearPerfil } from '../controllers/perfil_companiero.controller.js';

import { eliminarPerfil } from '../controllers/perfil_companiero.controller.js';

import verificarToken from '../midleware/verificaToken.js';



router.get('/formulario/companiero',verificarToken, mostrarPerfil);

router.put('/formulario/companiero',verificarToken, modificarPerfil);

router.post('/formulario/companiero', verificarToken, crearPerfil);

router.delete('/formulario/companiero', verificarToken, eliminarPerfil);

router.post('/companiero/buscar', verificarToken, buscarCompaneros)

 
export default router;