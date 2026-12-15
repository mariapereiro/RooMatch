import express from 'express';
import {crearIncidencia, consultarIncidencias, actualizarIncidencia, eliminarIncidencia} from '../controllers/incidencias.controller.js';

import verificaToken from '../midleware/verificaToken.js';

const router = express.Router();

// GET /api/incidencias
router.get('/', verificaToken, consultarIncidencias);

// POST /api/incidencias
router.post('/', verificaToken, crearIncidencia);

// PUT /api/incidencias/:id
router.put('/:id', verificaToken, actualizarIncidencia);

// DELETE /api/incidencias/:id?origen=valoracion
router.delete('/:id', verificaToken, eliminarIncidencia);

export default router;