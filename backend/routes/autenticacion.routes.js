// Este archivo se encarga de recibir las peticiones y llevarlas al controlador//Realizaremos las comprobaciones y las consultas SQL

import express from 'express';

const router = express.Router();

import registrarUsuario from '../controllers/autenticacion.controllers.js';

router.post('/crear-cuenta', registrarUsuario);

export default router;