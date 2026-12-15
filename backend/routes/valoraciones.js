import express from 'express';
import {consultarValoraciones, crearValoracion, eliminarValoracion} from '../controllers/valoraciones.controller.js';
import verificaToken from '../midleware/verificaToken.js';

const router = express.Router();

// POST /api/valoraciones/inmuebles
router.post('/inmuebles', verificaToken, crearValoracion);

// POST /api/valoraciones/companeros
router.post('/companeros', verificaToken, crearValoracion);

// GET /api/valoraciones?id_evaluado=3  o  ?id_autor=3
router.get('/', verificaToken, consultarValoraciones);

// DELETE /api/valoraciones/:id_valoracion
router.delete('/:id_valoracion', verificaToken, eliminarValoracion);

export default router;