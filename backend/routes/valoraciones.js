import express from 'express';
import { consultarValoraciones, crearValoracion, eliminarValoracion } from '../controllers/valoraciones.controller';

const router = express.Router();

//+ POST /api/valoraciones/inmuebles
router.post('/inmuebles', crearValoracion)

// + POST /api/valoraciones/companeros
router.post('/companeros', consultarValoraciones)
router.post('inmuebles', eliminarValoracion)

export default router;