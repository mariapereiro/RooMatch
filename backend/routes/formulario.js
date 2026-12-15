import express from 'express';

const router = express.Router();

import { crearPerfil, mostrarPerfil } from '../controllers/perfil_companiero.controller';

import { modificarPerfil } from '../controllers/perfil_companiero.controller';

import { buscarCompaneros } from '../controllers/perfil_companiero.controller';

import { crearPerfil } from '../controllers/perfil_companiero.controller';

import { eliminarPerfil } from '../controllers/perfil_companiero.controller';

import verificarToken from '../midleware/verificaToken.js';



router.get('/formulario/companiero',verificarToken, mostrarPerfil);

router.put('/formulario/companiero',verificarToken, modificarPerfil);

router.post('/formulario/companiero', verificarToken, crearPerfil);

router.delete('/formulario/companiero', verificarToken, eliminarPerfil);

router.post('/companiero/buscar', verificarToken, buscarCompaneros)

 
export default router;